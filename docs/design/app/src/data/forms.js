// The form behind a list's New button. In the app: `useNewDoc(doctype)`, with
// the plant's defaults set, and `insert` where it is saved.
import { listForms } from '@/sample/forms'

export const listForm = (name, plant, row) => listForms[name]?.(plant, row) ?? null
