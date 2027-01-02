// The device a word stands for: its own code, a tag of it, a sample point on it, or
// a code inside a longer text.
import { devicesOfPlant, tagsOfPlant } from '@/data/hmi'

// Sample points have no device of their own: they are taps on one.
const points = { 'koyo-1': { 'SP-1': 'UV-301', 'SP-2': 'T4' } }
export function deviceNamed(plant, text = '') {
  const all = devicesOfPlant(plant)
  const tags = tagsOfPlant(plant)
  const word = text?.split?.(/[\s,]/)[0] ?? ''
  return [text, word].find((t) => all[t]) ?? points[plant]?.[word] ?? tags[word]?.device ?? Object.entries(tags).find(([k]) => word && k.startsWith(`${word}.`))?.[1].device
    ?? Object.keys(all).sort((a, b) => b.length - a.length).find((c) => new RegExp(`(^|[^\\w-])${c}([^\\w-]|$)`).test(text ?? '')) ?? null
}
