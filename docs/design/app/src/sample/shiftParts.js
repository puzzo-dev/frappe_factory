// What a record says about its shift: the Shift Type and date its time falls in, and
// who was assigned to it at that plant.
import { fullDate } from '@/utils/format'
import { sampleLists } from './lists'
import { hoursOf, onShift, shiftAt } from './shifts'

export const crewAt = (plant, at) => onShift(sampleLists.shifts, plant, at)
export const shiftField = (at) => {
  const { shift, date } = shiftAt(at)
  return { label: 'Shift', value: `${shift}, ${fullDate(date)}`, title: hoursOf(shift) }
}
export const crewSection = (plant, at) => ({
  label: 'On shift',
  fields: crewAt(plant, at).map((r) => ({ label: r.position, value: r.employee, user: true, route: { name: 'ShiftAssignment', params: { assignment: r.name } } })),
})
