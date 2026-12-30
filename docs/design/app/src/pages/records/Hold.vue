<script setup>
import { Button, Dialog, FormControl, Select, Tooltip, toast } from 'frappe-ui'
import { computed, reactive, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { isPhone } from '@/composables/screen'
import { decisions, useRecord } from '@/data/records'

const props = defineProps({ plant: { type: String, required: true }, hold: { type: String, required: true } })
const record = useRecord('Hold', props.hold, 'holds')
const tabs = computed(() => [
  { key: 'lots', label: 'Lots', icon: 'lucide-package', count: record.data?.lots.length },
  { key: 'tests', label: 'Tests', icon: 'lucide-flask-conical', count: record.data?.tests.length },
])
const picked = reactive({})
const adding = ref(false)
const sample = reactive({ lot: 'L1', value: '', method: 'ASV meter' })
const options = decisions.map((d) => ({ label: d, value: d }))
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
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Quality holds', route: { name: 'PlantHolds', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <template v-if="record.data.approve">
        <Button label="Decline" @click="toast.info('Grace O. was told')" />
        <Button variant="solid" label="Approve deviation" @click="toast.success('Deviation approved')" />
      </template>
      <Tooltip v-else-if="record.data.close" :text="undecided ? `${undecided.name} has no decision yet` : ''" :disabled="!undecided">
        <Button variant="solid" :label="record.data.close.label ?? 'Close hold'" :disabled="!!undecided" @click="toast.success('Hold closed')" />
      </Tooltip>
    </template>

    <template #lots="{ doc }">
      <RowsTable :columns="lotColumns" :rows="doc.lots" :end="isPhone ? '9rem' : '10rem'" :height="52">
        <template #end="{ row }">
          <Select v-if="doc.editable" :model-value="decisionOf(row) || null" :options="options" placeholder="Choose" class="w-full" :aria-label="`Decision for ${row.name}`" @update:model-value="(v) => (picked[row.name] = v)" />
          <span v-else class="truncate text-base text-ink-gray-8">{{ row.decision }}</span>
        </template>
      </RowsTable>
    </template>

    <template #tests="{ doc }">
      <div class="mb-3 flex items-center justify-between gap-3">
        <p class="text-base text-ink-gray-5">Every sample must be under 5 µg/L of lead.</p>
        <Button v-if="doc.editable" label="Add sample" icon-left="lucide-plus" @click="adding = true" />
      </div>
      <RowsTable :columns="testColumns" :rows="doc.tests" />
    </template>
  </RecordPage>

  <Dialog v-model:open="adding" title="Add sample">
    <div class="space-y-4">
      <FormControl v-model="sample.lot" type="select" label="Lot" :options="['L1', 'L2', 'L3'].map((v) => ({ label: v, value: v }))" />
      <FormControl v-model="sample.value" type="number" label="Lead, µg/L" required />
      <FormControl v-model="sample.method" type="select" label="Method" :options="['ASV meter', 'ICP-MS lab'].map((v) => ({ label: v, value: v }))" />
    </div>
    <template #actions="{ close }">
      <Button label="Cancel" @click="close" />
      <Button variant="solid" label="Add" :disabled="!sample.value" @click="(close(), toast.success('Sample added'))" />
    </template>
  </Dialog>
</template>
