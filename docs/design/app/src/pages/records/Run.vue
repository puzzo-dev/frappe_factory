<script setup>
import { Button, Dialog, Dropdown, FormControl, toast } from 'frappe-ui'
import { BarChart, ChartCard, NumberCard } from 'frappe-ui/charts'
import { computed, reactive, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useRecord } from '@/data/records'
import { hasERPNext } from '@/stores/session'

const props = defineProps({ plant: { type: String, required: true }, run: { type: String, required: true } })
const record = useRecord('Run', props.run, 'production')
const tabs = computed(() => [
  { key: 'overview', label: 'Overview', icon: 'lucide-gauge' },
  ...(record.data?.fillers.length ? [{ key: 'fillers', label: 'Fillers', icon: 'lucide-factory', count: record.data.fillers.length }] : []),
  { key: 'stops', label: 'Stops', icon: 'lucide-clock', count: record.data?.stops.length },
  ...(record.data?.materials.length ? [{ key: 'materials', label: 'Materials', icon: 'lucide-package', count: record.data.materials.length }] : []),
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
const count = reactive({ good: '', rejects: '' })
const unit = computed(() => record.data?.cards[0].deltaCaption?.split(',')[0].toLowerCase() ?? 'units')
const ask = () => {
  count.good = String(record.data.cards[0].value)
  count.rejects = String(Math.round((record.data.cards[0].value * 20 * record.data.cards[2].value) / 100))
  ending.value = true
}
// In the app: run.end(good, rejects), which posts a Manufacture entry.
const end = ({ close }) => {
  record.save({ status: ['Completed', 'gray'], canEnd: false, retry: false, alert: null, cards: record.data.cards.map((c, i) => (i ? c : { ...c, value: Number(count.good) })), sections: record.fields({ Ended: 'Today, 08:46' }) }, `ended the run at ${count.good} ${unit.value}`, { state: 'Completed', good: Number(count.good), ended: '2026-11-22T08:46:00' })
  close()
  toast.success(hasERPNext.value ? 'Run ended. Its counts are posted to ERPNext' : 'Run ended')
}
const retry = () => {
  record.save({ status: ['Completed', 'gray'], retry: false, alert: null }, { text: 'posted the Manufacture entry to ERPNext', icon: 'lucide-check' }, { state: 'Completed' })
  toast.success('Posted to ERPNext')
}
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Production', route: { name: 'PlantProduction', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <Button v-if="record.data.retry" variant="solid" label="Try posting again" @click="retry" />
      <Button v-else-if="record.data.canEnd" variant="solid" label="End run" icon-left="lucide-square" @click="ask" />
    </template>
    <template #phone>
      <Dropdown v-if="record.data.canEnd" align="end" :options="[{ label: 'End run', icon: 'lucide-square', onClick: ask }]">
        <Button variant="ghost" icon="lucide-ellipsis" label="More" />
      </Dropdown>
    </template>

    <template #overview="{ doc }">
      <div class="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <NumberCard v-for="c in doc.cards" :key="c.title" v-bind="c" />
      </div>
      <div class="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <ChartCard class="h-80">
          <BarChart :title="`Good ${unit} per hour`" :data="doc.output" x="hour" y="good" :series-config="{ good: { label: 'Good', showDataLabels: true } }" :reference-lines="[{ value: doc.plan, label: 'Plan', dashed: true }]" />
        </ChartCard>
        <ChartCard class="h-80">
          <BarChart title="OEE by part" subtitle="Percent" :data="doc.oee" x="part" y="value" horizontal :y-axis="{ min: 0, max: 100 }" :series-config="{ value: { label: 'Percent', showDataLabels: true } }" />
        </ChartCard>
      </div>
    </template>
    <template #fillers="{ doc }"><RowsTable :columns="fillerColumns" :rows="doc.fillers" /></template>
    <template #stops="{ doc }">
      <RowsTable v-if="doc.stops.length" :columns="stopColumns" :rows="doc.stops" :route="(r) => ({ name: 'Stop', params: { plant, stop: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">Nothing stopped during this run</p>
    </template>
    <template #materials="{ doc }"><RowsTable :columns="materialColumns" :rows="doc.materials" /></template>
  </RecordPage>

  <Dialog v-model:open="ending" :title="`End ${run}?`">
    <p class="mb-4 text-p-base text-ink-gray-7">{{ hasERPNext ? 'The counts below are posted to ERPNext as a Manufacture entry. ' : '' }}The run can’t be started again.</p>
    <div class="grid gap-4 sm:grid-cols-2">
      <FormControl v-model="count.good" type="number" :label="`Good ${unit}`" description="As the machines counted them" />
      <FormControl v-model="count.rejects" type="number" label="Rejected pieces" />
    </div>
    <template #actions="{ close }">
      <Button label="Cancel" @click="close" />
      <Button variant="solid" theme="red" label="End run" :disabled="!count.good" @click="end({ close })" />
    </template>
  </Dialog>
</template>
