<script setup>
import { computed } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useMasterPage } from '@/data/masterPages'

// An Edge Config: the limits and alarms that were sent to a plant's edge tool at one
// time, and what was different from the version before.
const props = defineProps({ plant: { type: String, required: true }, version: { type: String, required: true } })
const record = useMasterPage('Version', props.version, props.plant)
const tabs = computed(() => [{ key: 'changes', label: 'Changes', icon: 'lucide-git-compare', count: record.data?.changes.length }])
const columns = [
  { key: 'on', label: 'Tag or device', width: 1 },
  { key: 'field', label: 'Field', width: 1.4 },
  { key: 'was', label: 'Was', width: 1 },
  { key: 'now', label: 'Now', width: 1, phone: true },
]
const open = (r) => (r.tag ? { name: 'Tag', params: { plant: props.plant, tag: r.tag } } : r.device ? { name: 'Device', params: { plant: props.plant, device: r.device } } : null)
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Config versions', route: { name: 'Versions' } }" :tabs="tabs">
    <template #changes="{ doc }"><RowsTable :columns="columns" :rows="doc.changes" :route="open" /></template>
  </RecordPage>
</template>
