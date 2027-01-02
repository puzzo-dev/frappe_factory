<script setup>
import { Button } from 'frappe-ui'
import { computed } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { materialColumns, useRecord } from '@/data/records'
import { lists } from '@/lists'
import { openSite } from '@/utils/openSite'

// ERPNext's Job Card: one operation of a work order on one workstation. It is read
// here and changed in ERPNext. Ending a production run adds its quantity.
const props = defineProps({ plant: { type: String, required: true }, card: { type: String, required: true } })
const record = useRecord('JobCard', props.card, 'jobCards')
const tabs = computed(() => [
  { key: 'logs', label: 'Time logs', icon: 'lucide-clock', count: record.data?.logs.length },
  { key: 'runs', label: 'Production runs', icon: 'lucide-play', count: record.data?.runs.length },
  { key: 'materials', label: 'Materials', icon: 'lucide-package', count: record.data?.materials.length },
  { key: 'scrap', label: 'Scrap', icon: 'lucide-trash-2', count: record.data?.scrap.length },
])
const unit = (r) => r.unit
const logColumns = [
  { key: 'employee', label: 'Employee', type: 'user', width: 1.4 },
  { key: 'from_time', label: 'From', type: 'moment', width: 1 },
  { key: 'to_time', label: 'To', type: 'moment', width: 1, blank: 'Still working' },
  { key: 'time', label: 'Time', type: 'duration', align: 'right', width: '6.5rem' },
  { key: 'quantity', label: 'Completed', type: 'number', unit, align: 'right', width: '8rem', phone: true },
]
const scrapColumns = [
  { key: 'name', label: 'Item', width: 1.6 },
  { key: 'code', label: 'Item code', width: 1 },
  { key: 'quantity', label: 'Quantity', type: 'number', unit, align: 'right', width: '9rem', phone: true },
]
const runColumns = ['name', 'shift', 'good', 'rejects', 'state', 'at'].map((key) => ({ ...lists.production.columns.find((c) => c.key === key), phone: ['good', 'state'].includes(key) }))
const inERPNext = () => openSite(props.card, `/app/job-card/${props.card}`)
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Job cards', route: { name: 'JobCards' } }" :tabs="tabs">
    <template #actions><Button label="Open in ERPNext" icon-left="lucide-external-link" @click="inERPNext" /></template>
    <template #phone><Button variant="ghost" icon="lucide-external-link" label="Open in ERPNext" @click="inERPNext" /></template>

    <template #logs="{ doc }">
      <RowsTable v-if="doc.logs.length" :columns="logColumns" :rows="doc.logs" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">Nobody has worked on this job card yet</p>
    </template>
    <template #runs="{ doc }">
      <RowsTable v-if="doc.runs.length" :columns="runColumns" :rows="doc.runs" :route="(r) => ({ name: 'Run', params: { run: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">No production run is linked to this job card</p>
    </template>
    <template #materials="{ doc }">
      <RowsTable v-if="doc.materials.length" :columns="materialColumns" :rows="doc.materials" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">This operation takes no materials</p>
    </template>
    <template #scrap="{ doc }">
      <RowsTable v-if="doc.scrap.length" :columns="scrapColumns" :rows="doc.scrap" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">No scrap on this job card</p>
    </template>
  </RecordPage>
</template>
