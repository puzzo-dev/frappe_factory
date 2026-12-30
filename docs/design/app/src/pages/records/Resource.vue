<script setup>
import { Button, Dropdown } from 'frappe-ui'
import { AreaChart, ChartCard, NumberCard } from 'frappe-ui/charts'
import { computed, ref } from 'vue'
import FormDialog from '@/components/FormDialog.vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { listForm } from '@/data/forms'
import { useStockItem } from '@/data/resources'
import { hasERPNext } from '@/stores/session'
import { openSite } from '@/utils/openSite'

// One consumable at one plant: ERPNext's Item and stock, with the use the plant measures.
const props = defineProps({ plant: { type: String, required: true }, item: { type: String, required: true } })
const record = useStockItem(props.plant, props.item)
const tabs = computed(() => [
  { key: 'stock', label: 'Stock', icon: 'lucide-package' },
  { key: 'refills', label: 'Refills', icon: 'lucide-droplet', count: record.data?.refills.length },
])
const columns = [
  { key: 'name', label: 'Stock entry', width: 1 },
  { key: 'at', label: 'When', type: 'date', width: '8rem', phone: true },
  { key: 'amount', label: 'Amount', align: 'right', width: '6rem', phone: true },
  { key: 'batch', label: 'Batch', width: 1 },
  { key: 'by', label: 'Logged by', type: 'user', width: 1 },
]
const open = ref(false)
const what = ref('refill')
const form = computed(() => listForm(what.value, props.plant, what.value === 'refill' ? record.data?.row : [record.data?.row].filter(Boolean)))
const ask = (name) => ((what.value = name), (open.value = true))
const erp = () => openSite(record.data.title, `/app/item/${props.item}`)
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Resources', route: { name: 'PlantResources', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <Button v-if="hasERPNext" label="Open in ERPNext" icon-left="lucide-external-link" @click="erp" />
      <Button v-if="hasERPNext" label="Request" icon-left="lucide-plus" @click="ask('materials')" />
      <Button variant="solid" label="Log a refill" icon-left="lucide-droplet" @click="ask('refill')" />
    </template>
    <template #phone>
      <Dropdown align="end" :options="[{ label: 'Log a refill', icon: 'lucide-droplet', onClick: () => ask('refill') }, ...(hasERPNext ? [{ label: 'Request', icon: 'lucide-plus', onClick: () => ask('materials') }, { label: 'Open in ERPNext', icon: 'lucide-external-link', onClick: erp }] : [])]">
        <Button variant="ghost" icon="lucide-ellipsis" label="More" />
      </Dropdown>
    </template>
    <template #stock="{ doc }">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3"><NumberCard v-for="c in doc.cards" :key="c.title" v-bind="c" /></div>
      <ChartCard class="mt-4 h-80">
        <AreaChart :title="doc.chart.title" :subtitle="`${doc.chart.unit}, last 9 days`" :data="doc.chart.data" x="day" y="value" :x-axis="{ type: 'time', timeGrain: 'day' }" :series-config="{ value: { label: doc.chart.title } }" />
      </ChartCard>
    </template>
    <template #refills="{ doc }"><RowsTable :columns="columns" :rows="doc.refills" /></template>
  </RecordPage>
  <FormDialog v-model:open="open" :form="form" />
</template>
