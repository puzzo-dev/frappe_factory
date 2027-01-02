import { toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import { kioskForm, kioskPress, kioskSaved } from '@/data/kiosks'
import { logFault, logReason, logReject, runNow } from '@/sample/logged'

// Every tap on a kiosk's screen goes through here, on the tablet and in the
// builder's preview: a row's button, a form, a round, a count, a call.
// What is saved goes into the plant's own lists, see sample/logged.js. The builder's
// preview saves nothing.
export function useKioskWork(kiosk, live, who, position, { preview = false } = {}) {
  const form = ref(null)
  const open = computed({ get: () => !!form.value, set: (v) => !v && (form.value = null) })
  const ask = (name, row) => (form.value = kioskForm(name, kiosk.value, live.value, row, who.value, position?.value))
  const saved = (f, given) => {
    const at = { plant: kiosk.value.plant, kiosk: kiosk.value.kiosk_code, by: who.value }
    let made = null
    if (!preview && f.name === 'rejects' && runNow(at.plant)) logReject({ ...at, device: given.Machine, reason: given.Why, quantity: Number(given['How many']) })
    if (!preview && f.name === 'fault') made = logFault({ ...at, device: given.Machine, what: given['What is wrong'], stopped: given['Is it still running?'], note: given.Note })
    const next = kioskSaved(live.value, f.name, f.row, given, who.value, made)
    if (next) ask(next, next === 'decide' ? 'H3' : f.row)
    else if (f.name === 'eggs') toast.success('Check saved. The eggs pass')
  }
  const press = (row) => toast.success(kioskPress(live.value, row, who.value))
  const reason = (text) => {
    if (!preview) logReason({ plant: kiosk.value.plant, reason: text, by: who.value })
    toast.success(`Saved: ${text}`)
  }
  return { form, open, ask, saved, press, reason }
}
