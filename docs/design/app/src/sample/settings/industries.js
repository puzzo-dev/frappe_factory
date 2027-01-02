// What each type of factory counts, measures, checks and does, for the sample
// plants. In the app these are the plant's own DocTypes: UOM Conversion, Position,
// Quality Check, Downtime Reason and Alarm Definition. The Settings window and the
// position, kiosk and tag pages all read them from here.
import { plantDocs, tagsOfPlant } from '@/data/hmi'

const water = {
  products: [['Pure water, 50 cl sachet', 'Fillers F1 to F10, 1 pulse a sachet', 'Sachet', 'Bag of 20', 'Bag'], ['Treated water in bulk', 'Flow meter FT-401, 1 pulse is 10 L', 'Litre', 'Tanker of 10 m³', 'm³']],
  units: [['Sachet', 'Counted', '0.5 L', 0, '1 product'], ['Bag', 'Pack', '20 sachets, 10 L', 0, '1 product, 3 kiosks'], ['Litre', 'Volume', '1 L', 1, '1 product'], ['m³', 'Volume', '1,000 L', 1, '1 product, 5 tanks'], ['Roll', 'Counted', 'Film, 40 kg', 0, '1 material'], ['Pallet', 'Pack', '60 bags', 0, '']],
  shows: ['Sachets an hour', '1,743 bags, 34,860 sachets', 'Bag', '256 bags and 14 sachets', 'Bag'],
  readings: [['Pressure', 'bar', ['kPa', 'psi'], 1, 11, '1 sends kPa'], ['Pressure drop', 'bar', ['kPa', 'mbar'], 1, 4, ''], ['Flow', 'm³/h', ['L/min', 'L/h'], 1, 9, ''], ['Level', '%', ['m', 'm³'], 0, 6, ''], ['Volume', 'm³', ['L'], 1, 5, ''], ['Temperature', '°C', ['°F'], 0, 14, ''], ['Conductivity', 'µS/cm', ['mS/cm'], 0, 4, ''], ['Concentration', 'µg/L', ['mg/L', 'ppb'], 1, 2, '1 sends mg/L'], ['Turbidity', 'NTU', ['FNU'], 2, 2, ''], ['Speed', 'Hz', ['rpm'], 1, 6, ''], ['Power', 'kW', ['W', 'hp'], 0, 3, '1 sends W'], ['Energy', 'kWh', ['MWh'], 0, 3, '']],
  checks: [['Lead at SP-1', 'Check', 'Under 5 µg/L', '1 sample every 2 h', 'Quality engineer', 'Alarm, bags held'], ['Lead after a trip', 'Check', 'Under 3 µg/L', '2 samples, 10 min apart', 'Quality engineer', 'Line stays stopped'], ['Fill volume', 'Check', '490 to 510 ml', '10 a filler, every 2 h', 'Quality engineer', 'Bags held'], ['Seal and leak', 'Check', 'Pass or fail', '10 a filler, every 4 h', 'Quality engineer', 'Bags held'], ['Coliform plate', 'Check', 'None found, photo', '2 sachets a day', 'Quality engineer', 'Plant head called'], ['Date code and seal', 'Check', 'Pass or fail, photo', '1 a filler, every hour', 'Filling operator', 'Supervisor called'], ['Rejects', 'Record', 'Filler, cause, count', 'When it happens', 'Filling operator', ''], ['Machine fault', 'Record', 'Machine, problem, photo', 'When it happens', 'Every position', 'Opens a job'], ['Customer complaint', 'Record', 'Batch, problem, photo', 'When it happens', 'Quality engineer', ''], ['Treatment round', 'Round', '12 points', 'Every shift', 'Plant engineer', 'Opens a job']],
  people: [['Ngozi E.', 'Plant head', 'Factory Manager', ''], ['Musa A.', 'Shift supervisor', 'Floor Supervisor', 'T-02, T-03'], ['Bola N.', 'Shift supervisor', 'Floor Supervisor', 'T-02, T-03'], ['Grace O.', 'Quality engineer', 'Quality Inspector', 'T-06, T-02'], ['Ibrahim K.', 'Plant engineer', 'Maintenance Technician', 'T-05'], ['Dele O.', 'Electrical engineer', 'Maintenance Technician', 'T-05'], ['Kemi E.', 'Filling operator', 'Machine Operator', 'T-02'], ['Yusuf B.', 'Filling operator', 'Machine Operator', 'T-03']],
  reasons: [['Trip, interlock', 'Unplanned', 'Machine malfunction', 'By itself'], ['Film change or splice', 'Planned', 'Other', 'Kiosk'], ['Jaw jam', 'Unplanned', 'Machine malfunction', 'Kiosk'], ['Power dip', 'Unplanned', 'Electricity down', 'By itself'], ['No water in T4', 'Unplanned', 'Other', 'By itself'], ['Cleaning', 'Planned', 'Other', 'Kiosk'], ['Operator break', 'Planned', 'Other', 'Kiosk'], ['Seal temperature low', 'Unplanned', 'Machine malfunction', 'Kiosk'], ['Waiting for film', 'Unplanned', 'Other', 'Kiosk'], ['No operator', 'Unplanned', 'Other', 'Kiosk']],
}
const poultry = {
  ...water,
  products: [['Table eggs, large', 'Egg grader, lane 1', 'Egg', 'Tray of 30', 'Tray'], ['Table eggs, medium', 'Egg grader, lane 2', 'Egg', 'Tray of 30', 'Tray'], ['Layer feed, own mix', 'Mixer scale WT-M', 'Kilogram', 'Bag of 25 kg', 'Tonne'], ['Manure, dried', 'By hand at the kiosk', 'Bag', 'Bag of 40 kg', 'Bag']],
  units: [['Egg', 'Counted', '1 egg', 0, '2 products'], ['Tray', 'Pack', '30 eggs', 0, '2 products, 1 kiosk'], ['Crate', 'Pack', '12 trays, 360 eggs', 0, 'Dispatch'], ['Bird', 'Counted', '1 bird', 0, '4 houses'], ['Kilogram', 'Weight', '1 kg', 1, '1 product'], ['Bag', 'Pack', 'Set on each product', 0, '2 products'], ['Tonne', 'Weight', '1,000 kg', 2, '1 product']],
  shows: ['Eggs an hour', '41 trays, 1,230 eggs', 'Tray', '41 trays, 1,230 eggs', 'Set on each item'],
  readings: [['Temperature', '°C', ['°F'], 1, 18, ''], ['Humidity', '%', ['g/m³'], 0, 8, ''], ['Ammonia', 'ppm', ['mg/m³'], 0, 4, ''], ['Light', 'lux', ['fc'], 0, 4, ''], ['Air speed', 'm/s', ['ft/min'], 1, 4, ''], ['House pressure', 'Pa', ['inH₂O'], 0, 4, '4 send inH₂O'], ['Water', 'L', ['m³'], 0, 5, ''], ['Weight', 'g', ['kg'], 0, 6, ''], ['Energy', 'kWh', ['MWh'], 0, 2, '']],
  checks: [['Egg quality', 'Check', 'Weight, shell, white, yolk', '10 eggs a house, every day', 'Quality engineer', 'Eggs held'], ['Drinking water', 'Check', 'Chlorine 2 to 4 ppm, pH', '1 a house, every day', 'Quality engineer', 'Supervisor called'], ['Feed batch', 'Check', 'Aflatoxin 20 ppb or less', '1 a batch, before use', 'Quality engineer', 'Batch held'], ['House swab', 'Check', 'Salmonella not found', '4 swabs before a flock', 'Quality engineer', 'House stays empty'], ['Cracked and dirty eggs', 'Check', '3% or less', '1 tray a house, each round', 'House attendant', 'Engineer called'], ['Bird weight', 'Check', 'Within 5% of the plan', '20 birds a week', 'House attendant', 'Supervisor called'], ['Dead birds', 'Record', 'House, cause, count', 'When it happens', 'House attendant', 'Over 10 a day: call'], ['Dead bird examination', 'Record', 'House, findings, photo', 'When it happens', 'Quality engineer', ''], ['Vaccination', 'Record', 'Vaccine, batch, birds', 'From the flock plan', 'Quality engineer', ''], ['Daily round', 'Round', '4 points a house', 'Every morning', 'House attendant', 'Opens a job']],
  people: [['Ifeoma D.', 'Plant head', 'Factory Manager', ''], ['Amaka F.', 'Farm supervisor', 'Floor Supervisor', 'T-01'], ['Uche N.', 'Quality engineer', 'Quality Inspector', 'T-02, T-01']],
  reasons: [['Egg grader jam', 'Unplanned', 'Machine malfunction', 'Kiosk'], ['Power dip', 'Unplanned', 'Electricity down', 'By itself'], ['Cleaning', 'Planned', 'Other', 'Kiosk'], ['Tunnel fan stopped', 'Unplanned', 'Machine malfunction', 'By itself']],
}
const oil = {
  products: [['Refined soybean oil, bulk', 'Tank level LT-7', 'Kilogram', '', 'Tonne'], ['Refined soybean oil, 1 L', 'Bottle filler, 1 pulse a bottle', 'Bottle', 'Carton of 12', 'Tonne'], ['Refined soybean oil, 5 L', 'Bottle filler, 1 pulse a bottle', 'Jerrycan', 'Carton of 4', 'Tonne'], ['Soybean cake', 'Belt scale WT-2, 1 pulse is 10 kg', 'Kilogram', 'Bag of 50 kg', 'Tonne'], ['Crude oil, not sold', 'Tank level LT-7', 'Kilogram', '', 'Tonne']],
  units: [['Bottle', 'Counted', '1 L, 0.918 kg', 0, '1 product'], ['Carton', 'Pack', '12 bottles', 0, '1 product, 1 kiosk'], ['Jerrycan', 'Counted', '5 L, 4.59 kg', 0, '1 product'], ['Bag', 'Pack', '50 kg', 0, '1 product'], ['Kilogram', 'Weight', '1 kg', 0, '2 products'], ['Tonne', 'Weight', '1,000 kg', 1, '5 products, reports']],
  shows: ['Bottles a minute, tonnes an hour', '208 cartons, 2,500 bottles', 'Tonne', '1.8 t, 1,961 L', 'Set on each item'],
  readings: [['Temperature', '°C', ['°F'], 0, 22, ''], ['Vacuum', 'mbar', ['Pa', 'Torr'], 1, 2, '1 sends Pa'], ['Pressure', 'bar', ['kPa', 'psi'], 1, 8, ''], ['Mass flow', 't/h', ['kg/h'], 1, 5, '2 send kg/h'], ['Level', 't', ['%', 'm'], 1, 7, 'From % and tank size'], ['Motor current', 'A', ['% of full load'], 0, 9, ''], ['Speed', 'rpm', ['Hz'], 0, 4, ''], ['Free fatty acid', '%', ['mg KOH/g'], 2, 1, ''], ['Power', 'kW', ['W', 'hp'], 0, 3, ''], ['Energy', 'kWh', ['MWh'], 0, 3, '']],
  checks: [['Free fatty acid', 'Check', 'Under 0.1%', 'Every 4 h', 'Quality engineer', 'Storage tank held'], ['Peroxide value', 'Check', 'Under 2 meq/kg', 'Every shift', 'Quality engineer', 'Storage tank held'], ['Seed moisture', 'Check', '9 to 13%', 'Each truck', 'Quality engineer', 'Truck turned away'], ['Oil left in the cake', 'Check', '6 to 8%', 'Every 4 h', 'Quality engineer', 'Press operator called'], ['Seed at the cooker', 'Check', '100 to 110 °C', 'Every hour', 'Press operator', 'Supervisor called'], ['Bottle weight', 'Check', '915 to 925 g', '5 bottles, every hour', 'Bottling operator', 'Cartons held'], ['Cap and date code', 'Check', 'Pass or fail, photo', '5 bottles, every hour', 'Bottling operator', 'Supervisor called'], ['Rejects', 'Record', 'Machine, cause, count', 'When it happens', 'Bottling operator', ''], ['Press worm change', 'Record', 'Expeller, hours run', 'When it happens', 'Press operator', ''], ['Machine fault', 'Record', 'Machine, problem, photo', 'When it happens', 'Every position', 'Opens a job'], ['Boiler and refinery round', 'Round', '14 points', 'Every shift', 'Plant engineer', 'Opens a job']],
  people: [['Zainab U.', 'Plant head', 'Factory Manager', ''], ['Kola A.', 'Shift supervisor', 'Floor Supervisor', ''], ['Hauwa D.', 'Quality engineer', 'Quality Inspector', 'T-03'], ['Femi A.', 'Plant engineer', 'Maintenance Technician', 'T-03'], ['Zubair B.', 'Bottling operator', 'Machine Operator', 'T-01'], ['Rabi L.', 'Press operator', 'Machine Operator', '']],
  reasons: [['Motor overload', 'Unplanned', 'Machine malfunction', 'By itself'], ['Choke in the cooker', 'Unplanned', 'Machine malfunction', 'By itself'], ['Vacuum lost', 'Unplanned', 'Machine malfunction', 'By itself'], ['Steam pressure low', 'Unplanned', 'Other', 'Kiosk'], ['Power dip', 'Unplanned', 'Electricity down', 'By itself'], ['Press worm change', 'Planned', 'Other', 'Kiosk'], ['No bottles', 'Unplanned', 'Other', 'Kiosk'], ['Cap jam', 'Unplanned', 'Machine malfunction', 'Kiosk'], ['Label roll change', 'Planned', 'Other', 'Kiosk'], ['Cleaning', 'Planned', 'Other', 'Kiosk']],
}
const rice = {
  products: [['Parboiled long grain, 50 kg', 'Bagger B-1, 1 pulse a bag', 'Bag', 'Bag of 50 kg', 'Bag'], ['Parboiled long grain, 25 kg', 'Bagger B-1, 1 pulse a bag', 'Bag', 'Bag of 25 kg', 'Bag'], ['Broken rice', 'By hand at the bagger', 'Kilogram', 'Bag of 50 kg', 'Tonne'], ['Rice bran', 'By hand at the by-product bin', 'Kilogram', 'Bag of 40 kg', 'Tonne']],
  units: [['Kilogram', 'Weight', '1 kg', 0, '2 products'], ['Bag', 'Pack', 'Set on each product', 0, '4 products'], ['Tonne', 'Weight', '1,000 kg', 1, 'Paddy, husk, bran, reports']],
  shows: ['Bags an hour, tonnes an hour', '432 bags, 21.6 t', 'Bag', '38 bags of 50 kg', 'Bag'],
  readings: [['Moisture', '%', [], 1, 1, ''], ['Mass flow', 't/h', ['kg/h'], 1, 2, ''], ['Level', '%', ['t', 'm'], 0, 2, ''], ['Motor current', 'A', ['% of full load'], 0, 1, ''], ['Motor load', '%', ['A'], 0, 2, ''], ['Rejected', '%', [], 1, 1, ''], ['Energy', 'kWh', ['MWh'], 0, 1, '']],
  checks: [['Paddy moisture', 'Check', '12 to 14%', 'Each truck', 'Quality engineer', 'Paddy goes to the dryer'], ['Broken grains', 'Check', 'Under 10%', 'Every 2 h', 'Quality engineer', 'Bags held'], ['Whiteness', 'Check', '38 to 42', 'Every 2 h', 'Quality engineer', 'Mill operator called'], ['Metal test pieces', 'Check', 'All three rejected', 'Every 4 h', 'Quality engineer', 'Bags since the last pass held'], ['Bag weight', 'Check', '50.0 to 50.3 kg', '5 bags, every hour', 'Quality engineer', 'Bags held'], ['Husked in one pass', 'Check', '80 to 90%', 'Every 2 h', 'Mill operator', 'Roll gap set again'], ['Paddy left after the separator', 'Check', 'No more than 1 in 100 g', 'Every 2 h', 'Mill operator', 'Supervisor called'], ['Rubber roll change', 'Record', 'Husker, hours run', 'When it happens', 'Mill operator', ''], ['Machine fault', 'Record', 'Machine, problem, photo', 'When it happens', 'Every position', 'Opens a job'], ['Belts and bearings round', 'Round', '16 points', 'Every shift', 'Plant engineer', 'Opens a job']],
  people: [['Ibrahim S.', 'Plant head', 'Factory Manager', ''], ['Ladi M.', 'Shift supervisor', 'Floor Supervisor', ''], ['Aminu S.', 'Quality engineer', 'Quality Inspector', ''], ['Sule M.', 'Plant engineer', 'Maintenance Technician', ''], ['Danjuma K.', 'Mill operator', 'Machine Operator', '']],
  reasons: [['Screen blinding', 'Unplanned', 'Machine malfunction', 'Kiosk'], ['Husker choke', 'Unplanned', 'Machine malfunction', 'By itself'], ['Rubber roll change', 'Planned', 'Other', 'Kiosk'], ['Power dip', 'Unplanned', 'Electricity down', 'By itself'], ['Paddy too wet', 'Unplanned', 'Other', 'Kiosk'], ['Cleaning', 'Planned', 'Other', 'Kiosk']],
}
// Bottled water has the treatment of a sachet plant and another line behind it.
const bottled = {
  ...water,
  products: [['Bottled water, 75 cl', 'Filler BF-1, 1 pulse a bottle', 'Bottle', 'Pack of 12', 'Bottle']],
  units: [['Bottle', 'Counted', '0.75 L', 0, '1 product'], ['Pack', 'Pack', '12 bottles, 9 L', 0, '1 product'], ['Pallet', 'Pack', '120 packs', 0, ''], ['m³', 'Volume', '1,000 L', 1, '2 tanks'], ['Roll', 'Counted', 'Shrink film, 25 kg', 0, '1 material']],
  shows: ['Bottles an hour', '1,183 packs, 14,200 bottles', 'Bottle', '12 packs and 5 bottles', 'Bottle'],
  readings: [['Pressure', 'bar', ['kPa', 'psi'], 1, 1, ''], ['Pressure drop', 'bar', ['kPa', 'mbar'], 1, 1, ''], ['Flow', 'm³/h', ['L/min', 'L/h'], 1, 2, ''], ['Level', '%', ['m', 'm³'], 0, 2, ''], ['Salt rejection', '%', [], 1, 1, ''], ['UV intensity', '%', ['W/m²'], 0, 1, '']],
  checks: [['Conductivity', 'Check', 'Under 20 µS/cm', 'Every 2 h', 'Quality engineer', 'Bottles held'], ['Fill volume', 'Check', '745 to 760 ml', '10 bottles, every 2 h', 'Quality engineer', 'Bottles held'], ['Cap and leak', 'Check', 'Pass or fail', '10 bottles, every hour', 'Filler operator', 'Supervisor called'], ['Label and date code', 'Check', 'Pass or fail, photo', '5 bottles, every hour', 'Filler operator', 'Packs held'], ['Coliform plate', 'Check', 'None found, photo', '2 bottles a day', 'Quality engineer', 'Plant head called'], ['Rejects', 'Record', 'Machine, cause, count', 'When it happens', 'Filler operator', ''], ['Machine fault', 'Record', 'Machine, problem, photo', 'When it happens', 'Every position', 'Opens a job'], ['Treatment round', 'Round', '10 points', 'Every shift', 'Plant engineer', 'Opens a job']],
  people: [['Tunde B.', 'Plant head', 'Factory Manager', ''], ['Nneka U.', 'Shift supervisor', 'Floor Supervisor', ''], ['Bisi A.', 'Quality engineer', 'Quality Inspector', ''], ['Chidi O.', 'Plant engineer', 'Maintenance Technician', ''], ['Peter E.', 'Filler operator', 'Machine Operator', '']],
  reasons: [['Preform jam', 'Unplanned', 'Machine malfunction', 'Kiosk'], ['Label roll change', 'Planned', 'Other', 'Kiosk'], ['Shrink film change', 'Planned', 'Other', 'Kiosk'], ['Air pressure low', 'Unplanned', 'Machine malfunction', 'By itself'], ['Power dip', 'Unplanned', 'Electricity down', 'By itself'], ['Cleaning', 'Planned', 'Other', 'Kiosk']],
}
// Plant D fills sachets too, on six fillers and with no verification tank.
const small = {
  ...water,
  products: [['Pure water, 50 cl sachet', 'Fillers F1 to F6, 1 pulse a sachet', 'Sachet', 'Bag of 20', 'Bag']],
  checks: water.checks.filter(([name]) => name !== 'Lead after a trip'),
  people: [['Kunle A.', 'Plant head', 'Factory Manager', ''], ['Emeka J.', 'Shift supervisor', 'Floor Supervisor', ''], ['Ngozi P.', 'Quality engineer', 'Quality Inspector', ''], ['Sani D.', 'Plant engineer', 'Maintenance Technician', ''], ['Blessing I.', 'Filling operator', 'Machine Operator', '']],
  reasons: water.reasons.filter(([name]) => name !== 'No water in T4'),
}
// A plant that was added here: what its type of factory brings, and nobody yet.
export const byIndustry = { 'Sachet and bottled water': small, 'Rice milling': rice, 'Edible oil': oil, 'Poultry farm': poultry }
const blank = { products: [], units: [['Kilogram', 'Weight', '1 kg', 1, '']], shows: ['The machine’s own unit', 'Packs first', 'Stock unit', 'Packs and loose units', 'Stock unit'], readings: [['Temperature', '°C', ['°F'], 0, 0, '']], checks: [], people: [], reasons: [['Power dip', 'Unplanned', 'Electricity down', 'By itself'], ['Cleaning', 'Planned', 'Other', 'Kiosk']] }
const own = { 'koyo-1': water, 'plant-b': bottled, 'plant-d': small, 'rice-mill': rice, 'oil-mill': oil, 'poultry-farm': poultry }
export const industryOf = (id) => own[id] ?? { ...(byIndustry[plantDocs[id]?.industry] ?? blank), people: [] }

// ---- Alarm definitions. The limit is kept here and nowhere else: a tag, a
// drawing and a trend read it from the definition, so changing it in one place
// changes it everywhere. Rows for machines that are alike are one line.
const extra = {
  'koyo-1': [['T4 failed verification', 'Sample at SP-2', 'Above 5 µg/L', 'P2', '15 min'], ['Diesel runs out soon', 'Worked out', 'Under 48 h', 'P3', 'This shift']],
  'poultry-farm': [['Light level low', 'By hand', 'Under 10 lux', 'P3', 'This shift']],
}
const urgent = /lead|tempera.*high|ammonia|vacuum|cold room/i
const trips = { 'oil-mill': 'Stops the expeller', 'poultry-farm': 'Starts every fan' }
export function alarmDefinitions(plant) {
  const found = {}
  for (const [key, t] of Object.entries(tagsOfPlant(plant))) {
    for (const [k, side, words] of [['hi_hi', 'high-high', 'Above'], ['lo_lo', 'low-low', 'Under'], ['hi', 'high', 'Above'], ['lo', 'low', 'Under']]) {
      if (t[k] == null) continue
      const alike = t.label.match(/^([A-Z]+-?)(\d+) (.+)$/)
      const what = alike ? alike[3] : t.label
      const id = `${alike ? alike[1] : key}/${what}/${k}/${t[k]}`
      ;(found[id] ??= { what, side, limit: `${words} ${t[k]}${t.unit === '%' ? '%' : ` ${t.unit}`}`, trip: k.length > 2, k, keys: [], codes: [] }).keys.push(key)
      if (alike) found[id].codes.push(alike[1] + alike[2])
    }
  }
  const rows = Object.values(found).map((r) => {
    const title = `${r.what[0].toUpperCase()}${r.what.slice(1)} ${r.side}`
    const name = r.codes.length > 1 ? title : r.codes.length ? `${r.codes[0]} ${title.toLowerCase()}` : title
    const priority = r.trip ? 'P1' : urgent.test(title) ? 'P2' : 'P3'
    return [name, r.codes.length > 1 ? `${r.codes[0]} to ${r.codes.at(-1)}` : r.keys[0], r.limit, priority, r.trip ? trips[plant] ?? 'Trips the line' : { P2: '15 min', P3: 'This shift' }[priority], r.keys, r.k]
  })
  return [...rows, ...(extra[plant] ?? []).map((r) => [...r, [], null])].sort((a, b) => a[3].localeCompare(b[3]))
}

export const reasonsOf = (id) => industryOf(id).reasons.filter((r) => r[3] !== 'By itself' || /dip|choke|overload|lost/i.test(r[0])).map((r) => r[0])

// ---- What a position does, from the plant’s checks and records.
const does = (id, title) => industryOf(id).checks.filter((c) => c[4] === title || (c[4] === 'Every position' && !/keeper/.test(title)))
export const workOf = (id, title) => {
  const rows = does(id, title).map(([name, kind, limits, often, , fails]) => ({ name, kind, limits, often, fails }))
  return { checks: rows.filter((r) => r.kind === 'Check'), records: rows.filter((r) => r.kind !== 'Check'), people: industryOf(id).people.filter((p) => p[1] === title).map((p) => p[0]) }
}
