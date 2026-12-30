<script setup>
import { Select, TextInput } from 'frappe-ui'
import { optionsFor } from './fields'

// The one-click filters at the start of the row: a box for text, a select for
// a field with fixed values.
const props = defineProps({ fields: { type: Array, required: true } })
const values = defineModel({ type: Object, required: true })
const set = (key, value) => (values.value = { ...values.value, [key]: value === '__any' ? '' : value })
const options = (f) => [{ label: `Any ${f.label.toLowerCase()}`, value: '__any' }, ...optionsFor(f)]
</script>

<template>
  <div class="flex min-w-0 flex-wrap items-center gap-2">
    <template v-for="f in props.fields" :key="f.key">
      <Select
        v-if="optionsFor(f)"
        :model-value="values[f.key] || null"
        :options="options(f)"
        :placeholder="f.label"
        :aria-label="f.label"
        class="w-32"
        @update:model-value="(v) => set(f.key, v)"
      />
      <TextInput
        v-else
        :model-value="values[f.key] ?? ''"
        :placeholder="f.label"
        :aria-label="f.label"
        class="w-full sm:w-44"
        @update:model-value="(v) => set(f.key, v)"
      />
    </template>
  </div>
</template>
