// What a tap on a tablet changes, until the page is reloaded. In the app each of
// these is a call to the plant's own box, which saves it and tells the others.
import { reactive } from 'vue'
import { number } from '@/utils/format'
import { kioskForms, kioskSample, passes } from './kiosks'

const kept = {}
export const kioskState = (code, state) => (kept[`${code}/${state ?? ''}`] ??= reactive(JSON.parse(JSON.stringify(kioskSample(code, state)))))

// The rows of any list on the screen, by title.
const rowsIn = (live) => ['jobs', 'alarms', 'checks', 'held'].flatMap((k) => live[k] ?? [])
const mark = (row, badge, note) => row && Object.assign(row, { badge, action: undefined }, note ? { note } : {})
const lower = (text, by) => text.replace(/^[\d,]+/, (n) => number(Math.max(0, +n.replaceAll(',', '') - by)))

// A button of a row that needs no form.
export function kioskPress(live, row, who) {
  if (row.action.label === 'Start job') return Object.assign(row, { badge: ['In progress', 'blue'], note: `${row.note.split(',')[0]}, started 08:46 by ${who}`, action: { label: 'Finish job', form: 'finish', row: row.title } }), 'Job started'
  return mark(row, row.badge, `${row.note.replace(/\.$/, '')}. Acknowledged by ${who}`), 'Alarm acknowledged'
}
// A saved form. It gives the name of the form that opens next, if there is one.
// `made` is what it was saved as, see data/kiosks.js.
export function kioskSaved(live, name, row, v, who, made) {
  const line = rowsIn(live).find((r) => r.title === row || r.title.startsWith(`${row},`))
  if (name === 'finish') mark(line, ['Done', 'green'], `Done 08:47 by ${who}. ${v['What was done']}`)
  if (name === 'measure') mark(line, v['Date code'] ? ['At the lab', 'blue'] : passes(row, v) ? ['Passed', 'green'] : ['Failed', 'red'], `08:47, ${who}`)
  if (name === 'sample' && v.For.startsWith('TRIP')) {
    if (+v['Result, µg/L'] < 3) Object.assign(live, JSON.parse(JSON.stringify(kioskSample('koyo-1-t06', 'released'))), { held: live.held, checks: live.checks }), (live.message.text = `TRIP-0007 read 2.1 and ${v['Result, µg/L']} µg/L, both under 3. Whoever releases the line can’t also restart it.`)
    else live.message = { theme: 'red', title: `Sample 2 read ${v['Result, µg/L']} µg/L: the line stays stopped`, text: 'Two samples in a row must be under 3. Flush the line, then take two new samples.', action: { label: 'Record a new sample', form: 'sample' } }
  }
  if (name === 'release') live.message = { theme: 'green', title: `Released at 08:47 by ${who}`, text: 'The shift supervisor resets key KS-401 and restarts the fillers.' }
  if (name === 'decide') {
    mark(line ?? live.held?.find((r) => row === 'H3'), [v.Decision, { Release: 'green', Scrap: 'red' }[v.Decision] ?? 'blue'], `${v.Reason}. ${who}, 08:47`)
    if (row === 'H3') live.message = null
  }
  if (name === 'eggs') {
    const shells = v['part 0'].map((e) => +e.shell)
    const good = shells.reduce((a, b) => a + b, 0) / shells.length >= 0.33
    mark(live.checks?.find((r) => r.title === row) ?? live.checks?.[0], good ? ['Passed', 'green'] : ['Failed', 'red'], `10 eggs, 08:47, ${who}`)
    if (!good) return 'eggsFailed'
    live.message = { theme: 'green', title: 'The eggs passed', text: 'The 41 trays can be released.', action: { label: 'Decide the eggs', form: 'decide', row: 'H3' } }
  }
  if (name === 'eggsFailed') return 'decide'
  if (name === 'rejects') {
    const m = [...(live.fillers ?? []), ...(live.line ?? []), ...(live.ovens ?? [])].find((x) => x.name === v.Machine)
    if (m && /^[\d,]+ /.test(m.main)) m.main = lower(m.main, +v['How many'])
  }
  if (name === 'dead') {
    const h = live.houses?.find((x) => x.name === v.House)
    if (h) h.second = lower(h.second, +v['How many'])
  }
  if (name === 'fault' && live.jobs) live.jobs.push({ name: 'new', title: `${v.Machine}, ${v['What is wrong'].toLowerCase()}`, note: `${made?.job ?? 'MNT-0096'}, reported 08:47 by ${who}`, badge: ['Open', 'gray'], action: { label: 'Start job' } })
  return null
}
export { kioskForms }
