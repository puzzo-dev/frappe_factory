<script setup>
import { Button } from 'frappe-ui'
import { computed } from 'vue'

// Six digits on big buttons, since the tablet has no keyboard. The digits are
// never shown, only how many are in.
const pin = defineModel({ type: String, default: '' })
const emit = defineEmits(['done'])
const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'back']
const dots = computed(() => Array.from({ length: 6 }, (_, i) => i < pin.value.length))
const press = (k) => {
  const next = k === 'clear' ? '' : k === 'back' ? pin.value.slice(0, -1) : (pin.value + k).slice(0, 6)
  pin.value = next
  if (next.length === 6) emit('done')
}
</script>

<template>
  <div>
    <div class="flex h-12 items-center justify-center gap-4 rounded-4 bg-surface-gray-2" role="status" :aria-label="`${pin.length} of 6 digits`">
      <span v-for="(on, i) in dots" :key="i" class="size-3 rounded-full" :class="on ? 'bg-surface-gray-7' : 'bg-surface-gray-4'" />
    </div>
    <div class="mt-4 grid grid-cols-3 gap-3">
      <template v-for="k in keys" :key="k">
        <Button v-if="k === 'back'" class="!h-14 !w-full" size="lg" icon="lucide-delete" label="Remove the last digit" @click="press(k)" />
        <Button v-else class="!h-14 w-full" size="lg" :label="k === 'clear' ? 'Clear' : k" @click="press(k)" />
      </template>
    </div>
  </div>
</template>
