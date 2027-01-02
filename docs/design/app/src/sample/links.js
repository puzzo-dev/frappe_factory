// How the records hang together. A run is linked to its work order and plant; a
// reject and a quality hold to the run; an alarm, a trip, a fault, a stop and a
// maintenance job to a device, which gives the plant and the area; a stop also to
// the run it stopped, and a fault to the job that repairs it. In the app these are
// Link fields, filled in when the record is made.
import { devicesOfPlant } from '@/data/hmi'
import { deviceNamed } from '@/data/deviceNamed'
import { onShift, shiftAt } from './shifts'

const NOW = '2026-11-22T08:46:00'
const add = (iso, min) => new Date(Date.parse(`${iso}Z`) + min * 60000).toISOString().slice(0, 19)
const pad = (n, w = 4) => String(n).padStart(w, '0')

// ---- Runs
// The run that was on at a plant then, or the one just before it.
export function runAt(runs, plant, at, workstation) {
  const own = runs.filter((r) => r.plant === plant && r.at <= at && (!workstation || r.line === workstation)).sort((a, b) => b.at.localeCompare(a.at))
  return own.find((r) => at <= (r.ended || NOW)) ?? null
}
const runBefore = (runs, plant, at) => runs.filter((r) => r.plant === plant && r.at <= at).sort((a, b) => b.at.localeCompare(a.at))[0] ?? null

// ---- Devices
const words = { 'All fillers': 'F1', 'Expeller EX-3': 'EX-3', 'Pre-cleaner': 'PC-1', 'Husker H-1': 'H-1', 'Egg grader': 'EG-1' }
const fillersOf = (plant) => Object.keys(devicesOfPlant(plant)).filter((c) => /^F\d+$/.test(c))
export const withDevice = (row, text) => {
  // A stop of the whole line has a row for each filler in its Devices table.
  if (text === 'All fillers') return { ...row, device: fillersOf(row.plant) }
  return { ...row, device: words[text] ?? deviceNamed(row.plant, text) ?? '' }
}

// ---- Rejects: one row for one device, one reason and one count, on one run
export const rejectReasons = {
  'koyo-1': ['Seal leak', 'Under-fill', 'Over-fill', 'Film misprint', 'No date code', 'Other'],
  'plant-d': ['Seal leak', 'Under-fill', 'Over-fill', 'No date code', 'Other'],
  'plant-b': ['Under-fill', 'Cap loose', 'Label crooked', 'Dented bottle', 'Leaks', 'Other'],
  'oil-mill': ['Under-fill', 'Cap loose', 'Label crooked', 'Dented bottle', 'Leaks', 'Too much free fatty acid', 'Other'],
  'rice-mill': ['Broken grains', 'Bag burst', 'Stones', 'Underweight', 'Other'],
  'poultry-farm': ['Cracked', 'Dirty', 'Thin shell', 'Too small', 'Other'],
}
export const rejectReasonsOf = (plant) => rejectReasons[plant] ?? ['Damaged', 'Out of limits', 'Other']
const pieces = { bags: ['sachets', 20], bottles: ['bottles', 1], cartons: ['bottles', 12], trays: ['eggs', 30], t: ['t', 1] }
// What a reject is counted in, and how many of them are in one of the run's unit.
export const pieceOf = (run) => (/kg$/.test(run.item) ? ['bags', 1] : pieces[run.unit] ?? [run.unit, 1])
const makers = { 'plant-b': ['BF-1', 'LB-1'], 'rice-mill': ['B-1', 'GR-1'], 'poultry-farm': ['EG-1', 'PK-1'] }
const makersOf = (run) => makers[run.plant] ?? (run.plant === 'oil-mill' ? (run.unit === 't' ? ['DO-1'] : ['BF-1', 'CP-1', 'LB-1']) : fillersOf(run.plant))

export function rejectsOf(runs, shifts) {
  const out = []
  for (const run of [...runs].sort((a, b) => a.at.localeCompare(b.at))) {
    if (!run.good || !run.rejects) continue
    const [unit, many] = pieceOf(run)
    const works = (r) => r.plant === run.plant && /operator|attendant/i.test(r.position)
    const on = onShift(shifts, run.plant, run.at).filter(works)
    const crew = (on.length ? on : shifts.filter(works)).map((r) => r.employee)
    const machines = makersOf(run)
    const reasons = rejectReasonsOf(run.plant).slice(0, -1).filter((x) => run.plant !== 'oil-mill' || (run.unit === 't') === /acid/.test(x))
    const now = run.name === 'RUN-0412' && run.plant === 'koyo-1'
    const list = now ? machines.filter((m) => m !== 'F9') : Array.from({ length: run.unit === 't' ? 1 : 3 }, (_, i) => machines[(i * 3 + out.length) % machines.length])
    const total = (run.good * many * run.rejects) / (100 - run.rejects)
    const minutes = Math.max(60, (Date.parse(run.ended || NOW) - Date.parse(run.at)) / 60000)
    list.forEach((device, i) => {
      const share = now ? (6 + ((i * 5) % 7)) / 81 : [0.5, 0.3, 0.2][i] / (list.length === 1 ? 0.5 : 1)
      const quantity = run.unit === 't' ? +(total * share).toFixed(2) : Math.max(2, Math.round(total * share))
      const at = add(run.at, Math.round((minutes * (i + 1)) / (list.length + 1)))
      out.push({ run: run.name, plant: run.plant, site: run.site, device, item: run.item, reason: reasons[(i * 2 + out.length) % reasons.length], quantity, unit, by: crew[i % (crew.length || 1)] ?? 'Automatic', at, shift: shiftAt(at).shift })
    })
  }
  return out.map((r, i) => ({ ...r, name: `REJ-${pad(i + 1, 5)}` })).reverse()
}
export const rejectedShare = (run, count) => {
  const made = run.good * pieceOf(run)[1]
  return made + count ? +((count / (made + count)) * 100).toFixed(1) : 0
}

// ---- Faults: what a person reported. Each one has a maintenance job.
const story = {
  'MNT-0087': ['Tripped on overload, smells hot', 'Femi A.', '2026-11-22T07:43:00', true, 'STOP-1041'],
  'MNT-0088': ['The jaw stays cold and the seals open', 'Tayo B.', '2026-11-22T05:30:00', true, 'STOP-1034'],
  'MNT-0089': ['The cooling pad is dry on one side', 'Tope M.', '2026-11-22T07:58:00', false],
}
const said = { 'Replace the jaw heater': 'Seals open, the jaw is not hot', 'Clear a blocked nipple line': 'No water at the nipples', 'Change the husker rollers': 'Too many grains still have their husk' }
export function faultsOf(jobs, shifts, site) {
  const list = jobs.flatMap((j) => {
    const known = story[j.name]
    if (known) return [{ what: known[0], by: known[1], at: known[2], stopped: known[3] ? 'Stopped' : 'Still running', stop: known[4] ?? '', job: j.name, plant: j.plant, device: j.machine }]
    if (!said[j.title]) return []
    const at = `${j.start}T${pad(7 + (j.name.charCodeAt(7) % 9), 2)}:${pad((j.name.charCodeAt(6) * 7) % 60, 2)}:00`
    const who = onShift(shifts, j.plant, at).find((r) => /operator|attendant/i.test(r.position))?.employee
    return [{ what: said[j.title], by: who ?? 'Musa D.', at, stopped: j.name.charCodeAt(7) % 3 ? 'Still running' : 'Stopped', stop: '', job: j.name, plant: j.plant, device: j.machine }]
  }).sort((a, b) => a.at.localeCompare(b.at))
  return list.map((r, i) => ({ ...r, name: `FLT-${pad(i + 1)}`, site: site[r.plant], shift: shiftAt(r.at).shift })).reverse()
}
// A fault has no status of its own to keep up: it is where its job is.
const stateOf = { Open: 'Open', Overdue: 'Open', 'In progress': 'In repair', 'Waiting for parts': 'In repair', Done: 'Fixed' }
export function follow(fault, jobs) {
  const job = () => jobs().find((j) => j.name === fault.job)
  return Object.defineProperties({ ...fault }, {
    state: { enumerable: true, configurable: true, get: () => stateOf[job()?.state] ?? 'Open' },
    fixed: { enumerable: true, configurable: true, get: () => (job()?.state === 'Done' ? job().done_at ?? add(fault.at, 95) : '') },
  })
}
