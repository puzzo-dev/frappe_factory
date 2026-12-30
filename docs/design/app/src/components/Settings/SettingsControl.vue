<script setup>
import { Badge, Button, Select, Switch, TextInput, toast } from 'frappe-ui'

// The control at the end of a settings row or in a settings table.
defineProps({ control: { type: Object, required: true }, label: { type: String, required: true } })
const value = defineModel({ type: [String, Number, Boolean], default: undefined })
const emit = defineEmits(['press'])
const saved = (v) => {
  value.value = v
  toast.success('Saved')
}
</script>

<template>
  <Switch v-if="control.type === 'switch'" :model-value="value" :disabled="control.disabled" :aria-label="label" @update:model-value="saved" />
  <Select v-else-if="control.type === 'select'" :model-value="value" :options="control.options.map((o) => ({ label: o, value: o }))" :class="control.wide ? 'w-64' : 'w-48'" :aria-label="label" @update:model-value="saved" />
  <TextInput v-else-if="control.type === 'text'" v-model="value" :disabled="control.readonly" :class="control.wide ? 'w-64' : 'w-48'" :aria-label="label" />
  <Badge v-else-if="control.type === 'badge'" :theme="control.theme" :label="control.label" />
  <span v-else-if="control.type === 'value'" class="text-base text-ink-gray-7">{{ control.text }}</span>
  <div v-else-if="control.type === 'code'" class="flex items-center gap-3">
    <span class="text-lg-medium tabular-nums text-ink-gray-8">{{ control.value }}</span>
    <Button :label="control.label" @click="toast.success('New code made')" />
  </div>
  <Button v-else-if="control.type === 'button'" :label="control.label" :icon-left="control.icon || undefined" @click="emit('press', control.does)" />
</template>
