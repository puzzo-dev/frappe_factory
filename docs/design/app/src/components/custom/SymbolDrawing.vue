<script setup>
import { computed, useId } from 'vue'
import { drawKind, drawSymbol } from '@/hmi/looks'

// CUSTOM: one symbol of the library (`HMI Symbol`) in one state, drawn with the
// same code as the plant drawings, or a short run of a kind of connection.
// The server cleans an upload before storing it.
const props = defineProps({
  symbol: { type: Object, default: null },
  kind: { type: String, default: null },
  state: { type: String, default: 'running' },
  level: { type: Number, default: 0.6 },
})
const uid = useId()
const svg = computed(() => props.kind ? drawKind(props.kind, props.state) : drawSymbol(props.symbol, { state: props.state, level: props.level, id: uid, still: true }))
</script>

<template>
  <svg :viewBox="symbol ? `0 0 ${symbol.width} ${symbol.height}` : '0 0 48 48'" fill="none" aria-hidden="true" v-html="svg" />
</template>
