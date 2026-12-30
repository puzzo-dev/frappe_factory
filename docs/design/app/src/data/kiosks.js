// A Kiosk is one tablet at one plant. Two of its fields are JSON: `manages`, the
// part of the plant each position looks after, and `blocks`, what the screen
// shows. The records are under /hmi/kiosks and components/Kiosk/KioskScreen.vue
// draws the screen. In the app: kiosk.get(code) once at sign-in, then the socket. People sign in with their Frappe
// user and a PIN, both checked on the plant's own box.
import { reactive } from 'vue'
import { kioskForms, people } from '@/sample/kiosks'
import { kioskPress, kioskSaved, kioskState } from '@/sample/kioskWork'

const files = import.meta.glob('/hmi/kiosks/*.json', { import: 'default', eager: true })
export const kiosks = reactive(Object.fromEntries(Object.values(files).map((k) => [k.kiosk_code, k])))
export const kioskById = (code) => kiosks[code] ?? null
export const kiosksOf = (plant) => Object.values(kiosks).filter((k) => k.plant === plant)
export const kioskLive = (code, state) => kioskState(code, state)
export { kioskPress, kioskSaved }
export const peopleOf = (kiosk) => {
  const all = {}
  for (const m of kiosk.manages) for (const name of m.people) (all[name] ??= { name, positions: [], ...people[name] }).positions.push(m.position)
  return Object.values(all)
}
// What a position sees. An empty `shown_to` is everyone.
export const blocksFor = (kiosk, position) => kiosk.blocks.filter((b) => !b.shown_to.length || !position || b.shown_to.includes(position))
const spares = [['Jaw heater 220 V 400 W', 'None here, 3 in Lagos', '1'], ['PTFE tape 40 mm, roll', '14', '2']]
export function kioskForm(name, kiosk, live, row, who) {
  const block = kiosk.blocks.find((b) => b.title === row)
  const parts = kiosk.plant === 'koyo-1' ? spares : [['V-belt B-52', '3', '1'], ['Grease EP2, 400 g', '9', '2']]
  const form = kioskForms[name]?.({
    kiosk: kiosk.kiosk_code, row, parts, points: block?.settings.points ?? [],
    machines: [...new Set(kiosk.manages.flatMap((m) => m.devices))].filter((d) => !/^(AT|SP|XV|HV|KS|T\d|T-)/.test(d)),
    jobs: (live.jobs ?? []).map((j) => `${/MNT-\d+/.exec(j.note)?.[0]}, ${j.title.split(',')[0]}`),
  }, who)
  return form ? { ...form, name, row: form.row ?? row } : null
}

export const kinds = {
  message: { label: 'Message', icon: 'lucide-megaphone', text: 'Alarms and trips people must see' },
  machines: { label: 'Machines and areas', icon: 'lucide-factory', text: 'State and two numbers for each one' },
  readings: { label: 'Readings', icon: 'lucide-gauge', text: 'Any tag, with its limits' },
  count: { label: 'Count', icon: 'lucide-hash', text: 'A number a machine or a person adds up' },
  check: { label: 'Check', icon: 'lucide-list-checks', text: 'Tests against limits, and when they are due' },
  record: { label: 'Record', icon: 'lucide-notebook-pen', text: 'Something that happened, written down' },
  round: { label: 'Round', icon: 'lucide-footprints', text: 'A list to tick off on a walk' },
  jobs: { label: 'Jobs', icon: 'lucide-wrench', text: 'Maintenance and planned work' },
  stops: { label: 'Stop reasons', icon: 'lucide-circle-pause', text: 'Asks why a machine stopped, with the plant’s downtime reasons' },
  holds: { label: 'Held product', icon: 'lucide-shield', text: 'Lots waiting for a decision' },
  layout: { label: 'Layout', icon: 'lucide-map', text: 'The live drawing of the plant' },
  call: { label: 'Call', icon: 'lucide-phone', text: 'Calls a person or sounds the siren' },
}
// A block of these kinds with a form is a button at the foot of the screen.
export const isAction = (b) => ['record', 'call'].includes(b.kind) || (b.kind === 'round' && b.width === 'quarter') || (b.kind === 'check' && b.width === 'quarter')
