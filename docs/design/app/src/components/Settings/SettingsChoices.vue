<script setup>
import { Radio, RadioGroup } from 'frappe-ui'
import { ref, watch } from 'vue'

const props = defineProps({ choices: { type: Object, required: true }, label: { type: String, default: '' } })
const emit = defineEmits(['change'])
const value = ref(props.choices.value)
watch(value, (v) => emit('change', v))
watch(() => props.choices, (c) => (value.value = c.value))
</script>

<template>
  <RadioGroup v-model="value" class="space-y-1" :aria-label="label">
    <Radio v-for="o in choices.options" :key="o.value" :value="o.value" :label="o.label" :description="o.description" />
  </RadioGroup>
</template>
