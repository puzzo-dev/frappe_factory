// What belongs to a production run. In the app: useList on the DocType with the run
// in its filter, and the run that is on now is the Production Run of the plant with
// no end yet.
import { sampleLists } from '@/sample/lists'

export { rejectCard, runNow } from '@/sample/logged'
export const linkedToRun = (list, run) => sampleLists[list].filter((r) => r.run === run)
