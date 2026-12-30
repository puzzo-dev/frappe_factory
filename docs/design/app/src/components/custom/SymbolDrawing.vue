<script setup>
// CUSTOM: a symbol is an SVG the plant uploaded or that came with a pack, drawn
// with frappe-ui's tokens. The server cleans an upload before it is stored.
defineProps({ svg: { type: String, required: true } })
</script>

<template>
  <svg class="symbol" viewBox="0 0 48 48" aria-hidden="true" v-html="svg" />
</template>

<style scoped>
.symbol :deep(.cn path) { fill: none; stroke-linejoin: round; }
.symbol :deep(.cn .cs) { stroke: var(--ink-gray-6); stroke-width: 5; }
.symbol :deep(.cn .ci) { stroke: var(--surface-gray-4); stroke-width: 2.6; }
.symbol :deep(.cn .cf) { stroke: var(--ink-gray-8); stroke-width: 1.6; stroke-dasharray: 4 9; }
.symbol :deep(.cn .ca) { stroke: none; fill: var(--ink-gray-8); }
.symbol :deep(.cn .cx) { display: none; }
</style>
