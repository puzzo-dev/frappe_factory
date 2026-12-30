<script setup>
import { Alert, Button, Checkbox, Dialog, Dropdown, Switch, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { useSetupPage } from '@/data/setupPages'
import { plantById } from '@/data/plants'

// What a plant or a kiosk changed from the template it started from. Head office
// can copy it, take it back, or take what a new template version brings.
const props = defineProps({ setup: { type: String, required: true } })
const record = useSetupPage('Setup', props.setup)
const tabs = computed(() => [
  { key: 'changes', label: 'Changed here', icon: 'lucide-diff', count: record.data?.changes.length },
  { key: 'kiosks', label: 'Kiosks', icon: 'lucide-tablet', count: record.data?.kiosks.length },
])
const changes = [
  { key: 'name', label: 'What', width: 1 },
  { key: 'was', label: 'In the template', width: 1.2 },
  { key: 'now', label: 'At this plant', width: 1.4, phone: true },
  { key: 'by', label: 'Changed by', type: 'user', width: '9rem' },
  { key: 'at', label: 'When', type: 'date', width: '6rem' },
]
const kiosks = [{ key: 'title', label: 'Kiosk', width: 1.4 }, { key: 'template', label: 'Started from', width: 1 }, { key: 'note', label: 'Against the template', width: 1, phone: true }]

const doing = ref(null) // 'reset' | 'copy' | 'update'
const picked = ref([])
const to = ref([])
const start = (what) => {
  picked.value = what === 'update' ? record.data.news.filter((n) => n.take).map((n) => n.name) : record.data.changes.map((c) => c.name)
  to.value = record.data.others.filter((p) => p.fits).map((p) => p.name)
  doing.value = what
}
const toggle = (list, name, on) => (on ? [...list, name] : list.filter((n) => n !== name))
const count = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`
const finish = () => {
  toast.success({ reset: `${count(picked.value.length, 'change')} taken back to the template`, copy: `Copied to ${to.value.map((p) => plantById[p].name).join(' and ')}`, update: `${plantById[record.data.row.plant].name} now runs version 3` }[doing.value])
  doing.value = null
}
const edit = computed(() => {
  const plant = record.data?.row.plant
  return record.data?.row.kind === 'Kiosk' ? { name: 'KioskBuilder', params: { plant, kiosk: props.setup } } : { name: 'PlantSettings', params: { plant }, query: { tab: 'page' } }
})
const menu = computed(() => [
  { label: 'Go back to the template', icon: 'lucide-undo-2', disabled: !record.data?.changes.length, onClick: () => start('reset') },
  { label: 'Copy to other plants', icon: 'lucide-copy', disabled: !record.data?.changes.length, onClick: () => start('copy') },
])
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Plant and kiosk setups', route: { name: 'Setups' } }" :tabs="tabs">
    <template #actions>
      <Dropdown :options="menu" align="end"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
      <Button label="Edit" icon-left="lucide-pencil" :route="edit" />
      <Button v-if="record.data.news" variant="solid" label="Update to version 3" @click="start('update')" />
    </template>
    <template #phone><Dropdown :options="menu" align="end"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown></template>
    <template #changes="{ doc }">
      <Alert v-if="doc.news" class="mb-6" theme="blue" title="Version 3 of the template is out" description="This plant runs version 2. Nothing changes until you update, and what the plant changed itself stays." :dismissible="false" :primary-action="{ label: 'See what is new', onClick: () => start('update') }" />
      <RowsTable v-if="doc.changes.length" :columns="changes" :rows="doc.changes" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">Nothing is changed from the template</p>
      <section v-if="doc.changes.length" class="mt-8">
        <h2 class="text-lg-semibold text-ink-gray-8">Same as the template</h2>
        <p class="mt-2 text-p-base text-ink-gray-7">{{ doc.same.join(', ') }}</p>
      </section>
    </template>
    <template #kiosks="{ doc }">
      <RowsTable v-if="doc.kiosks.length" :columns="kiosks" :rows="doc.kiosks" :route="(r) => ({ name: 'Setup', params: { setup: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">No kiosk is set up here</p>
    </template>
  </RecordPage>

  <Dialog
    :open="!!doing && doing !== 'update'"
    :title="doing === 'copy' ? 'Copy to other plants' : 'Go back to the template'"
    size="lg"
    :actions="[{ label: doing === 'copy' ? `Copy to ${count(to.length, 'plant')}` : `Take back ${count(picked.length, 'change')}`, variant: 'solid', disabled: !picked.length || (doing === 'copy' && !to.length), onClick: finish }]"
    @update:open="doing = null"
  >
    <div v-if="record.data" class="space-y-6">
      <section>
        <h3 class="mb-3 text-base-medium text-ink-gray-8">{{ doing === 'copy' ? 'What to copy' : 'What to take back' }}</h3>
        <div class="flex flex-col items-start gap-3">
          <Checkbox v-for="c in record.data.changes" :key="c.name" :label="c.name" :description="doing === 'copy' ? c.now : `${c.now}. The template has: ${c.was}`" :model-value="picked.includes(c.name)" @update:model-value="picked = toggle(picked, c.name, $event)" />
        </div>
      </section>
      <section v-if="doing === 'copy'">
        <h3 class="mb-3 text-base-medium text-ink-gray-8">Where to</h3>
        <div class="flex flex-col items-start gap-3">
          <Checkbox v-for="p in record.data.others" :key="p.name" :label="p.title" :description="p.fits ? 'Uses the same template' : 'Uses another template, so this doesn’t fit'" :disabled="!p.fits" :model-value="to.includes(p.name)" @update:model-value="to = toggle(to, p.name, $event)" />
        </div>
      </section>
      <p class="text-p-base text-ink-gray-5">{{ doing === 'copy' ? 'Each plant head is told, and can take it back.' : 'Readings, checks and records already saved stay as they are.' }}</p>
    </div>
  </Dialog>

  <Dialog :open="doing === 'update'" title="Update to version 3" size="3xl" :actions="[{ label: `Update, ${count(picked.length, 'change')}`, variant: 'solid', onClick: finish }]" @update:open="doing = null">
    <RowsTable v-if="record.data?.news" :columns="[{ key: 'name', label: 'What', width: 1 }, { key: 'was', label: 'In version 3', width: 1.3 }, { key: 'here', label: 'At this plant', width: 1.3 }, { key: 'result', label: 'Result', width: 1 }]" :rows="record.data.news.map((n) => ({ ...n, result: n.required || picked.includes(n.name) ? n.result : 'Yours stays' }))" end="2.5rem">
      <template #end="{ row }"><Switch :model-value="picked.includes(row.name)" :disabled="row.required" :aria-label="`Take ${row.name}`" @update:model-value="picked = toggle(picked, row.name, $event)" /></template>
    </RowsTable>
    <p class="mt-4 text-p-base text-ink-gray-5">Not touched: the plant page, kiosk blocks, people, layouts and every saved record.</p>
  </Dialog>
</template>
