<script setup>
import { Button, Dialog, Dropdown, TextInput, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import { savedViews, viewTypes } from '@/stores/views'

// The part of the page header after the list's name: which view of the list
// is open. It holds view types and saved views, never a filter.
const props = defineProps({
  listKey: { type: String, required: true },
  types: { type: Array, required: true },
  type: { type: String, required: true },
  // the open view's filters, sort and columns, for a new saved view
  current: { type: Function, required: true },
  plain: { type: Boolean, default: false },
})
const emit = defineEmits(['open', 'apply'])

const saved = computed(() => savedViews[props.listKey] ?? [])
const naming = ref(false)
const name = ref('')
const save = ({ close }) => {
  savedViews[props.listKey] = [...saved.value, { ...props.current(), label: name.value.trim() }]
  toast.success(`${name.value.trim()} saved`)
  name.value = ''
  close()
}
const options = computed(() => [
  {
    group: 'Views',
    hideLabel: true,
    options: props.types.map((t) => ({ ...viewTypes[t], selected: t === props.type, onClick: () => emit('open', t) })),
  },
  ...(saved.value.length
    ? [{ group: 'Saved views', options: saved.value.map((v) => ({ label: v.label, icon: viewTypes[v.type].icon, onClick: () => emit('apply', v) })) }]
    : []),
  { group: 'New', hideLabel: true, options: [{ label: 'Save this view', icon: 'lucide-plus', onClick: () => (naming.value = true) }] },
])
</script>

<template>
  <Dropdown :options="options">
    <Button
      :variant="plain ? 'subtle' : 'ghost'"
      :class="!plain && '!px-1 text-lg-medium'"
      :label="viewTypes[type].label"
      :icon-left="viewTypes[type].icon"
      icon-right="lucide-chevron-down"
      data-view-switcher
    />
  </Dropdown>
  <Dialog v-model:open="naming" title="Save this view" :actions="[{ label: 'Save', variant: 'solid', disabled: !name.trim(), onClick: save }]">
    <TextInput v-model="name" label="Name" placeholder="Night shift" description="It keeps the filters, the sort and the columns that are set now." />
  </Dialog>
</template>
