<script setup>
import { Button, Popover, Select } from 'frappe-ui'
import { computed } from 'vue'

const props = defineProps({ fields: { type: Array, required: true } })
const sort = defineModel({ type: Array, required: true })
const options = computed(() => props.fields.map((f) => ({ label: f.label, value: f.key })))
const label = computed(() => (sort.value.length === 1 ? props.fields.find((f) => f.key === sort.value[0].key)?.label : 'Sort') ?? 'Sort')
const change = (i, patch) => (sort.value = sort.value.map((s, n) => (n === i ? { ...s, ...patch } : s)))
const add = () => {
  const free = props.fields.find((f) => !sort.value.some((s) => s.key === f.key))
  if (free) sort.value = [...sort.value, { key: free.key, direction: 'asc' }]
}
</script>

<template>
  <Popover align="end">
    <template #trigger>
      <Button :label="label" icon-left="lucide-arrow-up-down" />
    </template>
    <div class="w-80 space-y-2 p-2">
      <p v-if="!sort.length" class="px-1 py-2 text-base text-ink-gray-5">Empty. Choose a field to sort by.</p>
      <div v-for="(s, i) in sort" :key="i" class="flex items-center gap-2">
        <Button
          :icon="s.direction === 'asc' ? 'lucide-arrow-up-narrow-wide' : 'lucide-arrow-down-wide-narrow'"
          :label="s.direction === 'asc' ? 'Ascending' : 'Descending'"
          @click="change(i, { direction: s.direction === 'asc' ? 'desc' : 'asc' })"
        />
        <Select :model-value="s.key" :options="options" class="min-w-0 flex-1" aria-label="Sort by" @update:model-value="(key) => change(i, { key })" />
        <Button variant="ghost" icon="lucide-x" label="Remove sort" @click="sort = sort.filter((_, n) => n !== i)" />
      </div>
      <div class="flex items-center justify-between">
        <Button variant="ghost" label="Add sort" icon-left="lucide-plus" @click="add" />
        <Button v-if="sort.length" variant="ghost" label="Clear sort" @click="sort = []" />
      </div>
    </div>
  </Popover>
</template>
