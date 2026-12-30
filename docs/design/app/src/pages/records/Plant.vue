<script setup>
import { Badge, Button, Dropdown, TabButtons, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import FormDialog from '@/components/FormDialog.vue'
import JsonField from '@/components/Record/JsonField.vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import PlantDrawing from '@/components/custom/PlantDrawing.vue'
import { listForm, recordForm } from '@/data/forms'
import { devicesOfPlant, symbols, tagsOfPlant, valuesOf } from '@/data/hmi'
import { addDrawing } from '@/data/layouts'
import { savePlant, usePlantRecord } from '@/data/plantRecords'
import { usePlantPage } from '@/data/plantPage'
import { addLine, hasLines, lineOf, linesOf, saveLine } from '@/data/productLines'
import { lists } from '@/lists'
import { hasERPNext, user } from '@/stores/session'

// The record of one Plant: its fields beside its layout, which is a JSON field,
// and its devices, which the layout places.
// The live page is another look at the same plant.
const props = defineProps({ plant: { type: String, required: true } })
const router = useRouter()
const record = usePlantRecord(props.plant)
const now = usePlantPage(props.plant)
const live = computed(() => valuesOf(now.data?.values))
const tabs = computed(() => [
  { key: 'layout', label: 'Layout', icon: 'lucide-map' },
  { key: 'devices', label: 'Devices', icon: 'lucide-cpu', count: record.data?.devices.length },
  { key: 'kiosks', label: 'Kiosks', icon: 'lucide-tablet', count: record.data?.kiosks.length },
  // A plant with one line has nothing to say about lines.
  ...(hasLines(props.plant) ? [{ key: 'lines', label: 'Product lines', icon: 'lucide-git-branch', count: linesOf(props.plant).length }] : []),
])
const as = ref('drawing')
const picked = ref(null)
const drawing = computed(() => record.data?.drawings.find((d) => d.name === picked.value) ?? record.data?.drawings[0])
const edit = (name) => router.push({ name: 'Layout', params: { plant: props.plant, layout: name } })
const columns = [
  { key: 'title', label: 'Kiosk', width: 1.3 },
  { key: 'positions', label: 'Positions', width: 1.6 },
  { key: 'devices', label: 'Manages', type: 'number', unit: (r) => (r.devices === 1 ? 'device' : 'devices'), width: '6.5rem' },
  { key: 'state', label: 'Status', type: 'badge', theme: { Online: 'green', Offline: 'red', 'Not registered': 'gray' }, width: '7.5rem', phone: true },
]
const deviceColumns = computed(() => ['title', 'name', ...(hasLines(props.plant) ? ['product_line'] : []), 'location', 'edge', 'tags', 'state'].map((key) => ({ ...lists.devices.columns.find((c) => c.key === key), phone: key === 'state', ...(key === 'product_line' && { type: undefined, blank: 'All lines' }) })))
const lineColumns = [{ key: 'title', label: 'Line', width: 1 }, { key: 'makes', label: 'Makes', width: 1.6, blank: 'Not set' }, { key: 'devices', label: 'Devices of its own', align: 'right', width: '9rem', phone: true }, ...(hasERPNext.value ? [{ key: 'stations', label: 'Workstations', width: 1.6 }] : [])]
const lineRows = computed(() => linesOf(props.plant).map((l) => ({ ...l, name: l.code, stations: l.workstations.join(', '), devices: Object.values(devicesOfPlant(props.plant)).filter((d) => d.lines?.includes(l.code)).length })))

const form = ref(null)
const open = ref(false)
const ask = (name, row) => {
  form.value = recordForm(name, record.data.doc, row)
  open.value = true
}
const addDevice = () => {
  form.value = listForm('device', props.plant)
  open.value = true
}
const saved = (f, v) => {
  if (f.key === 'plant') savePlant(props.plant, f.read(v))
  if (f.key === 'drawing') edit(addDrawing(props.plant, { title: v.Title, area: v.Area, line: linesOf(props.plant).find((l) => l.title === v['Product line'])?.code }))
  if (f.key === 'line') f.row ? saveLine(props.plant, f.row.code, f.read(v)) : addLine(props.plant, f.read(v))
}
const page = { name: 'Plant', params: { plant: props.plant } }
const menu = computed(() => [
  { label: 'Plant settings', icon: 'lucide-settings', onClick: () => router.push({ name: 'PlantSettings', params: { plant: props.plant } }) },
  { label: 'Process flow', icon: 'lucide-workflow', onClick: () => router.push({ name: 'PlantFlow', params: { plant: props.plant } }) },
  { label: 'Add a product line', icon: 'lucide-git-branch', onClick: () => ask('line') },
  { label: 'Duplicate', icon: 'lucide-copy', onClick: () => ask('plantCopy') },
  { label: record.data?.doc.is_active ? 'Deactivate' : 'Activate', icon: 'lucide-power', onClick: () => (savePlant(props.plant, { is_active: record.data.doc.is_active ? 0 : 1 }, record.data.doc.is_active ? 'deactivated the plant' : 'activated the plant'), toast.success(record.data.doc.is_active ? 'Plant activated' : 'Plant deactivated. Its history is kept')) },
])
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Plants', route: { name: 'Plants' } }" :tabs="tabs">
    <template #actions>
      <Dropdown v-if="user.edits" :options="menu" align="end"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
      <Button v-if="user.edits" label="Edit" icon-left="lucide-pencil" @click="ask('plant')" />
      <Button label="Open live page" icon-left="lucide-activity" :route="page" />
    </template>
    <template #phone>
      <Dropdown align="end" :options="[{ label: 'Open live page', icon: 'lucide-activity', onClick: () => router.push(page) }, ...(user.edits ? [{ label: 'Edit', icon: 'lucide-pencil', onClick: () => ask('plant') }, ...menu] : [])]"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
    </template>

    <template #layout="{ doc }">
      <div class="flex flex-wrap items-center gap-2">
        <TabButtons v-model="as" :options="[{ label: 'Drawing', value: 'drawing' }, { label: 'JSON', value: 'json' }]" />
        <span class="flex-1" />
        <Button v-if="user.edits" label="Add drawing" icon-left="lucide-plus" @click="ask('drawing')" />
      </div>
      <JsonField v-if="as === 'json'" class="mt-4" label="Layout JSON" :value="doc.doc.layout" />
      <EmptyState v-else-if="!doc.drawings.length" icon="lucide-map" title="No layout yet" text="Draw one from the process flow, or start blank." />
      <section v-for="d in doc.drawings" v-else :key="d.name" class="mt-6 first-of-type:mt-4">
        <div class="mb-3 flex h-7 items-center gap-2">
          <h2 class="truncate text-lg-semibold text-ink-gray-8">{{ d.title }}</h2>
          <Badge v-if="d.line && hasLines(plant)" :label="linesOf(plant).find((l) => l.code === d.line)?.title" />
          <Badge v-if="d.draft" :theme="d.draft.pending ? 'amber' : 'blue'" :label="d.draft.pending ? 'Pending approval' : 'Draft open'" />
          <span class="flex-1" />
          <Button v-if="user.edits" :label="d.draft ? 'Open draft' : 'Edit layout'" icon-left="lucide-pencil" @click="edit(d.name)" />
        </div>
        <PlantDrawing v-if="d.items.length" :layout="d" :symbols="symbols" :tags="tagsOfPlant(plant)" :live="live" />
        <p v-else class="rounded-4 border border-outline-gray-1 py-12 text-center text-base text-ink-gray-5">Nothing is drawn yet</p>
      </section>
    </template>

    <template #devices="{ doc }">
      <div class="mb-4 flex flex-wrap items-center justify-end gap-2">
        <Button label="Open as a list" :route="{ name: 'PlantDevices', params: { plant } }" />
        <Button v-if="user.edits" label="Add device" icon-left="lucide-plus" @click="addDevice" />
      </div>
      <RowsTable v-if="doc.devices.length" :columns="deviceColumns" :rows="doc.devices.map((d) => ({ ...d, product_line: lineOf('devices', d) }))" :route="(r) => ({ name: 'Device', params: { plant, device: r.name } })" />
      <EmptyState v-else icon="lucide-cpu" title="No device here yet" :text="hasERPNext ? 'Add one for each asset you want to read or draw.' : 'Add one for each machine and sensor you want to read or draw.'" />
    </template>

    <template #kiosks="{ doc }">
      <RowsTable v-if="doc.kiosks.length" :columns="columns" :rows="doc.kiosks" :route="(r) => ({ name: 'KioskRecord', params: { plant, kiosk: r.name } })" />
      <EmptyState v-else icon="lucide-tablet" title="No kiosk here yet" text="Add one from the plant’s Kiosks list." :action="user.edits ? { label: 'Open kiosks', onClick: () => router.push({ name: 'PlantKiosks', params: { plant } }) } : null" />
    </template>

    <template #lines>
      <div class="mb-4 flex justify-end"><Button v-if="user.edits" label="Add a product line" icon-left="lucide-plus" @click="ask('line')" /></div>
      <RowsTable :columns="lineColumns" :rows="lineRows" :end="user.edits ? '4rem' : null">
        <template #end="{ row }"><Button label="Edit" @click="ask('line', row)" /></template>
      </RowsTable>
    </template>
  </RecordPage>
  <FormDialog v-model:open="open" :form="form" @saved="saved" />
</template>
