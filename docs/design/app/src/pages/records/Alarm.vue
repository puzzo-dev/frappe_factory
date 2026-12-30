<script setup>
import { Button, Dialog, Dropdown, FormControl, Tooltip, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import ReadingChart from '@/components/ReadingChart.vue'
import { acknowledged } from '@/data/alarms'
import { useRecord } from '@/data/records'
import { user } from '@/stores/session'

const props = defineProps({ plant: { type: String, required: true }, alarm: { type: String, required: true } })
const record = useRecord('Alarm', props.alarm, 'alarms')
const tabs = computed(() => [
  { key: 'reading', label: 'Reading', icon: 'lucide-chart-line' },
  { key: 'told', label: 'Told', icon: 'lucide-users', count: record.data?.told.length },
])
// In the app: alarms.acknowledge(alarm, comment) and alarms.shelve(alarm, until, reason)
const acknowledge = () => {
  const by = { value: user.value.name, user: true }
  record.save({ status: ['Acknowledged', 'blue'], open: false, alert: null, sections: record.fields({ 'Acknowledged by': by }) }, 'acknowledged it', { state: 'Acknowledged', by: by.value })
  acknowledged(props.alarm)
  toast.success('Alarm acknowledged')
}
const shelving = ref(false)
const shelve = ref({ hours: '4', reason: '' })
const canAck = computed(() => record.data?.open)
const canShelve = computed(() => record.data && !['Shelved', 'Closed'].includes(record.data.status[0]))
const until = { 1: '09:46', 4: '12:46', shift: '14:00' }
const doShelve = ({ close }) => {
  const to = until[shelve.value.hours]
  record.save({ status: ['Shelved', 'gray'], open: false, alert: { theme: 'blue', title: `Shelved until ${to}`, text: shelve.value.reason } }, { text: `shelved it until ${to}`, note: shelve.value.reason, icon: 'lucide-bell-off' }, { state: 'Shelved', by: user.value.name })
  acknowledged(props.alarm)
  close()
  toast.success(`Alarm shelved until ${to}`)
}
const unshelve = () => {
  record.save({ status: ['Acknowledged', 'blue'], alert: null }, 'took it off the shelf', { state: 'Acknowledged' })
  toast.success('The alarm is back in the active list')
}
const other = computed(() => (canShelve.value ? { label: 'Shelve', icon: 'lucide-bell-off', disabled: record.data.priority === 'P1', onClick: () => (shelving.value = true) } : record.data?.status[0] === 'Shelved' ? { label: 'Unshelve', icon: 'lucide-bell', onClick: unshelve } : null))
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
      <Tooltip v-if="other" text="A P1 alarm can’t be shelved" :disabled="!other.disabled"><Button :label="other.label" :icon-left="other.icon" :disabled="other.disabled" @click="other.onClick" /></Tooltip>
      <Button v-if="canAck" variant="solid" label="Acknowledge" icon-left="lucide-check" @click="acknowledge" />
    </template>
    <template #phone>
      <Button v-if="canAck" variant="ghost" label="Acknowledge" @click="acknowledge" />
      <Dropdown v-else-if="other" :options="[other]" align="end">
        <Button variant="ghost" icon="lucide-ellipsis" label="More" />
      </Dropdown>
    </template>

    <template #reading="{ doc }">
      <ReadingChart v-if="doc.reading" :reading="doc.reading" :subtitle="`${doc.reading.unit}, around the alarm`" />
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
      <Button variant="solid" label="Shelve" :disabled="!shelve.reason.trim()" @click="doShelve({ close })" />
    </template>
  </Dialog>
</template>
