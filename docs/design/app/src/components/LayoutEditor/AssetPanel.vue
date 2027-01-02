<script setup>
import { Badge, Button, FormControl, Switch } from 'frappe-ui'
import { computed } from 'vue'
import SymbolDrawing from '@/components/custom/SymbolDrawing.vue'
import { deviceRowOf } from '@/data/devices'
import { assetOf, devicesOfPlant } from '@/data/hmi'

// The picked asset: which device it is and where it stands. That is all a layout
// keeps of it. The icon, the state and the values are the device's, so they are
// shown here and changed on the device, for every layout at once.
const props = defineProps({ editor: { type: Object, required: true }, symbols: { type: Object, required: true }, plant: { type: String, required: true } })
const item = computed(() => props.editor.item)
const asset = computed(() => assetOf(props.plant, item.value.id))
const row = computed(() => deviceRowOf(props.plant, item.value.id))
const tags = computed(() => Object.entries(props.editor.tags).filter(([, t]) => t.device === item.value.id))
const change = (edit, field) => props.editor.change((l) => edit(l.items.find((i) => i.id === item.value.id)), field && `${item.value.id} ${field}`)
const set = (key, value) => change((i) => (value ? (i[key] = value) : delete i[key]), key)
const number = (key, value) => Number.isFinite(+value) && value !== '' && change((i) => (i[key] = +value), key)
const label = (at) => change((i) => (at === 'none' ? delete i.label : (i.label = { text: devicesOfPlant(props.plant)[i.id]?.label ?? i.id, at })))
const area = computed(() => item.value.area ?? props.editor.layout.area)
// This one, or a device of this area that isn't on the drawing yet.
const others = computed(() => Object.keys(devicesOfPlant(props.plant)).filter((c) => c === item.value.id || (!props.editor.layout.items.some((i) => i.id === c) && [undefined, area.value].includes(devicesOfPlant(props.plant)[c].area))).map((c) => ({ value: c, label: c, description: assetOf(props.plant, c)?.asset_name })))
const places = [['bottom', 'Below'], ['top', 'Above'], ['left', 'Left'], ['right', 'Right'], ['none', 'Hidden']].map(([value, text]) => ({ value, label: text }))
</script>

<template>
  <div class="flex items-center gap-3 p-4">
    <span class="flex size-12 shrink-0 items-center justify-center rounded-6 bg-surface-gray-1 p-1"><SymbolDrawing v-if="symbols[item.symbol]" :symbol="symbols[item.symbol]" class="size-full" /></span>
    <div class="min-w-0 flex-1">
      <h2 class="truncate text-lg-semibold text-ink-gray-9">{{ asset?.asset_name ?? item.id }}</h2>
      <p class="truncate text-base text-ink-gray-5">{{ item.id }}</p>
    </div>
    <Button variant="ghost" icon="lucide-trash-2" label="Take off the drawing" @click="editor.remove()" />
  </div>
  <div class="space-y-6 border-t border-outline-gray-1 p-4">
    <section class="space-y-3">
      <FormControl type="combobox" label="Device" :model-value="item.id" :options="others" @update:model-value="$event && $event !== item.id && editor.swap($event)" />
      <dl v-if="row" class="space-y-2 text-base">
        <div class="flex gap-3"><dt class="w-28 shrink-0 text-ink-gray-5">Location</dt><dd class="min-w-0 text-ink-gray-8">{{ row.location || 'Not set' }}</dd></div>
        <div class="flex gap-3"><dt class="w-28 shrink-0 text-ink-gray-5">Read from</dt><dd class="min-w-0 text-ink-gray-8">{{ row.box || 'Nothing' }}</dd></div>
        <div class="flex gap-3"><dt class="w-28 shrink-0 text-ink-gray-5">Status</dt><dd><Badge :theme="{ Reporting: 'green', 'No data': 'red' }[row.state] ?? 'gray'" :label="row.state" /></dd></div>
        <div v-for="[key, t] in tags.slice(0, 6)" :key="key" class="flex gap-3"><dt class="w-28 shrink-0 truncate text-ink-gray-5">{{ key }}</dt><dd class="min-w-0 text-ink-gray-8">{{ t.label }}</dd></div>
        <p v-if="tags.length > 6" class="text-ink-gray-5">And {{ tags.length - 6 }} more tags</p>
      </dl>
      <p class="text-p-sm text-ink-gray-5">Its icon, state and values are the device’s, on every layout.</p>
      <Button label="Open device" icon-left="lucide-cpu" :route="{ name: 'Device', params: { plant, device: item.id } }" />
    </section>
    <section class="space-y-4">
      <h3 class="text-base-medium text-ink-gray-8">On this drawing</h3>
      <FormControl v-if="editor.whole" type="select" label="Area" :model-value="item.area" :options="editor.layout.frames.map((f) => ({ label: f.title, value: f.area }))" @update:model-value="$event !== item.area && editor.toArea(item.id, $event)" />
      <div class="grid grid-cols-2 gap-3">
        <FormControl type="number" label="X" :model-value="item.x" @update:model-value="number('x', $event)" />
        <FormControl type="number" label="Y" :model-value="item.y" @update:model-value="number('y', $event)" />
        <FormControl type="number" label="Width" :model-value="item.w" @update:model-value="number('w', $event)" />
        <FormControl type="number" label="Height" :model-value="item.h" @update:model-value="number('h', $event)" />
        <FormControl type="select" label="Rotation" :model-value="String(item.rotation ?? 0)" :options="['0', '90', '180', '270'].map((v) => ({ value: v, label: `${v}°` }))" @update:model-value="set('rotation', +$event)" />
        <FormControl type="select" label="Name" :model-value="item.label?.at ?? 'none'" :options="places" @update:model-value="label" />
      </div>
      <Switch label="Mirror left to right" :model-value="!!item.flip" @update:model-value="set('flip', $event)" />
    </section>
  </div>
</template>
