<script setup>
import { computed } from 'vue'

// CUSTOM: frappe-ui has no process diagram. The drawing is one of the plant's
// published layouts; every colour in it is a frappe-ui token, so it follows
// light and dark like the rest of the page.
const props = defineProps({
  name: { type: String, required: true },
  label: { type: String, required: true },
})

const drawings = import.meta.glob('./mimics/*.svg', { query: '?raw', import: 'default', eager: true })
const drawing = computed(() => drawings[`./mimics/${props.name}.svg`])

const machines = [
  ['Running', 'bg-surface-gray-7'],
  ['Stopped', 'border border-outline-gray-5'],
  ['Fault', 'border border-outline-red-5'],
]
</script>

<template>
  <div class="overflow-hidden rounded-4 border border-outline-gray-1">
    <div class="mimic overflow-x-auto p-4" role="img" :aria-label="label" v-html="drawing" />
    <div class="flex flex-wrap gap-x-4 gap-y-2 border-t border-outline-gray-1 px-4 py-2.5 text-sm text-ink-gray-5">
      <span v-for="[text, look] in machines" :key="text" class="flex items-center gap-1.5">
        <span class="size-2 rounded-full" :class="look" />{{ text }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.mimic :deep(svg) { display: block; width: 100%; min-width: 640px; height: auto; font-family: inherit; }
.mimic :deep(.cn path) { fill: none; stroke-linejoin: round; }
.mimic :deep(.cn .cs) { stroke: var(--ink-gray-6); stroke-width: var(--cw, 5); }
.mimic :deep(.cn .ci) { stroke: var(--surface-base); stroke-width: var(--ci, 2.6); }
.mimic :deep(.cn .cf) { stroke: var(--ink-gray-8); stroke-width: 1.6; display: none; }
.mimic :deep(.cn .ca) { display: none; stroke: none; fill: var(--ink-gray-8); }
.mimic :deep(.cn .cx) { display: none; stroke: var(--ink-amber-7); stroke-width: 2.4; }
.mimic :deep(.cn.run .ci) { stroke: var(--surface-gray-4); }
.mimic :deep(.cn.run .cf), .mimic :deep(.cn.run .ca), .mimic :deep(.cn.blk .cx) { display: inline; }
.mimic :deep(.cn.idle .cs) { stroke: var(--ink-gray-5); }
.mimic :deep(.cn.blk .cs) { stroke: var(--ink-amber-7); }
.mimic :deep(.cn.nod .cs) { stroke: var(--ink-gray-5); stroke-width: 2.2; stroke-dasharray: 0.1 5; stroke-linecap: round; }
.mimic :deep(.cn.nod .ci) { display: none; }
.mimic :deep(.k-chute) { --cw: 7; --ci: 4.6; }
.mimic :deep(.k-belt) { --cw: 8; --ci: 5.6; }
.mimic :deep(.k-duct) { --cw: 10; --ci: 7.6; }
.mimic :deep(.flow) { stroke-dasharray: 4 9; }
@media (prefers-reduced-motion: no-preference) {
  .mimic :deep(.flow) { animation: flow 1.2s linear infinite; }
}
@keyframes flow { to { stroke-dashoffset: -26; } }
</style>
