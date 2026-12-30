// The rows behind every list page. In the app this is one frappe-ui `useList`:
//   useList({
//     doctype: list.doctype,
//     fields: ['name', ...list.columns.map((c) => c.key)],
//     filters: () => toFrappeFilters(filters.value),
//     orderBy: () => sort.value.map((s) => `${s.key} ${s.direction}`).join(', '),
//     limit: () => pageLength.value,
//   })
// and `frappe.client.get_count` for the total. `loadMore` is its `next`. The
// Kanban asks for each column's rows and count, and the Gantt for the records
// in the dates it shows; both keep the same filters and sort.
import { computed, reactive, ref, watch } from 'vue'
import { sampleLists } from '@/sample/lists'
import { preview } from '@/sample/preview'
import { sampleResource } from '@/sample/resource'
import { lineOf } from '@/data/productLines'
import { sees } from '@/stores/session'

const test = {
  is: (a, b) => String(a ?? '') === String(b),
  'is not': (a, b) => String(a ?? '') !== String(b),
  contains: (a, b) => String(a ?? '').toLowerCase().includes(String(b).toLowerCase()),
  'is more than': (a, b) => Number(a) > Number(b),
  'is less than': (a, b) => Number(a) < Number(b),
  'is set': (a) => a !== '' && a != null,
  'is not set': (a) => a === '' || a == null,
}
export const passes = (row, f) => f.value === '' || f.value == null ? /set$/.test(f.op) ? test[f.op](row[f.key]) : true : test[f.op](row[f.key], f.value)
const compare = (a, b) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a ?? '').localeCompare(String(b ?? ''), 'en', { numeric: true }))

export function useListRows({ list, plant, filters, sort, all: everything }) {
  const pageLength = ref(20)
  const shown = ref(20)
  watch(list, () => (pageLength.value = 20))
  watch([pageLength, list, filters, sort], () => (shown.value = pageLength.value), { deep: true })

  const all = computed(() => {
    const rows = sampleLists[list.value.key].filter((r) => sees(r.plant) && (!plant.value || r.plant === plant.value)).map((r) => ({ ...r, product_line: lineOf(list.value.key, r) })).filter((r) => filters.value.every((f) => passes(r, f)))
    return rows.sort((a, b) => {
      for (const s of sort.value) {
        const by = compare(a[s.key], b[s.key])
        if (by) return s.direction === 'desc' ? -by : by
      }
      return 0
    })
  })
  const source = sampleResource(() => (everything.value ? all.value : all.value.slice(0, shown.value)))
  return reactive({
    data: computed(() => source.data),
    loading: computed(() => source.loading),
    error: computed(() => source.error),
    reload: () => source.reload(),
    total: computed(() => (preview.state === 'empty' ? 0 : all.value.length)),
    pageLength,
    loadMore: () => (shown.value += pageLength.value),
    // In the app: the list's own method, one call for all the picked records.
    update: (names, values) => sampleLists[list.value.key].forEach((r) => names.includes(r.name) && Object.assign(r, values)),
  })
}
