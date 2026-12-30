import { reactive } from 'vue'

// Settings open in a window over the page you are on, as in Frappe CRM. The
// routes /settings and /plants/<plant>/settings?tab=... open it, see router.js.
export const settings = reactive({ open: false, plant: null, tab: 'general', state: 'live' })

export function openSettings({ plant = null, tab = plant ? 'page' : 'general', state = 'live' } = {}) {
  Object.assign(settings, { open: true, plant, tab, state })
}
