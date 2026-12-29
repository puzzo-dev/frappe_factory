"""Koyo 1's plant page: the shared plant page with template holes, so the Scenario tweak can show Run, Alert or Trip."""
import re
from plantpage import *
src = open(__file__.replace('s_main.py', 'main_src.html')).read()
i = src.index('<svg viewBox="0 0 960 630"'); svg = src[i:src.index('</svg>\n</div>', i) + 6]
TOK = {"'#fff'": "'var(--surface-base)'", '#fff': 'var(--surface-base)', 'oklch(0.439 0 0)': 'var(--ink-gray-6)', 'oklch(0.205 0 0)': 'var(--ink-gray-8)', 'oklch(0.683 0 0)': 'var(--ink-gray-4)', 'oklch(0.83 0 0)': 'var(--outline-gray-3)', 'oklch(0.586 0 0)': 'var(--ink-gray-5)', 'oklch(0.341 0 0)': 'var(--ink-gray-7)', 'oklch(0.168 0 0)': 'var(--ink-gray-9)',
       'oklch(0.556 0.198 26.552)': 'var(--surface-red-7)', 'oklch(0.723 0.152 71.82)': 'var(--surface-amber-6)', 'oklch(0.641 0.186 251.565)': 'var(--surface-blue-5)', 'oklch(0.57 0.119 158.092)': 'var(--surface-green-7)'}
def tok(s):
    for a, b in TOK.items(): s = s.replace(a, b)
    return s
svg = tok(svg)
from conn import conn
def _lines():
    c = lambda d, a, b, st='run', w='Water', **k: conn(d, a, b, 'pipe', st, w, **k)
    B, C = '{{s.cB}}', '{{s.cC}}'; X = [70 + 84 * i for i in range(10)]
    return ''.join([c('M50 110 H76', 'Borehole', 'T1'), c('M140 110 H170', 'T1', 'P-101'), c('M198 110 H220', 'P-101', 'MMF-101'), c('M254 110 H284', 'MMF-101', 'CF-102'), c('M318 110 H372', 'CF-102', 'CF-201'), c('M394 110 H414', 'CF-201', 'P-201'), c('M446 110 H476', 'P-201', 'RO-201'),
      c('M626 110 H802 V230', 'RO-201', 'T2'), c('M600 74 V36 H700', 'RO-201', 'Drain'), c('M770 300 H744', 'T2', 'P-301'), c('M716 300 H594', 'P-301', 'CF-301'), c('M572 300 H550', 'CF-301', 'UV-301'), c('M500 300 H414', 'UV-301', 'XV-301'),
      c('M394 300 H372', 'XV-301', 'T4', B), c('M308 320 H286', 'T4', 'P-401', B), c('M258 320 H230 V500 H70 V516 M230 500 H826 V516 ' + ' '.join(f'M{x} 500 V516' for x in X[1:8]), 'P-401', 'F1 – F10', B), c('M742 503 V516', 'P-401', 'F9', 'off'),
      c('M404 308 V392', 'XV-301', 'T5', C), c('M340 340 V422 H380', 'T4', 'T5', C), c('M444 440 H562', 'T5', 'P-501', C), c('M586 440 H604', 'P-501', 'IX-501', C), c('M630 437 H900 V8 H108 V56', 'IX-501', 'T1', C, 'Recovered water', ret=True)])
_a = svg.index('<g fill="none" stroke="var(--outline-gray-3)" stroke-width="4"'); _b = svg.index('</g>', svg.index('class="flow"')) + 4
svg = svg[:_a] + _lines() + svg[_b:]
js = tok(src[src.index('    const st = this.props.plantState'):src.index('  }\n}\n</script>')])
js = js.replace('runB: 1, runC: 0, dose: 1', "cB: 'run', cC: 'idle', dose: 1").replace('runB: 0, runC: 1, dose: 0.3', "cB: 'idle', cC: 'run', dose: 0.3"); assert 'runB' not in js
js = js.replace("ink: state === 'red' ? red : state === 'amber' ? amber : 'var(--ink-gray-9)',", "ink: state === 'red' ? 'var(--ink-red-7)' : state === 'amber' ? 'var(--ink-amber-8)' : 'var(--ink-gray-9)',")
js = js.replace("ink: warn ? amber :", "ink: warn ? 'var(--ink-amber-8)' :").replace('pbText: \'var(--surface-base)\'', "pbText: '#fff'")
# alarms: badge class, link, and whether somebody has acknowledged
js = re.sub(r"\{ prio: '(\d)', prioLabel: 'Priority \d', color: \w+, title: '([^']+)', meta: '([^']+)' \}", lambda m: "{ prio: 'P%s', c: '%s', title: '%s', meta: '%s', href: '%s', un: %s }" % (m[1], {'1': 'red', '2': 'amber', '3': 'gray'}[m[1]], {'AT-401 Lead trip': 'AT-401 lead trip', 'AT-401 Lead alert': 'AT-401 lead high', 'DP-102 Carbon filter ΔP high': 'DP-102 carbon filter ΔP high'}.get(m[2], m[2]), m[3], {'AT-401 Lead trip': 'Trip.dc.html', 'T4 failed verification': 'AlarmDetail.dc.html'}.get(m[2], 'Alarms.dc.html'), 'true' if m[2] in ('T4 failed verification', 'AT-401 Lead alert') else 'false'), js)
js = js.replace("return { s, fl, pins", "const note = { Alert: { t: 'AT-401 lead is over its alert limit', m: '5.6 µg/L against 5. Production continues. Take a grab sample within 15 min.' }, Trip: { t: 'Filling stopped by the lead interlock at 08:14', m: 'AT-401 reached 9.4 µg/L against a trip limit of 8. Incoming water is diverted to T5.' } }[st];\n    const tone = { Run: 'green', Alert: 'amber', Trip: 'red' }[st];\n    const done = (this.state || {}).acks || {};\n    alarms.forEach((a) => { a.un = a.un && !done[a.title]; a.ack = () => { this.setState((p) => ({ acks: Object.assign({}, p.acks, { [a.title]: 1 }) })); this.say(a.title + ' acknowledged', 'ok', () => this.setState((p) => ({ acks: Object.assign({}, p.acks, { [a.title]: 0 }), toast: null }))); }; });\n    return { note, isTrip: st === 'Trip', isAlert: st === 'Alert', tone, s, fl, pins")
strip_ = '<div class="strip" style="grid-template-columns:repeat(6,minmax(0,1fr))"><sc-for list="{{pins}}" as="p" hint-placeholder-count="6"><div class="stat"><span class="k">{{p.name}}</span><span class="v" style="color:{{p.ink}}">{{p.value}} <small>{{p.unit}}</small></span><span class="d">{{p.meta}}</span></div></sc-for></div>'
al = '<sc-for list="{{alarms}}" as="a" hint-placeholder-count="4"><div class="alr"><span class="bd {{a.c}}" style="min-width:26px;justify-content:center">{{a.prio}}</span><span class="c"><div class="t1"><a href="{{a.href}}">{{a.title}}</a></div><div class="m">{{a.meta}}</div></span><sc-if value="{{a.un}}" hint-placeholder-val="{{ false }}"><button type="button" class="btn xs" onClick="{{a.ack}}">Acknowledge</button></sc-if></div></sc-for>'
rw = '<sc-for list="{{runway}}" as="r" hint-placeholder-count="5"><div class="rwy"><span>{{r.name}}</span><span class="tab" style="color:{{r.ink}}">{{r.value}}</span><span class="bar"><i style="width:{{r.pct}};background:{{r.bar}}"></i></span></div></sc-for>'
note = ('<sc-if value="{{isTrip}}" hint-placeholder-val="{{ true }}">' + alert('red', 'octagon', '{{note.t}}', '{{note.m}}', go('Open trip', 'Trip.dc.html', None, 'solid')) + '</sc-if>'
        '<sc-if value="{{isAlert}}" hint-placeholder-val="{{ false }}">' + alert('amber', 'alert-t', '{{note.t}}', '{{note.m}}', go('Open alarm', 'Alarms.dc.html')) + '</sc-if>')
shift = strip(('Good output', '1,743 <small>bags</small>', '70% of plan to now'), ('Uptime', '75%', '45 min lost, 32 to the trip'), ('Run', 'RUN-0412', 'Pure water · 50 cl sachet', '', 'RunDetail.dc.html'), ('Shift', 'Morning', 'Musa A., until 14:00', '', 'Handover.dc.html'))
head = head_('Koyo 1', 'Main.dc.html', 'Treatment and filling', '@@', 'x', '<span class="dot g"></span>Live', 'LayoutEditor.dc.html', ['Treatment and filling|Main.dc.html', 'Utilities and power|LayoutUtilities.dc.html']).replace(bd('@@', 'x'), '<span class="bd {{tone}}">{{s.word}}</span>')
body = frame(note, strip_, '1 bag = 20 sachets', svg, shift, al, power('Off since 07:40', 'Running, 78 of 120 kW', '28%, 41 h left'), rw, '{{alarmCount}}')
kf = src[src.index('@keyframes ffrun') if '@keyframes ffrun' in src else 0:][:400] if '@keyframes ffrun' in src else ''
extra = ''.join(re.findall(r'(?:\.ffrun\{[^}]*\}|@keyframes ff(?:run|film|bag)\w*\{(?:[^{}]*\{[^}]*\})*\})', src))
props = {"plantState": {"editor": "enum", "options": ["Run", "Alert", "Trip"], "default": "Trip", "section": "Scenario"}, "$preview": {"width": 1440, "height": 900}}
if __name__ == '__main__':
    write('Main.dc.html', page('Koyo 1', shell('Main.dc.html', head, body), props, js, extra))
