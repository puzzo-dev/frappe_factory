import { plantOptions } from '@/data/plants'

const text = ['contains', 'is', 'is not', 'is set', 'is not set']
const pick = ['is', 'is not', 'is set', 'is not set']
const count = ['is more than', 'is less than', 'is']

export const optionsFor = (f) => {
  if (f.type === 'plant') return plantOptions.value
  const options = f.options ?? (f.theme && Object.keys(f.theme))
  return options?.map((o) => ({ label: f.labels?.[o] ?? o, value: o }))
}
export const operatorsFor = (f) => (optionsFor(f) ? pick : /number|percent|duration|progress/.test(f.type) ? count : text)
