<script setup>
import { Badge, Button, Checkbox, FormControl, TextInput, toast } from 'frappe-ui'
import { NumberCard } from 'frappe-ui/charts'
import { computed, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useRecord } from '@/data/records'

const props = defineProps({ plant: { type: String, required: true } })
const record = useRecord('PlantHandover')
const tabs = computed(() => [
  { key: 'shift', label: 'Shift', icon: 'lucide-gauge' },
  { key: 'items', label: 'Handed over', icon: 'lucide-list-todo', count: items.value.length },
  { key: 'checks', label: 'Checks', icon: 'lucide-list-checks', count: record.data?.checks.length },
])
const added = ref([])
const items = computed(() => [...(record.data?.items ?? []), ...added.value])
const text = ref('')
const add = () => {
  added.value.push({ name: `N${added.value.length}`, title: text.value.trim(), who: 'Bola N.', by: 'Today' })
  text.value = ''
}
const ticked = ref({})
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
      <Button v-if="record.data.remind" label="Remind Bola N." icon-left="lucide-bell" @click="toast.success('Bola N. was reminded')" />
      <Button v-if="record.data.draft" variant="solid" label="Submit handover" @click="toast.success('Handover submitted')" />
    </template>
    <template #phone><Button v-if="record.data.draft" variant="ghost" label="Submit" @click="toast.success('Handover submitted')" /></template>

    <template #shift="{ doc }">
      <div class="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <NumberCard v-for="c in doc.cards" :key="c.title" v-bind="c" />
      </div>
      <div v-if="doc.openItems.length" class="mt-6">
        <RowsTable :columns="openColumns" :rows="doc.openItems" :route="(r) => r.route" />
      </div>
      <FormControl v-if="doc.draft" type="textarea" label="Safety and quality" description="The incoming supervisor sees this first." :model-value="doc.safety" :rows="4" class="mt-6" />
      <div v-else class="mt-6 space-y-2">
        <h2 class="text-base-medium text-ink-gray-8">Safety and quality</h2>
        <p class="text-p-base text-ink-gray-7">{{ doc.safety }}</p>
      </div>
      <FormControl v-if="doc.draft" type="textarea" label="Anything else" :rows="2" class="mt-4" />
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
          <Checkbox :model-value="ticked[c.label] ?? c.done" :label="c.label" :disabled="!doc.draft" @update:model-value="(v) => (ticked[c.label] = v)" />
          <Badge v-if="!c.done && !ticked[c.label]" theme="amber" :label="c.by" />
          <span v-else class="shrink-0 text-sm text-ink-gray-5">{{ c.done ? c.by : 'Just now' }}</span>
        </div>
      </div>
    </template>
  </RecordPage>
</template>
