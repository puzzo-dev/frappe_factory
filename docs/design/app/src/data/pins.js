// The tags a plant pins, `Plant.pinned_tags`: they are the cards at the top of the
// Trends tab and the charts under them. A tag is pinned from the Tags tab.
//   In the app: useDoc('Plant').setValue({ pinned_tags })
import { plantDocs, tagsOfPlant, valuesOf } from '@/data/hmi'
import { trendSeries } from '@/data/trends'
import { typed } from '@/sample/devices'
import { withUnit } from '@/utils/format'

export const MAX_PINS = 6
export const pinsOf = (plant) => plantDocs[plant].pinned_tags
export const setPins = (plant, keys) => (plantDocs[plant].pinned_tags = keys.slice(0, MAX_PINS))
export const isPinned = (plant, key) => pinsOf(plant).includes(key)
// False when there is no room for another one.
export function togglePin(plant, key) {
  const now = pinsOf(plant)
  if (now.includes(key)) return setPins(plant, now.filter((k) => k !== key)), true
  if (now.length >= MAX_PINS) return false
  setPins(plant, [...now, key])
  return true
}
const ink = { Trip: 'var(--ink-red-7)', Alert: 'var(--ink-amber-7)', Old: 'var(--ink-gray-5)' }
const theme = { Trip: 'red', Alert: 'amber', Old: 'gray' }
const limitText = (t) => {
  if (t.hi_hi != null) return `Trip at ${t.hi_hi}`
  if (t.lo != null && t.hi != null) return `Band ${t.lo} to ${t.hi}`
  if (t.hi != null) return `Alert at ${t.hi}`
  return t.lo != null ? `Alert under ${t.lo}` : t.lo_lo != null ? `Trip under ${t.lo_lo}` : ''
}
// The props of a frappe-ui NumberCard for each pinned tag.
export function pinCards(plant, values, live) {
  const now = valuesOf(values).tags
  return pinsOf(plant).filter((key) => tagsOfPlant(plant)[key]).map((key) => {
    const t = tagsOfPlant(plant)[key]
    const v = now[key] ?? (plant === 'koyo-1' && typed[key] ? { value: +typed[key] } : {})
    const n = typeof v.value === 'number' ? v.value : null
    const state = n == null ? null : live !== 'Live' ? 'Old' : (t.hi_hi != null && n >= t.hi_hi) || (t.lo_lo != null && n <= t.lo_lo) ? 'Trip' : (t.hi != null && n >= t.hi) || (t.lo != null && n <= t.lo) ? 'Alert' : null
    return {
      key, mark: state && { label: state, theme: theme[state] },
      card: {
        title: t.label, value: n == null ? '—' : n.toFixed(t.decimals), suffix: n == null || !t.unit ? '' : withUnit(t.unit), color: ink[state], deltaCaption: limitText(t) || key,
        sparkline: n == null ? undefined : { data: trendSeries(plant, key, '1h').filter((_, i) => i % 3 === 0).map((d) => d.value), color: ink[state] },
      },
    }
  })
}
