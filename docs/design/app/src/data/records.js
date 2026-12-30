// One record with what its page shows. In the app:
//   useDoc({ doctype, name })
// and, for the parts that come from elsewhere, the calls in the README's table.
import { withParts } from '@/data/recordParts'
import { addNote, keep, notes, rowOf, setRow, withChanges } from '@/sample/changes'
import { decisions, pageStates, sampleRecord, setField } from '@/sample/recordPages'
import { sampleResource } from '@/sample/resource'

export function useRecord(page, id, list) {
  const record = sampleResource(() => withParts(withChanges(page, id, sampleRecord(page, id, list)), list, list && rowOf(list, id)))
  // In the app: the DocType's own method, or `setValue`, then `reload`. `said`
  // is its line in the activity and `row` what changes in its list.
  record.save = (values, said, row) => {
    keep(page, id, values, said)
    if (row && list) setRow(list, id, row)
  }
  // The same, for fields of the side panel, by label.
  record.fields = (changes) => setField(record.data.sections, changes)
  return record
}
// Hold Lot.decision, and the plant's Downtime Reasons.
export { reasonsOf } from '@/sample/settings/industries'
export { addNote, decisions, notes, pageStates }
