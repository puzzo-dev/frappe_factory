// In the app: useCall({ url: '/api/v2/method/frappe_factory.api.plants.list' })
// Plant Status, one row a plant, for the plants this person may see.
import { sampleResource } from '@/sample/resource'
import { sees } from '@/stores/session'
import { computed } from 'vue'
import { plantById, plants } from '@/sample/plants'

export const usePlants = () => sampleResource(() => plants.filter((p) => sees(p.id)))

// Names for a plant that is only known by its id. In the app: the title that
// comes with the Link field.
export { plantById }
export const plantOptions = computed(() => plants.filter((p) => sees(p.id)).map((p) => ({ label: p.name, value: p.id })))
export const statusTheme = { Running: 'green', Alert: 'amber', Tripped: 'red', Offline: 'gray', Connecting: 'blue' }
