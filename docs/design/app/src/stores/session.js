import { computed } from 'vue'
import { people, preview } from '@/sample/preview'

// The signed-in person. `level` decides the level they open on, `plant` is the
// plant they are assigned to, and `edits` is false for a shift supervisor.
// In the app this comes with the page's boot data: the user's roles and their
// User Permission on the plant.
export const user = computed(() => people[preview.person])

export const homeFor = (who = user.value) =>
  who.level === 'management' ? { name: 'Dashboard' } : { name: 'Plant', params: { plant: who.plant } }
