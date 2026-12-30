// What a form starts with, by label: a field's value, the pick of a choice, or
// a copy of a table's rows, which a person then edits.
export const partKey = (section, i) => section.label ?? `part ${i}`
export function startValues(sections = []) {
  const values = {}
  sections.forEach((s, i) => {
    for (const x of s.fields ?? []) values[x.label] = x.value
    if (s.choices) values[partKey(s, i)] = s.choices.value
    if (s.table) values[partKey(s, i)] = s.table.rows.map((r) => ({ ...r }))
  })
  return values
}
export const isMissing = (sections = [], values) => sections.flatMap((s) => s.fields ?? []).some((x) => x.required && !String(values[x.label] ?? '').trim())
