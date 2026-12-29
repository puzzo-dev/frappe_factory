"""Wire every board: the drawn controls become real buttons, inputs, menus and dialogs that share build/kit.js.
Reads raw/ (what the builders write) and writes ../boards/ (what goes on the canvas)."""
import re, json, os, sys, glob, collections
from tree import *
import kit_wire as W, kit_editor, away
from where import HERE, RAW as SRC, BOARDS as OUT
JS = open(HERE + '/kit.js').read(); LYJS = open(HERE + '/kit_layout.js').read(); CSS = open(HERE + '/kit.css').read()
import conn; CSS += conn.EDCSS
CHROME = open(HERE + '/kit_chrome.html').read()
CHEV = 'm6 9 6 6 6-6'
WARN = collections.defaultdict(list)
un = lambda s: s.replace('&quot;', '"').replace('&amp;', '&').replace('&#39;', "'")
def names():
    return {f[:-8] for f in os.listdir(SRC) if f.endswith('.dc.html')}

class Kit:
    def __init__(s, board, root):
        s.b, s.root, s.d, s.n, s.i, s.at, s.dlg, s.groups = board, root, {}, {}, 0, {}, {}, {}
    def id(s, p='n'): s.i += 1; return f'{p}{s.i}'
    def node(s, t, p='n', id=None, **k): i = id or s.id(p); s.n[i] = dict(t=t, **k); return i
    def cls(s, n, hole): n.a['class'] = (n.a.get('class') or '').strip() + ' {{' + hole + '}}'
    def button(s, n, **a):
        """Turn a drawn control into a real button that keeps its look."""
        if n.tag != 'button': n.tag = 'button'; n.a['type'] = 'button'
        n.a.update(a)
    # ---- actions
    def ops(s, a):
        for o in a or []:
            if isinstance(o, list) and o[0] == 'dlg': s.use(o[1])
        return a
    def use(s, name):
        if name not in s.dlg: s.dlg[name] = W.DLG[name]; s.ops(W.DLG[name].get('a'))
    def act(s, n, v, row=None):
        """Give a button its action: v is {'a': ops} | {'mn': items} | {'go': href}."""
        if 'go' in v:
            if v['go'][:-8] == s.b: v = {'a': [['toast', 'You are on this screen already', 'info']]}
            else:
                n.tag = 'a'; n.a.pop('type', None); n.a = {'href': v['go'], **n.a}; return
        k = {}
        if row: k['row'] = row
        if 'mn' in v:
            k['mn'] = v['mn']; [s.ops(i[1]) for i in v['mn'] if i != '-' and isinstance(i[1], list)]; n.a['aria-haspopup'] = 'menu'; k['end'] = 1
        else: k['a'] = s.ops(v['a'])
        i = s.node('b', **k)
        if v.get('hide'):
            s.d[i + 'h'] = False; s.n[i]['hide'] = i + 'h'; h = s.node('h', id=i + 'h')
            n.wrap(N('sc-if', {'value': '{{k.%s.v}}' % h, 'hint-placeholder-val': '{{ true }}'}))
        n.a['onClick'] = '{{k.%s.f}}' % i
    # ---- groups: TabButtons, Tabs, single choice
    def group(s, name): return s.groups.setdefault(name, 'g_' + re.sub(r'\W', '', name) + str(len(s.groups)))
    def option(s, n, g, v, role='tab', a=None):
        i = s.node('g', g=g, v=v, **({'a': s.ops(a)} if a else {})); on = n.has('on')
        if on or g not in s.d: s.d[g] = v if on or g not in s.d else s.d[g]
        if on: n.a['class'] = re.sub(r'\bon\b', '', n.a['class']).strip()
        s.cls(n, f'k.{i}.c'); s.button(n, onClick='{{k.%s.f}}' % i, role=role); n.a['aria-selected' if role == 'tab' else 'aria-checked'] = '{{k.%s.s}}' % i
        return i
    def seg(s, box):
        nm = box.a.pop('data-g', None) or f'seg{s.i}'; g = s.group(nm); box.a['role'] = 'tablist' if box.has('tabs') else 'group'
        m = {}
        for o in box.kids():
            if 'onClick' in o.a or o.tag == 'a' or not (o.has('t') or box.has('seg')) or o.tag == 'sc-if': continue
            v = un(o.a.pop('data-v', '') or re.sub(r'\s*\d+$', '', o.t()))
            if 'data-m' in o.a: m[v] = un(o.a.pop('data-m') or '')
            s.option(o, g, v)
        if 'data-list' in box.a:
            box.a.pop('data-list'); L = s.list_for(box)
            if L: s.n[L]['g'] = g; s.n[L]['gm'] = {k: x.lower() if False else x for k, x in m.items()}
    # ---- which list does a filter belong to: the first list after it in the smallest shared container
    def list_for(s, n):
        seen = [x for x in s.root.walk()]; pos = {id(x): i for i, x in enumerate(seen)}; me = pos[id(n)]
        for u in n.up():
            c = [x for x in s.lists if pos[id(x)] > me and any(y is u for y in x.up())]
            if c: return s.lists_id[id(min(c, key=lambda x: pos[id(x)]))]
            if u.has('pane') or u.has('main') or u.tag == 'aside' or u.has('sdb') or u.has('dialog'): return None
    # ---- lists
    def list(s, n):
        L = s.node('L', 'L', r=[], f=[], ct='', h=[]); s.lists_id[id(n)] = L; c = s.n[L]
        if n.a.get('id'): s.at[n.a['id']] = L
        lh = next((k for k in n.kids() if k.has('lh')), None); rows = [k for k in n.kids() if k.has('lr') or (n.a.get('data-list') and k.has('card'))]
        s.cls(n, f'k.{L}.c'); n.a.pop('data-list', None)
        gc = re.search(r'grid-template-columns:([^;"]+)', (lh or N('i')).a.get('style', '')); c['gc'] = {'gridTemplateColumns': gc[1]} if gc else {}
        sel = bool(n.find(lambda x: 'data-all' in x.a or 'data-row' in x.a))
        def cols(r):
            m = re.match(r'(.*?)grid-template-columns:16px ([^;]+);?(.*)', r.a.get('style', ''))
            if sel and m: r.a['style'] = f'{m[1]}--g:{m[2]};{m[3]}'; r.a['class'] += ' sx'
        if sel and gc: c['gc'] = {'gridTemplateColumns': gc[1].replace('16px ', '', 1)}
        if lh:
            cols(lh); hs = [k for k in lh.kids() if 'data-all' not in k.a]; ci = 0; c['h'] = [k.t() for k in hs]
            for j, h in enumerate(hs):
                if 'data-sort' in h.a or (h.t() and len(rows) > 3 and h.t() not in ('Write',)):
                    h.a.pop('data-sort', None); s.cls(h, f'k.{L}.h.{j}.c'); h.a['class'] += ' so'; s.button(h, onClick='{{k.%s.h.%d.f}}' % (L, j)); h.a['aria-label'] = f'Sort by {h.t()}'
                    h.wrap(N('span', {'class': 'hc' + (' r' if h.has('r') else ''), 'role': 'columnheader', 'aria-sort': '{{k.%s.h.%d.s}}' % (L, j)}))
                else: h.a.pop('data-sort', None)
            a = lh.find(lambda x: 'data-all' in x.a)
            if a: a.a.pop('data-all'); s.cls(a, f'k.{L}.ac'); s.button(a, role='checkbox', onClick='{{k.%s.af}}' % L, **{'aria-checked': '{{k.%s.as}}' % L, 'aria-label': 'Select all'})
        for r in rows:
            i = s.id('r'); c['r'].append(i); cells = [k for k in r.kids() if 'data-row' not in k.a and not k.has('rowlink')]; cols(r)
            e = s.n[i] = dict(t='w', x=re.sub(r'\s+', ' ', un(' '.join(x.text() if False else ' '.join(y for y in x.walk_text()) for x in r.kids()) + ' ' + (r.a.pop('data-x', '') or ''))).lower().strip(), c=[un(' '.join(k.walk_text()).strip()) for k in cells])
            t = r.a.pop('data-tab', None); nm = r.a.pop('data-n', None); r.a.pop('data-mm', None)
            if t: e['tab'] = un(t)
            e['nm'] = un(nm) if nm else (e['c'][0].split('  ')[0] if e['c'] else '')
            s.cls(r, f'k.{i}.c'); r.a['style'] = r.a.get('style', '').rstrip(';') + ';order:{{k.%s.o}}' % i
            ck = r.find(lambda x: 'data-row' in x.a)
            if ck: ck.a.pop('data-row'); s.cls(ck, f'k.{i}.pc'); s.button(ck, role='checkbox', onClick='{{k.%s.pf}}' % i, **{'aria-checked': '{{k.%s.ps}}' % i, 'aria-label': 'Select row'}); r.a['onClick'] = '{{k.%s.rf}}' % i
            mb = r.find(lambda x: 'data-menu' in x.a) or r.find(lambda x: x.find(lambda y: y.tag == 'circle' and y.a.get('cx') == '12') and x.tag == 'span' and len(x.kids()) == 1 and x.kids()[0].tag == 'svg' and s.b in W.MENU_OF)
            if mb is not None:
                kind = mb.a.pop('data-menu', None) or W.MENU_OF.get(s.b)
                if mb.tag != 'button': mb.a = {'class': 'btn ghost xs ico'}; s.button(mb); mb.a['aria-label'] = 'Row actions'
                if kind and kind != 'None': s.act(mb, {'mn': W.MENUS[kind]}, i)
            b = [x for x in r.all(lambda x: x.has('bd') and not re.fullmatch(r'P\d', x.t()) and not x.inside(lambda u: u.has('t1') or u.has('m')))]
            if b and (mb is not None or ck):
                q = b[-1]; col = next((z for z in q.cls() if z in ('red', 'amber', 'green', 'gray', 'blue', 'violet')), 'gray')
                s.d[i + 's'] = [q.t(), col]; q.a['class'] = 'bd {{k.%s.sc}}' % i; q.c = ['{{k.%s.sv}}' % i]
        none = n.a.pop('data-none', None)
        if none and rows:
            ic, t, x = (un(none).split('|') + ['', ''])[:3]
            from ui import empty as E
            z = parse(E(ic, t, x, '<button type="button" class="btn" onClick="{{k.%s.clr}}">Clear filters</button>' % L)).c[0]
            n.add(N('sc-if', {'value': '{{k.%s.none}}' % L, 'hint-placeholder-val': '{{ false }}'}, [z]))
        if lh and rows:
            n.add(parse('<sc-for list="{{k.%s.x}}" as="nr" hint-placeholder-count="0"><div class="lr new" style="{{nr.g}}"><sc-for list="{{nr.cells}}" as="nc" hint-placeholder-count="0"><span class="c"><sc-if value="{{nc.bd}}" hint-placeholder-val="{{ false }}"><span class="bd {{nc.c}}">{{nc.x}}</span></sc-if><sc-if value="{{nc.tx}}" hint-placeholder-val="{{ true }}"><span class="{{nc.hd}}">{{nc.x}}</span></sc-if></span></sc-for></div></sc-for>' % L).c[0], n.kids().index(lh) + 1 if n.c.index(lh) == 0 else n.c.index(lh) + 1)
        return L
    # ---- form controls
    def field(s, n):
        """A .in box: Select when it has a chevron, else a text input."""
        lab = n.inside(lambda u: u.has('fl')); lt = lab.find(lambda x: x.has('lab')).t().rstrip(' *') if lab and lab.find(lambda x: x.has('lab')) else ''
        gr = n.find(lambda x: x.has('grow')) or n; val = un(gr.t()); ph = n.a.pop('data-ph', None); st = gr.a.get('style')
        chev = n.find(lambda x: x.tag == 'path' and x.a.get('d') == CHEV); o = n.a.pop('data-o', None); key = n.a.pop('data-k', None); n.a.pop('data-i', None); area = 'data-area' in n.a; n.a.pop('data-area', None)
        muted = n.has('muted') or n.has('amber')
        if chev or o:
            opts = un(o).split('|') if o else (W.options(val) or W.options(lt) or None)
            if not opts: WARN['select without options'].append((s.b, val, lt)); opts = [val]
            i = s.node('s', o=opts, **({'ph': 1} if muted else {})); s.d[i] = val
            if key == 'reason': s.n[i].update(a=[['toast', 'Saved: $0', 'ok', 1]])
            gr.c = ['{{k.%s.v}}' % i]; s.cls(n, f'k.{i}.c'); s.button(n, onClick='{{k.%s.f}}' % i, **{'aria-haspopup': 'listbox'})
            if key and not lt: n.a['aria-label'] = key
            if lt: n.a['aria-label'] = lt
            if lab: lab.tag = 'div'
            return
        toks = [x for x in gr.all(lambda x: x.has('chip'))]
        if toks:
            v = [un(t.t()) for t in toks]; i = s.node('m', o=list(dict.fromkeys(v + s.more_tokens(v)))); s.d[i] = v
            gr.c = ['{{k.%s.v}}' % i]; s.button(n, onClick='{{k.%s.f}}' % i, **{'aria-haspopup': 'listbox', 'aria-label': lt or 'Choose'}); n.a['class'] += ' multi'
            if not n.find(lambda x: x.tag == 'svg'): n.add(parse(IC('chev-d', 'i s35')).c[0])
            if lab: lab.tag = 'div'
            return
        i = s.node('i', id=n.a.pop('data-id', None)); pw = val and set(val) == {'•'}
        s.d[i] = '' if (ph or (n.has('muted') and 'data-val' not in gr.a)) else ('demo1234' if pw else val)
        a = {'value': '{{k.%s.v}}' % i, 'onChange': '{{k.%s.f}}' % i, 'aria-label': lt or ph or (n.a.get('aria-label') or 'Value'), 'class': 'grow'}
        if ph or n.has('muted'): a['placeholder'] = ph or val
        if 'data-val' in gr.a: gr.a.pop('data-val'); s.d[i] = val; a['placeholder'] = 'Search'
        if gr.has('tab'): a['class'] += ' tab'
        if n.has('muted'): n.a['class'] = n.a['class'].replace('muted', '').strip()
        new = N('textarea', a) if area or n.has('ta') else N('input', {'type': 'password' if pw else 'search' if ph else 'text', **a})
        if gr is n: n.c = [new]; new.p = n
        else: gr.swap(new)
        if ph:
            L = s.pal if s.pal and 'symbols' in ph else s.list_for(n)
            if L: s.n[L]['f'].append(i)
        if st and 'white-space' in st and new.tag == 'input': pass
    def more_tokens(s, v):
        for a in (['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10'], ['Modbus TCP', 'OPC UA', 'Modbus RTU', 'MQTT'], ['Factory Manager', 'Floor Supervisor', 'Quality Inspector', 'Maintenance Technician', 'Storekeeper'], ['T4 verify', 'T5 quarantine', 'T2 permeate'], ['T1', 'T2', 'T4', 'P-401', 'XV-402', 'F1 – F10', 'Drain']):
            if set(v) & set(a): return a
        return ['Drain', 'T5 quarantine']
    def run(s):
        r = s.root; s.lists_id = {}; skip = lambda n: n.inside(lambda u: u.tag == 'sc-for') is not None
        s.lists = r.all(lambda x: 'aria-busy' not in x.a and (x.has('list') or 'data-list' in x.a and not x.has('seg')) and not skip(x))
        s.ly = None; s.pal = None; kit_editor.edit(s)
        for x in s.lists: s.list(x)
        # tabs and segments
        for x in r.all(lambda x: (x.has('seg') or x.has('tabs')) and not skip(x)): s.seg(x)
        # single-choice buttons and their mapped text
        for x in r.all(lambda x: 'data-gk' in x.a): g = s.group(x.a.pop('data-gk')); s.option(x, g, un(x.a.pop('data-v', '') or x.t()), 'radio')
        for x in r.all(lambda x: 'data-mp' in x.a): g = s.group(x.a.pop('data-mp')); i = s.node('mp', g=g, m=json.loads(un(x.a.pop('data-vals'))), d=un(x.t())); x.c = ['{{k.%s.v}}' % i]
        for x in r.all(lambda x: 'data-exp' in x.a):
            g = s.group(x.a.pop('data-exp')); s.d[g] = x.a.pop('data-on', None) is not None; i = s.node('t', id=g); s.cls(x, f'k.{g}.c'); x.a.update(onClick='{{k.%s.f}}' % g); x.a['aria-expanded'] = '{{k.%s.s}}' % g
        for x in r.all(lambda x: 'data-show' in x.a):
            g, v = un(x.a.pop('data-show')).split('=', 1); k = s.group(g)
            if v == 'open' or g == 'events': s.d.setdefault(k, g == 'events'); s.n.setdefault(k, dict(t='t')); val = '{{k.%s.on}}' % k; i = s.node('p', g=k, **{'in': 'true'}); s.n[i]['b'] = 1
            else: i = s.node('p', g=k, **{'in': v})
            x.wrap(N('sc-if', {'value': '{{k.%s.v}}' % i, 'hint-placeholder-val': '{{ true }}' if s.d.get(k) in v.split('|') or v == 'open' and False else '{{ false }}'}))
        # filters
        for x in r.all(lambda x: x.has('fsel')):
            o = un(x.a.pop('data-o')).split('|'); m = x.a.pop('data-match', None); lb = x.a.pop('data-label'); L = s.list_for(x)
            i = s.node('s', o=o, flt=1, **({'m': json.loads(un(m))} if m else {})); s.d[i] = o[0]; ic = x.kids()[-1]
            x.c = ['{{k.%s.v}}' % i, ic]; s.cls(x, f'k.{i}.c'); s.button(x, onClick='{{k.%s.f}}' % i, **{'aria-haspopup': 'listbox', 'aria-label': un(lb)})
            if L: s.n[L]['f'].append(i)
            elif lb == 'Plant' and s.b.startswith('Dashboard'): s.n[i]['a'] = [['toast', 'Dashboard shows $0', 'info']]
        if s.b == 'Plants':
            a = s.lists_id[id(s.lists[0])]; s.n[s.at['plants']]['f'] = s.n[a]['f']
        for x in r.all(lambda x: 'data-count' in x.a):
            x.a.pop('data-count'); L = s.list_for(x)
            if L: s.n[L]['ct'] = un(x.t()); x.c = ['{{k.%s.n}}' % L]
        # selection
        for x in r.all(lambda x: 'data-selmode' in x.a):
            x.a.pop('data-selmode')
            if not any(l.find(lambda y: '.pc}}' in (y.a.get('class') or '')) for l in s.lists):
                x.drop(); [y.drop() for y in r.all(lambda y: 'data-bulkbar' in y.a)]; continue
            L = s.lists_id[id(next(l for l in s.lists if l.find(lambda y: '.pc}}' in (y.a.get('class') or ''))))]
            t = [c for c in x.c if isinstance(c, str)][-1]; x.c[x.c.index(t)] = '{{k.%s.sl}}' % L; x.a['onClick'] = '{{k.%s.sf}}' % L; s.sel = L
            bk = next((y for y in r.all(lambda y: 'data-bulkbar' in y.a)), None)
            if bk:
                bk.a = {'class': 'bulkon'}; bs = []
                for j, b in enumerate(bk.all(lambda y: 'data-bulk' in y.a)):
                    z = W.BULK[un(b.a.pop('data-bulk'))]; bs.append(z); b.a['onClick'] = '{{k.%s.b.%d.f}}' % (L, j)
                s.n[L]['b'] = bs; bk.add(N('span', {'class': 'bd gray'}, ['{{k.%s.sn}}' % L]), 0)
                bk.wrap(N('sc-if', {'value': '{{k.%s.on}}' % L, 'hint-placeholder-val': '{{ false }}'}))
                if x.p.has('acts') or True:
                    oth = [y for y in x.p.kids() if y is not x and y is not bk.p and y.tag in ('button', 'a')]
                    for y in oth: y.wrap(N('sc-if', {'value': '{{k.%s.off}}' % L, 'hint-placeholder-val': '{{ true }}'}))
        # switches, checkboxes, radios
        for c, role in (('sw', 'switch'), ('cb', 'checkbox')):
            for x in r.all(lambda x: x.has(c) and not skip(x) and 'onClick' not in x.a):
                if 'data-ro' in x.a: x.a.pop('data-ro'); x.a.update({'role': role, 'aria-checked': str(x.has('on')).lower(), 'aria-disabled': 'true'}); continue
                lab = x.inside(lambda u: u.tag == 'label' or u.has('chk')); i = s.node('t'); s.d[i] = x.has('on'); dis = x.has('dis')
                sr = x.inside(lambda u: 'gap:32px' in u.a.get('style', '')); nm = (sr.t()[:60] if sr else '') or (lab.t()[:60] if lab else '') or (x.inside(lambda u: u.has('lr')).t()[:60] if x.inside(lambda u: u.has('lr')) else 'Turn on')
                x.a['class'] = re.sub(r'\bon\b', '', x.a['class']).strip(); s.cls(x, f'k.{i}.c'); s.button(x, role=role, onClick='{{k.%s.f}}' % i, **{'aria-checked': '{{k.%s.s}}' % i, 'aria-label': nm.replace('"', '')})
                if dis: x.a['disabled'] = None
                if x.inside(lambda u: u.tag == 'a'): x.a.pop('onClick')
                if s.b == 'Trends' and lab and 'events' in lab.t(): g = s.group('events'); s.n[g] = dict(t='t'); s.d[g] = True; x.a['class'] = 'sw {{k.%s.c}}' % g; x.a['onClick'] = '{{k.%s.f}}' % g; x.a['aria-checked'] = '{{k.%s.s}}' % g
        rg = {}
        for x in r.all(lambda x: x.has('rd') and not skip(x) and 'onClick' not in x.a):
            if x.inside(lambda u: u.tag == 'a' and 'href' in u.a): continue
            box = x
            for u in x.up():
                if len(u.all(lambda y: y.has('rd'))) > 1: box = u; break
            g = rg.setdefault(id(box), s.group(f'rd{len(rg)}')); lab = x.inside(lambda u: u.tag == 'label' or u.has('opt')); v = (lab.t() if lab else x.p.t())[:40]
            if lab and ('border:' in lab.a.get('style', '')):
                on = x.has('on'); i = s.option(x, g, v, 'radio'); lab.a['style'] = re.sub(r'border:[^;]+;?', '', lab.a['style']); lab.a['class'] = (lab.a.get('class') or '') + ' rcard {{k.%s.c}}' % i
                if 'opacity' in lab.a['style']: x.a['disabled'] = None
            else: s.option(x, g, v, 'radio')
            x.a['aria-label'] = v.replace('"', '')
            if lab and lab.tag != 'label': lab.tag = 'label'
        # keypads, steppers, PIN dots
        for x in r.all(lambda x: 'data-key' in x.a):
            g = s.group(x.a.pop('data-kg')); s.n.setdefault(g, dict(t='x')); i = s.node('n', g=g, k=x.a.pop('data-key'), n=6); s.button(x, onClick='{{k.%s.f}}' % i)
        for x in r.all(lambda x: 'data-kv' in x.a): g = s.group(x.a.pop('data-kv')); s.d[g] = un(x.t()); s.n[g] = dict(t='x'); x.c = ['{{k.%s.v}}' % g]
        for x in r.all(lambda x: 'data-dot' in x.a): g = s.group('pin'); s.d.setdefault(g, '12'); s.n.setdefault(g, dict(t='x')); i = s.node('nd', g=g, i=int(x.a.pop('data-dot'))); x.a['class'] = 'pdot {{k.%s.c}}' % i; x.a.pop('style', None)
        for x in r.all(lambda x: 'data-by' in x.a): i = s.node('sp', g=s.group(x.a.pop('data-st')), by=int(x.a.pop('data-by'))); s.button(x, onClick='{{k.%s.f}}' % i)
        # inputs and selects
        for x in r.all(lambda x: x.has('in') and x.tag not in ('input',) and not skip(x) and 'onClick' not in x.a and x.a.pop('data-done', 1) == 1): s.field(x)
        # named values
        for x in r.all(lambda x: 'data-x' in x.a): 
            k = x.a.pop('data-x'); q = x.find(lambda y: y.has('bd')); 
            if q is not None: s.d[k] = [q.t(), next((z for z in q.cls() if z in ('red', 'amber', 'green', 'gray', 'blue')), 'gray')]; q.a['class'] = 'bd {{k.%s.c}}' % k; q.c = ['{{k.%s.v}}' % k]
            else: s.d[k] = un(x.t()); x.c = ['{{k.%s.v}}' % k]
            s.node('x', id=k)
        for x in r.all(lambda x: 'data-feed' in x.a):
            x.a.pop('data-feed'); x.kids()[0].add(parse('<sc-for list="{{feed}}" as="fe" hint-placeholder-count="0"><div class="ev"><span class="ic">' + IC('msg') + '</span><span>{{fe.t}} <span class="w">· {{fe.w}}</span></span></div></sc-for>').c[0], 0)
        op = r.find(lambda x: 'data-open' in x.a); s.open = None
        if op is not None: s.open = op.a['data-open']; s.use(s.open); op.drop()
        # app menu items
        for x in r.all(lambda x: x.has('mi') and 'onClick' not in x.a and 'href' not in x.a):
            t = x.t(); x.a.pop('role', None); s.button(x, role='menuitem')
            if t.startswith('Theme'): x.a['onClick'] = '{{ui.setTheme}}'; x.kids()[-1].kids()[-1].c = ['{{ui.themeName}}'] if x.kids()[-1].kids() else ['{{ui.themeName}}']
            elif t.startswith('Notifications'): s.act(x, {'go': 'CoAlarms.dc.html'}); x.a.pop('role', None)
            else: s.act(x, W.D({'Profile': 'profile', 'Help and docs': 'help', 'About': 'about'}[t]) if t in ('Profile', 'Help and docs', 'About') else W.A(W.T(f'{t[1:]} opens in a new tab', 'info')))
        # buttons
        for x in r.all(lambda x: (x.has('btn') or x.has('kb') or x.tag == 'button') and x.tag != 'sc-if'):
            if 'onClick' in x.a or 'href' in x.a or 'disabled' in x.a or x.tag == 'label' or skip(x) or x.inside(lambda u: u.tag == 'a' and 'href' in u.a): 
                for q in ('data-act', 'data-hide', 'data-clearq', 'data-retry', 'data-menu', 'data-layouts'): x.a.pop(q, None)
                continue
            l = un(x.t()) or x.a.get('aria-label', '?'); x.a.pop('data-hide', None)
            if 'data-act' in x.a: s.act(x, W.ACTS[x.a.pop('data-act')]); continue
            if 'data-menu' in x.a: s.act(x, {'mn': W.MENUS[x.a.pop('data-menu')]}); continue
            if 'data-layouts' in x.a:
                it = [q.split('|') for q in json.loads(un(x.a.pop('data-layouts')))]; s.act(x, {'mn': [[q[0], q[1] if len(q) > 1 else [W.T(f'{q[0]} is open', 'info')]] for q in it] + ['-', ['Edit layouts', 'LayoutEditor.dc.html']]}); continue
            if 'data-clearq' in x.a or 'data-retry' in x.a: x.a.pop('data-clearq', None); x.a.pop('data-retry', None); s.act(x, {'go': 'CoAlarms.dc.html'}); continue
            v = W.action(s.b, l)
            if not v: WARN['button without action'].append((s.b, l)); continue
            s.act(x, v)
            if x.tag == 'span': s.button(x)
        # legacy handlers on div/span/label become real buttons
        for x in r.all(lambda x: 'onClick' in x.a and x.tag in ('div', 'span', 'label') and 'k.' not in x.a['onClick'] + ' '):
            if x.has('lr'):
                h = x.a.pop('onClick'); x.a.pop('role', None); x.a.pop('tabindex', None); x.add(N('button', {'type': 'button', 'class': 'rowlink', 'onClick': h, 'aria-label': 'Show details'})); continue
            if x.has('menu-scrim'): x.a.pop('aria-hidden', None); x.a['aria-label'] = 'Close menu'; x.a['tabindex'] = '-1'
            x.a.pop('for', None); x.a.pop('tabindex', None) if not x.has('menu-scrim') else None
            for y in x.all(lambda y: y.tag == 'div' and y is not x): y.tag = 'span'; y.a['style'] = (y.a.get('style') or '') + ';display:block' if 'display' not in (y.a.get('style') or '') else y.a['style']
            s.button(x)
        for x in r.all(lambda x: x.has('side-foot')): pass
def walk_text(self):
    for x in self.c:
        if isinstance(x, str):
            if x.strip(): yield x.strip()
        elif x.tag not in ('style', 'script', 'svg'): yield from x.walk_text()
N.walk_text = walk_text
from ff import ic as IC

# people: one operations manager, one executive, a plant head per plant, the shift supervisor at Koyo 1
PPL = {'m': ['TB', 'Tunde B.', 'tunde.b@koyo.ng'], 'x': ['AK', 'Adaeze K.', 'adaeze.k@koyo.ng'], 's': ['MA', 'Musa A.', 'musa.a@koyo1.ng']}
HEAD = {'K1': ['NE', 'Ngozi E.', 'ngozi.e@koyo1.ng'], 'PB': ['CO', 'Chidi O.', 'chidi.o@koyo.ng'], 'PD': ['KA', 'Kunle A.', 'kunle.a@koyo.ng'], 'OM': ['ZU', 'Zainab U.', 'zainab.u@koyo.ng'], 'RM': ['SM', 'Sule M.', 'sule.m@koyo.ng'], 'PF': ['ID', 'Ifeoma D.', 'ifeoma.d@koyo.ng']}
LOGIN = [['tunde', 'Dashboard.dc.html', 'm'], ['adaeze', 'DashboardExec.dc.html', 'x'], ['ngozi', 'Main.dc.html', 'h'], ['musa', 'MainSupervisor.dc.html', 's'], ['kemi', 'LoginKiosk.dc.html', 'h'], ['ibrahim', 'LoginKiosk.dc.html', 'h'], ['new', 'LoginNoPlant.dc.html', 'h']]
LEVEL = {b: 'm' for b in ('MHome', 'MPlants', 'MPlantOffline', 'MAlarms', 'MAlarmsLoading', 'MAlarmsNone', 'MYou')}
AWAY = """<div class="body lst"><div class="fbar"><span class="qs">{{pl.cnt}}</span><span class="sp"></span><span class="in" style="width:200px">""" + IC('search') + """<input class="grow" type="search" placeholder="Search" aria-label="Search" value="{{pl.q}}" onChange="{{pl.qf}}"></span></div><sc-if value="{{pl.some}}" hint-placeholder-val="{{ false }}"><div class="list"><div class="lh" style="{{pl.g}}"><sc-for list="{{pl.hd}}" as="ph" hint-placeholder-count="0"><span>{{ph.l}}</span></sc-for></div><sc-for list="{{pl.r}}" as="pr" hint-placeholder-count="0"><div class="lr" style="{{pl.g}}"><sc-for list="{{pr.cells}}" as="pc" hint-placeholder-count="0"><span class="c"><sc-if value="{{pc.bd}}" hint-placeholder-val="{{ false }}"><span class="bd {{pc.c}}">{{pc.x}}</span></sc-if><sc-if value="{{pc.tx}}" hint-placeholder-val="{{ true }}"><span class="{{pc.hd}}">{{pc.x}}</span></sc-if></span></sc-for></div></sc-for></div></sc-if><sc-if value="{{pl.nil}}" hint-placeholder-val="{{ false }}"><div class="empty"><span class="eic">""" + IC('check', 'i s6') + """</span><span class="et">Nothing here for {{pl.n}}</span><span class="es">Records show up as the plant sends them.</span></div></sc-if><sc-if value="{{pl.none}}" hint-placeholder-val="{{ false }}"><div class="empty"><span class="eic">""" + IC('search', 'i s6') + """</span><span class="et">No matches</span><span class="ea"><button type="button" class="btn" onClick="{{pl.qc}}">Clear search</button></span></div></sc-if></div>"""
def plant_scope(root, board):
    sd = root.find(lambda x: x.has('side') and x.a.get('aria-label') == 'Plant')
    if sd is None: return {}
    sw = sd.find(lambda x: x.a.get('aria-label') == 'Switch plant'); bn = sw.kids()[0].t(); name = sw.kids()[1].t(); out = {}; links = sd.all(lambda x: x.tag == 'a' and x.has('si'))
    for a in links: a.a['onClick'] = '{{pl.keep}}'
    if bn != 'K1': return {'me': bn}
    if board not in away.BOARDS: return {'me': 'K1'}
    c = {}
    pc = sd.find(lambda x: x.has('pchip'))
    for q in (sw, pc): q.kids()[0].c = ['{{pl.b}}']; q.kids()[1].c = ['{{pl.n}}']
    for a in links:
        l = a.find(lambda x: x.has('lbl')).t(); q = a.find(lambda x: x.has('cnt')); kk = {'Alarms': 'a', 'Interlock trips': 't', 'Quality holds': 'h', 'Downtime': 'd'}.get(l)
        if l == 'Plant': a.a['href'] = '{{pl.h}}'
        if l == 'Layouts': a.a['href'] = '{{pl.l}}'
        if kk:
            c[kk] = q.t() if q else ''
            if q: q.c = ['{{pl.c.%s}}' % kk]
    m = root.find(lambda x: x.has('main')); hd = m.find(lambda x: x.has('ph')); cr = hd.find(lambda x: x.has('crumb'))
    for a in cr.all(lambda x: x.tag == 'a' and x.t() == 'Koyo 1'): a.a['href'] = '{{pl.h}}'; a.c = ['{{pl.n}}']
    H = lambda: N('sc-if', {'value': '{{pl.home}}', 'hint-placeholder-val': '{{ true }}'}); aw = N('sc-if', {'value': '{{pl.away}}', 'hint-placeholder-val': '{{ false }}'})
    if board == 'Settings':
        cu = cr.find(lambda x: x.has('cr')) or cr.kids()[-1]; cu.wrap(H()); cr.add(N('sc-if', dict(aw.a), [N('span', {'class': 'cur'}, ['Plant settings'])]))
        for x in [x for x in root.walk() if x.tag == 'sc-if' and 'open_dlg' in (x.a.get('value') or '')]: x.wrap(H())
    ac = hd.find(lambda x: x.has('acts'))
    if ac: ac.wrap(H())
    for x in [x for x in m.kids() if x is not hd]: x.wrap(H())
    [aw.add(x) for x in parse(AWAY).c]; m.add(aw)
    return dict(ph=dict(b='K1', n='Koyo 1', h='Main.dc.html', l='LayoutEditor.dc.html', c=c), pl=away.pack(board))

FILL = {'oklch(0.925 0.039 243.489)': 'var(--surface-blue-3)', 'oklch(0.913 0 0)': 'var(--surface-gray-4)', 'oklch(0.917 0.063 91.484)': 'var(--surface-amber-4)', 'oklch(0.723 0.152 71.82)': 'var(--surface-amber-6)',
        'oklch(0.556 0.198 26.552)': 'var(--surface-red-7)', 'oklch(0.55 0.15 300)': 'var(--ink-violet-7)', 'oklch(0.55 0.16 252)': 'var(--ink-blue-8)', 'oklch(0.6 0.14 60)': 'var(--ink-amber-8)', 'oklch(0.21 0 0)': 'var(--ink-gray-9)', 'var(--ink-red-6, #e5484d)': 'var(--ink-red-7)'}
TX = {'gray-4': 'gray-6', 'gray-5': 'gray-6', 'red-6': 'red-7', 'amber-5': 'amber-8', 'amber-6': 'amber-8', 'amber-7': 'amber-8', 'blue-6': 'blue-8', 'blue-7': 'blue-8', 'green-5': 'green-8', 'green-6': 'green-8'}
SW = r'style="width:18px;height:18px;border-radius:4px;background:'
def finish(h):
    """Library rules that hold on every screen: colours come from tokens, drawing text reads at 12 px and 4.5 to 1, dialogs are named and modal."""
    keep = re.compile(re.escape(SW) + r'[^"]*"'); held = []
    h = keep.sub(lambda m: held.append(m[0]) or f'\x00{len(held) - 1}\x00', h)
    for a, b in FILL.items(): h = h.replace(a, b)
    def tx(m):
        t = m[0]; t = re.sub(r'var\(--ink-(\w+-\d)\)', lambda n: f'var(--ink-{TX.get(n[1], n[1])})', t); return re.sub(r'fill="(#fff|white|var\(--surface-base\))"', 'fill="var(--ink-base)"', t)
    h = re.sub(r'<text\b[^>]*>', tx, h); h = re.sub(r'(fill|stroke)="(#fff|white)"', r'\1="var(--surface-base)"', h)
    def sv(m):
        t = m[0]; big = 'width="100%"' in t[:400] or 'width: 100%' in t[:400]; w = float(re.match(r'<svg viewBox="0 0 (\d+)', t)[1])
        if not big or w not in (960, 950, 860): return t
        if 'class="{{ly.cls}}"' in t[:900]: return t
        return re.sub(r'(<(?:text|g)\b[^>]*font-size=")(\d+)(")', lambda n: n[1] + ({'12': '14', '13': '14'} if w != 860 else {'12': '12.5'}).get(n[2], n[2]) + n[3], t) if 'aria-label="Plan attainment' not in t[:300] and 'from 00:46' not in t[:300] else t
    h = re.sub(r'<svg viewBox="0 0 \d+ \d+"[^>]*>.*?</svg>(?!\s*</symbol)', sv, h, flags=re.S)
    def dl(m):
        t = m[0]
        if 'aria-modal' not in t: t = t.replace('role="dialog"', 'role="dialog" aria-modal="true"')
        if 'aria-label' not in t:
            n = re.search(r'<h[12][^>]*>([^<{]+)<', h[m.end():m.end() + 2500]); t = t.replace('role="dialog"', f'role="dialog" aria-label="{n[1].strip() if n else "Dialog"}"')
        return t.replace('role="dialog"', 'role="alertdialog"') if 'aria-label="Still there' in t else t
    h = re.sub(r'<div class="dialog[^>]*>', dl, h)
    return re.sub(r'\x00(\d+)\x00', lambda m: held[int(m[1])].replace('font-size:9px;font-weight:700', 'font-size:10px;font-weight:600'), h)
def wire(board):
    h = open(SRC + board + '.dc.html').read(); a = h.index('</helmet>') + 9; b = h.rindex('</x-dc>'); root = parse(h[a:b]); k = Kit(board, root); k.run()
    pl = plant_scope(root, board)
    ff = [x for x in root.walk() if x.has('ff')]
    for x in ff: x.a['data-theme'] = '{{ui.theme}}'
    for x in root.all(lambda x: x.has('side')): k.cls(x, 'ui.mini')
    top = [x for x in root.c if isinstance(x, N)]; assert len(top) == 1 or board, board
    size = json.loads(re.search(r"data-props='(.*?)'", h)[1].replace('&#39;', "'")); pv = size.get('$preview', {}); w = [pv.get('width', 1440), pv.get('height', 900)]
    lv = root.find(lambda x: 'data-lv' in x.a); co = root.find(lambda x: x.has('side') and x.a.get('aria-label') == 'Company') is not None; psd = root.find(lambda x: x.has('side') and x.a.get('aria-label') == 'Plant') is not None
    lvl = 'm' if co else LEVEL.get(board, 'h')
    if lv is not None: lvl = lv.a['data-lv']; lv.drop()
    if co or psd: size['who'] = {"editor": "enum", "options": ["As you came"] + (['Operations manager', 'Operations executive'] if co else ['Plant head', 'Shift supervisor', 'Operations manager', 'Operations executive']), "default": "As you came", "section": "Signed in as"}
    cl = 'kroot phone' if w[0] < 600 else 'kroot kio' if board.startswith('Kiosk') and w[0] < 1300 else 'kroot'; body = f'<div class="{cl} {{{{ui.ro}}}}" data-theme="{{{{ui.theme}}}}" onKeyDown="{{{{ui.key}}}}" onClick="{{{{ui.went}}}}">' + finish(inner(root)).strip() + CHROME + '</div>'
    size.setdefault('theme', {"editor": "enum", "options": ["Saved", "Light", "Dark"], "default": "Saved", "section": "Look"})
    ov = re.search(r'open_(\w+): !s\.closed_', h)
    K = dict(d=k.d, n=k.n, at=k.at, dlg=k.dlg, w=w, lv=lvl, ppl=PPL, head=HEAD); 
    if co: K['co'] = 1
    if board.startswith('Login'): K['login'] = LOGIN
    if k.open: K['open'] = k.open
    K.update(pl)
    if k.ly: K['ly'] = k.ly
    if ov: K['ov'] = ov[1]
    s = h[b:]; s = re.sub(r"data-props='.*?'", lambda m: "data-props='" + json.dumps(size).replace("'", '&#39;') + "'", s, count=1)
    js = 'const KIT = ' + json.dumps(K, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';\n'
    s = s.replace('class Component extends DCLogic {', js + 'class Component extends DCLogic {\n' + JS + (LYJS if k.ly else ''), 1).replace('}, this.ffBaseVals()); }', '}, this.ffBaseVals(), this.kit()); }', 1)
    assert 'this.kit()' in s, board
    s = s.replace("? red : 'var(--ink-gray-5)', rate:", "? 'var(--ink-red-7)' : 'var(--ink-gray-6)', rate:").replace('leadInk: amber', "leadInk: 'var(--ink-amber-8)'").replace('leadInk: red', "leadInk: 'var(--ink-red-7)'").replace("pbText: '#fff'", "pbText: 'var(--ink-base)'")
    head = h[:a].replace('</style>\n</helmet>', CSS + '</style>\n</helmet>', 1); assert CSS in head
    os.makedirs(OUT, exist_ok=True); open(OUT + board + '.dc.html', 'w').write(head + '\n' + body + '\n' + s)
if __name__ == '__main__':
    ns = sys.argv[1:] or sorted(names()); bad = 0
    for n in ns:
        try: wire(n)
        except Exception as e: bad += 1; import traceback; print('ERR', n, repr(e)[:200]); (traceback.print_exc() if len(ns) < 6 else None)
    print(len(ns) - bad, 'wired', bad, 'failed')
    for k, v in WARN.items(): print(k, len(v), sorted({(x[1], x[0]) if len(x) < 3 else (x[1], x[2], x[0]) for x in v})[:60])
