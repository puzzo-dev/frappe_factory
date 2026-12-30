<script setup>
import { AreaChart, ChartCard } from 'frappe-ui/charts'
import { computed } from 'vue'

// A tag over time with its limits as reference lines.
const props = defineProps({ reading: { type: Object, required: true }, subtitle: { type: String, default: null } })
const ink = { red: 'var(--ink-red-7)', amber: 'var(--ink-amber-7)' }
const lines = computed(() => (props.reading.limits ?? []).map((l) => ({ ...l, color: ink[l.tone] })))
</script>

<template>
  <ChartCard class="h-80">
    <AreaChart
      :title="reading.title"
      :subtitle="subtitle ?? `${reading.unit}, last hour`"
      :data="reading.data"
      x="time"
      y="value"
      :x-axis="{ type: 'time', timeGrain: 'minute' }"
      :series-config="{ value: { label: reading.title } }"
      :reference-lines="lines"
    />
  </ChartCard>
</template>
