// Water, power and consumables of each plant, dated 22 Nov 2026 at 08:46.
import { reactive } from 'vue'
import { user } from '@/stores/session'
import { today } from './dates'
import { pageOf } from './plantPage'
import { plantById } from './plants'
import { preview } from './preview'

const card = (title, value, left, detail, tone = null) => ({ title, value, suffix: '%', deltaCaption: left, note: detail, progress: { value }, tone })
const water = [
  card('T1 raw water', 58, '14 h left at 4.8 m³/h', '11.6 of 20 m³'),
  card('T2 permeate', 70, '3.1 h left, RO running', '3.5 of 5 m³'),
  card('T4 verification', 0, 'Drained after the trip', '0 of 2 m³'),
  card('T5 quarantine', 46, 'Full in 1 h 10 min', '2.3 of 5 m³'),
]
const S = (name, title, where, have, rate, reorder, left, store, state = '') => ({ name, title, where, have, rate, reorder, left, store, state })
const koyo = [
  S('ANTI-25L', 'Antiscalant', 'DP-1, before RO', '38 L', '1.7 L/h', '48 h', '22 h', '2 drums of 25 L', 'Reorder'),
  S('CACL2-25L', 'Mineral A, CaCl₂', 'DP-3A', '46 L', '1.2 L/h', '48 h', '38 h', '4 drums of 25 L', 'Reorder'),
  S('NAHCO3-25', 'Mineral B, NaHCO₃', 'DP-3B', '51 L', '1.2 L/h', '48 h', '42 h', '6 bags of 25 kg', 'Reorder'),
  S('MGSO4-25', 'Mineral C, MgSO₄', 'DP-3C', '60 L', '0.8 L/h', '48 h', '3.1 days', '5 bags of 25 kg'),
  S('FILM-320', 'Sachet film 320 mm', 'Fillers F1 to F10', '52 rolls', '34 a day', '24 h', '1.5 days', '70 rolls'),
  S('CART-5U', 'Cartridge filter 5 µm', 'CF-201', '9 days old', 'ΔP 0.6 of 1.0 bar', '3 days', '21 days', '12 cartridges'),
  S('CART-1U', 'Cartridge filter 1 µm', 'CF-301', '9 days old', 'ΔP 0.3 of 1.0 bar', '3 days', '21 days', '10 cartridges'),
  S('UV-LAMP', 'UV lamp', 'UV-301', '6,920 h', '24 h a day', '30 days', '87 days', '1 spare'),
  S('DIESEL', 'Diesel', 'Gen-1, tank DT-1', '560 L', '13.7 L/h', '36 h', '41 h', 'None'),
]
const states = {
  live: { values: 'koyo-1.tripped' },
  diesel: {
    values: 'koyo-1.tripped',
    alert: { theme: 'amber', title: 'Diesel is under its reorder point, 31 h left', description: 'MR-0201 for 1,500 L was raised at 06:10 and waits for approval in ERPNext.', action: 'Open MR-0201' },
    change: { name: 'DIESEL', have: '440 L', left: '31 h', state: 'Requested' },
  },
  grid: { values: 'koyo-1.grid' },
  unmeasured: {
    values: 'koyo-1.no-power-signal',
    alert: { theme: 'amber', title: 'Grid and generator can’t be told apart yet', description: 'No tag of this plant says which one is on. Ask for the changeover switch’s signal on the edge box, then add it as a tag, or log changes by hand.', action: 'Add the tag', route: 'PlantTags' },
  },
}
// The other plants count down what their plant page does: used by, on hand, use
// rate, reorder point and what is in store.
const used = {
  'oil-mill': { 'Seed in silo': ['Seed cleaner', '84 t', '1.8 t/h', '24 h', '1 truck due today'], 'Bleaching earth': ['Bleacher', '390 kg', '15 kg/h', '48 h', '6 bags of 25 kg'], '1 L bottles': ['Oil filler', '51,200', '666 an hour', '2 days', '20,000'] },
  'plant-b': { 'Preforms and caps': ['Blow moulder', '75,600', '1,500 an hour', '24 h', '40,000'], Labels: ['Labeller', '122,400', '1,500 an hour', '24 h', '12 rolls'], 'Shrink film': ['Shrink wrapper', '4 rolls', '5 a day', '24 h', '2 rolls'], Diesel: ['Generator', '1,100 L', '18 L/h', '36 h', 'None'] },
  'rice-mill': { 'Paddy in silos': ['Pre-cleaner', '34 t', '3.6 t/h', '6 h', '2 trucks due today'], '50 kg bags': ['Bagger', '1,800', '42 an hour', '24 h', '5,000'], Diesel: ['Generator', '480 L', '14.5 L/h', '36 h', 'None'] },
  'poultry-farm': { 'Feed in bin': ['Houses H1 to H4', '0.9 t', '130 kg/h', '12 h', 'Next batch at 11:00'], 'Maize in silo': ['Feed mill', '8.4 t', '2 t a day', '3 days', 'None'], 'Egg trays': ['Egg grader', '1,100', '440 a day', '2 days', '2,000'], Diesel: ['Generator', '290 L', '5.6 L/h', '36 h', 'None'] },
  'plant-d': { 'Raw water T1': ['RO', '12.4 m³', '', '', ''], 'Sachet film': ['Fillers F1 to F6', '21 rolls', '', '24 h', '30 rolls'], Diesel: ['Generator', '420 L', '', '36 h', 'None'] },
}
const others = (plant) => {
  const rows = Object.values(pageOf(plant).states)[0].timeLeft
  return {
    cards: rows.slice(0, 4).map(([title, left, pct]) => card(title, pct, /\d (h|days?)$/.test(left) ? `${left} left` : left, null)),
    stock: rows.map(([title, left, pct, low]) => {
      const [where, have, rate, reorder, store] = used[plant][title]
      return S(title.toUpperCase().replace(/\W+/g, '-'), title, where, have, rate, reorder, left, store, low ? 'Reorder' : '')
    }),
    values: null,
  }
}
// What was logged or asked for here, on top of the sample.
const changed = reactive({})
const amountOf = (text) => [parseFloat(text.replace(/,/g, '')), text.replace(/^[\d,.]+\s*/, '')]
function withStock(plant, r) {
  const c = changed[`${plant}/${r.name}`]
  if (!c) return r
  const row = { ...r, ...(c.asked && { state: 'Requested' }) }
  if (!c.added) return row
  const [have, unit] = amountOf(r.have)
  const [rate, per] = amountOf(r.rate || '0')
  row.have = `${(+(have + c.added).toFixed(1)).toLocaleString('en')}${unit ? ` ${unit}` : ''}`
  const hours = rate ? ((have + c.added) / rate) * (/day/.test(per) ? 24 : 1) : null
  if (hours) row.left = hours < 48 ? `${Math.round(hours)} h` : `${+(hours / 24).toFixed(1)} days`
  const [limit, limitUnit] = amountOf(r.reorder || '0')
  if (hours && hours > limit * (/day/.test(limitUnit) ? 24 : 1) && !c.asked) row.state = ''
  return row
}
const entry = (plant, id) => (changed[`${plant}/${id}`] ??= { added: 0, asked: '', refills: [] })
export function logRefill(plant, id, { amount, batch }) {
  const c = entry(plant, id)
  const unit = amountOf(sampleResources(plant).stock.find((r) => r.name === id).have)[1]
  c.added += amount
  c.refills.unshift({ name: `STE-${1883 + Object.values(changed).reduce((n, x) => n + x.refills.length, 0)}`, at: '2026-11-22T08:46:00', amount: `${amount} ${unit}`, batch, by: user.value.name })
}
export const requestItems = (plant, ids) => ids.forEach((id) => (entry(plant, id).asked = 'MR-0202'))
export function sampleResources(plant) {
  const page = resourcesOf(plant)
  return { ...page, stock: page.stock.map((r) => withStock(plant, r)) }
}
function resourcesOf(plant) {
  if (plant !== 'koyo-1') return others(plant)
  const { change, ...state } = states[preview.state] ?? states.live
  return { cards: water, stock: koyo.map((r) => (r.name === change?.name ? { ...r, ...change } : r)), ...state }
}

const history = [83, 62, 41, 25, 50, 34, 58, 42, 38]
const F = (label, value, more) => ({ label, value, ...more })
const refills = [
  { name: 'STE-1882', at: '2026-11-20T09:10:00', amount: '25 L', batch: 'ANTI-2611', by: 'Halima S.' },
  { name: 'STE-1861', at: '2026-11-17T14:32:00', amount: '25 L', batch: 'ANTI-2611', by: 'Halima S.' },
  { name: 'STE-1840', at: '2026-11-14T08:05:00', amount: '25 L', batch: 'ANTI-2609', by: 'Musa A.' },
]
export function sampleResource(plant, id) {
  const row = sampleResources(plant).stock.find((r) => r.name === id) ?? koyo[0]
  const c = changed[`${plant}/${id}`]
  return {
    id: row.name, title: row.title, subtitle: `${row.left} left`, icon: 'lucide-package', row,
    status: row.state ? [row.state === 'Reorder' ? 'Under its reorder point' : 'Requested', row.state === 'Reorder' ? 'amber' : 'blue'] : ['Enough', 'green'],
    cards: [
      { title: 'Runs out in', value: row.left },
      { title: 'On hand', value: row.have },
      { title: 'Use rate', value: row.rate || 'Not measured' },
    ],
    chart: { title: 'On hand', unit: row.have.replace(/^[\d,.]+\s*/, ''), data: history.map((v, i) => ({ day: `2026-11-${14 + i}`, value: v })) },
    refills: [...(c?.refills ?? []), ...(plant === 'koyo-1' ? refills : [])],
    sections: [
      { label: 'Stock', fields: [F('Reorder at', row.reorder ? `${row.reorder} of use` : 'Not set'), F('In store', row.store), F('Used by', row.where), F('Use rate from', plant === 'koyo-1' && /^DP-/.test(row.where) ? 'The dosing pump’s stroke counter, checked against the tank each shift' : 'What was used over the last 7 days')] },
      { label: 'In ERPNext', fields: [F('Item', row.name), F('Warehouse', `${plantById[plant].name} Stores`), F('Material request', row.state === 'Requested' ? `${c?.asked || 'MR-0201'}, waiting for approval` : 'None open')] },
    ],
    activity: [...(c?.asked ? [{ at: '08:46', who: user.value.name, text: `asked for more, ${c.asked}`, icon: 'lucide-plus' }] : []), ...(c?.refills ?? []).map((x) => ({ at: '08:46', who: x.by, text: `logged a refill of ${x.amount}`, icon: 'lucide-droplet' })), { at: '20 Nov, 09:10', who: 'Halima S.', text: 'logged a refill of 25 L', icon: 'lucide-droplet' }, { at: '17 Nov, 14:32', who: 'Halima S.', text: 'logged a refill of 25 L', icon: 'lucide-droplet' }, { at: today('06:00'), who: null, text: 'Under its reorder point', icon: 'lucide-triangle-alert' }].map((a) => ({ note: null, ...a, at: a.at.startsWith('2026') ? 'Today, 06:00' : a.at })),
  }
}
