"""Plant screens for three other industries (rice, oil, poultry), drawn from the same symbol library and the same
plant-screen template as Koyo 1: proof that the app is not tied to water."""
from ff import *
import symbols as S
import symbols_ind as I

S_ = 1.25  # symbol scale on the mimic

def put(svg, x, y, label, value='', s=S_, warn=None):
    w = 48 * s
    lab = f'<text x="{x+w/2:.0f}" y="{y+w+14:.0f}" text-anchor="middle" font-size="12" font-weight="500" fill="var(--ink-gray-8)">{label}</text>'
    if value:
        col = 'var(--ink-amber-7)' if warn == 'amber' else ('var(--ink-red-7)' if warn == 'red' else 'var(--ink-gray-5)')
        lab += f'<text x="{x+w/2:.0f}" y="{y+w+27:.0f}" text-anchor="middle" font-size="12" fill="{col}">{value}</text>'
    mark = ''
    if warn in ('amber', 'red'):
        c = 'oklch(0.723 0.152 71.82)' if warn == 'amber' else 'oklch(0.556 0.198 26.552)'
        mark = f'<g transform="translate({x+w-4:.0f} {y-4:.0f})"><polygon points="7,0 14,7 7,14 0,7" fill="{c}"/><text x="7" y="10.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">{"3" if warn=="amber" else "2"}</text></g>'
    return f'<g class="sy" data-sy="{label}" data-st="{value}" data-p="{x},{y},{s}"><g transform="translate({x} {y}) scale({s})">{svg}</g>{lab}{mark}</g>'

from conn import conn, chain, row

from plantpage import plant_screen

# ------------------------------------------------------------------ Rice mill
y1, y2 = 30, 250
mid1, mid2 = y1 + 30, y2 + 30
rice = ''.join([
  row([20, 105, 190, 290], mid1, ['Intake pit', 'E-1', 'Pre-cleaner', 'Dryer D-1'], 'chute', carries='Paddy'),
  conn(f'M343 {mid1} H397 M443 {mid1} H477', 'Dryer D-1', 'S-1 · S-2', 'chute', carries='Dried paddy'),
  conn(f'M523 {mid1} H552', 'S-2', 'E-2', 'chute', carries='Dried paddy', by='Running while E-2 runs and the S-2 gate is open.'),
  row([545, 630, 730], mid1, ['E-2', 'Destoner', 'Husker H-1'], 'chute', carries='Clean paddy'),
  conn(f'M783 {y1+46} H815 V{y2-14} H770 V{y2+4}', 'Husker H-1', 'Aspirator', 'chute', carries='Brown rice and husk'),
  row([740, 640, 540, 440, 340, 240, 140], mid2, ['Aspirator', 'Separator', 'W-1', 'W-2', 'Grader', 'Color sorter', 'Bagger B-1'], 'chute', carries='Rice', rev=True),
  conn(f'M147 {mid2} H70', 'Bagger B-1', 'Store', 'belt', carries='50 kg bags'),
  conn(f'M793 {y2+14} H846', 'Aspirator', 'Boiler', 'duct', carries='Husk'),
  conn(f'M693 {y2+46} H716 V370 H848 V16 H760 V{y1+4}', 'Separator', 'Husker H-1', 'chute', carries='Unhusked paddy', ret=True),
  conn(f'M493 {y2+36} H514 V354 H549', 'W-2', 'Bran bin', 'duct', carries='Bran'), conn(f'M593 {y2+36} H612 V354 H575', 'W-1', 'Bran bin', 'duct', carries='Bran'),
  '<path d="M551 344 h22 l-4 18 h-14 z" fill="var(--surface-base)" stroke="var(--ink-gray-6)" stroke-width="1.5"/>',
])
rice += ''.join([
  put('<path d="M6 10 h36 l-10 22 h-16 z" fill="var(--surface-base)" stroke="var(--ink-gray-6)" stroke-width="1.5"/>', 20, y1, 'Intake pit', '6.2 t/h'),
  put(I.bucket_elevator(), 105, y1, 'E-1'),
  put(I.pre_cleaner(), 190, y1, 'Pre-cleaner'),
  put(I.dryer(), 290, y1, 'Dryer D-1', '13.8 % out'),
  put(I.silo(0.55), 390, y1, 'S-1', '55 %', s=1.25),
  put(I.silo(0.92), 470, y1, 'S-2', '92 %', s=1.25, warn='amber'),
  put(I.bucket_elevator(), 545, y1, 'E-2'),
  put(I.destoner(), 630, y1, 'Destoner'),
  put(I.husker(), 730, y1, 'Husker H-1', '92 A'),
  put(I.cyclone(), 740, y2, 'Aspirator', 'husk 1.3 t/h'),
  put(I.paddy_separator(), 640, y2, 'Separator', '8 % back'),
  put(I.whitener(), 540, y2, 'W-1', '74 % load'),
  put(I.whitener(), 440, y2, 'W-2', '96 % load', warn='amber'),
  put(I.grader(), 340, y2, 'Grader'),
  put(I.color_sorter(), 240, y2, 'Color sorter', 'reject 1.1 %'),
  put(I.bagger(), 140, y2, 'Bagger B-1', '50 kg · 7/min'),
  f'<text x="40" y="{mid2+4}" text-anchor="middle" font-size="12" fill="var(--ink-gray-6)">Bags →</text>',
  f'<text x="842" y="{y2+34}" text-anchor="end" font-size="12" fill="var(--ink-gray-6)">to boiler</text>',
  f'<text x="562" y="376" text-anchor="middle" font-size="12" fill="var(--ink-gray-6)">Bran bin</text>',
  f'<text x="760" y="384" text-anchor="middle" font-size="12" fill="var(--ink-gray-6)">unhusked paddy back to husker</text>',
])
rice_svg = f'<svg viewBox="0 0 860 400" width="100%" role="img" aria-label="Rice mill line: intake, cleaning, drying, silos, destoner, husker, separator, two whiteners, grader, color sorter, bagger. All running; whitener W-2 load high." style="display:block">{rice}</svg>'

write('RiceMill.dc.html', plant_screen(
  'Rice mill', 'RM', 'RiceMill.dc.html', 'Milling line',
  ('Running', 'green', 'var(--surface-green-2)', 'var(--outline-green-3)', 'All 16 machines running. Whitener W-2 is near full load; head rice yield is in band.'),
  [('Paddy intake', '6.2', 't/h', 'Plan 6.0', False), ('Head rice yield', '64.5', '%', 'Band 62–68', False), ('Broken', '7.8', '%', 'Alert above 10', False),
   ('Dryer outlet moisture', '13.8', '%', 'Band 13–14.5', False), ('W-2 motor load', '96', '%', 'Alert above 95', True), ('Husk to boiler', '1.3', 't/h', 'Fuel for D-1', False)],
  rice_svg, 'Rice mill v2 · 16 symbols from the rice milling pack',
  [('3', 'oklch(0.723 0.152 71.82)', 'W-2 load high', '96 % · since 07:58'), ('3', 'oklch(0.723 0.152 71.82)', 'Silo S-2 nearly full', '92 % · switch intake to S-1')],
  [('Paddy in silos', '9.5 h', '62%', False), ('50 kg bags', '1.8 days', '45%', False), ('Diesel', '33 h', '24%', True)],
  [('Milled rice this shift', '21.6 t', 'of 30 t planned'), ('Uptime this shift', '96%', '1 stop · 9 min'), ('Production run', 'RUN-0233', 'Parboiled long grain')], 'LayoutRice.dc.html'))

# ------------------------------------------------------------------ Oil mill
y1, y2 = 30, 250
mid1, mid2 = y1 + 30, y2 + 30
oil = ''.join([
  row([20, 100, 175, 255], mid1, ['Seed silo', 'E-1', 'Cleaner', 'Cooker'], 'chute', carries='Soybean seed'),
  conn(f'M308 {mid1-6} H330 V20 H380 V{y1+8}', 'Cooker', 'EX-1', 'chute', carries='Cooked meal'), conn(f'M384 20 H465 V{y1+8}', 'Cooker', 'EX-2', 'chute', carries='Cooked meal'),
  conn(f'M469 20 H550 V{y1+8}', 'Cooker', 'EX-3', 'chute', 'blk', carries='Cooked meal', by='The cooker runs, but EX-3 has tripped.'),
  conn(f'M403 {y1+26} H442 M488 {y1+26} H527 M573 {y1+26} H647', 'EX-1 · EX-2 · EX-3', 'Cake to store', 'belt', carries='Cake'),
  conn(f'M439 {y1+76} V150 H40 V{mid2+12} H80 M354 {y1+76} V150', 'EX-1 · EX-2', 'Crude oil', carries='Crude oil'),
  conn(f'M524 {y1+76} V150 H443', 'EX-3', 'Crude oil', 'pipe', 'off', carries='Crude oil', by='Running while EX-3 runs. It tripped at 07:41.'),
  row([70, 150, 240, 330, 420, 510, 600, 700], mid2 + 10, ['Crude oil', 'Filter press', 'Neutralizer', 'Bleacher', 'Heater', 'Deodorizer', 'Refined oil', 'Bottling'], carries='Oil'),
])
oil += ''.join([
  put(I.silo(0.7), 20, y1, 'Seed silo', '70 %'),
  put(I.bucket_elevator(), 100, y1, 'E-1'),
  put(I.pre_cleaner(), 175, y1, 'Cleaner'),
  put(I.cooker(), 255, y1, 'Cooker', '105 °C'),
  put(I.expeller(), 350, y1, 'EX-1', '31 A'),
  put(I.expeller(), 435, y1, 'EX-2', '30 A'),
  put(I.expeller(False, True), 520, y1, 'EX-3', 'tripped', warn='red'),
  put(I.screw_conveyor(), 640, y1, 'Cake to store', '1.9 t/h'),
  put(S.tank_v(0.45), 70, y2, 'Crude oil', '45 %'),
  put(I.filter_press(), 150, y2, 'Filter press'),
  put(I.reactor(), 240, y2, 'Neutralizer'),
  put(I.reactor(), 330, y2, 'Bleacher'),
  put(I.heat_exchanger(), 420, y2, 'Heater', '238 °C'),
  put(I.column(), 510, y2, 'Deodorizer', '240 °C · 3 mbar'),
  put(S.tank_v(0.62), 600, y2, 'Refined oil', '62 %'),
  put(I.bottle_filler(), 700, y2, 'Bottling', '1 L · 42/min'),
  f'<text x="200" y="142" text-anchor="middle" font-size="12" fill="var(--ink-gray-6)">crude oil to tank</text>',
])
oil_svg = f'<svg viewBox="0 0 860 400" width="100%" role="img" aria-label="Edible oil line: seed silo, elevator, cleaner, cooker, three expellers, crude oil tank, filter press, neutralizer, bleacher, heater, deodorizer, refined tank, bottling. Expeller EX-3 tripped on overload." style="display:block">{oil}</svg>'

write('OilMill.dc.html', plant_screen(
  'Oil mill', 'OM', 'OilMill.dc.html', 'Pressing and refining',
  ('Alert', 'amber', 'var(--surface-amber-2)', 'var(--outline-amber-3)', 'Expeller EX-3 tripped on motor overload at 07:41. EX-1 and EX-2 carry the line at 67 % of seed rate.'),
  [('Seed feed', '2.7', 't/h', 'Plan 4.1 with 3 expellers', True), ('Oil yield', '31.2', '%', 'Of seed weight', False), ('Cooker', '105', '°C', 'Band 100–110', False),
   ('Deodorizer', '240', '°C', '3 mbar vacuum', False), ('Refined FFA', '0.05', '%', 'Spec under 0.1', False), ('Refined oil tank', '62', '%', '18.6 of 30 t', False)],
  oil_svg, 'Oil mill v1 · 16 symbols from the edible oil pack',
  [('2', 'oklch(0.556 0.198 26.552)', 'EX-3 overload trip', '48 A against 40 A · 07:41'), ('3', 'oklch(0.723 0.152 71.82)', 'Seed feed below plan', '2.7 of 4.1 t/h · since 07:42')],
  [('Seed in silo', '1.9 days', '70%', False), ('Bleaching earth', '26 h', '30%', True), ('1 L bottles', '3.2 days', '64%', False)],
  [('Oil this shift', '6.1 t', 'of 8.4 t planned'), ('Uptime this shift', '88%', 'EX-3 down 1 h 05 min'), ('Production run', 'RUN-0118', 'Refined soybean oil')], 'LayoutOil.dc.html'))

# ------------------------------------------------------------------ Poultry farm (layers)
HX = [20, 230, 440, 650]; HY, HW, HH = 136, 190, 116
houses = [('H1', '5,000 birds', '24.6 °C', 'RH 62 % · NH₃ 8 ppm', 'Lay 91 %', 'ok'),
          ('H2', '5,000 birds', '25.1 °C', 'RH 64 % · NH₃ 9 ppm', 'Lay 89 %', 'ok'),
          ('H3', '4,960 birds', '31.8 °C', 'RH 71 % · NH₃ 14 ppm', 'Lay 84 %', 'hot'),
          ('H4', 'Empty', 'Cleaning', 'Flock out 14 Nov', 'Next flock 1 Dec', 'off')]
def house(x, tag, birds, temp, env, lay, st):
    run = st != 'off'
    edge = 'var(--ink-amber-7)' if st == 'hot' else 'var(--ink-gray-6)'
    tcol = 'var(--ink-amber-7)' if st == 'hot' else ('var(--ink-gray-5)' if st == 'off' else 'var(--ink-gray-9)')
    o = f'<rect x="{x}" y="{HY}" width="{HW}" height="{HH}" rx="6" fill="var(--surface-base)" stroke="{edge}" stroke-width="{2 if st=="hot" else 1.5}"/>'
    o += f'<text x="{x+10}" y="{HY+18}" font-size="12" font-weight="600" fill="var(--ink-gray-9)">{tag}</text><text x="{x+32}" y="{HY+18}" font-size="12" fill="var(--ink-gray-6)">{birds}</text>'
    o += f'<text x="{x+HW-10}" y="{HY+18}" text-anchor="end" font-size="12" font-weight="600" fill="{tcol}">{temp}</text>'
    o += f'<g transform="translate({x+4} {HY+30}) scale(0.9)">{I.cooling_pad(run and st=="hot")}</g>'
    o += f'<g transform="translate({x+48} {HY+22}) scale(1.9 0.8)">{I.feeder_line(run)}</g>'
    o += f'<g transform="translate({x+48} {HY+52}) scale(1.9 0.8)">{I.drinker_line(run)}</g>'
    o += f'<g transform="translate({x+HW-26} {HY+28}) scale(0.48)">{I.exhaust_fan(run)}</g><g transform="translate({x+HW-26} {HY+54}) scale(0.48)">{I.exhaust_fan(run and st=="hot")}</g>'
    o += f'<text x="{x+10}" y="{HY+HH-22}" font-size="12" fill="var(--ink-gray-6)">{env}</text><text x="{x+10}" y="{HY+HH-8}" font-size="12" fill="var(--ink-gray-6)">{lay}</text>'
    fans = '6 fans · pad on' if st == 'hot' else ('fans off' if st == 'off' else '2 of 6 fans')
    o += f'<text x="{x+HW-10}" y="{HY+HH-8}" text-anchor="end" font-size="12" fill="{"var(--ink-amber-8)" if st=="hot" else "var(--ink-gray-5)"}">{fans}</text>'
    if st == 'hot':
        o += f'<g transform="translate({x+HW-8} {HY-8})"><polygon points="7,0 14,7 7,14 0,7" fill="oklch(0.723 0.152 71.82)"/><text x="7" y="10.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">2</text></g>'
    return f'<g class="sy" data-sy="{tag}" data-st="Layer house" data-p="{x},{HY},1" data-b="{HW},{HH}">{o}</g>'
poul = ''.join([
  row([20, 85, 165, 245], 50, ['Maize silo', 'E-1', 'Hammer mill', 'Mixer'], 'chute', carries='Maize', w=55), conn('M293 50 H340', 'Mixer', 'Feed bin FB-1', 'chute', carries='Feed'),
  conn(f'M378 42 H410 V112 H115 V{HY} M410 112 H535 V{HY} M325 112 V{HY}', 'Feed bin FB-1', 'H1 – H3', 'chute', carries='Feed', by='Running while the feed auger runs.'),
  conn(f'M539 112 H745 V{HY}', 'Feed bin FB-1', 'H4', 'chute', 'off', carries='Feed', by='H4 is empty, so its slide gate is closed.'),
  row([490, 575, 655], 50, ['Water T1', 'Medicator', 'P-1'], carries='Water', w=55, by={'Water T1': 'Running while P-1 runs.', 'Medicator': 'Running while P-1 runs.'}),
  conn(f'M703 50 H780 V125 H140 V{HY} M350 125 V{HY} M560 125 V{HY}', 'P-1', 'H1 – H3', carries='Water', by='Running while P-1 runs.'),
  conn(f'M115 {HY+HH} V312 H567 M325 {HY+HH} V312 M535 {HY+HH} V312', 'H1 – H3', 'Egg grader', 'belt', carries='Eggs', by='Running while the egg belt runs.'),
  conn('M613 312 H657', 'Egg grader', 'Packer', 'belt', carries='Eggs'), conn('M703 312 H747', 'Packer', 'Cold room', 'belt', carries='Trays of 30'),
])
poul += ''.join(house(x, *h) for x, h in zip(HX, houses))
poul += ''.join([
  put(I.silo(0.42), 20, 20, 'Maize silo', '42 %', s=1.15),
  put(I.bucket_elevator(), 85, 20, 'E-1', s=1.15),
  put(I.hammer_mill(), 165, 20, 'Hammer mill', '1.8 t/h', s=1.15),
  put(I.ribbon_mixer(), 245, 20, 'Mixer', 'batch 4 of 6', s=1.15),
  put(I.silo(0.18), 330, 14, 'Feed bin FB-1', '18 %', s=1.15, warn='amber'),
  put(S.tank_v(0.66), 490, 20, 'Water T1', '66 %', s=1.15),
  put(S.dosing(), 575, 20, 'Medicator', 'vitamins', s=1.15),
  put(S.pump(True), 655, 20, 'P-1', '3.1 m³/h', s=1.15),
  put(I.egg_grader(), 560, 282, 'Egg grader', '3,240 eggs/h', s=1.25),
  put(I.egg_packer(), 650, 282, 'Packer', 'trays of 30', s=1.25),
  put(I.cold_room(), 740, 282, 'Cold room', '12 °C', s=1.25),
  f'<text x="792" y="116" text-anchor="start" font-size="12" fill="var(--ink-gray-6)">feed</text>',
  f'<text x="792" y="130" text-anchor="start" font-size="12" fill="var(--ink-gray-6)">water</text>',
  f'<text x="430" y="302" text-anchor="middle" font-size="12" fill="var(--ink-gray-6)">egg belts to the cross conveyor</text>',
])
poultry_svg = f'<svg viewBox="0 0 860 390" width="100%" role="img" aria-label="Layer farm: maize silo, elevator, hammer mill, mixer and feed bin feed four layer houses by auger; water tank, medicator and pump feed the drinker lines; egg belts run to the grader, packer and cold room. House H3 is hot at 31.8 °C; H4 is empty for cleaning." style="display:block">{poul}</svg>'

write('PoultryFarm.dc.html', plant_screen(
  'Poultry farm', 'PF', 'PoultryFarm.dc.html', 'Layer houses and egg room',
  ('Alert', 'amber', 'var(--surface-amber-2)', 'var(--outline-amber-3)', 'House H3 is at 31.8 °C with all 6 tunnel fans and the cooling pad on. Heat stress cuts lay rate: check the pad pump and drinker flow.'),
  [('Eggs so far today', '9,870', 'eggs', '329 trays of 30', False), ('Lay rate', '88.4', '%', '14,960 birds in lay', False), ('H3 temperature', '31.8', '°C', 'Alert above 30', True),
   ('H3 ammonia', '14', 'ppm', 'Alert above 25', False), ('Feed per bird', '112', 'g/day', 'Band 105–120', False), ('Water per bird', '228', 'ml/day', 'About 2× feed', False)],
  poultry_svg, 'Layer farm v1 · 22 symbols from the poultry pack',
  [('2', 'oklch(0.723 0.152 71.82)', 'H3 temperature high', '31.8 °C · alert at 30 · since 08:05'), ('3', 'oklch(0.723 0.152 71.82)', 'Feed bin FB-1 low', '18 % · mixer batch 4 of 6 running')],
  [('Feed in bin', '7 h', '18%', True), ('Maize in silo', '4.2 days', '42%', False), ('Egg trays', '2.5 days', '50%', False), ('Diesel', '52 h', '48%', False)],
  [('Eggs this shift', '9,870', '329 trays of 30'), ('Mortality today', '3 birds', '0.02 % of the flock'), ('Feed used today', '1.1 t', 'of 1.7 t planned')], 'LayoutPoultry.dc.html', {'Quality holds': '1'}))

# ------------------------------------------------------------------ Plant B (bottled water, data through ThingsBoard)
LBL = '<rect x="8" y="10" width="32" height="28" rx="3" fill="var(--surface-base)" stroke="var(--ink-gray-6)" stroke-width="1.5"/><rect x="14" y="17" width="20" height="14" rx="1" fill="var(--ink-gray-6)"/><text x="24" y="27" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">LBL</text>'
pb = ''.join([
  row([20, 100, 180, 260, 340, 420, 520, 600, 680], 60, ['T1 · raw', 'P-101', 'MMF-101', 'CF-201', 'HP pump', 'RO-1', 'T2 · permeate', 'UV-301', 'P-301'], carries='Water', by={'T1 · raw': 'Running while P-101 runs.', 'T2 · permeate': 'Running while P-301 runs.', 'CF-201': 'Running while the HP pump runs.'}),
  conn('M733 60 H800 V280 H753', 'P-301', 'Rinse · fill · cap', carries='Treated water'),
  row([700, 600, 500, 400], 280, ['Rinse · fill · cap', 'Conveyor', 'Labeller', 'Shrink wrapper'], 'belt', carries='Bottles', rev=True), conn('M407 280 H342', 'Shrink wrapper', 'Store', 'belt', carries='Packs of 12'),
  conn('M473 72 H492 V150 H555', 'RO-1', 'Drain', carries='Concentrate'),
])
pb += ''.join([
  put(S.tank_v(0.71), 20, 30, 'T1 · raw', '71 %'),
  put(S.pump(True), 100, 30, 'P-101', '6.2 m³/h'),
  put(S.mmf(), 180, 30, 'MMF-101', 'ΔP 0.4 bar'),
  put(S.cart(), 260, 30, 'CF-201', '5 µm'),
  put(S.pump(True), 340, 30, 'HP pump', '13.1 bar'),
  put(S.ro(), 420, 30, 'RO-1', '96.1 %', warn='amber'),
  put(S.tank_v(0.58), 520, 30, 'T2 · permeate', '58 %'),
  put(S.uv(), 600, 30, 'UV-301', '94 %'),
  put(S.pump(True), 680, 30, 'P-301', '3.0 m³/h'),
  put(I.bottle_filler(), 700, 250, 'Rinse · fill · cap', '2,950 /h'),
  put(I.conveyor(), 600, 250, 'Conveyor'),
  put(LBL, 500, 250, 'Labeller', '99.6 % good'),
  put(I.bagger(), 400, 250, 'Shrink wrapper', 'packs of 12'),
  f'<text x="334" y="284" text-anchor="end" font-size="12" fill="var(--ink-gray-6)">Packs of 12 → store</text>',
  f'<text x="562" y="154" text-anchor="start" font-size="12" fill="var(--ink-gray-6)">concentrate to drain · recovery 58 %</text>',
])
pb_svg = f'<svg viewBox="0 0 860 400" width="100%" role="img" aria-label="Bottled water line: raw tank, feed pump, media filter, cartridge filter, high-pressure pump, RO, permeate tank, UV, transfer pump, rinse-fill-cap monoblock, conveyor, labeller and shrink wrapper. RO salt rejection is low." style="display:block">{pb}</svg>'

write('PlantB.dc.html', plant_screen(
  'Plant B', 'PB', 'PlantB.dc.html', 'Treatment and bottling',
  ('Alert', 'amber', 'var(--surface-amber-2)', 'var(--outline-amber-3)', 'RO-1 salt rejection is 96.1 %, under the 97 % alert. Permeate is still in spec, so bottling continues. Plan a membrane clean (MNT-0080, 2 days overdue).'),
  [('Bottles today', '14,200', 'bottles', '1,183 packs of 12 + 4 · 75 cl', False), ('RO salt rejection', '96.1', '%', 'Alert under 97', True), ('Permeate conductivity', '14', 'µS/cm', 'Spec under 20', False),
   ('Turbidity', '0.12', 'NTU', 'Trip at 1', False), ('Filler rate', '2,950', '/h', 'Rated 3,000', False), ('Treated water T2', '58', '%', '5.8 of 10 m³', False)],
  pb_svg, 'Bottling v4 · data through ThingsBoard, 5 s',
  [('3', 'oklch(0.723 0.152 71.82)', 'RO salt rejection low', '96.1 % · alert under 97 · since 06:55')],
  [('Preforms and caps', '2.1 days', '52%', False), ('Labels', '3.4 days', '68%', False), ('Shrink film', '19 h', '22%', True), ('Diesel', '61 h', '55%', False)],
  [('Bottles this shift', '9,860', '821 packs of 12 + 8'), ('Uptime this shift', '94%', '1 stop · power dip 7 min'), ('Production run', 'RUN-0790', 'Bottled water 75 cl')], 'LayoutPlantB.dc.html', live='<span class="dot g"></span>Live · 5 s via ThingsBoard', foot='<span class="dot g"></span>ThingsBoard · synced 5 s ago'))

# ------------------------------------------------------------------ Plant D (sachet water, edge offline since 05:34)
OFFL = 'The edge box is offline, so its state is not known.'
pd = ''.join([
  row([20, 100, 180, 260, 340], 60, ['T1 · raw', 'P-101', 'MMF-101', 'CF-201', 'RO-1'], st='nod', carries='Water', by={n: OFFL for n in ('T1 · raw', 'P-101', 'MMF-101', 'CF-201')}),
  conn('M393 60 H527', 'RO-1', 'UV-301', 'pipe', 'nod', 'Water', OFFL), conn('M573 60 H607', 'UV-301', 'T2 · permeate', 'pipe', 'nod', 'Water', OFFL),
  conn('M653 60 H700 V230 H95 V258 ' + ' '.join(f'M{95+i*110} 230 V258' for i in range(1, 6)), 'T2 · permeate', 'F1 – F6', 'pipe', 'nod', 'Treated water', OFFL),
])
pd += ''.join([
  put(S.tank_v(0.62), 20, 30, 'T1 · raw', '62 % at 05:34'),
  put(S.pump(False), 100, 30, 'P-101', '—'),
  put(S.mmf(), 180, 30, 'MMF-101', '—'),
  put(S.cart(), 260, 30, 'CF-201', '—'),
  put(S.ro(), 340, 30, 'RO-1', '—'),
  put(S.analyser(), 440, 30, 'AT-401 lead', '1.4 µg/L at 05:34'),
  put(S.uv(), 520, 30, 'UV-301', '—'),
  put(S.tank_v(0.48), 600, 30, 'T2 · permeate', '48 % at 05:34'),
] + [put(S.filler(False), 65 + i*110, 250, f'F{i+1}', 'no data') for i in range(6)])
pd_svg = (f'<div style="position:relative"><svg viewBox="0 0 860 400" width="100%" role="img" aria-label="Sachet water line at Plant D, drawn with its last values from 05:34: raw tank, pump, media and cartridge filters, RO, lead analyser, UV, permeate tank and six fillers. No live data." style="display:block" class="dim">{pd}</svg>'
          f'<div style="position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 18px;border-radius:12px;background:var(--surface-elevation-2);box-shadow:var(--shadow-2xl);text-align:center">'
          f'<span style="font-weight:600;color:var(--ink-gray-9)">No live data since 05:34</span><span class="qs" style="max-width:320px;line-height:1.5">Plant D runs on its own box, so screens and kiosks there keep working. Seen from outside, nothing has arrived since 05:34; the gap fills in when the link returns.</span>'
          f'<span style="display:flex;gap:8px;margin-top:4px"><a href="Devices.dc.html" class="btn">{ic("cpu")}Edge health</a><a href="AssetFlow.dc.html" class="btn ghost">Process flow</a></span></div></div>')

write('PlantD.dc.html', plant_screen(
  'Plant D', 'PD', 'PlantD.dc.html', 'Treatment and filling',
  ('Offline', 'gray', 'var(--surface-gray-1)', 'var(--outline-gray-2)', 'No news for 3 h 12 min. Last heard at 05:34 over Starlink; the 4G backup shows no signal either. The site supervisor was told on WhatsApp at 05:44.'),
  [('Lead · AT-401', '1.4', 'µg/L', 'at 05:34 · trip at 8', False), ('Bags so far', '—', '', 'last count 1,120 at 05:34', False), ('Raw water T1', '62', '%', 'at 05:34', False),
   ('Treated water T2', '48', '%', 'at 05:34', False), ('Diesel', '35', '%', 'at 05:34', False), ('Not here yet', '3 h 12 min', '', 'kept on the plant&#39;s box', True)],
  pd_svg, 'Sachet line v2 · 6 fillers · last values, not live',
  [],
  [('Raw water T1', '— at 05:34', '62%', False), ('Sachet film', '— at 05:34', '40%', False), ('Diesel', '— at 05:34', '35%', True)],
  [('Bags this shift', '—', 'last count 1,120 bags at 05:34'), ('Uptime this shift', 'Unknown', 'until the link returns'), ('Production run', 'RUN-0309', 'Pure water · 50 cl sachet')], 'LayoutPlantD.dc.html', live='<span class="dot o"></span>Offline since 05:34', foot='<span class="dot o"></span>No link since 05:34'))
