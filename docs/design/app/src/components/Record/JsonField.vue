<script setup>
import { Button, Textarea, toast } from 'frappe-ui'
import { computed } from 'vue'

// A field of type JSON, as it is saved.
const props = defineProps({ label: { type: String, required: true }, value: { type: [Object, Array], required: true } })
const text = computed(() => JSON.stringify(props.value, null, 1))
const copy = async () => {
  await navigator.clipboard?.writeText(text.value).catch(() => {})
  toast.success(`${props.label} copied`)
}
</script>

<template>
  <div class="relative">
    <Textarea :model-value="text" :rows="24" readonly :aria-label="label" class="font-mono" />
    <Button class="absolute end-5 top-2" icon="lucide-copy" :label="`Copy ${label}`" @click="copy" />
  </div>
</template>
