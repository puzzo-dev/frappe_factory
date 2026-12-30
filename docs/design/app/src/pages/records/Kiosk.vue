<script setup>
import { Button, Checkbox, Dialog, Dropdown, TabButtons, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import FormDialog from '@/components/FormDialog.vue'
import KioskScreen from '@/components/Kiosk/KioskScreen.vue'
import JsonField from '@/components/Record/JsonField.vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import PlantDrawing from '@/components/custom/PlantDrawing.vue'
import { recordForm } from '@/data/forms'
import { assetOf, layoutsOf, symbols, tagsOfPlant, valuesOf } from '@/data/hmi'
import { kioskLive } from '@/data/kiosks'
import { usePlantPage } from '@/data/plantPage'
import { removeKiosk, saveKiosk, useKioskRecord } from '@/data/plantRecords'
import { user } from '@/stores/session'

// The record of one Kiosk. Its JSON field `manages` holds, for each position on
// the kiosk, the people and the devices of the plant that they manage.
const props = defineProps({ plant: { type: String, required: true }, kiosk: { type: String, required: true } })
const router = useRouter()
const record = useKioskRecord(props.kiosk)
const now = usePlantPage(props.plant)
const live = computed(() => valuesOf(now.data?.values))
const drawings = computed(() => layoutsOf(props.plant).filter((l) => l.items.length))
const tabs = computed(() => [
  { key: 'part', label: 'Part of the plant', icon: 'lucide-map' },
  { key: 'screen', label: 'Screen', icon: 'lucide-tablet', count: record.data?.blocks.length },
  { key: 'people', label: 'People', icon: 'lucide-users', count: record.data?.people.length },
])

// Part of the plant
const manages = computed(() => record.data?.doc.manages ?? [])
const as = ref('drawing')
const position = ref(null)
watch(manages, (m) => { if (!m.some((x) => x.position === position.value)) position.value = m[0]?.position }, { immediate: true })
const saved = computed(() => manages.value.find((m) => m.position === position.value)?.devices ?? [])
const draft = ref(null) // the ids while someone changes them
const ids = computed(() => draft.value ?? saved.value)
watch(position, () => (draft.value = null))
const toggle = (id) => draft.value && (draft.value = draft.value.includes(id) ? draft.value.filter((x) => x !== id) : [...draft.value, id])
const nameOf = (item) => [item.id, assetOf(props.plant, item.id)?.asset_name].filter(Boolean).join(', ')
const shown = computed(() => (draft.value ? drawings.value : drawings.value.filter((d) => d.items.some((i) => ids.value.includes(i.id)))))
const save = () => {
  saveKiosk(props.kiosk, { manages: manages.value.map((m) => (m.position === position.value ? { ...m, devices: draft.value } : m)) }, `changed what the ${position.value.toLowerCase()} manages`)
  draft.value = null
  toast.success('Part of the plant saved')
}

const columns = {
  screen: [{ key: 'title', label: 'Block', width: 1.4 }, { key: 'kind', label: 'Kind', width: 1, phone: true }, { key: 'width', label: 'Width', width: '5rem' }, { key: 'shown', label: 'Shown to', width: 1.4 }],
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
  const has = manages.value.some((m) => m.position === Position)
  saveKiosk(props.kiosk, { manages: has ? manages.value.map((m) => (m.position === Position ? { ...m, people: [...new Set([...m.people, Person])] } : m)) : [...manages.value, { position: Position, people: [Person], devices: [] }] }, `added ${Person}`)
}
const builder = { name: 'KioskBuilder', params: { plant: props.plant, kiosk: props.kiosk } }
const list = { name: 'PlantKiosks', params: { plant: props.plant } }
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
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Kiosks', route: list }" :tabs="tabs">
    <template #actions>
      <Dropdown v-if="user.edits" :options="menu" align="end"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
      <Button v-if="user.edits" label="Edit" icon-left="lucide-pencil" @click="ask('kiosk')" />
      <Button label="Open the kiosk" icon-left="lucide-external-link" :route="openKiosk" />
    </template>
    <template #phone>
      <Dropdown align="end" :options="[{ label: 'Open the kiosk', icon: 'lucide-external-link', onClick: () => router.push(openKiosk) }, ...(user.edits ? [{ label: 'Edit', icon: 'lucide-pencil', onClick: () => ask('kiosk') }, ...menu] : [])]"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
    </template>

    <template #part="{ doc }">
      <div class="flex flex-wrap items-center gap-2">
        <TabButtons v-model="as" :options="[{ label: 'Drawing', value: 'drawing' }, { label: 'JSON', value: 'json' }]" />
        <TabButtons v-if="as === 'drawing' && manages.length > 1" v-model="position" :options="manages.map((m) => ({ label: m.position, value: m.position }))" />
        <span class="flex-1" />
        <template v-if="as === 'drawing' && user.edits">
          <template v-if="draft">
            <Button label="Cancel" @click="draft = null" />
            <Button variant="solid" label="Save" @click="save" />
          </template>
          <Button v-else label="Change" icon-left="lucide-pencil" :disabled="!drawings.length" @click="draft = [...saved]" />
        </template>
      </div>
      <JsonField v-if="as === 'json'" class="mt-4" label="Manages JSON" :value="doc.doc.manages" />
      <template v-else>
        <p class="mt-4 text-p-base text-ink-gray-6">
          {{ draft ? 'Select the devices on the drawing, or in the list under it.' : ids.length ? `${position} manages ${ids.length} ${ids.length === 1 ? 'device' : 'devices'} of this plant from this kiosk.` : `Nothing is picked for the ${position?.toLowerCase()} yet.` }}
        </p>
        <section v-for="d in shown" :key="d.name" class="mt-4">
          <h2 v-if="drawings.length > 1" class="mb-3 text-base-medium text-ink-gray-8">{{ d.title }}</h2>
          <PlantDrawing :layout="d" :symbols="symbols" :tags="tagsOfPlant(plant)" :live="live" :marked="ids" :class="draft && '[&_[data-item]]:cursor-pointer'" @item="toggle" />
          <div class="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-3 xl:grid-cols-4">
            <template v-if="draft"><Checkbox v-for="i in d.items" :key="i.id" :label="nameOf(i)" :model-value="ids.includes(i.id)" @update:model-value="toggle(i.id)" /></template>
            <span v-for="i in d.items.filter((x) => ids.includes(x.id))" v-else :key="i.id" class="truncate text-base text-ink-gray-7">{{ nameOf(i) }}</span>
          </div>
        </section>
      </template>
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
