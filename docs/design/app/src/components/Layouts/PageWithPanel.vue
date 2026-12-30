<script setup>
import { ScrollArea } from 'frappe-ui'
import { belowLg, isPhone } from '@/composables/screen'

// A page with a panel beside it. From `lg` up the two sit side by side and each
// scrolls by itself. On a tablet the panel goes under the page and they scroll
// as one. On a phone the shell scrolls.
</script>

<template>
  <ScrollArea v-if="belowLg && !isPhone" class="min-h-0 flex-1">
    <slot />
    <div v-if="$slots.panel" class="border-t border-outline-gray-1"><slot name="panel" /></div>
  </ScrollArea>
  <div v-else class="flex min-h-0 flex-1" :class="isPhone && 'flex-col'">
    <component :is="isPhone ? 'div' : ScrollArea" class="min-w-0 flex-1"><slot /></component>
    <component
      :is="isPhone ? 'div' : ScrollArea"
      v-if="$slots.panel"
      class="shrink-0 border-outline-gray-1"
      :class="isPhone ? 'border-t' : 'w-80 border-l'"
    >
      <slot name="panel" />
    </component>
  </div>
</template>
