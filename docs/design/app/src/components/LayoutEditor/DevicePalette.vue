<script setup>
import { Button, ScrollArea, TextInput } from 'frappe-ui'
import { computed, ref } from 'vue'
import SymbolDrawing from '@/components/custom/SymbolDrawing.vue'
import { areaMap, assetOf, devicesOfPlant } from '@/data/hmi'
import { kinds } from '@/hmi/looks'

// The two things a layout holds: connections, which are the same on every layout,
// and the assets of this plant, through their devices. A device is placed with a
// click or a drag; one that is on the drawing already is picked. A connection is
// picked, then drawn from one port to another.
const props = defineProps({ editor: { type: Object, required: true }, symbols: { type: Object, required: true }, plant: { type: String, required: true } })
const emit = defineEmits(['add'])
const search = ref('')
const match = (...text) => text.join(' ').toLowerCase().includes(search.value.trim().toLowerCase())
const lines = computed(() => Object.entries(kinds).filter(([, k]) => match(k.label)))
const groups = computed(() => {
  const on = new Set(props.editor.layout.items.map((i) => i.id))
  const all = Object.values(devicesOfPlant(props.plant)).map((d) => ({ ...d, title: assetOf(props.plant, d.device_code)?.asset_name ?? '' })).filter((d) => match(d.device_code, d.title))
  const { area, frames } = props.editor.layout
  const title = (code) => areaMap(props.plant)[code]?.area_name
  const left = all.filter((d) => !on.has(d.device_code))
  // An area places its own devices and the ones that are in no area yet.
  return [
    ...(area
      ? [{ label: `In ${title(area)}`, rows: left.filter((d) => d.area === area) }]
      : frames.map((f) => ({ label: `In ${f.title}`, rows: left.filter((d) => d.area === f.area) }))),
    { label: 'In no area yet', rows: left.filter((d) => !d.area) },
    { label: 'On this drawing', rows: all.filter((d) => on.has(d.device_code)) },
  ].filter((g) => g.rows.length)
})
const put = (code) => props.editor.place(code, props.editor.layout.canvas.width / 2, props.editor.layout.canvas.height / 2)
</script>

<template>
  <div class="flex h-full flex-col">
    <div class="p-3"><TextInput v-model="search" placeholder="Search" aria-label="Search assets and connections"><template #prefix><span class="lucide-search size-4 text-ink-gray-5" aria-hidden="true" /></template></TextInput></div>
    <ScrollArea class="min-h-0 flex-1">
      <div class="space-y-4 px-2 pb-6">
        <section v-if="lines.length">
          <h2 class="px-2 pb-1 text-sm text-ink-gray-5">Connections</h2>
          <Button
            v-for="[code, kind] in lines"
            :key="code"
            :variant="editor.tool === code ? 'subtle' : 'ghost'"
            class="w-full !justify-start"
            :label="kind.label"
            :aria-pressed="editor.tool === code"
            @click="editor.tool = editor.tool === code ? null : code"
          >
            <template #prefix><SymbolDrawing :kind="code" class="size-6 shrink-0" /></template>
          </Button>
        </section>
        <section v-for="g in groups" :key="g.label">
          <h2 class="px-2 pb-1 text-sm text-ink-gray-5">{{ g.label }}</h2>
          <Button
            v-for="d in g.rows"
            :key="d.device_code"
            :variant="editor.item?.id === d.device_code ? 'subtle' : 'ghost'"
            class="w-full !justify-start"
            :label="`${d.device_code}, ${d.title}`"
            draggable="true"
            @click="put(d.device_code)"
            @dragstart="$event.dataTransfer.setData('device', d.device_code)"
          >
            <template #prefix><SymbolDrawing :symbol="symbols[d.symbol]" class="size-6 shrink-0" /></template>
          </Button>
        </section>
        <p v-if="!lines.length && !groups.length" class="px-2 text-base text-ink-gray-5">Nothing has that name</p>
      </div>
    </ScrollArea>
    <div class="border-t border-outline-gray-1 p-3"><Button class="w-full" label="Add device" icon-left="lucide-plus" @click="emit('add')" /></div>
  </div>
</template>
