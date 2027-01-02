<script setup>
import { computed } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useMasterPage } from '@/data/masterPages'
import { lists } from '@/lists'

// The app's own Item, only without ERPNext. A product and a raw material are both
// one; a BOM says which goes into which, and a work order how much.
const props = defineProps({ item: { type: String, required: true } })
const record = useMasterPage('Item', props.item)
const tabs = computed(() => [
  { key: 'boms', label: 'BOMs', icon: 'lucide-list-tree', count: record.data?.boms.length },
  { key: 'orders', label: 'Work orders', icon: 'lucide-clipboard-list', count: record.data?.orders.length },
])
const columns = [{ key: 'title', label: 'Product', width: 1.6 }, { key: 'name', label: 'BOM', width: 1 }, { key: 'takes', label: 'Takes', width: 1.2, phone: true }]
const orders = ['name', 'made', 'planned', 'state', 'due'].map((key) => ({ ...lists.workOrders.columns.find((c) => c.key === key), phone: key === 'state' }))
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Items', route: { name: 'Items' } }" :tabs="tabs">
    <template #boms="{ doc }">
      <RowsTable v-if="doc.boms.length" :columns="columns" :rows="doc.boms" :route="(r) => ({ name: 'Bom', params: { bom: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">No BOM has this item</p>
    </template>
    <template #orders="{ doc }">
      <RowsTable v-if="doc.orders.length" :columns="orders" :rows="doc.orders" :route="(r) => ({ name: 'WorkOrder', params: { order: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">No work order has this item</p>
    </template>
  </RecordPage>
</template>
