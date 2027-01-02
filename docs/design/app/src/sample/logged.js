// What people log on a kiosk or in the app, saved as the records they are: a Reject on
// the run that is on, a Fault with the maintenance job that repairs it, and the
// reason of a stop. Nobody writes the same thing down twice. In the app these are
// after_insert of Reject and Fault, and set_value on Machine Stop.
import { plantById } from './plants'
import { newFault, sampleLists } from './lists'
import { nextName, setRow } from './changes'
import { industryOf } from './settings/industries'
import { pieceOf, rejectedShare, runAt } from './links'
import { shiftAt } from './shifts'
import { number } from '@/utils/format'

const NOW = '2026-11-22T08:46:00'
const runOf = (name) => sampleLists.production.find((r) => r.name === name)
// `stations`: the workstations of one product line, at a plant with several.
export const runNow = (plant, stations) => runAt(stations ? sampleLists.production.filter((r) => stations.includes(r.line)) : sampleLists.production, plant, NOW)?.name ?? ''
export const rejectsOn = (run) => sampleLists.rejects.filter((r) => r.run === run)

// What a page says about the rejects of a run: always their own sum, never a second figure.
export function rejectCard(card, name) {
  const rows = rejectsOn(name)
  return { ...card, value: runOf(name)?.rejects ?? card.value, deltaCaption: rows.length ? `${number(rows.reduce((n, r) => n + r.quantity, 0))} ${rows[0].unit}` : 'None logged' }
}

export function logReject({ run: name, plant, device, reason, quantity, by, kiosk = '' }) {
  const run = runOf(name ?? runNow(plant))
  const row = { name: nextName('rejects', 'REJ-', 5), run: run.name, plant: run.plant, site: run.site, device, item: run.item, reason, quantity, unit: pieceOf(run)[0], by, at: NOW, shift: shiftAt(NOW).shift, kiosk, added: true }
  sampleLists.rejects.unshift(row)
  run.rejects = rejectedShare(run, rejectsOn(run.name).reduce((n, x) => n + x.quantity, 0))
  return row.name
}

export function logFault({ plant, device, what, stopped, note = '', by, kiosk = '' }) {
  const fault = nextName('faults', 'FLT-', 4), job = nextName('maintenance', 'MNT-', 4)
  const who = industryOf(plant).people.find((p) => p[2] === 'Maintenance Technician')?.[0] ?? ''
  const same = { plant, site: plantById[plant].name, device, added: true }
  sampleLists.maintenance.unshift({ ...same, name: job, title: `${what}, ${device}`, machine: device, kind: 'Breakdown', assigned: who, start: NOW.slice(0, 10), due: NOW.slice(0, 10), state: 'Open', notes: note, fault })
  // A device that stands still already has its stop, from its own signal.
  const stop = stopped === 'Stopped' ? sampleLists.downtime.find((s) => s.plant === plant && s.state === 'Stopped' && [s.device].flat().includes(device)) : null
  if (stop && !Array.isArray(stop.device)) setRow('downtime', stop.name, { fault, ...(stop.reason ? {} : { reason: 'Breakdown', by }) })
  sampleLists.faults.unshift(newFault({ ...same, name: fault, what, by, at: NOW, stopped, stop: stop?.name ?? '', job, note, kiosk, shift: shiftAt(NOW).shift }))
  return { fault, job }
}

// The stop a kiosk asks about: the last one at the plant that has no reason.
export function logReason({ plant, reason, by }) {
  const stop = sampleLists.downtime.find((s) => s.plant === plant && s.state === 'Needs a reason')
  if (stop) setRow('downtime', stop.name, { reason, by, state: 'Over' })
  return stop?.name ?? ''
}
