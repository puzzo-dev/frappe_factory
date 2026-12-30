<script setup>
import { Badge, Button, Checkbox, Dropdown, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useSetupPage } from '@/data/setupPages'

// A Maintenance Job: its steps, the parts it takes from stock and who did what.
const props = defineProps({ plant: { type: String, required: true }, job: { type: String, required: true } })
const record = useSetupPage('Job', props.job)
const ticked = ref({})
const isDone = (i) => ticked.value[i] ?? record.data.steps[i][1]
const left = computed(() => record.data?.steps.filter((s, i) => !isDone(i)).length)
const finished = ref(false)
const state = computed(() => (finished.value ? 'Done' : record.data?.row.state))
const started = ref(false)
const open = computed(() => state.value === 'In progress' || started.value)
const tabs = computed(() => [
  { key: 'steps', label: 'Steps', icon: 'lucide-list-checks', count: left.value },
  { key: 'parts', label: 'Parts', icon: 'lucide-package', count: record.data?.parts.length },
])
const columns = [
  { key: 'title', label: 'Part', width: 1.6 },
  { key: 'name', label: 'Item code', width: 1 },
  { key: 'need', label: 'Needed', align: 'right', width: '5rem', phone: true },
  { key: 'store', label: 'In store', width: 1.2 },
  { key: 'state', label: 'Status', type: 'badge', theme: { Used: 'green', 'In store': 'gray' }, width: '6rem', phone: true },
]
const start = () => ((started.value = true), toast.success('Job started'))
const finish = () => ((finished.value = true), toast.success('Job done. The operator can start the machine'))
const main = computed(() => (finished.value ? null : open.value ? { label: 'Finish job', icon: 'lucide-check', onClick: finish, disabled: left.value > 0 } : { label: 'Start job', icon: 'lucide-play', onClick: start }))
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Maintenance', route: { name: 'PlantMaintenance', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <Button label="Use a part" icon-left="lucide-package" @click="toast.info('Opens the parts of this machine')" />
      <Button v-if="main" variant="solid" :label="main.label" :icon-left="main.icon" :disabled="main.disabled" @click="main.onClick" />
      <Badge v-else theme="green" label="Done" size="lg" />
    </template>
    <template #phone>
      <Dropdown v-if="main" align="end" :options="[main, { label: 'Use a part', icon: 'lucide-package' }]"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
    </template>
    <template #steps="{ doc }">
      <ul class="divide-y divide-outline-gray-1">
        <li v-for="([text], i) in doc.steps" :key="text" class="py-3"><Checkbox :model-value="isDone(i)" :label="text" :disabled="!open || finished" @update:model-value="ticked[i] = $event" /></li>
      </ul>
      <p v-if="open && left && !finished" class="mt-3 text-p-base text-ink-gray-5">The job can be finished once every step is ticked.</p>
    </template>
    <template #parts="{ doc }"><RowsTable :columns="columns" :rows="doc.parts" /></template>
  </RecordPage>
</template>
