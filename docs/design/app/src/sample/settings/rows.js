// Short forms for the settings panels. A row has a title, a line of help and
// one control on the right, as frappe-ui's SettingsRow.
export const row = (title, text, control) => ({ title, text, control })
export const S = (value, disabled) => ({ type: 'switch', value, disabled })
export const pick = (value, ...others) => ({ type: 'select', value, options: [value, ...others] })
export const badge = (label, theme) => ({ type: 'badge', label, theme })
export const value = (text) => ({ type: 'value', text })
// `does`: a form's name, `desk` for a page of Frappe's own, or a short message.
export const button = (label, icon, does) => ({ type: 'button', label, icon, does })
export const B = button
