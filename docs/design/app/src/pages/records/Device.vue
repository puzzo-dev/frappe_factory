<script setup>
import { Alert, Button, Dropdown, toast } from 'frappe-ui'
import { NumberCard } from 'frappe-ui/charts'
import { computed, ref } from 'vue'
import FormDialog from '@/components/FormDialog.vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { listForm } from '@/data/forms'
import { useSetupPage } from '@/data/setupPages'
import { lists } from '@/lists'

// A device the edge box reads, or one it found and nobody has added yet.
const props = defineProps({ plant: { type: String, required: true }, device: { type: String, required: true } })
const record = useSetupPage('Device', props.device)
const tabs = computed(() => [
  { key: 'connection', label: 'Connection', icon: 'lucide-activity' },
  { key: 'tags', label: 'Tags', icon: 'lucide-tag', count: record.data?.tags.length },
])
const columns = ['title', 'name', 'address', 'reading', 'quality', 'poll'].map((key) => ({ ...lists.tags.columns.find((c) => c.key === key), phone: ['reading', 'quality'].includes(key) }))
const editing = ref(false)
const form = computed(() => listForm('device', props.plant))
const test = () => toast.promise(new Promise((done) => setTimeout(done, 900)), { loading: 'Testing', success: `${record.data.title} answered in 38 ms`, error: 'No answer' })
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Devices', route: { name: 'PlantDevices', params: { plant } } }" :tabs="tabs">
    <template #actions>
      <Button label="Test connection" icon-left="lucide-activity" @click="test" />
      <Button :variant="record.data.found ? 'solid' : 'subtle'" :label="record.data.found ? 'Add this device' : 'Edit'" :icon-left="record.data.found ? 'lucide-plus' : 'lucide-pencil'" @click="editing = true" />
    </template>
    <template #phone>
      <Dropdown align="end" :options="[{ label: 'Test connection', icon: 'lucide-activity', onClick: test }, { label: 'Edit', icon: 'lucide-pencil', onClick: () => (editing = true) }]"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
    </template>
    <template #connection="{ doc }">
      <Alert v-if="doc.found" class="mb-6" theme="blue" title="The edge box found this device" description="It answers but isn’t read yet. Add it, name it and pick its tags." :dismissible="false" />
      <Alert v-else-if="doc.row.state === 'Offline'" class="mb-6" theme="red" title="It stopped answering at 06:36" description="Its tags show their last value as old. Check its power and the network cable." :dismissible="false" />
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3"><NumberCard v-for="c in doc.cards" :key="c.title" v-bind="c" /></div>
    </template>
    <template #tags="{ doc }">
      <RowsTable v-if="doc.tags.length" :columns="columns" :rows="doc.tags" :route="(r) => ({ name: 'Tag', params: { plant, tag: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">No tag is read from it yet</p>
    </template>
  </RecordPage>
  <FormDialog v-model:open="editing" :form="form" />
</template>
