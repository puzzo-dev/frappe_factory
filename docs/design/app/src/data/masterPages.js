// The records under Setup. In the app: useDoc for Maintenance Job, Device, Tag,
// HMI Symbol and Position, with the linked rows from
// hmi.where_used(symbol).
import { bomPage, comparePositions, devicePage, faultPage, interlockPage, itemPage, jobPage, positionPage, rejectPage, shiftPage, symbolPage, tagPage, versionPage } from '@/sample/masterPages'
import { withParts } from '@/data/recordParts'
import { keep, rowOf, setRow, withChanges } from '@/sample/changes'
import { sampleResource } from '@/sample/resource'

const pages = { Fault: faultPage, Reject: rejectPage, Interlock: interlockPage, Version: versionPage, Shift: shiftPage, Item: itemPage, Bom: bomPage, Job: jobPage, Device: devicePage, Tag: tagPage, Symbol: symbolPage, Position: positionPage }
const lists = { Fault: 'faults', Reject: 'rejects', Interlock: 'interlocks', Version: 'versions', Shift: 'shifts', Item: 'items', Bom: 'boms', Job: 'maintenance', Device: 'devices', Tag: 'tags', Symbol: 'symbols', Position: 'positions' }
// `plant` for a device and a tag, whose names repeat from plant to plant.
export function useMasterPage(page, id, plant) {
  const key = plant ? `${plant}/${id}` : id
  const record = sampleResource(() => (page === 'Symbol' || rowOf(lists[page], id, plant) ? withParts(withChanges(page, key, pages[page](id, plant)), lists[page], rowOf(lists[page], id, plant)) : null))
  // As in data/records.js.
  record.save = (values, said, row) => {
    keep(page, key, values, said)
    if (row) setRow(lists[page], id, row, plant)
  }
  return record
}
export { comparePositions }
