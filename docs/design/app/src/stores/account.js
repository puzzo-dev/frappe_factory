import { reactive } from 'vue'

// Which of the account menu's own dialogs is open: 'pin' or 'alarms'.
export const account = reactive({ open: null })
