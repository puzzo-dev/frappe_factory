<script setup>
import { Button, toast } from 'frappe-ui'
import { computed } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useMasterPage } from '@/data/masterPages'
import { lists } from '@/lists'
import { hasHRMS, user } from '@/stores/session'
import { openSite } from '@/utils/openSite'
import { pageOf } from '@/utils/pageOf'

// HRMS's Shift Assignment, read only. Without HRMS it is the app's own Factory Shift
// Assignment, which can be made inactive here, as HRMS does it.
const props = defineProps({ assignment: { type: String, required: true } })
const record = useMasterPage('Shift', props.assignment)
const tabs = computed(() => [{ key: 'runs', label: 'Production runs', icon: 'lucide-play', count: record.data?.runs.length }])
const columns = ['name', 'item', 'good', 'state', 'at'].map((key) => ({ ...lists.production.columns.find((c) => c.key === key), phone: key === 'state' }))
const active = computed(() => record.data?.row.state === 'Active')
const change = () => {
  const state = active.value ? 'Inactive' : 'Active'
  record.save({ status: [state, state === 'Active' ? 'green' : 'gray'] }, `made it ${state.toLowerCase()}`, { state })
  toast.success(`The assignment is ${state.toLowerCase()}`)
}
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Shift assignments', route: { name: 'ShiftAssignments' } }" :tabs="tabs">
    <template #actions>
      <Button v-if="hasHRMS" label="Open in HRMS" icon-left="lucide-external-link" @click="openSite(assignment, `/app/shift-assignment/${assignment}`)" />
      <Button v-else-if="user.edits" :label="active ? 'Make inactive' : 'Make active'" @click="change" />
    </template>
    <template #runs="{ doc }">
      <RowsTable v-if="doc.runs.length" :columns="columns" :rows="doc.runs" :route="(r) => pageOf('Run', r.plant, { run: r.name })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">No run in this shift yet</p>
    </template>
  </RecordPage>
</template>
