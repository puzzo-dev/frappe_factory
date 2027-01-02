<script setup>
import { Button, Checkbox, Popover } from 'frappe-ui'

// Which columns show. In the app this is saved with the person's list view.
const props = defineProps({
  fields: { type: Array, required: true },
  // whether the first one may go too: a list always shows its title
  free: { type: Boolean, default: false },
})
const shown = defineModel({ type: Array, required: true })
const emit = defineEmits(['reset'])
const toggle = (key) =>
  (shown.value = shown.value.includes(key)
    ? shown.value.filter((k) => k !== key)
    : props.fields.map((f) => f.key).filter((k) => k === key || shown.value.includes(k)))
</script>

<template>
  <Popover align="end">
    <template #trigger>
      <Button label="Columns" icon-left="lucide-columns-3" />
    </template>
    <div class="w-56 p-2">
      <div v-for="(f, i) in fields" :key="f.key" class="px-1 py-1.5">
        <Checkbox :model-value="shown.includes(f.key)" :label="f.label" :disabled="!i && !free" @update:model-value="toggle(f.key)" />
      </div>
      <Button variant="ghost" label="Reset columns" icon-left="lucide-undo-2" class="mt-1" @click="emit('reset')" />
    </div>
  </Popover>
</template>
