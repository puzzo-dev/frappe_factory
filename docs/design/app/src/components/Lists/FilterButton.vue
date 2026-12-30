<script setup>
import { Button, Popover, Select, TextInput } from 'frappe-ui'
import { operatorsFor, optionsFor } from './fields'

// Any field, any operator, as many rows as needed: CRM's Filter button.
const props = defineProps({ fields: { type: Array, required: true } })
const filters = defineModel({ type: Array, required: true })

const field = (key) => props.fields.find((f) => f.key === key)
const fieldOptions = () => props.fields.map((f) => ({ label: f.label, value: f.key }))
const blank = (f) => ({ key: f.key, op: operatorsFor(f)[0], value: '' })
const add = () => (filters.value = [...filters.value, blank(props.fields[0])])
const change = (i, patch) => (filters.value = filters.value.map((f, n) => (n === i ? { ...f, ...patch } : f)))
const remove = (i) => (filters.value = filters.value.filter((_, n) => n !== i))
</script>

<template>
  <div class="flex shrink-0 items-center">
  <Popover align="end">
    <template #trigger>
      <Button label="Filter" icon-left="lucide-list-filter" :class="filters.length && 'rounded-r-0'">
        <template v-if="filters.length" #suffix>
          <span class="rounded-3 bg-surface-gray-10 px-1.5 py-0.5 text-xs-medium text-ink-gray-1">{{ filters.length }}</span>
        </template>
      </Button>
    </template>
    <div class="w-[34rem] max-w-[calc(100vw-1.5rem)] space-y-2 p-2">
      <p v-if="!filters.length" class="px-1 py-2 text-base text-ink-gray-5">Empty. Choose a field to filter by.</p>
      <div v-for="(f, i) in filters" :key="i" class="flex flex-wrap items-center gap-2">
        <span class="w-12 ps-1 text-base text-ink-gray-5">{{ i ? 'And' : 'Where' }}</span>
        <Select :model-value="f.key" :options="fieldOptions()" class="w-36" aria-label="Field" @update:model-value="(key) => change(i, blank(field(key)))" />
        <Select :model-value="f.op" :options="operatorsFor(field(f.key)).map((o) => ({ label: o, value: o }))" class="w-28" aria-label="Condition" @update:model-value="(op) => change(i, { op })" />
        <template v-if="!f.op.endsWith('set')">
          <Select v-if="optionsFor(field(f.key))" :model-value="f.value" :options="optionsFor(field(f.key))" placeholder="Value" class="min-w-0 flex-1" aria-label="Value" @update:model-value="(value) => change(i, { value })" />
          <TextInput v-else :model-value="f.value" placeholder="Value" class="min-w-0 flex-1" aria-label="Value" @update:model-value="(value) => change(i, { value })" />
        </template>
        <Button variant="ghost" icon="lucide-x" label="Remove filter" class="ms-auto" @click="remove(i)" />
      </div>
      <div class="flex items-center justify-between">
        <Button variant="ghost" label="Add filter" icon-left="lucide-plus" @click="add" />
        <Button v-if="filters.length" variant="ghost" label="Clear all" @click="filters = []" />
      </div>
    </div>
  </Popover>
  <Button v-if="filters.length" icon="lucide-x" label="Clear filters" tooltip="Clear filters" class="rounded-l-0" @click="filters = []" />
  </div>
</template>
