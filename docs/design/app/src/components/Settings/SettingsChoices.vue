<script setup>
import { Radio, RadioGroup } from 'frappe-ui'

defineProps({ options: { type: Array, required: true }, label: { type: String, default: '' } })
const value = defineModel({ type: String, default: null })
</script>

<template>
  <RadioGroup v-model="value" class="space-y-1" :aria-label="label">
    <Radio v-for="o in options" :key="o.value" :value="o.value" :label="o.label" :description="o.description" />
  </RadioGroup>
</template>
