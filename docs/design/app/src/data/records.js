import { computed } from 'vue'
// One record with what its page shows. In the app:
//   useDoc({ doctype, name })
// and, for the parts that come from elsewhere, the calls in the README's table.
import { withParts } from '@/data/recordParts'
import { addNote, keep, notes, rowOf, setRow, withChanges } from '@/sample/changes'
import { decisions, pageStates, sampleRecord, setField } from '@/sample/recordPages'
import { materialsOf as requiredItems } from '@/sample/boms'
import { sampleLists } from '@/sample/lists'
import { sampleResource } from '@/sample/resource'
import { hasERPNext } from '@/stores/session'

// The plant is a field of the record. In the app it comes with the document.
export const plantOf = (list, id) => rowOf(list, id)?.plant ?? sampleLists[list][0].plant

// The Required Items of a Work Order, whatever run asks. A run keeps none of its own.
export const materialsOf = (order) => (rowOf('workOrders', order) ? requiredItems(rowOf('workOrders', order)) : [])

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
// The columns of ERPNext's Work Order Item. Nothing is transferred without a stock.
export const materialColumns = computed(() => [
  { key: 'name', label: 'Item', width: 1.6 },
  { key: 'code', label: 'Item code', width: 1 },
  { key: 'needed', label: 'Needed', align: 'right', width: '7rem', phone: true },
  ...(hasERPNext.value ? [{ key: 'moved', label: 'Transferred', align: 'right', width: '7rem' }] : []),
  { key: 'used', label: 'Consumed', align: 'right', width: '7rem', phone: true },
])
