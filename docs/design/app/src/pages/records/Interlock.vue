<script setup>
import { Button } from 'frappe-ui'
import { computed } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useMasterPage } from '@/data/masterPages'
import { lists } from '@/lists'

// An Alarm Definition marked as an interlock, with every trip it caused. The PLC does
// the tripping; its limit is changed with the plant's other alarm definitions.
const props = defineProps({ plant: { type: String, required: true }, interlock: { type: String, required: true } })
const record = useMasterPage('Interlock', props.interlock)
const tabs = computed(() => [{ key: 'trips', label: 'Trips', icon: 'lucide-octagon-alert', count: record.data?.trips.length }])
const columns = ['name', 'reading', 'state', 'stopped', 'at'].map((key) => ({ ...lists.trips.columns.find((c) => c.key === key), phone: key === 'state', ...(key === 'reading' && { width: 1.4 }) }))
const edit = computed(() => ({ name: 'PlantSettings', params: { plant: props.plant }, query: { tab: 'alarms' } }))
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Interlocks', route: { name: 'Interlocks' } }" :tabs="tabs">
    <template #actions><Button label="Alarm definitions" icon-left="lucide-settings" :route="edit" /></template>
    <template #phone><Button variant="ghost" icon="lucide-settings" label="Alarm definitions" :route="edit" /></template>
    <template #trips="{ doc }">
      <RowsTable v-if="doc.trips.length" :columns="columns" :rows="doc.trips" :route="(r) => ({ name: 'Trip', params: { trip: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">It has never tripped</p>
    </template>
  </RecordPage>
</template>
