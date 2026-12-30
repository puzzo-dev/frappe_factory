// Dashboard figures per plant and period, as [this period, the one before].
// Every total on the page is worked out from these, so the cards, the charts
// and the plant filter always agree.
import { hasERPNext, sees } from '@/stores/session'
import { plants, plantById } from './plants'
import { alarms, trips } from './records'
import { sampleLists } from './lists'
import { now } from '../data/clock'

export const periods = [
  { value: 'today', label: 'Today', before: 'vs yesterday', words: 'today' },
  { value: 'week', label: 'This week', before: 'vs last week', words: 'this week' },
  { value: 'month', label: 'This month', before: 'vs last month', words: 'this month' },
]

// A plant counts for its planned hours in a company-wide percentage.
const hours = { 'koyo-1': 5, 'oil-mill': 4, 'plant-b': 4, 'rice-mill': 2, 'poultry-farm': 2 }

const oee = {
  today: { 'koyo-1': [70, 78], 'oil-mill': [61, 66], 'plant-b': [82, 83], 'rice-mill': [88, 87], 'poultry-farm': [79, 80] },
  week: { 'koyo-1': [76, 79], 'oil-mill': [71, 74], 'plant-b': [84, 85], 'rice-mill': [89, 88], 'poultry-farm': [80, 81] },
  month: { 'koyo-1': [80, 77], 'oil-mill': [77, 75], 'plant-b': [85, 84], 'rice-mill': [90, 89], 'poultry-farm': [81, 82] },
}
const attainment = {
  today: { 'koyo-1': [70, 87], 'oil-mill': [73, 76], 'plant-b': [91, 93], 'rice-mill': [96, 97], 'poultry-farm': [75, 74] },
  week: { 'koyo-1': [83, 86], 'oil-mill': [79, 80], 'plant-b': [91, 90], 'rice-mill': [96, 95], 'poultry-farm': [76, 77] },
  month: { 'koyo-1': [86, 84], 'oil-mill': [80, 79], 'plant-b': [90, 89], 'rice-mill': [95, 94], 'poultry-farm': [76, 75] },
}
// Unplanned minutes lost, by reason and plant.
const lost = {
  today: {
    'Motor overload': { 'oil-mill': 65 },
    'Quality hold': { 'koyo-1': 32 },
    'Seal temperature low': { 'koyo-1': 14 },
    'Needs a reason': { 'koyo-1': 10, 'rice-mill': 4 },
    'Screen blinding': { 'rice-mill': 9 },
    'Power dip': { 'plant-b': 7 },
    'Film change': { 'koyo-1': 6 },
    'Egg grader jam': { 'poultry-farm': 5 },
    'Jaw jam': { 'koyo-1': 4 },
  },
  week: {
    'Motor overload': { 'oil-mill': 150, 'rice-mill': 64 },
    'Power dip': { 'koyo-1': 70, 'plant-b': 60, 'rice-mill': 31, 'poultry-farm': 25 },
    'Quality hold': { 'koyo-1': 104, 'plant-b': 20, 'poultry-farm': 30 },
    'Seal temperature low': { 'koyo-1': 121 },
    'Film change': { 'koyo-1': 98 },
    'Needs a reason': { 'koyo-1': 40, 'oil-mill': 20, 'rice-mill': 27 },
  },
  month: {
    'Power dip': { 'koyo-1': 330, 'plant-b': 240, 'oil-mill': 120, 'rice-mill': 120, 'poultry-farm': 95 },
    'Motor overload': { 'oil-mill': 480, 'rice-mill': 262 },
    'Seal temperature low': { 'koyo-1': 611 },
    'Film change': { 'koyo-1': 508 },
    'Quality hold': { 'koyo-1': 226, 'plant-b': 60, 'oil-mill': 50, 'poultry-farm': 60 },
    'Needs a reason': { 'koyo-1': 150, 'oil-mill': 63, 'rice-mill': 80, 'poultry-farm': 30 },
  },
}
const lostBefore = {
  today: { 'koyo-1': 58, 'oil-mill': 31, 'plant-b': 12, 'rice-mill': 9, 'poultry-farm': 5 },
  week: { 'koyo-1': 391, 'oil-mill': 142, 'plant-b': 71, 'rice-mill': 84, 'poultry-farm': 42 },
  month: { 'koyo-1': 2010, 'oil-mill': 790, 'plant-b': 331, 'rice-mill': 402, 'poultry-farm': 222 },
}
// ERPNext counts, one row a plant: Work Orders completed in each period, items
// short, inspections and rejects, and the week's Production Plan.
const erp = {
  'koyo-1': { done: [1, 9, 38], short: ['Antiscalant'], inspected: [4, 1], plan: 71 },
  'oil-mill': { done: [1, 7, 29], short: ['Bleaching earth'], inspected: [2, 0], plan: 73 },
  'plant-b': { done: [2, 11, 44], short: [], inspected: [2, 0], plan: 88 },
  'rice-mill': { done: [1, 6, 26], short: [], inspected: [1, 0], plan: 91 },
  'poultry-farm': { done: [1, 7, 30], short: [], inspected: [2, 0], plan: 76 },
  'plant-d': { done: [0, 3, 21], short: [], inspected: [0, 0], plan: null },
}
const daily = {
  'rice-mill': [92, 95, 94, 97, 93, 96, 98, 95, 94, 97, 96, 95, 97, 96],
  'plant-b': [88, 90, 86, 92, 91, 89, 93, 90, 92, 88, 91, 90, 93, 91],
  'koyo-1': [84, 86, 88, 83, 87, 90, 85, 88, 86, 89, 87, 84, 87, 70],
  'oil-mill': [80, 78, 82, 79, 81, 77, 83, 80, 78, 82, 79, 81, 76, 73],
  'poultry-farm': [74, 76, 73, 77, 75, 78, 76, 74, 77, 79, 76, 78, 74, 75],
}

const openOrder = (w) => ['Not Started', 'In Process', 'Stopped'].includes(w.state)
const mine = () => plants.filter((p) => sees(p.id))
const pick = (plant) => Object.keys(hours).filter((id) => (plant ? id === plant : sees(id)))
const mean = (table, ids, i) =>
  ids.length ? ids.reduce((s, id) => s + table[id][i] * hours[id], 0) / ids.reduce((s, id) => s + hours[id], 0) : null
const sum = (list) => list.reduce((a, b) => a + b, 0)
const list = new Intl.ListFormat('en', { type: 'conjunction' })

export const minutes = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')} min`)

export function dashboard(period, plant) {
  const ids = pick(plant)
  const all = plant ? [plant] : mine().map((p) => p.id)
  const from = (id) => erp[id] ?? { short: [], inspected: [0, 0], done: [0, 0, 0, 0], plan: null }
  const at = periods.findIndex((p) => p.value === period)
  const { before, words } = periods[at]
  const percent = (table) => {
    const [now, was] = [0, 1].map((i) => mean(table[period], ids, i))
    return now === null
      ? { value: null }
      : { value: Math.round(now), suffix: '%', delta: Math.round(now) - Math.round(was), deltaSuffix: ' pts', deltaCaption: before }
  }
  const byReason = Object.entries(lost[period])
    .map(([reason, by]) => ({ reason, minutes: sum(Object.entries(by).filter(([id]) => all.includes(id)).map(([, m]) => m)) }))
    .filter((r) => r.minutes)
    .sort((a, b) => b.minutes - a.minutes)
  const down = sum(byReason.map((r) => r.minutes))
  const downBefore = sum(ids.map((id) => lostBefore[period][id]))
  const active = alarms.filter((a) => all.includes(a.plant))
  const open = trips.filter((t) => all.includes(t.plant) && t.open)
  const rows = all.map(from)
  const short = rows.flatMap((r) => r.short)
  const shortAt = all.filter((id) => from(id).short.length).map((id) => plantById[id].name)
  const inspected = sum(rows.map((r) => r.inspected[0]))
  const rejected = sum(rows.map((r) => r.inspected[1]))
  const orders = sampleLists.workOrders.filter((w) => all.includes(w.plant) && openOrder(w)).sort((a, b) => a.due.localeCompare(b.due))
  const due = orders.filter((w) => w.due === '2026-11-22').length
  const planned = all.filter((id) => from(id).plan !== null && hours[id])

  // One row a plant: what needs somebody there, and what it makes. Nothing here
  // is added up across plants.
  const byPlant = all.map((id) => {
    const p = plantById[id]
    const here = sampleLists.plants.find((r) => r.name === id)
    return {
      id, name: p.name, status: p.status, made: p.made, planned: p.planned, unit: p.unit,
      done: p.made == null ? null : Math.min(100, Math.round((p.made / p.planned) * 100)),
      oee: oee[period][id]?.[0] ?? null,
      alarms: here.alarms, trips: here.trips, holds: here.holds,
      down: hours[id] ? sum(Object.values(lost[period]).map((by) => by[id] ?? 0)) : null,
      jobs: sampleLists.maintenance.filter((j) => j.plant === id && j.state !== 'Done').length,
      orders: orders.filter((w) => w.plant === id).length,
    }
  })
  const many = (n, help) => ({ value: n, suffix: ` of ${mine().length}`, help })

  return {
    byPlant,
    // For every plant: how many plants, never a sum of their records.
    plantCards: [
      { title: 'Plants running', ...many(mine().filter((p) => p.status === 'Running').length, 'Running with no alarm above P3') },
      { title: 'Stopped by a trip', ...many(new Set(open.map((t) => t.plant)).size, 'Plants with a line that a safety interlock has stopped') },
      { title: 'Alarms waiting', ...many(new Set(active.filter((a) => !a.by).map((a) => a.plant)).size, 'Plants where nobody has acknowledged an alarm yet') },
      { title: 'Behind plan', ...many(ids.filter((id) => attainment[period][id][0] < 90).length, 'Plants under 90% of their plan') },
      { title: 'Not reporting', ...many(mine().filter((p) => p.status === 'Offline').length, 'Plants that send no readings') },
    ],
    cards: [
      { title: 'OEE', ...percent(oee), target: 80, help: 'Availability × performance × quality, weighted by planned hours' },
      { title: 'Plan attainment', ...percent(attainment), help: 'Good output against plan' },
      ids.length
        ? { title: 'Unplanned downtime', value: down, format: minutes, delta: down - downBefore, deltaFormat: minutes, deltaCaption: before, negativeIsBetter: true, help: 'Time lost to stops that were not planned' }
        : { title: 'Unplanned downtime', value: null, help: 'Time lost to stops that were not planned' },
      { title: 'Active alarms', value: active.length, help: `Alarms that have not cleared. ${active.filter((a) => !a.by).length} not acknowledged` },
      { title: 'Open interlock trips', value: open.length, help: open.length ? `Lines a safety interlock has stopped. ${plantById[open[0].plant].name}, ${open[0].stopped} min` : 'Lines a safety interlock has stopped' },
      { title: 'Open work orders', value: orders.length, help: `Submitted Work Orders that are not complete. ${due} due today` },
      { title: 'Completed work orders', value: sum(rows.map((r) => r.done[at])), help: `Work Orders completed ${words}` },
      ...(hasERPNext.value ? [{ title: 'Material shortages', value: short.length, help: short.length ? `Items short for open Work Orders. ${plant ? list.format(short) : `At ${list.format(shortAt)}`}` : 'Items short for open Work Orders' },
      { title: 'Quality inspections', value: inspected, help: `Quality Inspections submitted today. ${rejected} rejected` },
      { title: 'Production plan', value: planned.length ? Math.round(sum(planned.map((id) => erp[id].plan * hours[id])) / sum(planned.map((id) => hours[id]))) : null, suffix: '%', help: 'Produced against this week’s Production Plan, PP-2026-047' }] : []),
    ],
    oeeByPlant: pick().map((id) => ({ plant: plantById[id].name, id, oee: oee[period][id][0] })).sort((a, b) => b.oee - a.oee),
    lostByReason: byReason.slice(0, 6),
    lostByPlant: byPlant.filter((r) => r.down).map((r) => ({ plant: r.name, id: r.id, minutes: r.down })).sort((a, b) => b.minutes - a.minutes),
    attainment: Array.from({ length: 14 }, (_, i) => ({
      day: `2026-11-${String(9 + i).padStart(2, '0')}`,
      ...Object.fromEntries(ids.map((id) => [plantById[id].name, daily[id][i]])),
    })),
    attainmentSeries: ids.map((id) => plantById[id].name),
    orders: all.map((id) => ({ plant: id, name: plantById[id].name, rows: orders.filter((w) => w.plant === id).map((w) => ({ ...w, late: w.due < now().toISOString().slice(0, 10) })) })).filter((g) => g.rows.length),
    words,
  }
}
