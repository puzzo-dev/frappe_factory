// The rows behind every list page. In the app this is one frappe-ui `useList`:
//   useList({
//     doctype: list.doctype,
//     fields: ['name', ...list.columns.map((c) => c.key)],
//     filters: () => toFrappeFilters(filters.value),
//     orderBy: () => sort.value.map((s) => `${s.key} ${s.direction}`).join(', '),
//     limit: () => pageLength.value,
//   })
// and `frappe.client.get_count` for the total. `loadMore` is its `next`. The
// Kanban asks for each column's rows and count, and the Gantt is a
// page of the list, as in Desk; both keep the same filters and sort.
import { computed, reactive, ref, watch } from 'vue'
import { sampleLists } from '@/sample/lists'
import { preview } from '@/sample/preview'
import { sampleResource } from '@/sample/resource'
import { alarmRows } from '@/data/alarms'
import { areaOf } from '@/data/areas'
import { lineOf } from '@/data/productLines'
import { readingsOf } from '@/sample/readings'
import { sees } from '@/stores/session'

const test = {
  is: (a, b) => String(a ?? '') === String(b),
  'is not': (a, b) => String(a ?? '') !== String(b),
  contains: (a, b) => String(a ?? '').toLowerCase().includes(String(b).toLowerCase()),
  'is more than': (a, b) => Number(a) > Number(b),
  'is less than': (a, b) => Number(a) < Number(b),
  'is on or after': (a, b) => !a || String(a) >= String(b),
  'is before': (a, b) => !!a && String(a) < String(b),
  'is set': (a) => a !== '' && a != null,
  'is not set': (a) => a === '' || a == null,
}
// A row with several devices passes when one of them does, as Frappe filters a child table.
const is = (value, f) => (Array.isArray(value) ? value[f.op === 'is not' ? 'every' : 'some']((v) => test[f.op](v, f.value)) : test[f.op](value, f.value))
export const passes = (row, f) => f.value === '' || f.value == null ? /set$/.test(f.op) ? test[f.op](row[f.key]) : true : is(row[f.key], f)
const compare = (a, b) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a ?? '').localeCompare(String(b ?? ''), 'en', { numeric: true }))

const keyOf = (r) => `${r.plant ?? ''}/${r.name}`

export function useListRows({ list, plant, filters, sort, all: everything }) {
  const pageLength = ref(20)
  const shown = ref(20)
  watch(list, () => (pageLength.value = 20))
  watch([pageLength, list, filters, sort], () => (shown.value = pageLength.value), { deep: true })

  const all = computed(() => {
    const { key } = list.value
    const rows = (key === 'readings' ? readingsOf(plant.value) : key === 'alarms' ? alarmRows(plant.value) : sampleLists[key])
      .filter((r) => !r.plant || (sees(r.plant) && (!plant.value || r.plant === plant.value)))// Two plants can both have a P-101, so a row's key has its plant too.
      .map((r) => ({ ...r, key: keyOf(r), product_line: lineOf(key, r), ...(list.value.columns.some((c) => c.type === 'area') && { area: areaOf(key, r) }) }))
      .filter((r) => filters.value.every((f) => passes(r, f)))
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
    update: (keys, values) => sampleLists[list.value.key].forEach((r) => keys.includes(keyOf(r)) && Object.assign(r, values)),
  })
}

// The devices a list has rows for, as choices of its Device filter. In the app the
// filter is a Link field to Device, with the plant in its own filter.
export const devicesIn = (key, plant) =>
  [...new Set((sampleLists[key] ?? []).filter((r) => (plant ? r.plant === plant : sees(r.plant))).flatMap((r) => r.device || []))].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
