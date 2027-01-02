<script setup>
import { Alert, Button, Dropdown, toast } from 'frappe-ui'
import { NumberCard } from 'frappe-ui/charts'
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import DeviceLook from '@/components/Device/DeviceLook.vue'
import EmptyState from '@/components/EmptyState.vue'
import FormDialog from '@/components/FormDialog.vue'
import Connections from '@/components/Record/Connections.vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import SymbolDrawing from '@/components/custom/SymbolDrawing.vue'
import { saveDevice } from '@/data/devices'
import { listForm } from '@/data/forms'
import { devicesOfPlant, keyOf, symbols, tagsOfPlant } from '@/data/hmi'
import { useMasterPage } from '@/data/masterPages'
import { useDeviceConnections } from '@/data/connections'
import { states } from '@/hmi/looks'
import { lists } from '@/lists'
import { hasERPNext, user } from '@/stores/session'

// One device: the ERPNext asset it stands for, its tags, its icon, and whether its
// readings arrive. How it is read is set up in the plant's edge tool, never here.
const props = defineProps({ plant: { type: String, required: true }, device: { type: String, required: true } })
const router = useRouter()
const links = useDeviceConnections(props.plant, props.device)
const record = useMasterPage('Device', props.device, props.plant)
const found = computed(() => record.data?.found)
const tabs = computed(() => [
  { key: 'tags', label: 'Tags', icon: 'lucide-tag', count: record.data?.tags.length },
  ...(found.value ? [] : [{ key: 'connections', label: 'Connections', icon: 'lucide-link' }, { key: 'look', label: 'Icon and state', icon: 'lucide-shapes' }, { key: 'layouts', label: 'Layouts', icon: 'lucide-map', count: record.data?.drawn.length }]),
])
const columns = ['title', 'name', 'reading', 'quality', 'unit'].map((key) => ({ ...lists.tags.columns.find((c) => c.key === key), phone: ['reading'].includes(key) }))
const drawings = [{ key: 'title', label: 'Layout', width: 1.6 }, { key: 'description', label: 'Shows', width: 2 }]

const form = ref(null)
const open = ref(false)
const ask = (name, row) => {
  form.value = listForm(name, props.plant, row)
  open.value = true
}
const edit = () => ask('device', record.data.row)
const addTag = () => ask('tag', { device: props.device })
// In the app: edge.is_reporting(plant, device), which asks the edge tool, not the machine.
const check = () => {
  const { box, state } = record.data.row
  toast.promise(new Promise((done, fail) => setTimeout(state === 'No data' ? fail : done, 900)), { loading: `Asking ${box}`, success: `${box} got a reading from it 2 s ago`, error: `${box} gets no answer from it. Look there for the cause` })
}

// The look is edited here and saved in one go, because every layout shows it.
const draft = ref(null)
watch(() => props.device, () => (draft.value = null))
const shown = computed(() => draft.value ?? record.data?.device)
const others = computed(() => Object.keys(devicesOfPlant(props.plant)).filter((c) => c !== props.device).map((c) => ({ label: c, value: c })))
const looks = computed(() => {
  const s = symbols[shown.value?.symbol]
  return s ? (s.bindings.some((b) => b.property === 'State') ? ['running', 'stopped', 'fault', 'offline'] : ['passive', 'offline']).map((state) => ({ state, label: s.states?.[state] ?? (states[state].label || 'Normal') })) : []
})
const keepLook = () => {
  const { symbol, symbol_version, label, shows } = draft.value
  saveDevice(props.plant, props.device, { symbol, symbol_version, label, shows }, { text: 'changed how it looks', note: record.data.device.symbol === symbol ? null : `Its icon is now ${symbols[symbol].symbol_name}`, icon: 'lucide-shapes' })
  draft.value = null
  toast.success(`Saved. ${record.data.drawn.length ? 'Its layouts show it now' : 'It shows when you place it on a layout'}`)
}
const readable = computed(() => !!record.data?.row.box)
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Devices', route: { name: 'Devices' } }" :tabs="tabs">
    <template #actions>
      <Button v-if="readable" label="Check readings" icon-left="lucide-activity" @click="check" />
      <Button v-if="user.edits" :variant="found ? 'solid' : 'subtle'" :label="found ? 'Add this device' : 'Edit'" :icon-left="found ? 'lucide-plus' : 'lucide-pencil'" @click="edit" />
    </template>
    <template #phone>
      <Dropdown align="end" :options="[...(readable ? [{ label: 'Check readings', icon: 'lucide-activity', onClick: check }] : []), ...(user.edits ? [{ label: found ? 'Add this device' : 'Edit', icon: found ? 'lucide-plus' : 'lucide-pencil', onClick: edit }] : [])]"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
    </template>

    <template #tags="{ doc }">
      <Alert v-if="found" class="mb-6" theme="blue" :title="`${doc.row.box} reads this, and it isn’t linked yet`" :description="`There it is called ${doc.row.edge}. ${hasERPNext ? 'Add it here, and pick the ERPNext asset it belongs to' : 'Add it here, with what is on its plate'}.`" :dismissible="false" />
      <Alert v-else-if="doc.row.state === 'No data'" class="mb-6" theme="red" title="Its readings stopped arriving" :description="`Its tags show their last value as old. ${doc.row.box} is where to look for the cause.`" :dismissible="false" />
      <div v-if="doc.cards.length" class="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2"><NumberCard v-for="c in doc.cards" :key="c.title" v-bind="c" /></div>
      <template v-if="!found">
        <div class="mb-3 flex h-7 items-center justify-between">
          <h2 class="text-lg-semibold text-ink-gray-8">Its tags</h2>
          <Button v-if="user.edits && doc.tags.length" label="Add tag" icon-left="lucide-plus" @click="addTag" />
        </div>
        <RowsTable v-if="doc.tags.length" :columns="columns" :rows="doc.tags" :route="(r) => ({ name: 'Tag', params: { plant, tag: r.name } })" />
        <EmptyState v-else icon="lucide-tag" title="No tags yet" :text="readable ? `Pick the first one from what ${record.data.row.box} offers.` : 'It has no signal. It can still stand on a layout.'" :action="user.edits && readable ? { label: 'Add tag', iconLeft: 'lucide-plus', onClick: addTag } : null" />
      </template>
    </template>

    <template #look>
      <div class="flex h-7 items-center gap-2">
        <h2 class="flex-1 text-lg-semibold text-ink-gray-8">On every layout</h2>
        <template v-if="draft">
          <Button label="Cancel" @click="draft = null" />
          <Button variant="solid" label="Save" @click="keepLook" />
        </template>
      </div>
      <div class="mt-4 grid gap-8 xl:grid-cols-2">
        <DeviceLook :device="shown" :tags="tagsOfPlant(plant)" :others="others" :inert="!user.edits" @change="draft = $event" />
        <div class="grid grid-cols-2 content-start gap-4">
          <div v-for="l in looks" :key="l.state" class="flex flex-col items-center gap-3 rounded-6 border border-outline-gray-1 p-5">
            <SymbolDrawing :symbol="symbols[shown.symbol]" :state="l.state" class="h-20 max-w-full" />
            <span class="text-base text-ink-gray-7">{{ l.label }}</span>
          </div>
        </div>
      </div>
    </template>

    <template #connections><Connections :groups="links" :plant="plant" /></template>
    <template #layouts="{ doc }">
      <RowsTable v-if="doc.drawn.length" :columns="drawings" :rows="doc.drawn" :route="(r) => ({ name: 'Layout', params: { plant, layout: keyOf(r) } })" />
      <EmptyState v-else icon="lucide-map" title="It isn’t on a layout yet" text="Open the plant’s layout and place it from the list on the left." :action="{ label: 'Open the plant', onClick: () => router.push({ name: 'Plant', params: { plant }, query: { tab: 'plant' } }) }" />
    </template>
  </RecordPage>
  <FormDialog v-model:open="open" :form="form" />
</template>
