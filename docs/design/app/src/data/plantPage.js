// In the app: useCall for plant.get_snapshot(area), and for
// plant.get_series(tags, start, end) behind the charts. Then `ff_tag`,
// `ff_state` and `ff_trip` arrive over Frappe's socket and update it in place.
import { sampleState } from '@/sample/plantPage'
import { sampleResource } from '@/sample/resource'

export const usePlantPage = (plant) => sampleResource(() => sampleState(plant))
