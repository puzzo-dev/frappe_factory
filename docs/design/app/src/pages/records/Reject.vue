<script setup>
import { computed } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useMasterPage } from '@/data/masterPages'
import { lists } from '@/lists'

// One reject: a device, a reason and a count, on the run that was on.
const props = defineProps({ plant: { type: String, required: true }, reject: { type: String, required: true } })
const record = useMasterPage('Reject', props.reject)
const tabs = computed(() => [{ key: 'same', label: 'Other rejects of this run', icon: 'lucide-package-x', count: record.data?.same.length }])
const columns = ['name', 'device', 'reason', 'quantity', 'by', 'at'].map((key) => ({ ...lists.rejects.columns.find((c) => c.key === key), phone: key === 'quantity' }))
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Rejects', route: { name: 'Rejects' } }" :tabs="tabs">
    <template #same="{ doc }"><RowsTable :columns="columns" :rows="doc.same" :route="(r) => ({ name: 'Reject', params: { reject: r.name } })" /></template>
  </RecordPage>
</template>
