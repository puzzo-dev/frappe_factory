// What somebody changed on a sample record. It shows on the record, in its
// activity and in its list until the page is reloaded.
import { reactive } from 'vue'
import { user } from '@/stores/session'
import { sampleLists } from './lists'
import { preview } from './preview'

const kept = reactive({})
const keyOf = (page, id) => `${page}/${id ?? ''}/${preview.state}`

// Notes people add under Activity, by the page they are on.
export const notes = reactive({})
export const addNote = (page, note) => (notes[page] = [{ who: user.value.name, text: 'added a note', note, at: '08:46' }, ...(notes[page] ?? [])])

export function withChanges(page, id, doc) {
  const c = kept[keyOf(page, id)]
  return doc && c ? { ...doc, ...c.values, activity: [...c.log, ...(doc.activity ?? [])] } : doc
}
// `said` is the line in the activity: 'acknowledged it', or { text, note, icon, who }.
export function keep(page, id, values, said) {
  const c = (kept[keyOf(page, id)] ??= { values: {}, log: [] })
  Object.assign(c.values, values)
  if (said) c.log.unshift({ at: '08:46', who: user.value.name, note: null, icon: null, ...(typeof said === 'string' ? { text: said } : said) })
}
// A device or a tag has its own name inside its plant only.
export const rowOf = (list, name, plant) => sampleLists[list].find((r) => r.name === name && (!plant || r.plant === plant))
export const setRow = (list, name, values, plant) => Object.assign(rowOf(list, name, plant) ?? {}, values)
// The next number of a series, from the rows that are there.
export function nextName(list, prefix, width = 4) {
  const top = Math.max(...sampleLists[list].filter((r) => r.name.startsWith(prefix)).map((r) => parseInt(r.name.slice(prefix.length), 10)).filter(Number.isFinite), 0)
  return `${prefix}${String(top + 1).padStart(width, '0')}`
}
