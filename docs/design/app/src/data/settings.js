// The panels of the Settings window and the forms that open from them. In the
// app: `useDoc` on Factory Settings or on the plant's Factory Configuration,
// `useList` for each table, and `setValue` or `save` where a control changes.
import { forms } from '@/sample/settings/forms'
import { appSettings } from '@/sample/settings/app'
import { plantSettings } from '@/sample/settings/plant'

export const settingsGroups = (plant, state) => (plant ? plantSettings(plant, state) : appSettings)
export const settingsForm = (name, row) => forms[name]?.(row)
