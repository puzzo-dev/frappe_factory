<script setup>
import { Button, Dropdown, Select, Switch, TextInput, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'
import FilterButton from '@/components/Lists/FilterButton.vue'
import ListValue from '@/components/Lists/ListValue.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { passes } from '@/data/lists'

// A list inside the Settings window. Its filters are its own, as in any list.
const props = defineProps({
  table: { type: Object, required: true },
  search: { type: String, default: null },
  filter: { type: String, default: null },
})
const emit = defineEmits(['edit'])

const rows = ref([])
watch(() => props.table, (t) => (rows.value = t.rows.map((r) => ({ ...r }))), { immediate: true })
const text = ref('')
const filters = ref([])
const field = computed(() => props.table.columns.find((c) => c.key === props.filter))
const pickers = computed(() => props.table.columns.filter((c) => c.theme || c.type === 'plant' || c.type === 'title' || !c.type))
const shown = computed(() => rows.value.filter((r) => (!text.value || String(r[props.search]).toLowerCase().includes(text.value.toLowerCase())) && filters.value.every((f) => passes(r, f))))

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
const hasMenu = computed(() => props.table.edit || props.table.move)
</script>

<template>
  <div>
    <div v-if="search" class="mb-3 flex items-center gap-2">
      <TextInput v-model="text" type="search" placeholder="Search" class="w-52" aria-label="Search" />
      <div class="ms-auto"><FilterButton v-if="field" v-model="filters" :fields="[field, ...pickers.filter((c) => c !== field)]" /></div>
    </div>
    <RowsTable :columns="table.columns" :rows="shown" :end="hasMenu ? '1.75rem' : null">
      <template #cell="{ column, row }">
        <Switch v-if="column.type === 'switch'" v-model="row[column.key]" :aria-label="`${row.name}, ${column.label || 'on'}`" />
        <Select v-else-if="column.type === 'select'" v-model="row[column.key]" :options="row.options[column.key].map((o) => ({ label: o, value: o }))" class="w-full" :aria-label="`${row.name}, ${column.label}`" />
        <TextInput v-else-if="column.type === 'input'" v-model="row[column.key]" class="w-full" :aria-label="`${row.name}, ${column.label}`" />
        <ListValue v-else :column="column" :row="row" />
      </template>
      <template #end="{ row }">
        <Dropdown :options="menu(row)" align="end"><Button variant="ghost" icon="lucide-ellipsis" :label="`${row.name}, options`" /></Dropdown>
      </template>
    </RowsTable>
    <p v-if="!shown.length" class="py-8 text-center text-base text-ink-gray-5">Nothing found</p>
  </div>
</template>
