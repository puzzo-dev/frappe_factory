<script setup>
import { Button, Dialog, Dropdown, FormControl, toast } from 'frappe-ui'
import { BarChart, ChartCard, NumberCard } from 'frappe-ui/charts'
import { computed, reactive, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useRecord } from '@/data/records'
import { user } from '@/stores/session'

const props = defineProps({ plant: { type: String, required: true }, run: { type: String, required: true } })
const record = useRecord('Run', props.run, 'production')
const tabs = computed(() => [
  { key: 'overview', label: 'Overview', icon: 'lucide-gauge' },
  { key: 'fillers', label: 'Fillers', icon: 'lucide-factory', count: record.data?.fillers.length },
  { key: 'stops', label: 'Stops', icon: 'lucide-clock', count: record.data?.stops.length },
  { key: 'materials', label: 'Materials', icon: 'lucide-package', count: record.data?.materials.length },
])
const fillerColumns = [
  { key: 'name', label: 'Filler', width: 1 },
  { key: 'operator', label: 'Operator', type: 'user', width: 1.4 },
  { key: 'good', label: 'Good sachets', type: 'number', align: 'right', width: 1, phone: true },
  { key: 'rejects', label: 'Rejects', type: 'number', align: 'right', width: 1 },
  { key: 'speed', label: 'Per minute', type: 'number', align: 'right', width: 1 },
  { key: 'state', label: 'Status', type: 'badge', theme: { Stopped: 'red', 'In repair': 'amber', Running: 'green' }, width: '6rem', phone: true },
]
const stopColumns = [
  { key: 'where', label: 'Machine', width: 1 },
  { key: 'reason', label: 'Reason', width: 1.8, blank: 'Not given' },
  { key: 'type', label: 'Type', type: 'badge', theme: { Unplanned: 'amber', Planned: 'gray' }, width: '6.5rem' },
  { key: 'lost', label: 'Lost', type: 'duration', align: 'right', width: '6rem', phone: true },
  { key: 'at', label: 'Started', type: 'date', width: '6.5rem' },
]
const materialColumns = [
  { key: 'name', label: 'Item', width: 1.6 },
  { key: 'code', label: 'Item code', width: 1 },
  { key: 'batch', label: 'Batch', width: 1 },
  { key: 'used', label: 'Used', align: 'right', width: '6rem', phone: true },
  { key: 'planned', label: 'Planned', align: 'right', width: '6rem' },
  { key: 'state', label: 'Stock', type: 'badge', theme: { Enough: 'green', Low: 'amber' }, width: '5rem', phone: true },
]
const ending = ref(false)
const count = reactive({ good: '1743', rejects: '500' })
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Production', route: { name: 'PlantProduction', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <Button v-if="record.data.retry" variant="solid" label="Try posting again" @click="toast.success('Posted to ERPNext')" />
      <Button v-else-if="record.data.canEnd" variant="solid" label="End run" icon-left="lucide-square" @click="ending = true" />
    </template>
    <template #phone>
      <Dropdown v-if="record.data.canEnd" align="end" :options="[{ label: 'End run', icon: 'lucide-square', onClick: () => (ending = true) }]">
        <Button variant="ghost" icon="lucide-ellipsis" label="More" />
      </Dropdown>
    </template>

    <template #overview="{ doc }">
      <div class="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <NumberCard v-for="c in doc.cards" :key="c.title" v-bind="c" />
      </div>
      <div class="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <ChartCard class="h-80">
          <BarChart title="Good bags per hour" :data="doc.output" x="hour" y="good" :series-config="{ good: { label: 'Good', showDataLabels: true } }" :reference-lines="[{ value: doc.plan, label: 'Plan', dashed: true }]" />
        </ChartCard>
        <ChartCard class="h-80">
          <BarChart title="OEE by part" subtitle="Percent" :data="doc.oee" x="part" y="value" horizontal :y-axis="{ min: 0, max: 100 }" :series-config="{ value: { label: 'Percent', showDataLabels: true } }" />
        </ChartCard>
      </div>
    </template>
    <template #fillers="{ doc }"><RowsTable :columns="fillerColumns" :rows="doc.fillers" /></template>
    <template #stops="{ doc }"><RowsTable :columns="stopColumns" :rows="doc.stops" :route="(r) => ({ name: 'Stop', params: { plant, stop: r.name } })" /></template>
    <template #materials="{ doc }"><RowsTable :columns="materialColumns" :rows="doc.materials" /></template>
  </RecordPage>

  <Dialog v-model:open="ending" title="End RUN-0412?">
    <p class="mb-4 text-p-base text-ink-gray-7">The counts below are posted to ERPNext as a Manufacture entry. The run can’t be started again.</p>
    <div class="grid gap-4 sm:grid-cols-2">
      <FormControl v-model="count.good" type="number" label="Good bags" description="Counted by the fillers" />
      <FormControl v-model="count.rejects" type="number" label="Rejected sachets" />
    </div>
    <template #actions="{ close }">
      <Button label="Cancel" @click="close" />
      <Button variant="solid" theme="red" label="End run" @click="(close(), toast.success(`Run ended by ${user.name}`))" />
    </template>
  </Dialog>
</template>
