// The form behind a list's New button. In the app: `useNewDoc(doctype)`, with
// the plant's defaults set, and `insert` where it is saved.
import { listForms, recordForms } from '@/sample/forms'

export const listForm = (name, plant, row) => listForms[name]?.(plant, row) ?? null
// The Edit form of a Plant or a Kiosk, and what is added to one.
export const recordForm = (name, doc, row, title) => recordForms[name](doc, row, title)
