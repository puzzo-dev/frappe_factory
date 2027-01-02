// In the app: one useCall for the numbers. To build.
import { computed } from 'vue'
import { alarms, holds, stopsWithoutReason, trips } from '@/sample/records'
import { sees, user } from '@/stores/session'
import { sampleLists } from '@/sample/lists'
import { sampleState } from '@/sample/plantPage'

// The numbers beside the menu items: what is open at the plants this person may see.
export const useCounts = () =>
  computed(() => {
    const at = (rows) => rows.filter((r) => sees(r.plant)).length
    return {
      alarms: at(alarms),
      trips: at(trips.filter((t) => t.open)),
      holds: at(holds.filter((h) => h.open)),
      faults: at(sampleLists.faults.filter((f) => f.state === 'Open')),
      // The people of one plant can give a reason, so it shows for them alone.
      downtime: user.value.plant ? at(stopsWithoutReason) : 0,
      ...(user.value.plant && sampleState(user.value.plant).counts),
    }
  })
