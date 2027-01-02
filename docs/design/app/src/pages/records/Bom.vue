<script setup>
import { computed } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useMasterPage } from '@/data/masterPages'
import { lists } from '@/lists'

// The app's own BOM, only without ERPNext: what one unit of a product takes. A work
// order multiplies it by its quantity and keeps the result as its own rows.
const props = defineProps({ bom: { type: String, required: true } })
const record = useMasterPage('Bom', props.bom)
const tabs = computed(() => [
  { key: 'materials', label: 'Materials', icon: 'lucide-package', count: record.data?.materials.length },
  { key: 'orders', label: 'Work orders', icon: 'lucide-clipboard-list', count: record.data?.orders.length },
])
const columns = [{ key: 'title', label: 'Item', width: 1.6 }, { key: 'name', label: 'Item code', width: 1 }, { key: 'takes', label: 'Quantity', align: 'right', width: '8rem', phone: true }]
const orders = ['name', 'made', 'planned', 'state', 'due'].map((key) => ({ ...lists.workOrders.columns.find((c) => c.key === key), phone: key === 'state' }))
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'BOMs', route: { name: 'Boms' } }" :tabs="tabs">
    <template #materials="{ doc }"><RowsTable :columns="columns" :rows="doc.materials" :route="(r) => ({ name: 'Item', params: { item: r.name } })" /></template>
    <template #orders="{ doc }">
      <RowsTable v-if="doc.orders.length" :columns="orders" :rows="doc.orders" :route="(r) => ({ name: 'WorkOrder', params: { order: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">No work order uses this BOM yet</p>
    </template>
  </RecordPage>
</template>
