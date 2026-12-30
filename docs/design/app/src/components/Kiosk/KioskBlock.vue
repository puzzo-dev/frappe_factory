<script setup>
import { Badge, Button, Checkbox, TextInput, toast } from 'frappe-ui'
import { NumberCard } from 'frappe-ui/charts'
import { ref, watch } from 'vue'
import PickOne from '@/components/PickOne.vue'
import PlantDrawing from '@/components/custom/PlantDrawing.vue'
import { layouts, symbols, tagsOfPlant, valuesOf } from '@/data/hmi'

// One block of a kiosk, drawn by its kind. The settings come from the kiosk's
// JSON and the values from the plant's box.
const props = defineProps({
  block: { type: Object, required: true },
  data: { type: [Array, Object], default: null },
  live: { type: Object, required: true },
  still: Boolean,
})
const emit = defineEmits(['act'])
const size = props.still ? 'sm' : 'lg'

const reason = ref(null)
const saved = ref(false)
const counts = ref([])
const ticks = ref([])
const gone = ref([])
watch(() => props.data, () => {
  counts.value = props.block.kind === 'count' ? (props.data ?? []).map((r) => ({ ...r })) : []
  ticks.value = props.block.kind === 'round' ? props.block.settings.points.map((_, i) => props.data?.[i] ?? false) : []
}, { immediate: true })
const act = (row) => {
  if (row.action.form) return emit('act', row.action.form, row.action.row ?? row.title)
  gone.value.push(row.title)
  toast.success({ 'Start job': 'Job started', Acknowledge: 'Alarm acknowledged' }[row.action.label] ?? 'Saved')
}
const layout = layouts[props.block.settings?.layout]
</script>

<template>
  <section :aria-label="block.title">
    <div v-if="block.kind === 'machines'" class="grid grid-cols-2 gap-3" :class="still ? 'sm:grid-cols-3' : data?.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'">
      <div v-for="m in data ?? []" :key="m.name" class="rounded-6 border border-outline-gray-1 p-4">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-lg-semibold text-ink-gray-8">{{ m.name }}</h3>
          <Badge :theme="m.theme" :label="m.state" :size="still ? 'sm' : 'lg'" />
        </div>
        <p class="mt-3 font-semibold text-ink-gray-9" :class="still ? 'text-lg' : 'text-2xl'">{{ m.main }}</p>
        <p class="mt-1 text-p-base text-ink-gray-6">{{ m.second }}</p>
      </div>
    </div>

    <div v-else-if="block.kind === 'readings'" class="grid grid-cols-2 gap-3" :class="still ? '' : data?.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'">
      <NumberCard v-for="r in data ?? []" :key="r.title" v-bind="r" />
    </div>

    <div v-else class="flex h-full flex-col rounded-6 border border-outline-gray-1 p-4">
      <h3 class="text-lg-semibold text-ink-gray-8">{{ block.kind === 'stops' && data ? data.title : block.title }}</h3>

      <template v-if="block.kind === 'stops'">
        <template v-if="data && !saved">
          <p class="mt-1 text-p-base text-ink-gray-6">{{ data.note }}</p>
          <PickOne v-model="reason" class="mt-4" :options="block.settings.reasons" :size="size" />
          <div class="mt-4 flex justify-end gap-2">
            <Button label="Skip for now" :size="size" variant="ghost" @click="saved = true" />
            <Button label="Save reason" :size="size" variant="solid" :disabled="!reason" @click="((saved = true), toast.success(`Saved: ${reason}`))" />
          </div>
        </template>
        <p v-else class="mt-2 text-p-base text-ink-gray-5">Every stop has a reason</p>
      </template>

      <template v-else-if="block.kind === 'count'">
        <ul class="mt-2 divide-y divide-outline-gray-1">
          <li v-for="c in counts" :key="c.name" class="flex items-center gap-3 py-3" :class="still && 'flex-wrap gap-y-2'">
            <span class="min-w-0" :class="still ? 'basis-full' : 'flex-1'">
              <span class="block text-base-medium text-ink-gray-8">{{ c.name }}</span>
              <span class="mt-1 block text-base text-ink-gray-5">Last round {{ c.last }}</span>
            </span>
            <Button icon="lucide-minus" :size="size" :label="`${c.name}, one less`" @click="c.value--" />
            <TextInput v-model="c.value" type="number" class="w-20" :size="still ? 'sm' : 'lg'" :aria-label="`${c.name}, ${block.settings.unit}`" />
            <Button icon="lucide-plus" :size="size" :label="`${c.name}, one more`" @click="c.value++" />
          </li>
        </ul>
        <div class="mt-auto flex items-center justify-between gap-3 pt-3">
          <p class="text-base text-ink-gray-5">In {{ block.settings.unit }}</p>
          <Button label="Save round" :size="size" variant="solid" @click="toast.success('Round saved')" />
        </div>
      </template>

      <ul v-else-if="block.kind === 'round'" class="mt-2 divide-y divide-outline-gray-1">
        <li v-for="(p, i) in block.settings.points" :key="p" :class="still ? 'py-2' : 'py-4'"><Checkbox v-model="ticks[i]" :label="p" :size="still ? 'sm' : 'md'" /></li>
      </ul>

      <PlantDrawing v-else-if="block.kind === 'layout' && layout" class="mt-3" :layout="layout" :symbols="symbols" :tags="tagsOfPlant(layout.plant)" :live="valuesOf(live.values)" bare />

      <ul v-else-if="data?.length" class="mt-2 divide-y divide-outline-gray-1">
        <li v-for="r in data" :key="r.title" class="flex items-center gap-3" :class="still ? 'flex-wrap gap-y-2 py-2.5' : 'py-3.5'">
          <div class="min-w-0" :class="still ? 'basis-full' : 'flex-1'">
            <p class="text-base-medium text-ink-gray-8">{{ r.title }}</p>
            <p class="mt-1 text-p-base text-ink-gray-6">{{ r.note }}</p>
          </div>
          <Badge v-if="r.badge" :theme="r.badge[1]" :label="r.badge[0]" :size="still ? 'sm' : 'lg'" />
          <Button v-if="r.action && !gone.includes(r.title)" :label="r.action.label" :size="size" @click="act(r)" />
        </li>
      </ul>
      <p v-else class="mt-2 text-p-base text-ink-gray-5">Nothing here now</p>
    </div>
  </section>
</template>
