// Kiosks are data too: each one is a Kiosk Profile, JSON under /hmi/kiosks, and
// components/Kiosk/KioskScreen.vue draws it. In the app: kiosk.get(code) once at
// sign-in, then the socket for what changes. People sign in with their Frappe
// user and a PIN, both checked on the plant's own box.
import { reactive } from 'vue'
import { kioskForms, kioskSample, people } from '@/sample/kiosks'

const files = import.meta.glob('/hmi/kiosks/*.json', { import: 'default', eager: true })
export const kiosks = reactive(Object.fromEntries(Object.values(files).map((k) => [k.kiosk_code, k])))
export const kioskById = (code) => kiosks[code] ?? null
export const kiosksOf = (plant) => Object.values(kiosks).filter((k) => k.plant === plant)
export const kioskLive = (code, state) => kioskSample(code, state)
export const peopleOf = (kiosk) => {
  const all = {}
  for (const p of kiosk.positions) for (const name of p.people) (all[name] ??= { name, positions: [], ...people[name] }).positions.push(p.title)
  return Object.values(all)
}
// What a position sees. An empty `shown_to` is everyone.
export const blocksFor = (kiosk, position) => kiosk.blocks.filter((b) => !b.shown_to.length || !position || b.shown_to.includes(position))
export const kioskForm = (name, block, who) => kioskForms[name]?.(block, who) ?? null

export const kinds = {
  message: { label: 'Message', icon: 'lucide-megaphone', text: 'Alarms and trips people must see' },
  machines: { label: 'Machines and areas', icon: 'lucide-factory', text: 'State and two numbers for each one' },
  readings: { label: 'Readings', icon: 'lucide-gauge', text: 'Any tag, with its limits' },
  count: { label: 'Count', icon: 'lucide-hash', text: 'A number a machine or a person adds up' },
  check: { label: 'Check', icon: 'lucide-list-checks', text: 'Tests against limits, and when they are due' },
  record: { label: 'Record', icon: 'lucide-notebook-pen', text: 'Something that happened, written down' },
  round: { label: 'Round', icon: 'lucide-footprints', text: 'A list to tick off on a walk' },
  jobs: { label: 'Jobs', icon: 'lucide-wrench', text: 'Maintenance and planned work' },
  stops: { label: 'Stop reasons', icon: 'lucide-circle-pause', text: 'Asks why a machine stopped' },
  holds: { label: 'Held product', icon: 'lucide-shield', text: 'Lots waiting for a decision' },
  layout: { label: 'Layout', icon: 'lucide-map', text: 'The live drawing of the plant' },
  call: { label: 'Call', icon: 'lucide-phone', text: 'Calls a person or sounds the siren' },
}
// A block of these kinds with a form is a button at the foot of the screen.
export const isAction = (b) => ['record', 'call'].includes(b.kind) || (b.kind === 'round' && b.width === 'quarter') || (b.kind === 'check' && b.width === 'quarter')
