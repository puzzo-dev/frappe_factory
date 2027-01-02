<script setup>
import { Button } from 'frappe-ui'
import { computed } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useMasterPage } from '@/data/masterPages'
import { lists } from '@/lists'

// A fault somebody reported. Saving it made the maintenance job, and the device's own
// signal made the stop, so nothing here is written twice.
const props = defineProps({ plant: { type: String, required: true }, fault: { type: String, required: true } })
const record = useMasterPage('Fault', props.fault)
const tabs = computed(() => [
  { key: 'job', label: 'Maintenance job', icon: 'lucide-wrench', count: record.data?.job.length },
  { key: 'stops', label: 'Downtime', icon: 'lucide-clock', count: record.data?.stops.length },
])
const pick = (list, keys, phone) => keys.map((key) => ({ ...lists[list].columns.find((c) => c.key === key), phone: key === phone }))
const jobColumns = pick('maintenance', ['title', 'name', 'state', 'assigned', 'due'], 'state').map((c) => ({ ...c, hidden: false }))
const stopColumns = pick('downtime', ['device', 'reason', 'type', 'state', 'lost', 'at'], 'lost')
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Faults', route: { name: 'Faults' } }" :tabs="tabs">
    <template #actions>
      <Button label="Open job" icon-left="lucide-wrench" :route="{ name: 'Job', params: { job: record.data.row.job } }" />
    </template>
    <template #job="{ doc }"><RowsTable :columns="jobColumns" :rows="doc.job" :route="(r) => ({ name: 'Job', params: { job: r.name } })" /></template>
    <template #stops="{ doc }">
      <RowsTable v-if="doc.stops.length" :columns="stopColumns" :rows="doc.stops" :route="(r) => ({ name: 'Stop', params: { stop: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">The device did not stop for it</p>
    </template>
  </RecordPage>
</template>
