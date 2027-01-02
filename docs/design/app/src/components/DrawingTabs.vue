<script setup>
import { Select, TabButtons } from 'frappe-ui'
import { computed } from 'vue'
import { belowLg } from '@/composables/screen'
import { keyOf } from '@/data/hmi'

// Switches between the drawings of one plant: the whole plant first, then each
// area's own. Many of them, or little room, make it a select.
const props = defineProps({ drawings: { type: Array, required: true } })
const picked = defineModel({ type: String })
const options = computed(() => props.drawings.map((d) => ({ label: d.title, value: keyOf(d) })))
</script>

<template>
  <template v-if="options.length > 1">
    <Select v-if="belowLg || options.length > 6" v-model="picked" :options="options" class="w-48" aria-label="Drawing" />
    <TabButtons v-else v-model="picked" :options="options" aria-label="Drawing" />
  </template>
</template>
