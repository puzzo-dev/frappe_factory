<script setup>
import { Button, Dropdown, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import FormDialog from '@/components/FormDialog.vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { listForm } from '@/data/forms'
import { materialColumns, useRecord } from '@/data/records'
import { lists } from '@/lists'
import { hasERPNext } from '@/stores/session'
import { openSite } from '@/utils/openSite'

// ERPNext's Work Order with the job cards and runs that make it. The order is
// changed in ERPNext; here a run is started from it. Its materials are rows of the
// order itself, worked out from its BOM and quantity. Without ERPNext it is the app's
// own work order, with a BOM of its own and nothing of stock.
const props = defineProps({ plant: { type: String, required: true }, order: { type: String, required: true } })
const record = useRecord('WorkOrder', props.order, 'workOrders')
const tabs = computed(() => [
  ...(hasERPNext.value ? [{ key: 'cards', label: 'Job cards', icon: 'lucide-id-card', count: record.data?.jobCards.length }] : []),
  { key: 'runs', label: 'Runs', icon: 'lucide-play', count: record.data?.runs.length },
  { key: 'materials', label: 'Materials', icon: 'lucide-package', count: record.data?.materials.length },
])
const pick = (list, keys, phone) => keys.map((key) => ({ ...lists[list].columns.find((c) => c.key === key), phone: phone.includes(key) }))
const cardColumns = pick('jobCards', ['operation', 'name', 'workstation', 'made', 'done', 'state'], ['state'])
const runColumns = pick('production', ['name', 'shift', ...(hasERPNext.value ? ['line'] : []), 'good', 'rejects', 'oee', 'state', 'at'], ['good', 'state'])
const starting = ref(false)
const form = computed(() => (starting.value || record.data ? listForm('run', props.plant, record.data?.row) : null))
const shut = () => {
  record.save({ status: ['Closed', 'gray'], open: false }, 'closed the order', { state: 'Closed' })
  toast.success('Work order closed')
}
const inERPNext = () => openSite(props.order, `/app/work-order/${props.order}`)
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Work orders', route: { name: 'WorkOrders' } }" :tabs="tabs">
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

    <template #cards="{ doc }">
      <RowsTable v-if="doc.jobCards.length" :columns="cardColumns" :rows="doc.jobCards" :route="(r) => ({ name: 'JobCard', params: { card: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">ERPNext has made no job card for this order yet</p>
    </template>
    <template #runs="{ doc }">
      <RowsTable v-if="doc.runs.length" :columns="runColumns" :rows="doc.runs" :route="(r) => ({ name: 'Run', params: { run: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">No run has started from this order</p>
    </template>
    <template #materials="{ doc }">
      <RowsTable v-if="doc.materials.length" :columns="materialColumns" :rows="doc.materials" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">This order has no BOM, so it has no materials</p>
    </template>
  </RecordPage>
  <FormDialog v-model:open="starting" :form="form" />
</template>
