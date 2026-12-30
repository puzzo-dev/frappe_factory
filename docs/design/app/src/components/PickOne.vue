<script setup>
import { Button, FormLabel } from 'frappe-ui'

// One of a few answers, as big buttons: for tablets, where a dropdown is a tap
// too many. Forms use it as the field type `pick`.
defineProps({ label: { type: String, default: null }, options: { type: Array, required: true }, required: Boolean, size: { type: String, default: 'lg' } })
const value = defineModel({ type: String, default: null })
</script>

<template>
  <div role="group" :aria-label="label">
    <FormLabel v-if="label" class="mb-2" :label="label" :required="required" />
    <div class="flex flex-wrap gap-2">
      <Button v-for="o in options" :key="o" :label="o" :size="size" :class="size === 'lg' && '!h-12'" :variant="value === o ? 'solid' : 'subtle'" :aria-pressed="value === o" @click="value = o" />
    </div>
  </div>
</template>
