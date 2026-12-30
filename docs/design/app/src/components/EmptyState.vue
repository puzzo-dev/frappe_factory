<script setup>
import { Button } from 'frappe-ui'

// The empty state from frappe-ui's CORE.md.
defineProps({ icon: String, title: String, text: String, action: Object })
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-3 py-16 text-center">
    <div class="flex rounded-full bg-surface-gray-2 p-3 text-ink-gray-5">
      <span :class="icon" class="size-6" aria-hidden="true" />
    </div>
    <p class="text-base text-ink-gray-7">{{ title }}</p>
    <p v-if="text" class="text-p-sm text-ink-gray-5">{{ text }}</p>
    <slot />
    <Button v-if="action" v-bind="action" class="mt-2" />
  </div>
</template>
