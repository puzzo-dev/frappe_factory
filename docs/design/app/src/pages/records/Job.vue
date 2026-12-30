<script setup>
import { Badge, Button, Checkbox, Dialog, Dropdown, FormControl, toast } from 'frappe-ui'
import { computed, reactive, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useMasterPage } from '@/data/masterPages'

// A Maintenance Job: its steps, the parts it takes from stock and who did what.
const props = defineProps({ plant: { type: String, required: true }, job: { type: String, required: true } })
const record = useMasterPage('Job', props.job)
const left = computed(() => record.data?.steps.filter(([, done]) => !done).length)
const finished = computed(() => record.data?.row.state === 'Done')
const open = computed(() => record.data?.row.state === 'In progress')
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
// In the app: setValue on the Maintenance Job, and maintenance.use_part, which
// makes a Stock Entry.
const tick = (i, done) => record.save({ steps: record.data.steps.map((s, n) => (n === i ? [s[0], done] : s)) })
const start = () => {
  record.save({}, { text: 'started the job', icon: 'lucide-play' }, { state: 'In progress' })
  toast.success('Job started')
}
const finish = () => {
  record.save({}, { text: 'finished the job', icon: 'lucide-check' }, { state: 'Done' })
  toast.success('Job done. The operator can start the machine')
}
const picking = ref(false)
const part = reactive({ title: 'Jaw heater 320 mm', need: 1 })
const store = { 'Jaw heater 320 mm': 'HTR-J320', 'Thermocouple, type K': 'TC-K-6', 'Bearing 6205': 'BRG-6205', 'Grease and seals kit': 'GEN-KIT', 'Belt A-42': 'BLT-A42' }
const usePart = ({ close }) => {
  const used = { name: store[part.title], title: part.title, need: String(part.need), store: `${part.need} used`, state: 'Used' }
  record.save({ parts: [...record.data.parts.filter((p) => p.name !== used.name), used] }, { text: `used ${part.need} ${part.title}`, icon: 'lucide-package' })
  close()
  toast.success('Taken from stock')
}
const main = computed(() => (finished.value ? null : open.value ? { label: 'Finish job', icon: 'lucide-check', onClick: finish, disabled: left.value > 0 } : { label: 'Start job', icon: 'lucide-play', onClick: start }))
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Maintenance', route: { name: 'PlantMaintenance', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <Button label="Use a part" icon-left="lucide-package" @click="picking = true" />
      <Button v-if="main" variant="solid" :label="main.label" :icon-left="main.icon" :disabled="main.disabled" @click="main.onClick" />
      <Badge v-else theme="green" label="Done" size="lg" />
    </template>
    <template #phone>
      <Dropdown v-if="main" align="end" :options="[main, { label: 'Use a part', icon: 'lucide-package', onClick: () => (picking = true) }]"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
    </template>
    <template #steps="{ doc }">
      <ul class="divide-y divide-outline-gray-1">
        <li v-for="([text, done], i) in doc.steps" :key="text" class="py-3"><Checkbox :model-value="done || finished" :label="text" :disabled="!open" @update:model-value="tick(i, $event)" /></li>
      </ul>
      <p v-if="open && left" class="mt-3 text-p-base text-ink-gray-5">The job can be finished once every step is ticked.</p>
    </template>
    <template #parts="{ doc }"><RowsTable :columns="columns" :rows="doc.parts" /></template>
  </RecordPage>
  <Dialog v-model:open="picking" title="Use a part" :actions="[{ label: 'Take from stock', variant: 'solid', disabled: !(part.need > 0), onClick: usePart }]">
    <div class="grid gap-4 sm:grid-cols-2">
      <FormControl v-model="part.title" type="select" label="Part" :options="Object.keys(store).map((v) => ({ label: v, value: v }))" />
      <FormControl v-model="part.need" type="number" label="How many" />
    </div>
  </Dialog>
</template>
