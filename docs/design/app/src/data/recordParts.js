// What every record gets the same way: its product line, where the plant has more
// than one, and no group of ERPNext fields where ERPNext isn't linked.
import { lineOf } from '@/data/productLines'
import { hasERPNext } from '@/stores/session'

export function withParts(data, list, row) {
  if (!data?.sections) return data
  const line = row?.plant ? lineOf(list, row) : ''
  const sections = data.sections.filter((s) => hasERPNext.value || s.label !== 'In ERPNext')
  if (line && sections[0]) sections[0] = { ...sections[0], fields: [{ label: 'Product line', value: line }, ...sections[0].fields] }
  return { ...data, sections }
}
