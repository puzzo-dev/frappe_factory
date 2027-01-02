<script setup>
import { Alert, Button, Dialog, FormControl, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import FormSections from '@/components/FormSections.vue'
import { isMissing, startValues } from '@/utils/form'

// The one form dialog, as in CRM's quick entry: a new record or a picked one. A
// form is data: { title, sections: [{ label, fields | choices | table }], save }.
// `large` is for the tablets. A form with `then` opens another one. `insert` saves
// a new record and gives the route that opens it.
// With `plants` it first asks which plant the record is for; the rest of the form
// has that plant's own devices, runs and people, so it comes after.
const props = defineProps({ form: { type: Object, default: null }, plants: { type: Array, default: null }, large: Boolean, failing: Boolean })
const emit = defineEmits(['saved'])
const open = defineModel('open', { type: Boolean })
const plant = defineModel('plant', { type: String, default: null })
const router = useRouter()

const size = computed(() => (props.large ? 'lg' : 'sm'))
const values = ref({})
watch(() => [props.form, open.value], ([f, now]) => now && (values.value = startValues(f?.sections)), { immediate: true })
// A form can look at what was filled in: `check(values)` gives an alert or nothing.
const notice = computed(() => props.form?.check?.(values.value) ?? props.form?.alert ?? null)
const missing = computed(() => (props.plants && !plant.value) || isMissing(props.form?.sections, values.value))
// When the save doesn't get through, the form stays open and tries again.
const retrying = ref(false)
watch(open, () => (retrying.value = false))
const save = () => {
  if (props.failing) return (retrying.value = true)
  const saved = props.form
  const given = { ...values.value }
  open.value = false
  const to = saved.insert?.(given)
  if (saved.done !== null) toast.success(typeof saved.done === 'function' ? saved.done(given) : (saved.done ?? 'Saved'))
  emit('saved', saved, given)
  if (to) router.push(to)
}
</script>

<template>
  <Dialog v-if="form" v-model:open="open" :title="form.title" :size="form.size ?? 'xl'">
    <div class="space-y-6">
      <Alert v-if="retrying" theme="amber" title="It could not be saved yet" description="Trying again every 10 seconds. Nothing is lost: this stays here until it is saved." :dismissible="false" />
      <Alert v-if="notice" :theme="notice.theme" :title="notice.title" :description="notice.text" :dismissible="false" />
      <FormControl v-if="plants" v-model="plant" type="select" label="Plant" :options="plants" placeholder="Select a plant" required />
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
