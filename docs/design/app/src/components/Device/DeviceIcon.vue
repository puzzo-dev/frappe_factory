<script setup>
import { Combobox } from 'frappe-ui'
import { computed } from 'vue'
import SymbolDrawing from '@/components/custom/SymbolDrawing.vue'
import { symbols } from '@/data/hmi'

// The icon of a device: a symbol of the library, picked by name and shown as drawn.
const code = defineModel({ type: String })
defineProps({ label: { type: String, default: 'Icon' }, required: Boolean })
const options = computed(() => Object.values(symbols).filter((s) => s.status === 'Published' && s.symbol_code !== 'junction').map((s) => ({ label: s.symbol_name, value: s.symbol_code, description: s.pack })).sort((a, b) => a.label.localeCompare(b.label)))
</script>

<template>
  <div class="flex items-end gap-3">
    <span class="flex size-14 shrink-0 items-center justify-center rounded-6 bg-surface-gray-1 p-1.5">
      <SymbolDrawing v-if="symbols[code]" :symbol="symbols[code]" class="size-full" />
      <span v-else class="lucide-image size-5 text-ink-gray-4" aria-hidden="true" />
    </span>
    <Combobox v-model="code" :label="label" :required="required" :options="options" placeholder="Select an icon" class="min-w-0 flex-1" />
  </div>
</template>
