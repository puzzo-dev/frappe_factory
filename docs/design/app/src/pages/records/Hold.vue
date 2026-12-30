<script setup>
import { Button, Dialog, Dropdown, FormControl, Select, Tooltip, toast } from 'frappe-ui'
import { computed, reactive, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { isPhone } from '@/composables/screen'
import { decisions, useRecord } from '@/data/records'
import { hasERPNext, user } from '@/stores/session'

const props = defineProps({ plant: { type: String, required: true }, hold: { type: String, required: true } })
const record = useRecord('Hold', props.hold, 'holds')
const tabs = computed(() => [
  { key: 'lots', label: 'Lots', icon: 'lucide-package', count: record.data?.lots.length },
  { key: 'tests', label: 'Tests', icon: 'lucide-flask-conical', count: record.data?.tests.length },
])
const picked = reactive({})
const adding = ref(false)
const sample = reactive({ lot: 'L1', value: '', method: 'ASV meter' })
// A lot with a failed sample can't simply be released.
const optionsFor = (lot) => decisions.filter((d) => d !== 'Release' || !record.data.tests.some((t) => t.lot === lot.name && t.result === 'Fail')).map((d) => ({ label: d, value: d }))
const lotColumns = [
  { key: 'name', label: 'Lot', width: '2rem' },
  { key: 'what', label: 'Made', width: 2.1 },
  { key: 'quantity', label: 'Quantity', width: 1.35, phone: true },
  { key: 'where', label: 'Where', width: 1 },
  { key: 'tests', label: 'Tests', width: 1 },
]
const testColumns = [
  { key: 'name', label: 'Sample', width: '4rem' },
  { key: 'taken', label: 'Taken', width: 1 },
  { key: 'method', label: 'Lead by', width: 1 },
  { key: 'lot', label: 'Lot', width: '2rem' },
  { key: 'value', label: 'Result', width: '6rem', align: 'right', phone: true, blank: 'Waiting' },
  { key: 'result', label: 'Status', type: 'badge', theme: { Pass: 'green', Fail: 'red', 'At the lab': 'amber' }, width: '6rem', phone: true },
]
const decisionOf = (lot) => picked[lot.name] ?? lot.decision
const undecided = computed(() => record.data?.lots.find((l) => !decisionOf(l)))
// In the app: hold.decide(lot, decision), hold.add_sample, hold.approve and
// hold.close, which posts the stock moves to ERPNext.
const lotsNow = () => record.data.lots.map((l) => ({ ...l, decision: decisionOf(l) }))
const decide = (lot, decision) => {
  picked[lot.name] = decision
  record.save({ lots: lotsNow() }, `decided ${lot.name}: ${decision.toLowerCase()}`)
}
const close = () => {
  const lots = lotsNow()
  if (lots.some((l) => l.decision === 'Release with deviation') && !record.data.approved) {
    record.save({ lots, status: ['Waiting for approval', 'amber'], approve: true, close: null, editable: false, alert: { theme: 'amber', title: 'Releasing with a deviation needs a second person', text: `${user.value.name} proposed it, so somebody else must approve.` } }, 'proposed a release with deviation', { outcome: 'Waiting for a second person' })
    return toast.info('Sent to a second person for approval')
  }
  record.save({ lots, status: ['Closed', 'gray'], close: null, editable: false, alert: { theme: 'green', title: `Closed by ${user.value.name} at 08:46`, text: lots.map((l) => `${l.name}: ${l.decision.toLowerCase()}`).join('. ') } }, 'closed the hold', { state: 'Closed', closed: '2026-11-22T08:46:00', outcome: [...new Set(lots.map((l) => l.decision))].join(', ') })
  toast.success(hasERPNext.value ? 'Hold closed. ERPNext has the stock moves' : 'Hold closed')
}
const answer = (yes) => {
  record.save(yes ? { approve: false, approved: true, close: {}, status: ['Ready to close', 'blue'], alert: { theme: 'blue', title: `${user.value.name} approved the deviation`, text: 'Every lot has a decision, so the hold can be closed.' } } : { approve: false, editable: true, close: {}, status: ['On hold', 'amber'], alert: { theme: 'amber', title: `${user.value.name} declined the deviation`, text: 'Pick another decision for the lot.' }, lots: record.data.lots.map((l) => (l.decision === 'Release with deviation' ? { ...l, decision: '' } : l)) }, yes ? 'approved the deviation' : 'declined the deviation')
  for (const key of Object.keys(picked)) delete picked[key]
  toast.success(yes ? 'Deviation approved' : 'Declined. Grace O. is told')
}
const add = ({ close: shut }) => {
  const fails = Number(sample.value) >= 5
  const name = `S-${record.data.tests.length + 1}`
  record.save({ tests: [...record.data.tests, { name, taken: 'Today, 08:46', method: sample.method, lot: sample.lot, value: `${sample.value} µg/L`, result: fails ? 'Fail' : 'Pass' }] }, `recorded ${name}, ${sample.value} µg/L`)
  sample.value = ''
  shut()
  toast.success(`${name} added. It ${fails ? 'fails' : 'passes'}`)
}
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Quality holds', route: { name: 'PlantHolds', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <template v-if="record.data.approve">
        <Button label="Decline" @click="answer(false)" />
        <Button variant="solid" label="Approve deviation" @click="answer(true)" />
      </template>
      <Tooltip v-else-if="record.data.close" :text="undecided ? `${undecided.name} has no decision yet` : ''" :disabled="!undecided">
        <Button variant="solid" :label="record.data.close.label ?? 'Close hold'" :disabled="!!undecided" @click="close" />
      </Tooltip>
    </template>
    <template #phone>
      <Dropdown v-if="record.data.approve" align="end" :options="[{ label: 'Approve deviation', icon: 'lucide-check', onClick: () => answer(true) }, { label: 'Decline', icon: 'lucide-x', onClick: () => answer(false) }]"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
      <Button v-else-if="record.data.close" variant="ghost" label="Close" :disabled="!!undecided" @click="close" />
    </template>

    <template #lots="{ doc }">
      <RowsTable :columns="lotColumns" :rows="doc.lots" :end="isPhone ? '9rem' : '10rem'" :height="52">
        <template #end="{ row }">
          <Select v-if="doc.editable" :model-value="decisionOf(row) || null" :options="optionsFor(row)" placeholder="Choose" class="w-full" :aria-label="`Decision for ${row.name}`" @update:model-value="(v) => decide(row, v)" />
          <span v-else class="truncate text-base text-ink-gray-8">{{ row.decision }}</span>
        </template>
      </RowsTable>
    </template>

    <template #tests="{ doc }">
      <div class="mb-3 flex items-center justify-between gap-3">
        <p class="text-base text-ink-gray-5">{{ doc.rule ?? 'Every sample must be under 5 µg/L of lead.' }}</p>
        <Button v-if="doc.editable" label="Add sample" icon-left="lucide-plus" @click="adding = true" />
      </div>
      <RowsTable v-if="doc.tests.length" :columns="testColumns" :rows="doc.tests" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">No sample yet</p>
    </template>
  </RecordPage>

  <Dialog v-model:open="adding" title="Add sample">
    <div class="space-y-4">
      <FormControl v-model="sample.lot" type="select" label="Lot" :options="(record.data?.lots ?? []).map((l) => ({ label: l.name, value: l.name }))" />
      <FormControl v-model="sample.value" type="number" label="Lead, µg/L" required />
      <FormControl v-model="sample.method" type="select" label="Method" :options="['ASV meter', 'ICP-MS lab'].map((v) => ({ label: v, value: v }))" />
    </div>
    <template #actions="{ close: shut }">
      <Button label="Cancel" @click="shut" />
      <Button variant="solid" label="Add" :disabled="!sample.value" @click="add({ close: shut })" />
    </template>
  </Dialog>
</template>
