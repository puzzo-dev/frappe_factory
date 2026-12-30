// In the app: useList({
//   doctype: 'Alarm',
//   filters: () => ({ status: ['in', ['Raised', 'Acknowledged']], ...(plant && { plant }) }),
//   orderBy: 'raised_at desc',
// })
import { alarms } from '@/sample/records'
import { keep, setRow } from '@/sample/changes'
import { sampleResource } from '@/sample/resource'
import { sampleState } from '@/sample/plantPage'
import { user } from '@/stores/session'

export const priorityTheme = { 1: 'red', 2: 'amber', 3: 'gray' }

// An alarm that was acknowledged anywhere shows it everywhere: on the plant page,
// in the list and on its own page. In the app the socket does this.
export function acknowledged(id, by = user.value.name) {
  const alarm = alarms.find((a) => a.id === id)
  if (alarm) alarm.by = by
}

export function useAlarms(plant) {
  const list = sampleResource(() => {
    const rows = alarms.filter((a) => !plant || a.plant === plant)
    const own = plant && sampleState(plant).alarms
    return own ? [...own, ...rows.filter((a) => a.priority === 3)] : rows
  })
  // In the app: useCall for alarms.acknowledge(alarm, comment), then list.reload().
  list.acknowledge = async (alarm) => {
    list.data.find((a) => a.id === alarm).by = user.value.name
    setRow('alarms', alarm, { state: 'Acknowledged', by: user.value.name })
    keep('Alarm', alarm, { status: ['Acknowledged', 'blue'], open: false }, 'acknowledged it')
  }
  return list
}
