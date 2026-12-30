<script setup>
import { Button, Combobox, FormControl } from 'frappe-ui'
import { computed } from 'vue'

// One condition of a rule: a tag, how to compare, and the value.
const props = defineProps({ condition: { type: Object, required: true }, tags: { type: Object, required: true } })
const emit = defineEmits(['change', 'remove'])
const ops = ['=', '!=', '>', '>=', '<', '<='].map((o) => ({ label: { '=': 'is', '!=': 'is not' }[o] ?? o, value: o }))
const tagOptions = computed(() => Object.entries(props.tags).map(([value, t]) => ({ label: value, value, description: t.label })))
const text = computed(() => ({ true: 'On', false: 'Off' })[props.condition.value] ?? String(props.condition.value))
const read = (v) => ({ on: true, off: false })[v.trim().toLowerCase()] ?? (v.trim() !== '' && !Number.isNaN(+v) ? +v : v)
</script>

<template>
  <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-1.5">
    <Combobox :model-value="condition.tag" :options="tagOptions" placeholder="Tag" aria-label="Tag" class="col-span-3 w-full" @update:model-value="emit('change', { tag: $event ?? '' })" />
    <FormControl type="select" :model-value="condition.op ?? '='" :options="ops" aria-label="Compare" @update:model-value="emit('change', { op: $event })" />
    <FormControl :model-value="text" aria-label="Value" @update:model-value="emit('change', { value: read($event) })" />
    <Button variant="ghost" icon="lucide-x" label="Remove" @click="emit('remove')" />
  </div>
</template>
