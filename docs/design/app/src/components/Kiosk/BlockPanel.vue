<script setup>
import { Badge, Button, Checkbox, FormControl, MultiSelect } from 'frappe-ui'
import { computed } from 'vue'
import { areaTitle, assetOf, devicesOfPlant, tagsOfPlant } from '@/data/hmi'
import { kinds } from '@/data/kiosks'

// The picked block. Every field is a key of the kiosk's JSON; which ones show
// depends on the kind.
const props = defineProps({ block: { type: Object, required: true }, kiosk: { type: Object, required: true }, changed: Boolean })
const emit = defineEmits(['remove'])
const kind = computed(() => kinds[props.block.kind])
const settings = computed(() => (props.block.settings ??= {}))
const pick = (...o) => o.map((x) => (typeof x === 'string' ? { label: x, value: x } : x))
const fields = computed(() => ({
  message: [{ key: 'show', label: 'Shows', type: 'select', options: pick({ label: 'The most important one, as a banner', value: 'banner' }, { label: 'All of them, as a list', value: 'list' }) }],
  machines: [{ key: 'devices', label: 'Devices', type: 'devices' }, { key: 'state', label: 'State from', type: 'text' }, { key: 'main', label: 'Main number', type: 'source' }, { key: 'second', label: 'Second number', type: 'source' }],
  readings: [{ key: 'tags', label: 'Tags', type: 'tags' }],
  count: [{ key: 'devices', label: 'Counted for', type: 'devices' }, { key: 'unit', label: 'Unit', type: 'text' }, { key: 'adds_to', label: 'Adds to', type: 'select', options: pick('Production run', 'Nothing') }],
  check: [{ key: 'checks', label: 'Checks', type: 'select', options: pick('All checks of the position', 'One check') }],
  record: [{ key: 'form', label: 'Record', type: 'select', options: pick({ label: 'Machine fault', value: 'fault' }, { label: 'Rejects', value: 'rejects' }, { label: 'Spare part request', value: 'spare' }, { label: 'Customer complaint', value: 'complaint' }, { label: 'Dead birds', value: 'dead' }, { label: 'Dead bird examination', value: 'examine' }, { label: 'Vaccination', value: 'vaccine' }) }],
  round: [{ key: 'points', label: 'Points, one on each line', type: 'lines' }],
  jobs: [{ key: 'assigned', label: 'Shows jobs', type: 'select', options: pick({ label: 'Of the person signed in', value: 'The person signed in' }, 'From the flock plan', { label: 'Of every machine on this kiosk', value: 'Machines on this kiosk' }) }],
  stops: [], // the plant's own Downtime Reasons, in their order
  holds: [{ key: 'hold', label: 'Shows', type: 'select', options: pick('Open holds of this plant') }],
  layout: [{ key: 'area', label: 'Shows', type: 'select', options: [{ label: 'The areas the person works in', value: 'mine' }, ...props.kiosk.areas.map((a) => ({ label: areaTitle(props.kiosk.plant, a), value: a }))] }],
  call: [{ key: 'calls', label: 'Calls', type: 'select', options: pick('Shift supervisor', 'Plant engineer', 'Everyone, with the siren') }],
}[props.block.kind]))
const tags = computed(() => Object.entries(tagsOfPlant(props.kiosk.plant)).map(([value, t]) => ({ value, label: value, description: t.label })))
// A plant still being set up has names before it has devices.
const devices = computed(() => [...new Set([...Object.keys(devicesOfPlant(props.kiosk.plant)), ...(settings.value.devices ?? [])])].map((value) => ({ value, label: value, description: assetOf(props.kiosk.plant, value)?.asset_name })))
const widths = pick({ label: 'A quarter', value: 'quarter' }, { label: 'Half', value: 'half' }, { label: 'The full width', value: 'full' })
const split = (text) => text.split('\n').map((x) => x.trim()).filter(Boolean)
const source = (key, part, value) => (settings.value[key] = { label: '', source: '', ...settings.value[key], [part]: value })
// Empty means everyone, so all ticked is kept as empty.
const sees = (title) => !props.block.shown_to.length || props.block.shown_to.includes(title)
const show = (title, on) => {
  const all = props.kiosk.positions
  const next = all.filter((t) => (t === title ? on : sees(t)))
  props.block.shown_to = next.length === all.length ? [] : next
}
</script>

<template>
  <div class="flex items-start gap-3 p-4">
    <div class="min-w-0 flex-1">
      <h2 class="truncate text-lg-semibold text-ink-gray-9">{{ block.title }}</h2>
      <p class="mt-1 text-p-base text-ink-gray-5">{{ kind.label }}. {{ kind.text }}.</p>
      <Badge v-if="changed" class="mt-2" theme="blue" label="Changed here" />
    </div>
    <Button variant="ghost" icon="lucide-trash-2" label="Remove" @click="emit('remove')" />
  </div>
  <div class="space-y-4 border-t border-outline-gray-1 p-4">
    <FormControl v-model="block.title" label="Name on the kiosk" type="text" />
    <template v-for="f in fields" :key="f.key">
      <div v-if="f.type === 'source'" class="grid grid-cols-2 gap-3">
        <FormControl type="text" :label="f.label" :model-value="settings[f.key]?.label" @update:model-value="source(f.key, 'label', $event)" />
        <FormControl type="text" label="From" :model-value="settings[f.key]?.source" @update:model-value="source(f.key, 'source', $event)" />
      </div>
      <MultiSelect v-else-if="f.type === 'tags'" v-model="settings.tags" :label="f.label" :options="tags" placeholder="Pick tags" />
      <MultiSelect v-else-if="f.type === 'devices'" :model-value="settings.devices ?? []" :label="f.label" :options="devices" placeholder="Pick devices" @update:model-value="settings.devices = $event" />
      <FormControl v-else-if="f.type === 'lines'" type="textarea" :rows="6" :label="f.label" :model-value="settings[f.key]?.join('\n')" @update:model-value="settings[f.key] = split($event)" />
      <FormControl v-else v-model="settings[f.key]" :type="f.type" :label="f.label" :options="f.options" />
    </template>
    <FormControl v-model="block.width" label="Width" type="select" :options="widths" />
  </div>
  <section v-if="kiosk.positions.length > 1" class="border-t border-outline-gray-1 p-4">
    <h3 class="text-base-medium text-ink-gray-8">Shown to</h3>
    <div class="mt-3 flex flex-col items-start gap-3">
      <Checkbox v-for="p in kiosk.positions" :key="p" :label="p" :model-value="sees(p)" @update:model-value="show(p, $event)" />
    </div>
  </section>
</template>
