"""A small case-preserving HTML tree for the canvas templates (attribute names like onClick must keep their case)."""
import re
VOID = {'input', 'br', 'img', 'hr', 'link', 'meta', 'source', 'wbr', 'col'}
TAG = re.compile(r'<(/?)([a-zA-Z][\w-]*)((?:\s+[^\s=>/"\']+(?:\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>"\']+))?)*)\s*(/?)>|<!--.*?-->', re.S)
ATT = re.compile(r'([^\s=>/"\']+)(?:\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s>"\']+)))?', re.S)
class N:
    __slots__ = ('tag', 'a', 'c', 'p', 'sc')
    def __init__(s, tag, a=None, c=None): s.tag, s.a, s.c, s.p, s.sc = tag, a or {}, [], None, False; [s.add(x) for x in c or []]
    def add(s, x, i=None):
        if isinstance(x, N): x.p = s
        s.c.insert(len(s.c) if i is None else i, x); return x
    def cls(s): return [c for c in re.sub(r'\{\{[^}]*\}\}', '', s.a.get('class', '')).split()]
    def has(s, c): return c in s.cls()
    def walk(s):
        yield s
        for x in list(s.c):
            if isinstance(x, N): yield from x.walk()
    def text(s):
        if s.tag in ('style', 'script'): return ''
        return ''.join(x if isinstance(x, str) else x.text() for x in s.c)
    def t(s): return re.sub(r'\s+', ' ', s.text()).strip()
    def kids(s): return [x for x in s.c if isinstance(x, N)]
    def up(s):
        x = s.p
        while x is not None: yield x; x = x.p
    def inside(s, f): return next((u for u in s.up() if f(u)), None)
    def idx(s): return next(i for i, x in enumerate(s.p.c) if x is s)
    def swap(s, new): i = s.idx(); p = s.p; p.c[i] = new; new.p = p; return new
    def drop(s): s.p.c.pop(s.idx())
    def wrap(s, w): i = s.idx(); p = s.p; w.add(s); p.c[i] = w; w.p = p; return w
    def find(s, f): return next((x for x in s.walk() if f(x)), None)
    def all(s, f): return [x for x in s.walk() if f(x)]
    def html(s):
        a = ''.join(f' {k}' if v is None else f' {k}="{v}"' for k, v in s.a.items())
        if s.tag in VOID: return f'<{s.tag}{a}>'
        if s.sc and not s.c: return f'<{s.tag}{a}/>'
        return f'<{s.tag}{a}>' + ''.join(x if isinstance(x, str) else x.html() for x in s.c) + f'</{s.tag}>'
def parse(h):
    root = cur = N('#root'); i = 0
    for m in TAG.finditer(h):
        if m.start() > i: cur.c.append(h[i:m.start()])
        i = m.end()
        if m[0].startswith('<!--'): continue
        close, tag, at, sc = m[1], m[2], m[3], m[4]
        if close:
            assert cur.tag == tag, f'expected </{cur.tag}> got </{tag}> near {h[max(0,m.start()-200):m.end()]}'
            cur = cur.p; continue
        n = N(tag, {k: (b if b or '""' in ATT.sub('', '') else (c or d) if (b or c or d) else ('' if '=' in at and re.search(re.escape(k) + r'\s*=\s*(""|\'\')', at) else None)) for k, b, c, d in ATT.findall(at)})
        cur.add(n)
        if sc: n.sc = True
        elif tag not in VOID: cur = n
    if i < len(h): cur.c.append(h[i:])
    assert cur is root, f'unclosed <{cur.tag} {cur.a}>'
    return root
def inner(root): return ''.join(x if isinstance(x, str) else x.html() for x in root.c)
