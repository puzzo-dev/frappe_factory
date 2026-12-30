<script setup>
import { Button, Dialog, Dropdown, FormControl, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import ReadingChart from '@/components/ReadingChart.vue'
import { useRecord } from '@/data/records'

const props = defineProps({ plant: { type: String, required: true }, alarm: { type: String, required: true } })
const record = useRecord('Alarm', props.alarm, 'alarms')
const tabs = computed(() => [
  { key: 'reading', label: 'Reading', icon: 'lucide-chart-line' },
  { key: 'told', label: 'Told', icon: 'lucide-users', count: record.data?.told.length },
])
const acked = ref(false)
// In the app: alarms.acknowledge(alarm, comment), then record.reload()
const acknowledge = () => {
  acked.value = true
  toast.success('Alarm acknowledged')
}
const shelving = ref(false)
const shelve = ref({ hours: '4', reason: '' })
const canAck = computed(() => record.data?.open && !acked.value)
const toldColumns = [
  { key: 'name', label: 'Person', type: 'user', width: 1.2 },
  { key: 'role', label: 'Role', width: 1.2 },
  { key: 'how', label: 'How', width: 1 },
  { key: 'at', label: 'When', width: '5rem' },
  { key: 'state', label: 'Status', type: 'badge', theme: { Read: 'green', Delivered: 'gray' }, width: '6rem', phone: true },
]
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Alarms', route: { name: 'PlantAlarms', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <Button label="Shelve" icon-left="lucide-bell-off" @click="shelving = true" />
      <Button v-if="canAck" variant="solid" label="Acknowledge" icon-left="lucide-check" @click="acknowledge" />
    </template>
    <template #phone>
      <Button v-if="canAck" variant="ghost" label="Acknowledge" @click="acknowledge" />
      <Dropdown v-else :options="[{ label: 'Shelve', icon: 'lucide-bell-off', onClick: () => (shelving = true) }]" align="end">
        <Button variant="ghost" icon="lucide-ellipsis" label="More" />
      </Dropdown>
    </template>

    <template #reading="{ doc }">
      <ReadingChart :reading="doc.reading" subtitle="µg/L, since 07:36" />
      <dl class="mt-6 space-y-4">
        <div v-for="[label, text] in doc.advice" :key="label" class="sm:flex sm:gap-6">
          <dt class="shrink-0 text-base text-ink-gray-5 sm:w-32">{{ label }}</dt>
          <dd class="text-p-base text-ink-gray-8 max-sm:mt-1">{{ text }}</dd>
        </div>
      </dl>
    </template>
    <template #told="{ doc }"><RowsTable :columns="toldColumns" :rows="doc.told" /></template>
  </RecordPage>

  <Dialog v-model:open="shelving" title="Shelve this alarm">
    <p class="mb-4 text-p-base text-ink-gray-7">It leaves the active list and stays quiet until the time is up. A P1 alarm can’t be shelved.</p>
    <div class="space-y-4">
      <FormControl v-model="shelve.hours" type="select" label="For" :options="[{ label: '1 hour', value: '1' }, { label: '4 hours', value: '4' }, { label: 'Until the shift ends', value: 'shift' }]" />
      <FormControl v-model="shelve.reason" type="textarea" label="Reason" required />
    </div>
    <template #actions="{ close }">
      <Button label="Cancel" @click="close" />
      <Button variant="solid" label="Shelve" :disabled="!shelve.reason.trim()" @click="(close(), toast.success('Alarm shelved'))" />
    </template>
  </Dialog>
</template>
