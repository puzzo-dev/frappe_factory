<script setup>
import { Alert, Button, Dialog, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'
import FormSections from '@/components/FormSections.vue'

// The one form dialog, as in CRM's quick entry: a new record or a picked one. A
// form is data: { title, sections: [{ label, fields | choices | table }], save }.
// `large` is for the tablets. A form with `then` opens another one.
const props = defineProps({ form: { type: Object, default: null }, large: Boolean, failing: Boolean })
const emit = defineEmits(['saved'])
const open = defineModel('open', { type: Boolean })

const size = computed(() => (props.large ? 'lg' : 'sm'))
const values = ref({})
watch(() => [props.form, open.value], ([f]) => (values.value = Object.fromEntries((f?.sections ?? []).flatMap((s) => s.fields ?? []).map((x) => [x.label, x.value]))), { immediate: true })
const missing = computed(() => (props.form?.sections ?? []).flatMap((s) => s.fields ?? []).some((x) => x.required && !String(values.value[x.label] ?? '').trim()))
// When the save doesn't get through, the form stays open and tries again.
const retrying = ref(false)
watch(open, () => (retrying.value = false))
const save = () => {
  if (props.failing) return (retrying.value = true)
  const saved = props.form
  open.value = false
  if (saved.done !== null) toast.success(saved.done ?? 'Saved')
  emit('saved', saved)
}
</script>

<template>
  <Dialog v-if="form" v-model:open="open" :title="form.title" :size="form.size ?? 'xl'">
    <div class="space-y-6">
      <Alert v-if="retrying" theme="amber" title="The plant’s box did not answer" description="Trying again every 10 seconds. Nothing is lost: this stays here until it is saved." :dismissible="false" />
      <Alert v-if="form.alert" :theme="form.alert.theme" :title="form.alert.title" :description="form.alert.text" :dismissible="false" />
      <FormSections v-model:values="values" :sections="form.sections" :large="large" />
    </div>
    <template #actions>
      <div class="flex w-full items-center justify-end gap-2">
        <span v-if="form.note" class="me-auto text-sm text-ink-gray-5">{{ form.note }}</span>
        <Button :label="form.cancel ?? 'Cancel'" :size="size" @click="open = false" />
        <Button variant="solid" :size="size" :label="retrying ? 'Saving, try 2 of 5' : (form.save ?? 'Save')" :loading="retrying" :disabled="missing" @click="save" />
      </div>
    </template>
  </Dialog>
</template>
