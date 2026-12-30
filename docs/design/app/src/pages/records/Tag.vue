<script setup>
import { Button } from 'frappe-ui'
import { NumberCard } from 'frappe-ui/charts'
import { computed, ref } from 'vue'
import FormDialog from '@/components/FormDialog.vue'
import ReadingChart from '@/components/ReadingChart.vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { listForm } from '@/data/forms'
import { useMasterPage } from '@/data/masterPages'

// One tag, what is read from a device: its last hour, and everything that reads it.
const props = defineProps({ plant: { type: String, required: true }, tag: { type: String, required: true } })
const record = useMasterPage('Tag', props.tag, props.plant)
const tabs = computed(() => [
  { key: 'reading', label: 'Reading', icon: 'lucide-chart-line' },
  { key: 'uses', label: 'Used by', icon: 'lucide-link', count: record.data?.uses.length },
])
const columns = [{ key: 'title', label: 'Used by', width: 1.6 }, { key: 'kind', label: 'Kind', width: 1, phone: true }]
const editing = ref(false)
const form = computed(() => listForm('tag', props.plant, record.data?.row))
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Tags', route: { name: 'PlantTags', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <Button label="Open in Trends" icon-left="lucide-chart-line" :route="{ name: 'PlantTrends', params: { plant } }" />
      <Button label="Edit" icon-left="lucide-pencil" @click="editing = true" />
    </template>
    <template #phone><Button variant="ghost" icon="lucide-pencil" label="Edit" @click="editing = true" /></template>
    <template #reading="{ doc }">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3"><NumberCard v-for="c in doc.cards" :key="c.title" v-bind="c" /></div>
      <ReadingChart v-if="doc.reading" class="mt-4" :reading="doc.reading" />
      <p v-else class="mt-6 text-p-base text-ink-gray-5">This tag is on or off, so it has no trend. Its changes are under Activity.</p>
    </template>
    <template #uses="{ doc }">
      <RowsTable v-if="doc.uses.length" :columns="columns" :rows="doc.uses" :route="(r) => r.route" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">Nothing reads this tag yet</p>
    </template>
  </RecordPage>
  <FormDialog v-model:open="editing" :form="form" />
</template>
