// One record with what its page shows. In the app:
//   useDoc({ doctype, name })
// and, for the parts that come from elsewhere, the calls in the README's table.
import { decisions, pageStates, sampleRecord, stopReasons } from '@/sample/recordPages'
import { sampleResource } from '@/sample/resource'

export const useRecord = (page, id, list) => sampleResource(() => sampleRecord(page, id, list))
// Hold Lot.decision, and the plant's Downtime Reasons.
export { decisions, pageStates, stopReasons }
