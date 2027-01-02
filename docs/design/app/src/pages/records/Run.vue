<script setup>
import { Button, Dialog, Dropdown, FormControl, toast } from 'frappe-ui'
import { BarChart, ChartCard, NumberCard } from 'frappe-ui/charts'
import { computed, reactive, ref, shallowRef } from 'vue'
import FormDialog from '@/components/FormDialog.vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { materialColumns, materialsOf, useRecord } from '@/data/records'
import { listForm } from '@/data/forms'
import { lists } from '@/lists'
import { linkedToRun, rejectCard } from '@/data/runs'
import { hasERPNext } from '@/stores/session'
import { number } from '@/utils/format'

const props = defineProps({ plant: { type: String, required: true }, run: { type: String, required: true } })
const record = useRecord('Run', props.run, 'production')
// The rows of the work order, read as they are: the run keeps no materials of its own.
const materials = computed(() => (record.data ? materialsOf(record.data.order) : []))
// What links to this run. In the app: the same lists, with the run in the filter.
const here = (list) => linkedToRun(list, props.run)
const rejects = computed(() => here('rejects'))
const holds = computed(() => here('holds'))
const rejected = computed(() => Math.round(rejects.value.reduce((n, r) => n + r.quantity, 0) * 100) / 100)
const cards = computed(() => record.data?.cards.map((c) => (c.title === 'Rejects' ? rejectCard(c, props.run) : c)))
const short = (list, keys, phone) => keys.map((key) => ({ ...lists[list].columns.find((c) => c.key === key), hidden: false, phone: phone.includes(key) }))
const rejectColumns = short('rejects', ['name', 'device', 'reason', 'quantity', 'by', 'at'], ['quantity'])
const holdColumns = short('holds', ['name', 'reason', 'held', 'state', 'at'], ['state'])
const form = shallowRef(null)
const open = ref(false)
const log = (name) => ((form.value = listForm(name, props.plant, { run: props.run })), (open.value = true))
const tabs = computed(() => [
  { key: 'overview', label: 'Overview', icon: 'lucide-gauge' },
  ...(record.data?.fillers.length ? [{ key: 'fillers', label: 'Fillers', icon: 'lucide-factory', count: record.data.fillers.length }] : []),
  { key: 'stops', label: 'Stops', icon: 'lucide-clock', count: record.data?.stops.length },
  { key: 'rejects', label: 'Rejects', icon: 'lucide-package-x', count: rejects.value.length },
  { key: 'holds', label: 'Holds', icon: 'lucide-shield', count: holds.value.length },
  { key: 'materials', label: 'Materials', icon: 'lucide-package' },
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
  { key: 'where', label: 'Device', width: 1 },
  { key: 'reason', label: 'Reason', width: 1.8, blank: 'Not given' },
  { key: 'type', label: 'Type', type: 'badge', theme: { Unplanned: 'amber', Planned: 'gray' }, width: '6.5rem' },
  { key: 'lost', label: 'Lost', type: 'duration', align: 'right', width: '6rem', phone: true },
  { key: 'at', label: 'Started', type: 'date', width: '6.5rem' },
]
const ending = ref(false)
const count = reactive({ good: '', rejects: '' })
const unit = computed(() => record.data?.cards[0].deltaCaption?.split(',')[0].toLowerCase() ?? 'units')
const ask = () => {
  count.good = String(record.data.cards[0].value)
  count.rejects = String(rejected.value)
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
  <RecordPage :resource="record" :parent="{ label: 'Production runs', route: { name: 'Production' } }" :tabs="tabs">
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
        <NumberCard v-for="c in cards" :key="c.title" v-bind="c" />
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
    <template #fillers="{ doc }"><RowsTable :columns="fillerColumns" :rows="doc.fillers.map((f) => ({ ...f, rejects: rejects.filter((r) => r.device === f.name).reduce((n, r) => n + r.quantity, 0) }))" /></template>
    <template #stops="{ doc }">
      <RowsTable v-if="doc.stops.length" :columns="stopColumns" :rows="doc.stops" :route="(r) => ({ name: 'Stop', params: { stop: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">Nothing stopped during this run</p>
    </template>
    <template v-for="[key, title, rows, columns, name, button, page, param] in [['rejects', 'Rejects', rejects, rejectColumns, 'reject', 'Log rejects', 'Reject', 'reject'], ['holds', 'Quality holds', holds, holdColumns, 'hold', 'Hold product', 'Hold', 'hold']]" :key="key" #[key]>
      <div class="mb-3 flex min-h-7 flex-wrap items-center justify-between gap-2">
        <h2 class="text-lg-semibold text-ink-gray-8">{{ key === 'rejects' && rejects.length ? `${number(rejected)} ${rejects[0].unit} rejected` : title }}</h2>
        <Button :label="button" icon-left="lucide-plus" @click="log(name)" />
      </div>
      <RowsTable v-if="rows.length" :columns="columns" :rows="rows" :route="(r) => ({ name: page, params: { [param]: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">{{ key === 'rejects' ? 'Nothing was rejected in this run' : 'Nothing from this run is on hold' }}</p>
    </template>
    <template #materials="{ doc }">
      <div class="mb-3 flex min-h-7 flex-wrap items-center justify-between gap-2">
        <h2 class="text-lg-semibold text-ink-gray-8">Materials of {{ doc.order }}</h2>
        <Button label="Open work order" icon-left="lucide-clipboard-list" :route="{ name: 'WorkOrder', params: { order: doc.order } }" />
      </div>
      <RowsTable v-if="materials.length" :columns="materialColumns" :rows="materials" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">The work order has no materials</p>
    </template>
  </RecordPage>

  <FormDialog v-model:open="open" :form="form" />
  <Dialog v-model:open="ending" :title="`End ${run}?`">
    <p class="mb-4 text-p-base text-ink-gray-7">{{ hasERPNext ? 'The counts below are posted to ERPNext as a Manufacture entry. ' : '' }}The run can’t be started again.</p>
    <div class="grid gap-4 sm:grid-cols-2">
      <FormControl v-model="count.good" type="number" :label="`Good ${unit}`" description="As the machines counted them" />
      <FormControl v-model="count.rejects" type="number" label="Rejected" disabled description="The sum of this run’s rejects" />
    </div>
    <template #actions="{ close }">
      <Button label="Cancel" @click="close" />
      <Button variant="solid" theme="red" label="End run" :disabled="!count.good" @click="end({ close })" />
    </template>
  </Dialog>
</template>
