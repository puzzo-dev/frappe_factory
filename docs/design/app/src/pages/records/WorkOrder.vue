<script setup>
import { Button, Dropdown, toast } from 'frappe-ui'
import { NumberCard } from 'frappe-ui/charts'
import { computed, ref } from 'vue'
import FormDialog from '@/components/FormDialog.vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { listForm } from '@/data/forms'
import { useRecord } from '@/data/records'
import { lists } from '@/lists'
import { hasERPNext } from '@/stores/session'
import { openSite } from '@/utils/openSite'

// ERPNext's Work Order with the job cards and runs that make it. The order is
// changed in ERPNext; here a run is started from it. Without ERPNext it is the
// app's own work order, with its runs and nothing of stock.
const props = defineProps({ plant: { type: String, required: true }, order: { type: String, required: true } })
const record = useRecord('WorkOrder', props.order, 'workOrders')
const tabs = computed(() => [
  { key: 'overview', label: 'Overview', icon: 'lucide-gauge' },
  ...(hasERPNext.value ? [{ key: 'cards', label: 'Job cards', icon: 'lucide-id-card', count: record.data?.jobCards.length }] : []),
  { key: 'runs', label: 'Runs', icon: 'lucide-play', count: record.data?.runs.length },
  ...(hasERPNext.value ? [{ key: 'materials', label: 'Materials', icon: 'lucide-package', count: record.data?.materials.length }] : []),
])
const pick = (list, keys, phone) => keys.map((key) => ({ ...lists[list].columns.find((c) => c.key === key), phone: phone.includes(key) }))
const cardColumns = pick('jobCards', ['operation', 'name', 'workstation', 'made', 'done', 'state', 'start'], ['state'])
const runColumns = pick('production', ['name', 'shift', ...(hasERPNext.value ? ['line'] : []), 'good', 'rejects', 'oee', 'state', 'at'], ['good', 'state'])
const materialColumns = [
  { key: 'name', label: 'Item', width: 1.6 },
  { key: 'code', label: 'Item code', width: 1 },
  { key: 'needed', label: 'Needed', align: 'right', width: '7rem', phone: true },
  { key: 'moved', label: 'Moved to work in progress', align: 'right', width: '12rem' },
  { key: 'used', label: 'Used', align: 'right', width: '7rem' },
]
const starting = ref(false)
const form = computed(() => (starting.value || record.data ? listForm('run', props.plant, record.data?.row) : null))
const shut = () => {
  record.save({ status: ['Closed', 'gray'], open: false }, 'closed the order', { state: 'Closed' })
  toast.success('Work order closed')
}
const inERPNext = () => openSite(props.order, `/app/work-order/${props.order}`)
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Work orders', route: { name: 'PlantWorkOrders', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <Button v-if="hasERPNext" label="Open in ERPNext" icon-left="lucide-external-link" @click="inERPNext" />
      <Button v-else-if="record.data.open" label="Close order" @click="shut" />
      <Button v-if="record.data.open" variant="solid" label="Start run" icon-left="lucide-play" @click="starting = true" />
    </template>
    <template #phone>
      <Dropdown align="end" :options="[...(record.data.open ? [{ label: 'Start run', icon: 'lucide-play', onClick: () => (starting = true) }] : []), hasERPNext ? { label: 'Open in ERPNext', icon: 'lucide-external-link', onClick: inERPNext } : { label: 'Close order', icon: 'lucide-check', onClick: shut }]">
        <Button variant="ghost" icon="lucide-ellipsis" label="More" />
      </Dropdown>
    </template>

    <template #overview="{ doc }">
      <div class="grid grid-cols-2 gap-4 xl:grid-cols-4"><NumberCard v-for="c in doc.cards" :key="c.title" v-bind="c" /></div>
      <template v-if="hasERPNext">
        <h2 class="mb-2 mt-8 text-lg-semibold text-ink-gray-8">Job cards</h2>
        <RowsTable :columns="cardColumns" :rows="doc.jobCards" />
      </template>
      <h2 class="mb-2 mt-8 text-lg-semibold text-ink-gray-8">Runs</h2>
      <RowsTable v-if="doc.runs.length" :columns="runColumns" :rows="doc.runs" :route="(r) => ({ name: 'Run', params: { plant, run: r.name } })" />
      <p v-else class="text-base text-ink-gray-5">No run has started from this order</p>
    </template>
    <template #cards="{ doc }"><RowsTable :columns="cardColumns" :rows="doc.jobCards" /></template>
    <template #runs="{ doc }">
      <RowsTable v-if="doc.runs.length" :columns="runColumns" :rows="doc.runs" :route="(r) => ({ name: 'Run', params: { plant, run: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">No run has started from this order</p>
    </template>
    <template #materials="{ doc }">
      <RowsTable v-if="doc.materials.length" :columns="materialColumns" :rows="doc.materials" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">ERPNext has no materials for this order</p>
    </template>
  </RecordPage>
  <FormDialog v-model:open="starting" :form="form" />
</template>
