<script setup>
import { Badge, Button, Select, Switch, TextInput, toast } from 'frappe-ui'

// The control at the end of a settings row. It saves as soon as it changes.
const props = defineProps({ control: { type: Object, required: true }, label: { type: String, required: true } })
const emit = defineEmits(['press'])
// In the app: `setValue` on the panel's document.
const save = (value, said = 'Saved') => {
  Object.assign(props.control, { value })
  toast.success(said)
}
const letters = '23456789ABCDEFGHJKMNPQRTUVWXYZ'
const some = () => Array.from({ length: 3 }, () => letters[Math.floor(Math.random() * letters.length)]).join('')
const newCode = () => save(`${props.control.value.split('-')[0]}-${some()}-${some()}`, 'New code made. The old one stopped working')
</script>

<template>
  <Switch v-if="control.type === 'switch'" :model-value="control.value" :disabled="control.disabled" :aria-label="label" @update:model-value="(v) => save(v)" />
  <Select v-else-if="control.type === 'select'" :model-value="control.value" :options="control.options.map((o) => ({ label: o, value: o }))" :class="control.wide ? 'w-64' : 'w-48'" :aria-label="label" @update:model-value="(v) => save(v)" />
  <TextInput v-else-if="control.type === 'text'" :model-value="control.value" :disabled="control.readonly" :class="control.wide ? 'w-64' : 'w-48'" :aria-label="label" @change="save($event.target.value)" />
  <Badge v-else-if="control.type === 'badge'" :theme="control.theme" :label="control.label" />
  <span v-else-if="control.type === 'value'" class="text-base text-ink-gray-7">{{ control.text }}</span>
  <div v-else-if="control.type === 'code'" class="flex items-center gap-3">
    <span class="text-lg-medium tabular-nums text-ink-gray-8">{{ control.value }}</span>
    <Button :label="control.label" @click="newCode" />
  </div>
  <Button v-else-if="control.type === 'button'" :label="control.label" :icon-left="control.icon || undefined" @click="emit('press', control.does, control.label)" />
</template>
