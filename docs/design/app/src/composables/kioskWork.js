import { toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import { kioskForm, kioskPress, kioskSaved } from '@/data/kiosks'

// Every tap on a kiosk's screen goes through here, on the tablet and in the
// builder's preview: a row's button, a form, a round, a count, a call.
export function useKioskWork(kiosk, live, who) {
  const form = ref(null)
  const open = computed({ get: () => !!form.value, set: (v) => !v && (form.value = null) })
  const ask = (name, row) => (form.value = kioskForm(name, kiosk.value, live.value, row, who.value))
  const saved = (f, given) => {
    const next = kioskSaved(live.value, f.name, f.row, given, who.value)
    if (next) ask(next, next === 'decide' ? 'H3' : f.row)
    else if (f.name === 'eggs') toast.success('Check saved. The eggs pass')
  }
  const press = (row) => toast.success(kioskPress(live.value, row, who.value))
  return { form, open, ask, saved, press }
}
