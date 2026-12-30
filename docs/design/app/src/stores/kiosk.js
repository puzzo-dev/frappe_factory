import { reactive } from 'vue'

// Who is signed in on a tablet. In the app the session lives on the plant's box
// and ends after 10 minutes without a tap.
const sessions = {}
export const useKioskSession = (kiosk) => (sessions[kiosk] ??= reactive({ person: null, position: null, checked: false }))
