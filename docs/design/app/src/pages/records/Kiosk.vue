<script setup>
import { Button, Dialog, Dropdown, TabButtons, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import DrawingTabs from '@/components/DrawingTabs.vue'
import EmptyState from '@/components/EmptyState.vue'
import FormDialog from '@/components/FormDialog.vue'
import KioskScreen from '@/components/Kiosk/KioskScreen.vue'
import JsonField from '@/components/Record/JsonField.vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import PlantDrawing from '@/components/custom/PlantDrawing.vue'
import { recordForm } from '@/data/forms'
import { areaMap, devicesIn, layoutsOf, symbols, tagsOfPlant, valuesOf } from '@/data/hmi'
import { areasOn, kioskLive } from '@/data/kiosks'
import { usePlantPage } from '@/data/plantPage'
import { removeKiosk, saveKiosk, useKioskRecord } from '@/data/plantRecords'
import { user } from '@/stores/session'

// The record of one Kiosk. It links to the Plant Areas that the tablet covers, and
// each person on it sees the ones their position works in. The drawing is the area's own.
const props = defineProps({ plant: { type: String, required: true }, kiosk: { type: String, required: true } })
const router = useRouter()
const record = useKioskRecord(props.kiosk)
const now = usePlantPage(props.plant)
const live = computed(() => valuesOf(now.data?.values))
const tabs = computed(() => [
  { key: 'areas', label: 'Areas', icon: 'lucide-map', count: record.data?.doc.areas.length },
  { key: 'screen', label: 'Screen', icon: 'lucide-tablet', count: record.data?.blocks.length },
  { key: 'people', label: 'People', icon: 'lucide-users', count: record.data?.people.length },
])

// Areas
const as = ref('drawing')
const picked = ref(null)
const areas = computed(() => (record.data?.doc.areas ?? []).map((c) => areaMap(props.plant)[c]).filter(Boolean))
const drawings = computed(() => layoutsOf(props.plant).filter((l) => areas.value.some((a) => a.area_code === l.area)))
const drawing = computed(() => drawings.value.find((d) => d.area === picked.value) ?? drawings.value[0])
const rows = computed(() => areas.value.map((a) => ({
  name: a.area_code, title: a.area_name, devices: devicesIn(props.plant, a.area_code).length,
  sees: record.data.doc.positions.filter((p) => areasOn(record.data.doc, p).includes(a.area_code)).join(', '),
})))

const columns = {
  screen: [{ key: 'title', label: 'Block', width: 1.4 }, { key: 'kind', label: 'Kind', width: 1, phone: true }, { key: 'width', label: 'Width', width: '5rem' }, { key: 'shown', label: 'Shown to', width: 1.4 }],
  areas: [{ key: 'title', label: 'Area', width: 1 }, { key: 'sees', label: 'Seen by', width: 2, phone: true, blank: 'Nobody yet' }, { key: 'devices', label: 'Devices', align: 'right', width: '6rem' }],
  people: [{ key: 'name', label: 'Person', type: 'user', width: 1.3 }, { key: 'position', label: 'Position', width: 1.2, phone: true }, { key: 'login', label: 'Frappe login', width: 1 }, { key: 'pin', label: 'PIN', type: 'badge', theme: { Set: 'green', 'Not set': 'amber' }, width: '6rem' }],
}
const form = ref(null)
const open = ref(false)
const ask = (name) => {
  form.value = recordForm(name, record.data.doc)
  open.value = true
}
const done = (f, v) => {
  if (f.key === 'copy') return
  if (f.key === 'kiosk') return saveKiosk(props.kiosk, f.read(v))
  const { Person, Position } = v
  const { people, positions } = record.data.doc
  saveKiosk(props.kiosk, { positions: [...new Set([...positions, Position])], people: people.some((p) => p.user === Person && p.position === Position) ? people : [...people, { user: Person, position: Position }] }, `added ${Person}`)
}
const builder = { name: 'KioskBuilder', params: { kiosk: props.kiosk } }
const list = { name: 'Kiosks' }
const menu = computed(() => [
  { label: 'Add a person', icon: 'lucide-user-plus', onClick: () => ask('kioskPerson') },
  { label: 'Duplicate', icon: 'lucide-copy', onClick: () => ask('kioskCopy') },
  { label: 'Restart the tablet', icon: 'lucide-refresh-cw', disabled: record.data?.row.state !== 'Online', onClick: () => (saveKiosk(props.kiosk, {}, 'restarted the tablet'), toast.success('The tablet restarts when nobody is typing on it')) },
  { label: 'Delete', icon: 'lucide-trash-2', theme: 'red', onClick: () => (deleting.value = true) },
])
const deleting = ref(false)
const remove = () => {
  deleting.value = false
  router.push(list).then(() => (removeKiosk(props.kiosk), toast.success('Kiosk deleted')))
}
const openKiosk = { name: 'Kiosk', params: { kiosk: props.kiosk } }
</script>

<template>
  <RecordPage :resource="record" :parent="{ label: 'Kiosks', route: list }" :tabs="tabs">
    <template #actions>
      <Dropdown v-if="user.edits" :options="menu" align="end"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
      <Button v-if="user.edits" label="Edit" icon-left="lucide-pencil" @click="ask('kiosk')" />
      <Button label="Open the kiosk" icon-left="lucide-external-link" :route="openKiosk" />
    </template>
    <template #phone>
      <Dropdown align="end" :options="[{ label: 'Open the kiosk', icon: 'lucide-external-link', onClick: () => router.push(openKiosk) }, ...(user.edits ? [{ label: 'Edit', icon: 'lucide-pencil', onClick: () => ask('kiosk') }, ...menu] : [])]"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
    </template>

    <template #areas="{ doc }">
      <div class="flex flex-wrap items-center gap-2">
        <TabButtons v-model="as" :options="[{ label: 'Drawing', value: 'drawing' }, { label: 'JSON', value: 'json' }]" />
        <DrawingTabs v-if="as === 'drawing'" :model-value="drawing?.area" :drawings="drawings" @update:model-value="picked = $event" />
        <span class="flex-1" />
        <Button v-if="user.edits" label="Change areas" icon-left="lucide-pencil" @click="ask('kiosk')" />
      </div>
      <JsonField v-if="as === 'json'" class="mt-4" label="Kiosk JSON" :value="{ kiosk_code: doc.doc.kiosk_code, plant: doc.doc.plant, areas: doc.doc.areas, positions: doc.doc.positions, people: doc.doc.people }" />
      <template v-else-if="areas.length">
        <PlantDrawing v-if="drawing.items.length" class="mt-4" :layout="drawing" :symbols="symbols" :tags="tagsOfPlant(plant)" :live="live" />
        <p v-else class="mt-4 rounded-4 border border-outline-gray-1 py-12 text-center text-base text-ink-gray-5">Nothing is drawn in {{ drawing.title }} yet</p>
        <RowsTable class="mt-8" :columns="columns.areas" :rows="rows" :route="(r) => ({ name: 'Plant', params: { plant }, query: { tab: 'plant', drawing: r.name } })" />
      </template>
      <EmptyState v-else icon="lucide-map" title="It covers no area yet" text="Pick the areas of the plant that this tablet is for." :action="user.edits ? { label: 'Pick areas', onClick: () => ask('kiosk') } : null" />
    </template>

    <template #screen="{ doc }">
      <div class="mb-4 flex justify-end"><Button v-if="user.edits" label="Edit screen" icon-left="lucide-pencil" :route="builder" /></div>
      <template v-if="doc.blocks.length">
        <div class="overflow-hidden rounded-6 border border-outline-gray-2" inert><KioskScreen :kiosk="doc.doc" :live="kioskLive(kiosk)" still /></div>
        <RowsTable class="mt-8" :columns="columns.screen" :rows="doc.blocks" />
      </template>
      <EmptyState v-else icon="lucide-tablet" title="The screen is empty" text="Add blocks: readings, checks, counts, jobs and more." :action="user.edits ? { label: 'Edit screen', onClick: () => router.push(builder) } : null" />
    </template>

    <template #people="{ doc }">
      <div class="mb-4 flex justify-end"><Button v-if="user.edits" label="Add a person" icon-left="lucide-user-plus" @click="ask('kioskPerson')" /></div>
      <RowsTable v-if="doc.people.length" :columns="columns.people" :rows="doc.people" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">Nobody can sign in to this kiosk yet</p>
    </template>
  </RecordPage>
  <FormDialog v-model:open="open" :form="form" @saved="done" />
  <Dialog v-model:open="deleting" :title="`Delete ${record.data?.title ?? 'this kiosk'}?`" description="Its people can no longer sign in on that tablet. What they recorded stays." :actions="[{ label: 'Delete', variant: 'solid', theme: 'red', onClick: remove }]" />
</template>
