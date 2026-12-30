// The Settings window of one plant. In the app each panel is a DocType of that
// plant: Factory Configuration, UOM, Position, Quality Check, Kiosk Profile,
// Shift Type, Downtime Reason, Alarm Definition and ERPNext Connector.
import { inERPNext } from '../lists'
import { plants } from '../plants'
import { connector } from './connector'
import { S, badge, button, pick, row, value } from './rows'

const zip = (keys, list) => list.map((r) => Object.fromEntries(keys.map((k, i) => [k, r[i]])))
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

// ---- What each industry counts, measures and does
const water = {
  template: 'Sachet and bottled water v3',
  products: [['Pure water, 50 cl sachet', 'Fillers F1 to F10, 1 pulse a sachet', 'Sachet', 'Bag of 20', 'Bag'], ['Treated water in bulk', 'Flow meter FT-401, 1 pulse is 10 L', 'Litre', 'Tanker of 10 m³', 'm³']],
  units: [['Sachet', 'Counted', '0.5 L', 0, '1 product'], ['Bag', 'Pack', '20 sachets, 10 L', 0, '1 product, 3 kiosks'], ['Litre', 'Volume', '1 L', 1, '1 product'], ['m³', 'Volume', '1,000 L', 1, '1 product, 5 tanks'], ['Roll', 'Counted', 'Film, 40 kg', 0, 'Resources'], ['Pallet', 'Pack', '60 bags', 0, '']],
  shows: ['Sachets an hour', '1,743 bags, 34,860 sachets', 'Bag', '256 bags and 14 sachets', 'Bag'],
  readings: [['Pressure', 'bar', ['kPa', 'psi'], 1, 11, '1 sends kPa'], ['Pressure drop', 'bar', ['kPa', 'mbar'], 1, 4, ''], ['Flow', 'm³/h', ['L/min', 'L/h'], 1, 9, ''], ['Level', '%', ['m', 'm³'], 0, 6, ''], ['Volume', 'm³', ['L'], 1, 5, ''], ['Temperature', '°C', ['°F'], 0, 14, ''], ['Conductivity', 'µS/cm', ['mS/cm'], 0, 4, ''], ['Concentration', 'µg/L', ['mg/L', 'ppb'], 1, 2, '1 sends mg/L'], ['Turbidity', 'NTU', ['FNU'], 2, 2, ''], ['Speed', 'Hz', ['rpm'], 1, 6, ''], ['Power', 'kW', ['W', 'hp'], 0, 3, '1 sends W'], ['Energy', 'kWh', ['MWh'], 0, 3, '']],
  pinned: [['AT-401 Lead', 'µg/L, trips at 8', 'Template'], ['AT-301 pH', 'Band 7.8 to 8.3', 'Changed here'], ['AT-302 Conductivity', 'µS/cm, band 150 to 220', 'Template'], ['AT-303 Turbidity', 'NTU, trips at 4', 'Template'], ['UV-301 Intensity', '%, trips below 70', 'Template'], ['FT-201 Permeate', 'm³/h', 'Template']],
  numbers: ['Good output', 'Downtime', 'Open run', 'Supervisor'],
  positions: [['Filling operator', 'Machine Operator', 'Fillers F1 to F10', 1, 2, 'Filling hall T-02, T-03', 'Template'], ['Quality engineer', 'Quality Inspector', 'Water, sachets and holds', 5, 2, 'Quality lab T-06', 'Changed here'], ['Plant engineer', 'Maintenance Technician', 'All equipment', 0, 2, 'Maintenance T-05', 'Template'], ['Shift supervisor', 'Floor Supervisor', 'The shift, trips and handover', 0, 2, 'Plant page', 'Template'], ['Storekeeper', 'Storekeeper', 'Main store', 0, 0, 'Resources', 'Template']],
  checks: [['Lead at SP-1', 'Check', 'Under 5 µg/L', '1 sample every 2 h', 'Quality engineer', 'Alarm, bags held'], ['Lead after a trip', 'Check', 'Under 3 µg/L', '2 samples, 10 min apart', 'Quality engineer', 'Line stays stopped'], ['Fill volume', 'Check', '490 to 510 ml', '10 a filler, every 2 h', 'Quality engineer', 'Bags held'], ['Seal and leak', 'Check', 'Pass or fail', '10 a filler, every 4 h', 'Quality engineer', 'Bags held'], ['Coliform plate', 'Check', 'None found, photo', '2 sachets a day', 'Quality engineer', 'Plant head called'], ['Date code and seal', 'Check', 'Pass or fail, photo', '1 a filler, every hour', 'Filling operator', 'Supervisor called'], ['Rejects', 'Record', 'Filler, cause, count', 'When it happens', 'Filling operator', ''], ['Machine fault', 'Record', 'Machine, problem, photo', 'When it happens', 'Every position', 'Opens a job'], ['Customer complaint', 'Record', 'Batch, problem, photo', 'When it happens', 'Quality engineer', ''], ['Treatment round', 'Round', '12 points', 'Every shift', 'Plant engineer', 'In the handover']],
  kiosks: [['Filling hall T-02', 'F1 to F5', 'Filling operator, quality engineer', 'Line', 2], ['Filling hall T-03', 'F6 to F10', 'Filling operator', 'Line', 0], ['Maintenance T-05', 'All equipment', 'Plant engineer', 'Maintenance', 0], ['Quality lab T-06', 'Analysers and holds', 'Quality engineer', 'Quality', 1]],
  people: [['Ngozi E.', 'Plant head', 'Factory Manager', ''], ['Musa A.', 'Shift supervisor', 'Floor Supervisor', 'T-02, T-03'], ['Bola N.', 'Shift supervisor', 'Floor Supervisor', 'T-02, T-03'], ['Grace O.', 'Quality engineer', 'Quality Inspector', 'T-06, T-02'], ['Ibrahim K.', 'Plant engineer', 'Maintenance Technician', 'T-05'], ['Kemi E.', 'Filling operator', 'Machine Operator', 'T-02'], ['Yusuf B.', 'Filling operator', 'Machine Operator', 'T-03'], ['Halima S.', 'Storekeeper', 'Storekeeper', '']],
  reasons: [['Trip, interlock', 'Unplanned', 'Machine malfunction', 'By itself'], ['Film change or splice', 'Planned', 'Other', 'Kiosk'], ['Seal jaw fault', 'Unplanned', 'Machine malfunction', 'Kiosk'], ['Power dip', 'Unplanned', 'Electricity down', 'By itself'], ['No water in T4', 'Unplanned', 'Other', 'By itself'], ['Cleaning', 'Planned', 'Other', 'Kiosk'], ['Operator break', 'Planned', 'Other', 'Kiosk']],
  alarms: [['AT-401 Lead high-high', 'AT-401', 'Above 8 µg/L', 'P1', 'Trips the line'], ['AT-401 Lead high', 'AT-401', 'Above 5 µg/L', 'P2', '10 min'], ['T4 failed verification', 'SP-2', 'Above 5 µg/L', 'P2', '15 min'], ['Turbidity high-high', 'AT-303', 'Above 4 NTU', 'P1', 'Trips the line'], ['UV intensity low', 'UV-301', 'Under 70%', 'P1', 'Trips the line'], ['Carbon filter ΔP high', 'DP-102', 'Above 1.2 bar', 'P3', 'This shift'], ['RO permeate flow low', 'FT-201', 'Under 5 m³/h', 'P3', 'This shift'], ['Diesel runs out soon', 'LT-901', 'Under 48 h', 'P3', 'This shift'], ['Filler jaw temperature low', 'TT-F1 to F10', 'Under 130 °C', 'P3', 'This shift']],
}
const poultry = {
  ...water,
  template: 'Poultry farm v1',
  products: [['Table eggs, large', 'Egg grader, lane 1', 'Egg', 'Tray of 30', 'Tray'], ['Table eggs, medium', 'Egg grader, lane 2', 'Egg', 'Tray of 30', 'Tray'], ['Layer feed, own mix', 'Mixer scale WT-M', 'Kilogram', 'Bag of 25 kg', 'Tonne'], ['Manure, dried', 'By hand at the kiosk', 'Bag', 'Bag of 40 kg', 'Bag']],
  units: [['Egg', 'Counted', '1 egg', 0, '2 products'], ['Tray', 'Pack', '30 eggs', 0, '2 products, 1 kiosk'], ['Crate', 'Pack', '12 trays, 360 eggs', 0, 'Dispatch'], ['Bird', 'Counted', '1 bird', 0, '4 houses'], ['Kilogram', 'Weight', '1 kg', 1, '1 product'], ['Bag', 'Pack', 'Set on each product', 0, '2 products'], ['Tonne', 'Weight', '1,000 kg', 2, '1 product']],
  shows: ['Eggs an hour', '41 trays, 1,230 eggs', 'Tray', '41 trays, 1,230 eggs', 'Set on each item'],
  readings: [['Temperature', '°C', ['°F'], 1, 18, ''], ['Humidity', '%', ['g/m³'], 0, 8, ''], ['Ammonia', 'ppm', ['mg/m³'], 0, 4, ''], ['Light', 'lux', ['fc'], 0, 4, ''], ['Air speed', 'm/s', ['ft/min'], 1, 4, ''], ['House pressure', 'Pa', ['inH₂O'], 0, 4, '4 send inH₂O'], ['Water', 'L', ['m³'], 0, 5, ''], ['Weight', 'g', ['kg'], 0, 6, ''], ['Energy', 'kWh', ['MWh'], 0, 2, '']],
  pinned: [['Eggs so far today', 'Grader count, in trays too', 'Template'], ['Lay rate', '% of birds in lay', 'Template'], ['H3 temperature', '°C, alert above 30', 'Changed here'], ['H3 ammonia', 'ppm, alert above 25', 'Changed here'], ['Feed per bird', 'g a day, band 105 to 120', 'Template'], ['Water per bird', 'ml a day', 'Template']],
  numbers: ['Eggs and trays', 'Birds', 'Feed made', 'Supervisor'],
  positions: [['House attendant', 'Machine Operator', 'Houses H1 to H4', 2, 3, 'Houses T-01', 'Template'], ['Quality engineer', 'Quality Inspector', 'Birds, eggs, feed and water', 4, 4, 'Flock and egg lab T-02', 'Changed here'], ['Feed mill operator', 'Machine Operator', 'Hammer mill, mixer and bins', 0, 1, 'Houses T-01', 'Template'], ['Farm technician', 'Maintenance Technician', 'Fans, grader, generator', 0, 2, 'Houses T-01', 'Template'], ['Farm supervisor', 'Floor Supervisor', 'The shift and the flock plan', 0, 2, 'Plant page', 'Template']],
  checks: [['Egg quality', 'Check', 'Weight, shell, white, yolk', '10 eggs a house, every day', 'Quality engineer', 'Eggs held'], ['Drinking water', 'Check', 'Chlorine 2 to 4 ppm, pH', '1 a house, every day', 'Quality engineer', 'Supervisor called'], ['Feed batch', 'Check', 'Aflatoxin 20 ppb or less', '1 a batch, before use', 'Quality engineer', 'Batch held'], ['House swab', 'Check', 'Salmonella not found', '4 swabs before a flock', 'Quality engineer', 'House stays empty'], ['Cracked and dirty eggs', 'Check', '3% or less', '1 tray a house, each round', 'House attendant', 'Engineer called'], ['Bird weight', 'Check', 'Within 5% of the plan', '20 birds a week', 'House attendant', 'Supervisor called'], ['Dead birds', 'Record', 'House, cause, count', 'When it happens', 'House attendant', 'Over 10 a day: call'], ['Dead bird examination', 'Record', 'House, findings, photo', 'When it happens', 'Quality engineer', ''], ['Vaccination', 'Record', 'Vaccine, batch, birds', 'From the flock plan', 'Quality engineer', ''], ['Daily round', 'Round', '4 points a house', 'Every morning', 'House attendant', 'In the handover']],
  kiosks: [['Houses T-01', 'H1 to H4', 'House attendant, quality engineer, farm technician', 'Houses', 3], ['Flock and egg lab T-02', 'Houses, eggs, feed and water', 'Quality engineer', 'Quality', 2]],
  people: [['Ifeoma D.', 'Plant head', 'Factory Manager', ''], ['Amaka F.', 'Farm supervisor', 'Floor Supervisor', 'T-01'], ['Uche N.', 'Quality engineer', 'Quality Inspector', 'T-02, T-01']],
  reasons: [['Egg grader jam', 'Unplanned', 'Machine malfunction', 'Kiosk'], ['Power dip', 'Unplanned', 'Electricity down', 'By itself'], ['Cleaning', 'Planned', 'Other', 'Kiosk'], ['Tunnel fan stopped', 'Unplanned', 'Machine malfunction', 'By itself']],
  alarms: [['House temperature high-high', 'TT-H1 to H4', 'Above 33 °C', 'P1', 'Starts every fan'], ['House temperature high', 'TT-H1 to H4', 'Above 30 °C', 'P2', '15 min'], ['Ammonia high', 'QT-H1 to H4', 'Above 25 ppm', 'P2', '15 min'], ['Feed bin low', 'FB-1 to FB-3', 'Under 20%', 'P3', 'This shift'], ['Light level low', 'LX-H1 to H4', 'Under 10 lux', 'P3', 'This shift']],
}
const oil = {
  ...water,
  template: 'Edible oil v1',
  products: [['Refined soybean oil, 1 L', 'Bottle filler, 1 pulse a bottle', 'Bottle', 'Carton of 12', 'Tonne'], ['Refined soybean oil, 25 L', 'Scale WT-3, 1 fill a jerrycan', 'Jerrycan', '', 'Tonne'], ['Soybean cake', 'Belt scale WT-2, 1 pulse is 10 kg', 'Kilogram', 'Bag of 50 kg', 'Tonne'], ['Crude oil, not sold', 'Tank level LT-7', 'Kilogram', '', 'Tonne']],
  units: [['Bottle', 'Counted', '1 L, 0.918 kg', 0, '1 product'], ['Carton', 'Pack', '12 bottles', 0, '1 product, 1 kiosk'], ['Jerrycan', 'Counted', '25 L, 22.95 kg', 0, '1 product'], ['Bag', 'Pack', '50 kg', 0, '1 product'], ['Kilogram', 'Weight', '1 kg', 0, '2 products'], ['Tonne', 'Weight', '1,000 kg', 1, '4 products, reports']],
  shows: ['Bottles a minute, tonnes an hour', '208 cartons, 2,500 bottles', 'Tonne', '1.8 t, 1,961 L', 'Set on each item'],
  readings: [['Temperature', '°C', ['°F'], 0, 22, ''], ['Vacuum', 'mbar', ['Pa', 'Torr'], 1, 2, '1 sends Pa'], ['Pressure', 'bar', ['kPa', 'psi'], 1, 8, ''], ['Mass flow', 't/h', ['kg/h'], 1, 5, '2 send kg/h'], ['Level', 't', ['%', 'm'], 1, 7, 'From % and tank size'], ['Motor current', 'A', ['% of full load'], 0, 9, ''], ['Speed', 'rpm', ['Hz'], 0, 4, ''], ['Free fatty acid', '%', ['mg KOH/g'], 2, 1, ''], ['Power', 'kW', ['W', 'hp'], 0, 3, ''], ['Energy', 'kWh', ['MWh'], 0, 3, '']],
}
const industries = { 'poultry-farm': poultry, 'oil-mill': oil }
const kinds = { 'poultry-farm': 'Poultry farm', 'oil-mill': 'Edible oil', 'rice-mill': 'Rice milling' }
const setup = { key: 'setup', label: 'Setup', type: 'badge', theme: { Template: 'gray', 'Changed here': 'blue' }, width: '7rem' }

export function plantSettings(id, state) {
  const plant = plants.find((p) => p.id === id)
  const it = industries[id] ?? water
  const erp = inERPNext[id]
  const [rates, packs, plans, held, posted] = it.shows
  return [
    {
      label: plant.name,
      panels: [
        {
          key: 'general', label: 'General', icon: 'lucide-settings', title: 'General',
          sections: [{ rows: [
            row('Plant name', '', { type: 'text', value: plant.name }), row('Code', 'In front of every record’s number.', { type: 'text', value: plant.code }),
            row('Industry', 'From the process template the plant was added with.', value(kinds[id] ?? 'Sachet and bottled water')), row('Time zone', '', pick('Africa/Lagos', 'Africa/Accra')), row('Address', '', { type: 'text', value: plant.site ?? '', wide: true }),
            row('Plant is active', 'Turn it off to hide the plant and stop its alarms. Its history is kept.', S(true)),
          ] }, { label: 'In ERPNext', rows: [
            row('Company', '', pick(erp.company, 'Koyo Industries Ltd', 'Koyo Farms Ltd')), row('Plant floor', 'Its workstations are this plant’s machines, and their job cards are this plant’s.', pick(erp.floor, 'Main floor')),
            ...[['Source warehouse', 'source'], ['Work in progress warehouse', 'wip'], ['Finished goods warehouse', 'finished', 'A work order belongs to this plant when it finishes here.'], ['Scrap warehouse', 'scrap']].map(([label, key, text = '']) => row(label, text, { ...pick(erp[key], ...[erp.source, erp.wip, erp.finished, erp.scrap].filter((w) => w !== erp[key])), wide: true })),
          ] }],
        },
        {
          key: 'page', label: 'Plant page', icon: 'lucide-layout-dashboard', title: 'Plant page', text: `What people see when they open ${plant.name}. Started from ${it.template}.`, actions: [button('Go back to template', '', 'template')],
          sections: [
            { label: 'Pinned tags', table: { move: true, columns: [{ key: 'name', label: 'Tag', type: 'title', width: 1.2 }, { key: 'text', label: 'Shows', width: 1.6 }, setup], rows: zip(['name', 'text', 'setup'], it.pinned) } },
            { label: 'Parts of the page', table: { columns: [{ key: 'name', label: 'Part', type: 'title', width: 1.2 }, { key: 'text', label: 'Where', width: 1.6 }, setup, { key: 'on', label: 'Show', type: 'switch', width: '3.5rem', align: 'right' }], rows: zip(['name', 'text', 'setup', 'on'], [['Pinned tags', 'At the top', 'Template', true], ['Layout', id === 'poultry-farm' ? 'Feed mill, houses and eggs' : 'Under the pinned tags', 'Template', true], ['This shift', 'Under the layout', 'Template', true], ['Active alarms', 'Side panel', 'Template', true], ['Power', 'Side panel', 'Changed here', id !== 'poultry-farm'], ['Time left', 'Side panel', 'Template', true], ['Work orders', 'From ERPNext', 'Template', true]]) } },
            { label: 'Numbers for the shift', rows: it.numbers.map((n, i) => row(`Number ${i + 1}`, '', pick(n, ...['Good output', 'Downtime', 'OEE', 'Rejects', 'Energy'].filter((o) => o !== n)))) },
          ],
        },
        {
          key: 'units', label: 'Units', icon: 'lucide-package', title: 'Units', text: 'What this plant counts, packs and plans in.', actions: [button('Add unit', 'lucide-plus', 'unit')],
          sections: [
            { label: 'Products', table: { columns: [{ key: 'name', label: 'Product', type: 'title', width: 1.5 }, { key: 'by', label: 'Counted by', width: 1.8 }, { key: 'unit', label: 'Machine unit', width: 1 }, { key: 'pack', label: 'Pack', width: 1, blank: 'None' }, { key: 'plan', label: 'Planned in', width: '6rem' }], rows: zip(['name', 'by', 'unit', 'pack', 'plan'], it.products) } },
            { label: 'Units', table: { edit: 'unit', columns: [{ key: 'name', label: 'Unit', type: 'title', width: 1 }, { key: 'kind', label: 'Type', width: 1 }, { key: 'equals', label: 'Equals', width: 1.4 }, { key: 'decimals', label: 'Decimals', type: 'number', align: 'right', width: '5rem' }, { key: 'used', label: 'Used by', width: 1.5, blank: 'Not used' }], rows: zip(['name', 'kind', 'equals', 'decimals', 'used'], it.units) } },
            { label: 'Where each unit shows', rows: [row('Machine rates and rejects', 'The unit the machine counts.', value(rates)), row('Kiosks and the plant page', 'Packs first.', value(packs)), row('Plans, output and reports', 'The unit the product is planned in.', value(plans)), row('Product on hold', 'Packs and loose units, so nothing is left out.', value(held)), row('Posted to ERPNext', 'The item’s stock unit.', value(posted)), row('Show the machine unit next to packs', 'So that a bag count isn’t read as single units.', S(true))] },
          ],
        },
        {
          key: 'readings', label: 'Reading units', icon: 'lucide-ruler', title: 'Reading units', text: 'One choice for every screen, kiosk, trend and report at this plant.', actions: [button('Add quantity', 'lucide-plus', 'saved')],
          sections: [
            { table: { columns: [{ key: 'name', label: 'Quantity', type: 'title', width: 1.2 }, { key: 'unit', label: 'Shown in', type: 'select', width: 1 }, { key: 'decimals', label: 'Decimals', type: 'select', width: '6rem' }, { key: 'tags', label: 'Tags', type: 'number', align: 'right', width: '4rem' }, { key: 'converted', label: 'Converted', width: 1.2, blank: 'None' }], rows: it.readings.map(([name, unit, others, decimals, tags, converted]) => ({ name, unit, decimals: String(decimals), tags, converted, options: { unit: [unit, ...others], decimals: ['0', '1', '2', '3'] } })) } },
            { label: 'What a change does', rows: [row('Tags keep the unit their device sends', 'Frappe Factory converts it. Nothing changes on the device.', button('Open tags', '', 'tags')), row('Limits stay where they are', 'A limit of 1.2 bar then reads 120 kPa.', button('Open alarm definitions', '', 'alarms')), row('Stored readings are not rewritten', 'Old trends show in the new unit too.', null)] },
          ],
        },
      ],
    },
    {
      label: 'People',
      panels: [
        {
          key: 'positions', label: 'Positions', icon: 'lucide-contact', title: 'Positions', text: `The jobs people do at ${plant.name}, in your own titles.`, actions: [button('New position', 'lucide-plus', 'position')],
          sections: [
            { table: { edit: 'position', columns: [{ key: 'name', label: 'Position', type: 'title', width: 1.1 }, { key: 'role', label: 'Frappe role', width: 1.45 }, { key: 'after', label: 'Looks after', width: 2 }, { key: 'does', label: 'Does', width: 1.15, blank: 'Plant pages only' }, setup], rows: it.positions.map(([name, role, after, checks, records, where, setup]) => ({ name, role, after, where, does: [checks && plural(checks, 'check'), records && plural(records, 'record')].filter(Boolean).join(', '), setup })) } },
            { label: 'How positions work', rows: [row('A position decides the work', 'The areas, checks, records and jobs a person gets, on any kiosk.', null), row('The Frappe role decides the rights', 'A new title never changes them.', null), row('Two positions', 'The kiosk asks which one after the PIN.', null)] },
          ],
        },
        {
          key: 'checks', label: 'Checks and records', icon: 'lucide-clipboard-check', title: 'Checks and records', text: 'A check can pass or fail. A record writes down what happened. A round is a list to tick off.', actions: [button('New', 'lucide-plus', 'check')],
          sections: [{ search: 'name', filter: 'kind', table: { edit: 'check', columns: [{ key: 'name', label: 'Name', type: 'title', width: 1.3 }, { key: 'kind', label: 'Kind', type: 'badge', theme: { Check: 'blue', Record: 'gray', Round: 'violet' }, width: '5rem' }, { key: 'limit', label: 'What', width: 1.6 }, { key: 'often', label: 'How often', width: 1.5 }, { key: 'who', label: 'Position', width: 1.1 }, { key: 'fails', label: 'If it fails', width: 1.2, blank: '' }], rows: zip(['name', 'kind', 'limit', 'often', 'who', 'fails'], it.checks) } }],
        },
        {
          key: 'kiosks', label: 'Kiosks', icon: 'lucide-tablet', title: 'Kiosks', text: `The tablets at ${plant.name}. Only the people on a kiosk can sign in to it.`, actions: [button('New kiosk', 'lucide-plus', 'kiosk')],
          sections: [
            { table: { edit: 'builder', columns: [{ key: 'name', label: 'Kiosk', type: 'title', width: 1.2 }, { key: 'where', label: 'Shows', width: 1.2 }, { key: 'who', label: 'Positions on it', width: 1.7 }, { key: 'from', label: 'Started from', width: '7rem' }, { key: 'changes', label: 'Changes', type: 'number', align: 'right', width: '4.5rem' }], rows: zip(['name', 'where', 'who', 'from', 'changes'], it.kiosks) } },
            { label: 'Rules for every kiosk here', rows: [row('Frappe login on the kiosk', 'Asked once, then only the PIN until it runs out.', pick('30 days', '7 days', 'Every shift')), row('Sign out when idle', 'After no taps.', pick('5 min', '2 min', '10 min', '15 min')), row('Leaving full screen', 'Needs a shift supervisor’s name and PIN.', badge('Always on', 'gray')), row('Register a tablet', 'Enter this code once on the tablet. It then opens its kiosk and nothing else.', { type: 'code', value: '482 913', label: 'New code' })] },
          ],
        },
        {
          key: 'people', label: 'People', icon: 'lucide-users', title: 'People', text: 'The position says what they do here, the Frappe role what they may do.', actions: [button('Add person', 'lucide-plus', 'person')],
          sections: [{ table: { columns: [{ key: 'user', label: 'User', type: 'user', width: 1.2 }, { key: 'position', label: 'Position', width: 1.2 }, { key: 'role', label: 'Frappe role', width: 1.4 }, { key: 'kiosks', label: 'Kiosks', width: 1, blank: 'None' }], rows: it.people.map(([user, position, role, kiosks]) => ({ name: user, user, position, role, kiosks })) } }],
        },
      ],
    },
    {
      label: 'Floor',
      panels: [
        {
          key: 'shifts', label: 'Shifts', icon: 'lucide-calendar-clock', title: 'Shifts', text: 'Runs, downtime and handovers are counted by shift.', actions: [button('Add shift', 'lucide-plus', 'shift')],
          sections: [
            { table: { edit: 'shift', columns: [{ key: 'name', label: 'Shift', type: 'title', width: 1 }, { key: 'starts', label: 'Starts', width: 1 }, { key: 'ends', label: 'Ends', width: 1 }, { key: 'user', label: 'Supervisor this week', type: 'user', width: 1.4 }], rows: zip(['name', 'starts', 'ends', 'user'], [['Morning', '06:00', '14:00', 'Musa A.'], ['Afternoon', '14:00', '22:00', 'Bola N.'], ['Night', '22:00', '06:00', 'Ibrahim K.']]) } },
            { label: 'Handover', rows: [row('Handover is required', 'A shift can’t close until the outgoing supervisor signs it.', S(true)), row('Overlap', 'How long both supervisors are on the floor.', pick('15 min', '0 min', '30 min')), row('Weekly rota', 'Supervisors change over every Monday at 06:00.', S(true))] },
          ],
        },
        {
          key: 'reasons', label: 'Downtime reasons', icon: 'lucide-clock', title: 'Downtime reasons', text: 'The buttons on the kiosk when a machine stops, in this order.', actions: [button('Add reason', 'lucide-plus', 'reason')],
          sections: [
            { table: { move: true, columns: [{ key: 'name', label: 'Reason', type: 'title', width: 1.4 }, { key: 'kind', label: 'Type', type: 'badge', theme: { Unplanned: 'amber', Planned: 'gray' }, width: '6.5rem' }, { key: 'erp', label: 'ERPNext stop reason', width: 1.4 }, { key: 'by', label: 'Set', width: '6rem' }], rows: zip(['name', 'kind', 'erp', 'by'], it.reasons) } },
            { label: 'Rules', rows: [row('Ask for a reason after', 'Shorter stops are counted but not asked about.', pick('2 min', '1 min', '5 min')), row('Reasons that set themselves win', 'Operators can still add a note.', S(true))] },
          ],
        },
        {
          key: 'alarms', label: 'Alarm definitions', icon: 'lucide-bell', title: 'Alarm definitions', text: 'When an alarm is raised, how urgent it is and who is told.', actions: [button('New definition', 'lucide-plus', 'alarm')],
          sections: [{ search: 'name', filter: 'priority', table: { edit: 'alarm', columns: [{ key: 'name', label: 'Alarm', type: 'title', width: 1.6 }, { key: 'priority', label: 'Priority', type: 'badge', theme: { P1: 'red', P2: 'amber', P3: 'gray' }, width: '4.5rem' }, { key: 'tag', label: 'Tag', width: 1 }, { key: 'limit', label: 'Raised', width: 1.1 }, { key: 'answer', label: 'Respond in', width: 1.1 }], rows: zip(['name', 'tag', 'limit', 'priority', 'answer'], it.alarms) } }],
        },
      ],
    },
    {
      label: 'Alerts',
      panels: [
        {
          key: 'notifications', label: 'Notifications', icon: 'lucide-bell-ring', title: 'Notifications', text: 'Who is told, and how. An alarm stays open until somebody acknowledges it.',
          sections: [
            { table: { columns: [{ key: 'name', label: 'About', type: 'title', width: 1.2 }, { key: 'who', label: 'Sent to', width: 2 }, { key: 'bell', label: 'In app', type: 'switch', width: '4rem' }, { key: 'wa', label: 'WhatsApp', type: 'switch', width: '4.5rem' }, { key: 'mail', label: 'Email', type: 'switch', width: '3.5rem' }], rows: zip(['name', 'who', 'bell', 'wa', 'mail'], [['P1 alarms', 'Supervisor on shift, plant head', true, true, true], ['P2 alarms', 'Supervisor on shift', true, true, false], ['P3 alarms', 'Supervisor on shift', true, false, false], ['Quality holds', 'Quality engineer, supervisor on shift', true, true, false], ['Maintenance jobs', 'Plant engineer', true, true, false], ['Stock below reorder point', 'Storekeeper', true, false, true]]) } },
            { rows: [row('Escalate when nobody answers', 'To the shift supervisor, then the plant head, after each alarm’s response time.', S(true)), row('Quiet hours', 'P3 waits for the next shift. P1 and P2 always go.', S(true))] },
          ],
        },
        {
          key: 'whatsapp', label: 'WhatsApp', icon: 'lucide-message-circle', title: 'WhatsApp', text: 'This plant’s groups. The account itself is in the company’s settings.',
          sections: [{ rows: [row(`${plant.name} floor group`, 'P1 and P2 alarms, trips and quality holds.', S(true)), row('Maintenance group', 'Faults and spare part requests from the kiosks.', S(true)), row('Supervisor on shift', 'Picked from the rota when the message goes out.', S(true)), row('Acknowledge by reply', 'Replying ACK acknowledges the alarm, if the number is on their Frappe user.', S(true))] }],
        },
      ],
    },
    {
      label: 'System',
      panels: [
        { key: 'connector', label: 'Connector', icon: 'lucide-plug', ...connector(plant, state) },
        {
          key: 'retention', label: 'Data retention', icon: 'lucide-database', title: 'Data retention', text: 'How long this plant’s box keeps its data. Using 41 GB of 400 GB.',
          sections: [
            { label: 'Readings', rows: [row('Raw readings', 'Every value at full speed.', pick('90 days', '30 days', '180 days')), row('1-minute averages', 'For reports and long trends.', pick('5 years', '2 years', '10 years')), row('Compress after', 'Older readings then take a tenth of the room.', pick('7 days', '14 days'))] },
            { label: 'Records', rows: [row('Alarms and trips', 'With who did what.', pick('Always', '10 years')), row('Kiosk sessions', 'Sign-ins, stop reasons and samples.', pick('2 years', '1 year', '5 years'))] },
          ],
        },
        {
          key: 'commands', label: 'Commands', icon: 'lucide-power', title: 'Commands', text: 'Setpoints and start or stop signals from Frappe Factory to the plant.',
          alert: { theme: 'blue', title: `${plant.name} is monitor only`, text: 'A command needs all three below. Interlocks stay in the PLC, and nothing here can bypass or reset one.' },
          sections: [
            { label: 'Needed for a command', rows: [row('Commands for this plant', 'Turned on by the plant head or management.', S(false)), row('The tag can be written', '0 of 132 tags can.', button('Open tags', '', 'tags')), row('The edge box allows writes', 'Set in its own file, by somebody at the plant.', badge('Off', 'gray'))] },
            { label: 'When commands are on', rows: [row('Confirm every command', 'Shows the value now, the new value and the tag.', S(true, true)), row('A second person for setpoints', 'A shift supervisor approves an operator’s change.', S(true, true)), row('Wait for the PLC', 'A command counts once the PLC reads the new value back, within 5 s.', S(true, true))] },
          ],
        },
      ],
    },
  ]
}
