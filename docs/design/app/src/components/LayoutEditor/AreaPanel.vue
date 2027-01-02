<script setup>
import { Button, FormControl } from 'frappe-ui'
import { computed } from 'vue'
import { areaMap } from '@/data/hmi'

// An area picked on the whole plant: who looks after it, and where it stands. What
// is in it is edited here too, or in the area's own editor.
const props = defineProps({ editor: { type: Object, required: true }, plant: { type: String, required: true } })
const emit = defineEmits(['edit'])
const frame = computed(() => props.editor.frame)
const area = computed(() => areaMap(props.plant)[frame.value.area])
const count = computed(() => props.editor.layout.items.filter((i) => i.area === frame.value.area).length)
const put = (key, value) => Number.isFinite(+value) && value !== '' && props.editor.moveArea(frame.value.area, key === 'x' ? +value : frame.value.x, key === 'y' ? +value : frame.value.y, `${frame.value.area} ${key}`)
const size = (key, value) => +value >= 100 && props.editor.change((l) => (l.frames.find((f) => f.area === frame.value.area)[key] = +value), `${frame.value.area} ${key}`)
</script>

<template>
  <div class="space-y-6 p-4">
    <section class="space-y-3">
      <div>
        <h2 class="text-lg-semibold text-ink-gray-9">{{ frame.title }}</h2>
        <p class="mt-1 text-base text-ink-gray-5">{{ count }} {{ count === 1 ? 'asset' : 'assets' }}</p>
      </div>
      <dl class="space-y-2 text-base">
        <div class="flex gap-3"><dt class="w-28 shrink-0 text-ink-gray-5">Assigned to</dt><dd class="min-w-0 text-ink-gray-8">{{ area?.assigned_to || 'Nobody yet' }}</dd></div>
        <div v-if="area?.also_here?.length" class="flex gap-3"><dt class="w-28 shrink-0 text-ink-gray-5">Also here</dt><dd class="min-w-0 text-ink-gray-8">{{ area.also_here.join(', ') }}</dd></div>
      </dl>
      <div class="flex flex-wrap gap-2">
        <Button variant="solid" label="Open this area" icon-left="lucide-zoom-in" :route="{ name: 'Layout', params: { plant, layout: frame.area } }" />
        <Button label="Edit area" icon-left="lucide-pencil" @click="emit('edit', area)" />
      </div>
    </section>
    <section class="space-y-3">
      <h3 class="text-base-medium text-ink-gray-8">On the whole plant</h3>
      <div class="grid grid-cols-2 gap-3">
        <FormControl v-for="[key, label] in [['x', 'X'], ['y', 'Y']]" :key="key" type="number" :label="label" :model-value="frame[key]" @update:model-value="put(key, $event)" />
        <FormControl v-for="[key, label] in [['w', 'Width'], ['h', 'Height']]" :key="key" type="number" :label="label" :model-value="frame[key]" @update:model-value="size(key, $event)" />
      </div>
      <p class="text-p-sm text-ink-gray-5">Drag it by its name, or use the arrow keys. Everything in it moves along.</p>
    </section>
  </div>
</template>
