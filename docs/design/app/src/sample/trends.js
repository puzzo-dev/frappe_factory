// Series for the Trends page: made from each tag's normal value, with Koyo 1's
// lead trip of 22 Nov written in.
import { tagsOfPlant } from '@/data/hmi'
import { sampleLists } from './lists'
import { sampleState } from './plantPage'

const now = Date.parse('2026-11-22T08:46:00Z')
export const ranges = [{ value: '1h', label: '1 h', hours: 1 }, { value: '8h', label: '8 h', hours: 8 }, { value: '24h', label: '24 h', hours: 24 }, { value: '7d', label: '7 days', hours: 168 }, { value: '30d', label: '30 days', hours: 720 }]
const typical = { 'AT-401.LEAD': 1.5, 'LT-101.LVL': 58, 'LT-201.LVL': 70, 'LT-401.LVL': 66, 'LT-501.LVL': 6, 'DP-101.DP': 0.4, 'DP-102.DP': 1.2, 'PT-201.PRES': 12.6, 'FT-201.FLOW': 6, 'UV-301.INT': 96, 'IX-501.USED': 12, 'RO-1.REJECT': 42, 'LT-901.LVL': 34, 'GEN-1.KW': 76 }
const events = {
  'koyo-1': [{ at: '2026-11-22T08:14:00', label: 'TRIP-0007', color: 'red' }, { at: '2026-11-22T07:40:00', label: 'Grid lost', color: 'gray' }, { at: '2026-11-22T05:32:00', label: 'F9 repair', color: 'gray' }],
}
export const savedTrends = {
  'koyo-1': [{ label: 'Lead and polishing', tags: ['AT-401.LEAD', 'LT-401.LVL', 'LT-501.LVL'] }, { label: 'RO health', tags: ['PT-201.PRES', 'FT-201.FLOW', 'DP-102.DP'] }],
}

export function trendTags(plant) {
  const defs = tagsOfPlant(plant)
  const known = Object.fromEntries(sampleLists.tags.filter((t) => t.plant === plant).map((t) => [t.name, t.title]))
  return Object.entries(defs).filter(([, t]) => t.unit).map(([name, t]) => ({ ...t, name, label: known[name] ?? t.label }))
}
const iso = (ms) => new Date(ms).toISOString().slice(0, 19)
export function trendSeries(plant, name, range) {
  const { hours } = ranges.find((r) => r.value === range)
  const t = tagsOfPlant(plant)[name]
  const base = typical[name] ?? (t.hi && t.lo ? (t.hi + t.lo) / 2 : t.hi ? t.hi * 0.7 : t.lo ? t.lo * 1.6 : 40)
  const n = 96
  const seed = [...name].reduce((s, c) => s + c.charCodeAt(0), 0)
  return Array.from({ length: n + 1 }, (_, i) => {
    const at = now - (n - i) * ((hours * 3600000) / n)
    let v = base * (1 + 0.035 * Math.sin(i / 6 + seed) + 0.015 * Math.sin(i * 1.9 + seed))
    const today = plant === 'koyo-1' && sampleState(plant)
    if (today && name === 'AT-401.LEAD' && hours <= 24 && at >= Date.parse('2026-11-22T07:46:00Z')) v = today.trend.data[Math.min(30, Math.round((at - Date.parse('2026-11-22T07:46:00Z')) / 120000))].value
    if (today?.status === 'Tripped' && hours <= 24) {
      const minutes = (at - Date.parse('2026-11-22T07:46:00Z')) / 60000
      if (name === 'LT-401.LVL' && minutes >= 28) v = Math.max(0, 66 - (minutes - 28) * 5)
      if (name === 'LT-501.LVL' && minutes >= 28) v = Math.min(46, 6 + (minutes - 28) * 1.3)
    }
    return { time: iso(at), value: +v.toFixed(t.decimals + 1) }
  })
}
export const trendEvents = (plant, range) => {
  const from = now - ranges.find((r) => r.value === range).hours * 3600000
  return (events[plant] ?? []).filter((e) => Date.parse(`${e.at}Z`) >= from)
}
