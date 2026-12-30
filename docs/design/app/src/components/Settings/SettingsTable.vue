<script setup>
import { Button, Dropdown, Select, Switch, TextInput, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import FilterButton from '@/components/Lists/FilterButton.vue'
import ListValue from '@/components/Lists/ListValue.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { passes } from '@/data/lists'

// A list inside the Settings window. Its filters are its own, as in any list.
const props = defineProps({
  table: { type: Object, required: true },
  search: { type: String, default: null },
  filter: { type: String, default: null },
  name: { type: String, default: null },
})
const emit = defineEmits(['edit'])

const rows = defineModel('rows', { type: Array, required: true })
const text = ref('')
const filters = ref([])
const field = computed(() => props.table.columns.find((c) => c.key === props.filter))
const pickers = computed(() => props.table.columns.filter((c) => c.theme || c.type === 'plant' || c.type === 'title' || !c.type))
const shown = computed(() => rows.value.filter((r) => (!text.value || String(r[props.search]).toLowerCase().includes(text.value.toLowerCase())) && filters.value.every((f) => passes(r, f))))

// A row that was just added has every cell open to type in, as in Frappe's grid.
let added = 0
const add = () => {
  const { columns } = props.table
  const first = (c) => (c.type === 'switch' ? true : (c.options?.[0]?.value ?? c.options?.[0] ?? Object.keys(c.theme ?? {})[0] ?? ''))
  rows.value = [...rows.value, { ...Object.fromEntries(columns.map((c) => [c.key, first(c)])), title: '', name: `new-${++added}`, options: Object.fromEntries(columns.filter((c) => c.options).map((c) => [c.key, c.options])), fresh: true }]
}
defineExpose({ add, name: props.name })
const kindOf = (c, row) => (!row.fresh || ['switch', 'select', 'input'].includes(c.type) ? c.type : c.theme ? 'theme' : 'input')
// The rows are told apart by `name`, so a new one is typed into `title` first.
const keyIn = (c, row) => (row.fresh && c.key === 'name' ? 'title' : c.key)
const nameOf = (row) => (row.fresh ? 'New row' : row.name)

const move = (row, by) => {
  const next = [...rows.value]
  const i = next.indexOf(row)
  if (i + by < 0 || i + by >= next.length) return
  next.splice(i + by, 0, ...next.splice(i, 1))
  rows.value = next
}
const menu = (row) => [
  ...(props.table.edit ? [{ label: 'Edit', icon: 'lucide-pencil', onClick: () => emit('edit', props.table.edit, row) }] : []),
  ...(props.table.move ? [{ label: 'Move up', icon: 'lucide-arrow-up', onClick: () => move(row, -1) }, { label: 'Move down', icon: 'lucide-arrow-down', onClick: () => move(row, 1) }] : []),
  { label: 'Remove', icon: 'lucide-trash-2', theme: 'red', onClick: () => ((rows.value = rows.value.filter((r) => r !== row)), toast.success('Removed')) },
]
const hasMenu = computed(() => props.table.edit || props.table.move || props.table.remove || rows.value.some((r) => r.fresh))
</script>

<template>
  <div>
    <div v-if="search" class="mb-3 flex items-center gap-2">
      <TextInput v-model="text" type="search" placeholder="Search" class="w-52" aria-label="Search" />
      <div class="ms-auto"><FilterButton v-if="field" v-model="filters" :fields="[field, ...pickers.filter((c) => c !== field)]" /></div>
    </div>
    <RowsTable :columns="table.columns" :rows="shown" :room="31" :end="hasMenu ? '1.75rem' : null">
      <template #cell="{ column, row }">
        <Switch v-if="kindOf(column, row) === 'switch'" v-model="row[column.key]" :disabled="row.locked" :aria-label="`${nameOf(row)}, ${column.label || 'on'}`" />
        <Select v-else-if="kindOf(column, row) === 'select'" v-model="row[column.key]" :options="(row.options?.[column.key] ?? column.options).map((o) => (typeof o === 'string' ? { label: o, value: o } : o))" class="w-full" :aria-label="`${nameOf(row)}, ${column.label}`" />
        <Select v-else-if="kindOf(column, row) === 'theme'" v-model="row[column.key]" :options="Object.keys(column.theme).map((o) => ({ label: o, value: o }))" class="w-full" :aria-label="`${nameOf(row)}, ${column.label}`" />
        <TextInput v-else-if="kindOf(column, row) === 'input'" v-model="row[keyIn(column, row)]" class="w-full" :aria-label="`${nameOf(row)}, ${column.label}`" />
        <ListValue v-else :column="column" :row="row" />
      </template>
      <template #end="{ row }">
        <Dropdown :options="menu(row)" align="end"><Button variant="ghost" icon="lucide-ellipsis" :label="`${nameOf(row)}, options`" /></Dropdown>
      </template>
    </RowsTable>
    <p v-if="!shown.length" class="py-8 text-center text-base text-ink-gray-5">Nothing found</p>
  </div>
</template>
