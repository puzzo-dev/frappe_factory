"""Plant settings, Units: how each product is counted (production) and what each measured quantity is shown in (readings).
The same page fits any factory: Koyo 1 counts sachets, the oil mill bottles and tonnes, the poultry farm eggs, trays and feed."""
from ff import *
from ui import *
from s_settings import nav, section, row, ptitle, wrap, dd, SWON, SWOFF, PANEL_FILE, SDCSS

o = lambda v, opts, w=120: f'<span class="in out" style="width:{w}px" data-o="{E_("|".join(opts))}"><span class="grow">{v}</span>{ic("chev-d", "i s35")}</span>'
txt = lambda s: f'<span class="c qs" style="color:var(--ink-gray-7)">{s}</span>'
KIND = ['Counted', 'Pack', 'Weight', 'Volume', 'Length', 'Time']

# product, what counts it, one pulse, machine unit, pack, planned in
P = {
 'Koyo 1': dict(ini='K1', tpl='Sachet and bottled water', bg=None, f='SettingsUnits', r='SettingsUnitsReadings',
   products=[('Pure water · 50 cl sachet', 'Fillers F1 – F10', '1 pulse = 1 sachet', 'Sachet', 'Bag of 20', 'Bag'),
             ('Treated water in bulk', 'Flow meter FT-401', '1 pulse = 10 L', 'Litre', 'Tanker of 10 m³', 'm³')],
   units=[('Sachet', 'Counted', '0.5 L', '0', '1 product'), ('Bag', 'Pack', '20 sachets · 10 L', '0', '1 product, 3 kiosks'), ('Litre', 'Volume', '1 L', '0', '1 product'), ('m³', 'Volume', '1,000 L', '1', '1 product, 5 tanks'), ('Roll', 'Counted', 'Film, 40 kg', '0', 'Resources'), ('Pallet', 'Pack', '60 bags', '0', 'Not used')],
   eg=('sachets per hour', '1,743 bags · 34,860 sachets', 'Bag', '256 bags and 14 sachets, 5,134 sachets', 'Bag'),
   q=[('Pressure', 'bar', '1', '11 tags', '1 sends kPa'), ('Pressure drop', 'bar', '1', '4 tags', ''), ('Flow', 'm³/h', '1', '9 tags', ''), ('Level', '%', '0', '6 tags', ''), ('Volume', 'm³', '1', '5 tags', ''), ('Temperature', '°C', '0', '14 tags', ''), ('Conductivity', 'µS/cm', '0', '4 tags', ''), ('Concentration', 'µg/L', '1', '2 tags', '1 sends mg/L'), ('Turbidity', 'NTU', '2', '2 tags', ''), ('Speed', 'Hz', '1', '6 tags', ''), ('Power', 'kW', '0', '3 tags', '1 sends W'), ('Energy', 'kWh', '0', '3 tags', '')], ex=('DP-102 sends kPa', '1.2 bar reads 120 kPa', 'Koyo 1')),
 'Oil mill': dict(ini='OM', tpl='Edible oil', bg='OilMill', f='SettingsUnitsOil', r='SettingsUnitsOilReadings',
   products=[('Refined soybean oil · 1 L', 'Bottle filler', '1 pulse = 1 bottle', 'Bottle', 'Carton of 12', 'Tonne'),
             ('Refined soybean oil · 25 L', 'Scale WT-3', '1 fill = 1 jerrycan', 'Jerrycan', 'None', 'Tonne'),
             ('Soybean cake', 'Belt scale WT-2', '1 pulse = 10 kg', 'Kilogram', 'Bag of 50 kg', 'Tonne'),
             ('Crude oil', 'Tank level LT-7', 'Rise in the tank', 'Kilogram', 'None', 'Tonne')],
   units=[('Bottle', 'Counted', '1 L · 0.918 kg', '0', '1 product'), ('Carton', 'Pack', '12 bottles', '0', '1 product, 1 kiosk'), ('Jerrycan', 'Counted', '25 L · 22.95 kg', '0', '1 product'), ('Bag', 'Pack', '50 kg', '0', '1 product'), ('Kilogram', 'Weight', '1 kg', '0', '2 products'), ('Tonne', 'Weight', '1,000 kg', '1', '4 products, all reports')],
   eg=('bottles per minute, tonnes per hour', '208 cartons · 2,500 bottles', 'Tonne', '1.8 t, 1,961 L', 'Set on each item: kg or carton'),
   q=[('Temperature', '°C', '0', '22 tags', ''), ('Vacuum', 'mbar', '0', '2 tags', '1 sends Pa'), ('Pressure', 'bar', '1', '8 tags', ''), ('Mass flow', 't/h', '1', '5 tags', '2 send kg/h'), ('Level', 't', '1', '7 tags', 'From % and tank size'), ('Motor current', 'A', '0', '9 tags', ''), ('Speed', 'rpm', '0', '4 tags', ''), ('Free fatty acid', '%', '2', '1 tag', ''), ('Power', 'kW', '0', '3 tags', ''), ('Energy', 'kWh', '0', '3 tags', '')],
   ex=('PT-D1 sends Pa', '6 mbar reads 600 Pa', 'Oil mill')),
 'Poultry farm': dict(ini='PF', tpl='Poultry farm', bg='PoultryFarm', f='SettingsUnitsPoultry', r='SettingsUnitsPoultryReadings',
   products=[('Table eggs · large', 'Egg grader, lane 1', '1 pulse = 1 egg', 'Egg', 'Tray of 30', 'Tray'),
             ('Table eggs · medium', 'Egg grader, lane 2', '1 pulse = 1 egg', 'Egg', 'Tray of 30', 'Tray'),
             ('Layer feed, own mix', 'Mixer scale WT-M', 'Weight of each batch', 'Kilogram', 'Bag of 25 kg', 'Tonne'),
             ('Manure, dried', 'By hand at the kiosk', 'Typed in', 'Bag', 'Bag of 40 kg', 'Bag')],
   units=[('Egg', 'Counted', '1 egg', '0', '2 products'), ('Tray', 'Pack', '30 eggs', '0', '2 products, 1 kiosk'), ('Crate', 'Pack', '12 trays · 360 eggs', '0', 'Dispatch'), ('Bird', 'Counted', '1 bird', '0', '4 houses'), ('Kilogram', 'Weight', '1 kg', '1', '1 product'), ('Bag', 'Pack', 'Set per product', '0', '2 products'), ('Tonne', 'Weight', '1,000 kg', '1', '1 product')],
   eg=('eggs per hour, feed in t/h', '41 trays · 1,230 eggs', 'Tray', '41 trays, 1,230 eggs', 'Set on each item: tray or kg'),
   q=[('Temperature', '°C', '1', '18 tags', ''), ('Humidity', '%', '0', '8 tags', ''), ('Ammonia', 'ppm', '0', '4 tags', ''), ('Light', 'lux', '0', '4 tags', ''), ('Air speed', 'm/s', '1', '4 tags', ''), ('House pressure', 'Pa', '0', '4 tags', '4 send inH₂O'), ('Water', 'L/h', '0', '5 tags', ''), ('Weight', 'kg', '0', '6 tags', ''), ('Mass flow', 't/h', '2', '2 tags', ''), ('Energy', 'kWh', '0', '2 tags', '')],
   ex=('The house controllers send inches of water', '25 Pa reads 0.10 inH₂O', 'the poultry farm')),
}
Q = {'Pressure': ['bar', 'kPa', 'MPa', 'psi', 'mbar'], 'Pressure drop': ['bar', 'kPa', 'mbar', 'psi'], 'Flow': ['m³/h', 'L/min', 'L/h', 't/h', 'kg/h'], 'Level': ['%', 'm', 'cm', 'm³', 't'], 'Volume': ['m³', 'L', 'gal'], 'Temperature': ['°C', '°F'], 'Conductivity': ['µS/cm', 'mS/cm'],
     'Concentration': ['µg/L', 'mg/L', 'ppm'], 'Turbidity': ['NTU', 'FNU'], 'Speed': ['Hz', 'rpm', 'm/min'], 'Power': ['kW', 'W', 'hp'], 'Energy': ['kWh', 'MWh', 'MJ'], 'Vacuum': ['mbar', 'Pa', 'Torr'], 'Mass flow': ['t/h', 'kg/h', 'kg/min'], 'Motor current': ['A', '%'], 'Free fatty acid': ['%', 'mg KOH/g'], 'Humidity': ['%', 'g/m³'], 'Ammonia': ['ppm', 'mg/m³'], 'Light': ['lux', 'fc'], 'Air speed': ['m/s', 'ft/min'], 'House pressure': ['Pa', 'inH₂O'], 'Water': ['L/h', 'm³/day'], 'Weight': ['kg', 't', 'g', 'lb']}
dec = lambda v: o(v, ['0', '1', '2', '3'], 60)

def head(plant, tab):
    d = P[plant]; t = lambda n, h, on: f'<a href="{h}" class="t{" on" if on else ""}" role="tab" aria-selected="{str(on).lower()}">{n}</a>'
    r = d['r']
    add = '<button type="button" class="btn solid">Add quantity</button>' if tab else '<button type="button" class="btn solid">Add unit</button>'
    return ptitle('Units', 'How this plant counts what it makes, and what its readings are shown in.', add) + (f'<div class="tabs" role="tablist" style="padding:0;margin-top:16px">{t("Production", d["f"] + ".dc.html", not tab)}{t("Readings", r + ".dc.html", tab)}</div>' if d['r'] else '')

def production(plant):
    d = P[plant]; rate, kio, plan, hold, erp = d['eg']
    pt = table('minmax(0,1.5fr) minmax(0,1.3fr) 84px 108px 72px', ['Product', 'Counted by', 'Machine unit', 'Pack', 'Planned in'],
               [[two(a, 'ERPNext item' if a != 'Crude oil' else 'Made here, not sold'), two(b, c), txt(m), txt(p), txt(l)] for a, b, c, m, p, l in d['products']], menu='unitprod', id='UPR', h=52)
    ut = table('minmax(0,1fr) 84px minmax(0,1.3fr) 76px minmax(0,1.2fr)', ['Unit', 'Type', 'Equals', 'Decimals', 'Used by'],
               [dict(cells=[one(a), txt(k), txt(e), dec(n), txt(u)], menu='unitfree' if u == 'Not used' else 'unit') for a, k, e, n, u in d['units']], menu='unit', id='UNT')
    fx = lambda v: f'<span class="qs" style="color:var(--ink-gray-8);text-align:right;max-width:260px">{v}</span>'
    return head(plant, 0) + '<div style="display:flex;flex-direction:column;gap:36px;padding-top:24px">' + (
      f'<section style="display:flex;flex-direction:column;gap:8px"><h3 class="h3">How each product is counted</h3>{pt}<span class="qs" style="line-height:1.5">Started from the {d["tpl"]} template. Pack sizes come from each item in ERPNext; without ERPNext you set them here.</span></section>'
      + section('Where each unit shows', [
          row('Machine rates and rejects', 'The unit the machine counts, so a rate matches its panel.', fx(rate)),
          row('Kiosks and the plant page', 'Packs first, for the people doing the packing.', fx(kio)),
          row('Plans, output and reports', 'The unit each product is planned in.', fx(plan)),
          row('Product on hold', 'Packs, loose units and volume or weight, so nothing is left out.', fx(hold)),
          row('Posted to ERPNext', 'Always the stock unit of the item. ERPNext fixes it once the item has stock moves.', fx(erp)),
          row('Show the machine unit next to packs', 'Keeps a bag count from being read as single units.', SWON)])
      + f'<section style="display:flex;flex-direction:column;gap:8px"><h3 class="h3">Units</h3>{ut}<span class="qs" style="line-height:1.5">A changed pack size starts with the next run. Finished runs keep the size they were made with.</span></section>') + '</div>'

def readings(plant):
    d = P[plant]; ex = d['ex']
    qt = table('minmax(0,1.2fr) 124px 84px 90px minmax(0,1fr)', ['Quantity', 'Shown in', 'Decimals', 'Used by', 'Converted'],
               [[one(a), o(u, Q[a], 108), dec(n), txt(t), txt(c or 'None')] for a, u, n, t, c in d['q']], id='UQT')
    return head(plant, 1) + '<div style="display:flex;flex-direction:column;gap:36px;padding-top:24px">' + (
      f'<section style="display:flex;flex-direction:column;gap:8px"><h3 class="h3">What each reading is shown in</h3>{qt}<span class="qs" style="line-height:1.5">One choice for every screen, kiosk, trend and report at {ex[2]}.</span></section>'
      + section('What changing a unit does', [
          row('Tags keep the unit their device sends', ex[0] + '. Frappe Factory converts it, and nothing changes on the device.', go('Open tags', 'Devices.dc.html')),
          row('Alarm and interlock limits stay where they are', f'After a change, a limit of {ex[1]}. The box still checks it in the unit the tag sends.', go('Open alarm definitions', 'AlarmDefs.dc.html')),
          row('Stored readings are not rewritten', 'Old trends are shown in the new unit too.', bd('Safe to change', 'gray')),
          row('One tag can be the exception', 'Set its own unit on the tag, for example mbar on a vacuum gauge.', '<span class="qs">None yet</span>')])) + '</div>'

def board(name, plant, panel, dlg_=''):
    d = P[plant]
    if d['bg']:
        import plantpage as PP
        bg, props, js, extra = PP.SHELLS[d['bg'] + '.dc.html'], KM, 'return {};', ''
        nv = nav('Units')
        for k, f in PANEL_FILE.items():
            if k != 'Units': nv = nv.replace(f'href="{f}"', 'href="Settings.dc.html"')
        nv = nv.replace('SettingsUnits.dc.html', d['f'] + '.dc.html')
    else:
        import s_main as M
        bg, props, js, extra, nv = shell('Settings.dc.html', M.head, M.body), M.props, M.js, M.extra, nav('Units')
    x = f'<i data-open="{dlg_}" hidden></i>' if dlg_ else ''
    dlg = f'''{closer("dlg")}<div class="ff ffov" style="position:absolute;inset:0;display:block;min-height:0;background:transparent"><label for="dlg" class="overlay" aria-label="Close"></label>
{settings_dialog('Plant settings', d['ini'], plant + ' only', nv, panel)}</div>'''
    write(name + '.dc.html', page('Plant settings, units', f'<div style="position:relative">{bg}{dlg}{x}</div>', props, js, extra + SDCSS))

if __name__ == '__main__':
    import s_industry
    board('SettingsUnits', 'Koyo 1', production('Koyo 1')); board('SettingsUnitsReadings', 'Koyo 1', readings('Koyo 1'))
    board('SettingsUnitsOil', 'Oil mill', production('Oil mill')); board('SettingsUnitsPoultry', 'Poultry farm', production('Poultry farm'))
    board('SettingsUnitsOilReadings', 'Oil mill', readings('Oil mill')); board('SettingsUnitsPoultryReadings', 'Poultry farm', readings('Poultry farm'))
    board('SettingsUnitAdd', 'Koyo 1', production('Koyo 1'), 'unitadd'); board('SettingsUnitInUse', 'Koyo 1', production('Koyo 1'), 'unitused')
