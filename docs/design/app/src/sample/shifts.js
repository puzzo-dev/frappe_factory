// Shifts as in Frappe HRMS: a Shift Type has the hours, and a Shift Assignment gives
// a person one from a start date to an end date, at a Shift Location. Each plant
// names its Shift Location. Without HRMS the app has a Factory Shift Type and a
// Factory Shift Assignment, which names the plant itself.
import { reactive } from 'vue'

const DAY = 86400000
export const shiftTypes = reactive([
  { name: 'Morning', start_time: '06:00', end_time: '14:00' },
  { name: 'Afternoon', start_time: '14:00', end_time: '22:00' },
  { name: 'Night', start_time: '22:00', end_time: '06:00' },
])
export const hoursOf = (name) => {
  const t = shiftTypes.find((s) => s.name === name)
  return t ? `${t.start_time} to ${t.end_time}` : ''
}

// Who works together, the supervisor first, as they are this week.
const sup = 'Shift supervisor'
const crews = {
  'koyo-1': [
    ['Morning', [['Musa A.', sup], ['Kemi E.', 'Filling operator'], ['Sani I.', 'Filling operator'], ['Grace O.', 'Quality engineer'], ['Ibrahim K.', 'Plant engineer']]],
    ['Afternoon', [['Bola N.', sup], ['Yusuf B.', 'Filling operator'], ['Funmi T.', 'Quality engineer'], ['Dele O.', 'Electrical engineer']]],
    ['Night', [['Ade O.', sup], ['Tayo B.', 'Filling operator'], ['Simi K.', 'Filling operator']]],
  ],
  'oil-mill': [
    ['Morning', [['Kola A.', sup], ['Zubair B.', 'Plant engineer'], ['Hauwa D.', 'Quality engineer'], ['Rekiya S.', 'Bottling operator'], ['Rabi L.', 'Press operator']]],
    ['Afternoon', [['Seun F.', sup], ['Femi A.', 'Plant engineer'], ['Danladi M.', 'Bottling operator']]],
    ['Night', [['Gbenga T.', sup], ['Audu P.', 'Press operator']]],
  ],
  'plant-b': [['Morning', [['Nneka U.', sup], ['Peter E.', 'Filler operator'], ['Chidi O.', 'Plant engineer']]], ['Afternoon', [['Efe M.', sup], ['Joy K.', 'Filler operator']]], ['Night', [['Obi C.', sup], ['Dayo R.', 'Filler operator']]]],
  'plant-d': [['Morning', [['Emeka J.', sup], ['Blessing I.', 'Filling operator'], ['Sani D.', 'Plant engineer'], ['Ngozi P.', 'Quality engineer']]], ['Afternoon', [['Lanre S.', sup], ['Mary T.', 'Filling operator']]], ['Night', [['Isa G.', sup], ['Paul N.', 'Filling operator']]]],
  'poultry-farm': [['Morning', [['Amaka F.', 'Farm supervisor'], ['Bisi A.', 'House attendant'], ['Tope M.', 'House attendant'], ['Uche N.', 'Quality engineer']]], ['Afternoon', [['Ruth K.', 'Farm supervisor'], ['Musa D.', 'House attendant']]]],
  'rice-mill': [['Morning', [['Ladi M.', sup], ['Danjuma K.', 'Mill operator'], ['Sule M.', 'Plant engineer'], ['Aminu S.', 'Quality engineer']]], ['Afternoon', [['Garba Y.', sup], ['Hadiza W.', 'Mill operator']]], ['Night', [['Bello R.', sup], ['Yakubu A.', 'Mill operator']]]],
}
const monday = Date.parse('2026-11-16')
const day = (week, d = 0) => new Date(monday + (week * 7 + d) * DAY).toISOString().slice(0, 10)
// The crews change over every Monday, so last week's morning crew had another shift.
const rows = []
for (const [plant, list] of Object.entries(crews)) {
  for (let week = 1; week >= -4; week--) {
    list.forEach(([, people], i) => {
      const shift = list[(((i - week) % list.length) + list.length) % list.length][0]
      for (const [employee, position] of people) rows.push({ plant, employee, position, shift, start_date: day(week), end_date: day(week, 6), state: 'Active' })
    })
  }
}
const own = rows.filter((r) => r.plant === 'rice-mill').length
let theirs = rows.length - own + 210
let ours = own
export const shiftRows = rows.map((r) => ({ name: r.plant === 'rice-mill' ? `FSA-${String(ours--).padStart(4, '0')}` : `HR-SHA-26-${r.start_date.slice(5, 7)}-${String(theirs--).padStart(5, '0')}`, ...r }))

// The shift a moment falls in. A night belongs to the day it began.
export function shiftAt(at) {
  const time = at.slice(11, 16)
  const type = shiftTypes.find((t) => (t.start_time < t.end_time ? time >= t.start_time && time < t.end_time : time >= t.start_time || time < t.end_time))
  const before = type && type.start_time > type.end_time && time < type.end_time
  return { shift: type?.name ?? '', date: before ? new Date(Date.parse(at.slice(0, 10)) - DAY).toISOString().slice(0, 10) : at.slice(0, 10) }
}
// Who is on at a plant then. `list` is the rows as they are now, with what was added.
export function onShift(list, plant, at) {
  const { shift, date } = shiftAt(at)
  return list.filter((r) => r.plant === plant && r.shift === shift && r.state === 'Active' && r.start_date <= date && (!r.end_date || r.end_date >= date))
}
