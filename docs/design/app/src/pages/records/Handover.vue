<script setup>
import { Badge, Button, Checkbox, FormControl, TextInput, toast } from 'frappe-ui'
import { NumberCard } from 'frappe-ui/charts'
import { computed, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useRecord } from '@/data/records'
import { user } from '@/stores/session'

const props = defineProps({ plant: { type: String, required: true }, handover: { type: String, default: 'HO-412' } })
const record = useRecord('PlantHandover', props.handover || 'HO-412', 'handovers')
const tabs = computed(() => [
  { key: 'shift', label: 'Shift', icon: 'lucide-gauge' },
  { key: 'items', label: 'Handed over', icon: 'lucide-list-todo', count: items.value.length },
  { key: 'checks', label: 'Checks', icon: 'lucide-list-checks', count: record.data?.checks.length },
])
const items = computed(() => record.data?.items ?? [])
const text = ref('')
// In the app: setValue on the Shift Handover while it is a draft, and its
// Workflow for Submit and Accept.
const add = () => {
  record.save({ items: [...items.value, { name: `N${items.value.length}`, title: text.value.trim(), who: 'Bola N.', by: 'Today' }] }, `added “${text.value.trim()}”`, { items: items.value.length + 1 })
  text.value = ''
}
const tick = (c, done) => record.save({ checks: record.data.checks.map((x) => (x.label === c.label ? { ...x, done, by: done ? `08:46, ${user.value.name}` : 'Due by 14:00' } : x)) })
const submit = () => {
  record.save({ status: ['Submitted', 'blue'], draft: false, remind: true, alert: { theme: 'blue', title: 'Waiting for Bola N. to accept', text: `${user.value.name} submitted it at 08:46. The morning shift closes when Bola accepts.` } }, 'submitted the handover', { state: 'Submitted' })
  toast.success('Handover submitted. Bola N. is told')
}
const remind = () => {
  record.save({}, { text: 'reminded Bola N. on WhatsApp', icon: 'lucide-bell' })
  toast.success('Bola N. was reminded')
}
const itemColumns = [
  { key: 'title', label: 'For the next shift', width: 2.4 },
  { key: 'who', label: 'Who', type: 'user', width: '9rem', phone: true },
  { key: 'by', label: 'By', width: '8rem' },
]
const openTheme = { Tripped: 'red', 'Needs a reason': 'amber', Low: 'amber' }
const openColumns = [
  { key: 'title', label: 'Still open', width: 1.4 },
  { key: 'text', label: 'Where it stands', width: 1.8 },
  { key: 'state', label: '', type: 'badge', theme: openTheme, width: '8rem', phone: true },
]
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Shift handovers', route: { name: 'PlantHandovers', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <Button v-if="record.data.remind" label="Remind Bola N." icon-left="lucide-bell" @click="remind" />
      <Button v-if="record.data.draft" variant="solid" label="Submit handover" @click="submit" />
    </template>
    <template #phone><Button v-if="record.data.draft" variant="ghost" label="Submit" @click="submit" /></template>

    <template #shift="{ doc }">
      <div class="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <NumberCard v-for="c in doc.cards" :key="c.title" v-bind="c" />
      </div>
      <div v-if="doc.openItems.length" class="mt-6">
        <RowsTable :columns="openColumns" :rows="doc.openItems" :route="(r) => r.route" />
      </div>
      <FormControl v-if="doc.draft" type="textarea" label="Safety and quality" description="The incoming supervisor sees this first." :model-value="doc.safety" :rows="4" class="mt-6" @update:model-value="(v) => record.save({ safety: v })" />
      <div v-else class="mt-6 space-y-2">
        <h2 class="text-base-medium text-ink-gray-8">Safety and quality</h2>
        <p class="text-p-base text-ink-gray-7">{{ doc.safety }}</p>
      </div>
      <FormControl v-if="doc.draft" type="textarea" label="Anything else" :rows="2" class="mt-4" :model-value="doc.other" @update:model-value="(v) => record.save({ other: v })" />
    </template>

    <template #items="{ doc }">
      <p class="mb-3 text-base text-ink-gray-5">Each item becomes a ToDo for the person named.</p>
      <RowsTable :columns="itemColumns" :rows="items" />
      <div v-if="doc.draft" class="mt-3 flex gap-2">
        <TextInput v-model="text" placeholder="Add an item for the next shift" aria-label="New item" class="flex-1" />
        <Button label="Add item" icon-left="lucide-plus" :disabled="!text.trim()" @click="add" />
      </div>
    </template>

    <template #checks="{ doc }">
      <div class="divide-y divide-outline-gray-1">
        <div v-for="c in doc.checks" :key="c.label" class="flex items-center justify-between gap-3 py-3">
          <Checkbox :model-value="c.done" :label="c.label" :disabled="!doc.draft" @update:model-value="(v) => tick(c, v)" />
          <Badge v-if="!c.done" theme="amber" :label="c.by" />
          <span v-else class="shrink-0 text-sm text-ink-gray-5">{{ c.by }}</span>
        </div>
      </div>
    </template>
  </RecordPage>
</template>
