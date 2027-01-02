import { computed } from 'vue'
import { people, preview } from '@/sample/preview'

// The signed-in person. The plants they are given decide the level they open on,
// whatever their job title is: one plant opens that plant, and more than one opens
// the management level with those plants. `plants` is empty for somebody who sees
// them all, and `edits` is false for a shift supervisor.
// In the app this comes with the page's boot data: the user's roles and their
// User Permissions on Plant, which Frappe also applies to every list and count.
export const user = computed(() => {
  const { plants = null, ...who } = people[preview.person]
  return { ...who, plants, level: plants?.length === 1 ? 'plant' : 'management', plant: plants?.length === 1 ? plants[0] : null }
})
// Whether this site is linked to ERPNext. Without it the app keeps its own work
// orders, products and machine details, and shows nothing that needs ERPNext. In
// the app: the ERPNext Connector's `enabled`, from the page's boot data.
export const hasERPNext = computed(() => people[preview.person].erpnext !== false)
// Whether Frappe HRMS is on that ERPNext site. With it, shifts are read from there.
// Without it the app keeps its own shift types and shift assignments.
export const hasHRMS = computed(() => hasERPNext.value && people[preview.person].hrms !== false)
export const sees = (plant) => !plant || !user.value.plants || user.value.plants.includes(plant)

export const homeFor = (who = user.value) =>
  who.level === 'management' ? { name: 'Dashboard' } : { name: 'Plant', params: { plant: who.plant } }
