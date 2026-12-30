<script setup>
import { Button } from 'frappe-ui'
import { computed } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useMasterPage } from '@/data/masterPages'

// A position at one plant: what it looks after, checks and writes down. Rights
// come from its Frappe role, never from here.
const props = defineProps({ position: { type: String, required: true } })
const record = useMasterPage('Position', props.position)
const tabs = computed(() => [
  { key: 'checks', label: 'Checks', icon: 'lucide-list-checks', count: record.data?.checks.length },
  { key: 'records', label: 'Records', icon: 'lucide-notebook-pen', count: record.data?.records.length },
  { key: 'people', label: 'People', icon: 'lucide-users', count: record.data?.people.length },
])
const columns = {
  checks: [{ key: 'title', label: 'Check', width: 1.4 }, { key: 'often', label: 'How often', width: 1, phone: true }, { key: 'limits', label: 'Passes when', width: 1.6 }],
  records: [{ key: 'title', label: 'Record', width: 1.4 }, { key: 'when', label: 'Written', width: 1, phone: true }],
  people: [{ key: 'name', label: 'Person', type: 'user', width: 1.4 }, { key: 'role', label: 'Frappe role', width: 1.2, phone: true }, { key: 'kiosk', label: 'Kiosk', width: 1 }],
}
const none = { checks: 'This position has no checks', records: 'This position writes nothing down', people: 'Nobody has this position' }
const edit = computed(() => ({ name: 'PlantSettings', params: { plant: record.data?.row.plant }, query: { tab: 'positions' } }))
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Positions', route: { name: 'Positions' } }" :tabs="tabs">
    <template #actions>
      <Button v-if="record.data.others" label="Compare plants" icon-left="lucide-columns-3" :route="{ name: 'PositionCompare', params: { title: record.data.title } }" />
      <Button label="Edit" icon-left="lucide-pencil" :route="edit" />
    </template>
    <template v-for="(c, key) in columns" :key="key" #[key]="{ doc }">
      <RowsTable v-if="doc[key].length" :columns="c" :rows="doc[key]" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">{{ none[key] }}</p>
    </template>
  </RecordPage>
</template>
