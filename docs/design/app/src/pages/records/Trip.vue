<script setup>
import { Badge, Button, FileUploader, FormControl, toast } from 'frappe-ui'
import { Stepper } from 'frappe-ui/experimental'
import { computed, reactive } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import ReadingChart from '@/components/ReadingChart.vue'
import { useRecord } from '@/data/records'

// Recovery after an interlock. Each step belongs to one role, and the PLC, not
// this page, is what lets the line start.
const props = defineProps({ plant: { type: String, required: true }, trip: { type: String, required: true } })
const record = useRecord('Trip', props.trip, 'trips')
const tabs = [
  { key: 'recovery', label: 'Recovery', icon: 'lucide-list-checks' },
  { key: 'reading', label: 'Reading', icon: 'lucide-chart-line' },
]
const sample = reactive({ value: '', point: 'SP-1, after UV', at: '08:47', method: 'Portable ASV meter' })
const cause = reactive({ cause: '', note: '' })
const save = (text) => toast.success(text)
const sampleColumns = [
  { key: 'name', label: 'Sample', width: 1 },
  { key: 'value', label: 'Result', width: 1, phone: true },
  { key: 'method', label: 'Method', width: 1.4 },
  { key: 'by', label: 'By', type: 'user', width: 1.1 },
  { key: 'at', label: 'Taken', width: '4rem' },
  { key: 'result', label: '', type: 'badge', theme: { Pass: 'green', Fail: 'red' }, width: '4rem', phone: true },
]
const done = computed(() => `${record.data?.done} of 7 done`)
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Interlock trips', route: { name: 'PlantTrips', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <Button label="Report" icon-left="lucide-file-text" @click="toast.info('The report opens as a PDF')" />
    </template>

    <template #recovery="{ doc }">
      <div class="mb-5 flex items-center justify-between">
        <h2 class="text-lg-semibold text-ink-gray-8">Recovery</h2>
        <span class="text-base text-ink-gray-5">{{ done }}</span>
      </div>
      <Stepper vertical :steps="doc.steps" :model-value="doc.current" :completed="doc.completed">
        <template #step-description="{ item: step }">
          <span class="text-base text-ink-gray-5">{{ step.description }}</span>
          <div v-if="step.value === doc.current && !doc.completed" class="mb-2 mt-4 rounded-6 border border-outline-gray-1 p-4">
            <template v-if="step.value === 'samples'">
              <RowsTable :columns="sampleColumns" :rows="doc.samples" />
              <div class="mt-4 grid gap-4 sm:grid-cols-2">
                <FormControl v-model="sample.value" type="number" :label="`Sample ${doc.next} result, µg/L`" placeholder="1.8" required />
                <FormControl v-model="sample.at" type="time" label="Taken at" required :description="doc.next === 2 ? 'At least 10 min after sample 1' : undefined" />
                <FormControl v-model="sample.point" type="select" label="Sample point" required :options="['SP-1, after UV', 'SP-2, T4', 'SP-3, filler'].map((v) => ({ label: v, value: v }))" />
                <FormControl v-model="sample.method" type="select" label="Method" :options="['Portable ASV meter', 'ICP-MS lab'].map((v) => ({ label: v, value: v }))" />
              </div>
              <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
                <FileUploader :file-types="['image/*', '.pdf']">
                  <template #default="{ openFileSelector }"><Button label="Attach certificate or photo" icon-left="lucide-paperclip" @click="openFileSelector" /></template>
                </FileUploader>
                <Button variant="solid" label="Save result" :disabled="!sample.value" @click="save('Sample saved')" />
              </div>
            </template>
            <template v-else-if="step.value === 'release'">
              <p class="text-p-base text-ink-gray-8">Waiting for Grace O., Quality Inspector, on Quality lab T-06.</p>
              <p class="mt-1 text-p-base text-ink-gray-5">Only a Quality Inspector can release, with their own PIN. Whoever releases the line can’t also restart it.</p>
              <Button class="mt-4" label="Remind Grace O." icon-left="lucide-bell" @click="save('Grace O. was reminded on WhatsApp')" />
            </template>
            <dl v-else-if="step.value === 'reset'" class="space-y-3 text-base">
              <div class="flex items-center justify-between gap-3"><dt class="text-ink-gray-8">Key KS-401 turned at panel LCP-1</dt><dd><Badge theme="amber" label="Not yet" /></dd></div>
              <div class="flex items-center justify-between gap-3"><dt class="text-ink-gray-8">AT-401 under 3 µg/L for 10 min</dt><dd class="flex items-center gap-2 text-ink-gray-5">14 min <Badge theme="green" label="Done" /></dd></div>
            </dl>
            <div v-else-if="step.value === 'cause'" class="space-y-4">
              <FormControl v-model="cause.cause" type="select" label="Cause" required :options="['Borehole pump restart', 'Filter breakthrough', 'Dosing fault', 'Analyser fault'].map((v) => ({ label: v, value: v }))" />
              <FormControl v-model="cause.note" type="textarea" label="What happened" />
              <Button variant="solid" label="Save cause" :disabled="!cause.cause" @click="save('Cause saved')" />
            </div>
          </div>
        </template>
      </Stepper>
    </template>
    <template #reading="{ doc }"><ReadingChart :reading="doc.reading" /></template>
  </RecordPage>
</template>
