"""Koyo 1 · Utilities · power layout: grid incomer, meter, ATS, generator and its day tank, distribution boards."""
import symbols as S
from ff import *
from s_layout import editor, place, P, T, bind, KOYO_LAYOUTS

from conn import conn
pipes = ''.join([
  conn('M70 96 H152', 'Grid', 'EM-1', 'power', 'off', 'Grid supply', 'Running while EM-1 reads a voltage.'), conn('M176 96 H390 V162 H372', 'EM-1', 'ATS-1', 'power', 'off', 'Grid supply', 'Running while EM-1 reads a voltage.'),
  conn('M104 308 H208', 'DT-1 · diesel', 'GEN-1', 'pipe', 'run', 'Diesel', 'Running while GEN-1 runs.'),
  conn('M234 300 H300 V162 H326', 'GEN-1', 'ATS-1', 'power', 'run', 'Generator supply'),
  conn('M350 206 V256 H620 V304 M420 256 V304 M520 256 V304', 'ATS-1', 'DB-RO · DB-FILL · DB-AUX', 'power', 'run', 'Plant supply', 'Running while ATS-1 has a live source.'),
])
syms = ''.join([
  place(S.grid_in(), 36, 72, 1.0, 'Grid', 'Off since 07:40'),
  place(S.meter(), 140, 72, 1.0, 'EM-1', '0 kW'),
  place(S.ats(True), 316, 140, 1.4, 'ATS-1', 'On generator'),
  place(S.tank_h(), 40, 274, 1.4, 'DT-1 · diesel', '28% · 560 L'),
  place(S.generator(), 196, 276, 1.0, 'GEN-1', '78 kW · running'),
  place(S.db(), 396, 296, 1.0, 'DB-RO', 'RO and pumps'), place(S.db(), 496, 296, 1.0, 'DB-FILL', 'Fillers F1 – F10'), place(S.db(), 596, 296, 1.0, 'DB-AUX', 'Lights, office, UV'),
  place(S.level(), 56, 210, 0.9, name='LT-901'), T(110, 238, 'LT-901', 12, 500, anchor='start'), T(110, 251, 'Diesel level', 12, 400, 'var(--ink-gray-5)', 'start'),
  T(380, 30, 'Utilities · power', 13, 600), T(380, 47, 'Filled lines are live, hollow lines are dead.', 12, 400, 'var(--ink-gray-5)'),
])
SEL = '''<g aria-label="Selected ATS-1">
<rect x="312" y="136" width="75" height="75" fill="none" stroke="var(--ink-blue-7)" stroke-width="1.25"/>
<g fill="var(--surface-base)" stroke="var(--ink-blue-7)" stroke-width="1.25"><rect x="308.5" y="132.5" width="7" height="7"/><rect x="383.5" y="132.5" width="7" height="7"/><rect x="308.5" y="207.5" width="7" height="7"/><rect x="383.5" y="207.5" width="7" height="7"/></g>
<rect x="402" y="132" width="84" height="20" rx="4" fill="var(--ink-blue-7)"/><text x="444" y="146" text-anchor="middle" font-size="12" font-weight="500" fill="#fff">ATS-1 · switch</text></g>'''
canvas_svg = f'<svg viewBox="0 0 800 440" width="100%" role="img" aria-label="Utilities layout: grid, ATS, generator and diesel tank" style="display:block">{pipes}{syms}{SEL}</svg>'
cats = [
  ('Power', [('Grid incomer', S.grid_in()), ('Energy meter', S.meter()), ('Breaker', S.breaker()), ('Changeover · ATS', S.ats()), ('Generator', S.generator()), ('Distribution board', S.db())]),
  ('Fuel', [('Day tank', S.tank_h()), ('Level', S.level()), ('Flow meter', S.flow())]),
]
editor('LayoutUtilities.dc.html', cats, canvas_svg, S.ats(True), 'ATS-1', 'Changeover switch · v1', 'ATS-1 · Changeover switch',
       [('on_generator', 'PLC-1 · DI 0.4 · ATS.GEN', 'bool', True, 'On'), ('grid_ok', 'EM-1 · voltage present', 'bool', True, 'Off'), ('gen_ok', 'DSE-7320 · breaker closed', 'bool', True, 'On')],
       'Utilities · power', 'Koyo 1', 'Main.dc.html', 'Draft · v2', 'Live: v1', 14,
       '<span style="color:var(--ink-green-7);display:flex">' + ic("check","i s35") + '</span><span style="color:var(--ink-gray-8)">No problems</span><span class="qs">Resources reads ATS-1</span>',
       {}, pos=('316', '140'), flow_v='', layouts=KOYO_LAYOUTS, feeds='<span class="chip" style="height:20px">DB-RO</span> <span class="chip" style="height:20px">DB-FILL</span> <span class="chip" style="height:20px">DB-AUX</span>')
