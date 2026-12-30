// In the app: one useCall for the four numbers. To build.
import { computed } from 'vue'
import { alarms, holds, stopsWithoutReason, trips } from '@/sample/records'
import { sees } from '@/stores/session'
import { sampleState } from '@/sample/plantPage'

// The numbers beside the menu items, for one plant or for all of them.
export const useCounts = (plant) =>
  computed(() => {
    const at = (rows) => rows.filter((r) => sees(r.plant) && (!plant.value || r.plant === plant.value)).length
    return {
      alarms: at(alarms),
      trips: at(trips.filter((t) => t.open)),
      holds: at(holds.filter((h) => h.open)),
      // Only a plant's own people can give a reason, so this shows there alone.
      downtime: plant.value ? at(stopsWithoutReason) : 0,
      ...(plant.value && sampleState(plant.value).counts),
    }
  })
