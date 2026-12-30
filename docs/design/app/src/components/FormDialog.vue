<script setup>
import { Alert, Button, Dialog, FormControl, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'
import { isPhone } from '@/composables/screen'
import SettingsChoices from '@/components/Settings/SettingsChoices.vue'
import SettingsTable from '@/components/Settings/SettingsTable.vue'

// The one form dialog, as in CRM's quick entry: a new record or a picked one. A
// form is data: { title, sections: [{ label, fields | choices | table }], save }.
const props = defineProps({ form: { type: Object, default: null } })
const open = defineModel('open', { type: Boolean })

const values = ref({})
watch(() => [props.form, open.value], ([f]) => (values.value = Object.fromEntries((f?.sections ?? []).flatMap((s) => s.fields ?? []).map((x) => [x.label, x.value]))), { immediate: true })
const missing = computed(() => (props.form?.sections ?? []).flatMap((s) => s.fields ?? []).some((x) => x.required && !String(values.value[x.label] ?? '').trim()))
const save = () => {
  open.value = false
  toast.success(props.form.done ?? 'Saved')
}
</script>

<template>
  <Dialog v-if="form" v-model:open="open" :title="form.title" :size="form.size ?? 'xl'">
    <div class="space-y-6">
      <Alert v-if="form.alert" :theme="form.alert.theme" :title="form.alert.title" :description="form.alert.text" :dismissible="false" />
      <section v-for="(section, i) in form.sections" :key="i">
        <div v-if="section.label" class="mb-3 flex h-7 items-center justify-between">
          <h3 class="text-base-medium text-ink-gray-8">{{ section.label }}</h3>
          <Button v-if="section.add" :label="section.add" icon-left="lucide-plus" @click="toast.info('Adds a row here')" />
        </div>
        <div v-if="section.fields" class="grid gap-4" :class="!isPhone && 'grid-cols-2'">
          <FormControl
            v-for="x in section.fields"
            :key="x.label"
            v-model="values[x.label]"
            :type="x.type"
            :label="x.label"
            :options="x.options?.map((o) => ({ label: o, value: o }))"
            :required="x.required"
            :disabled="x.disabled"
            :placeholder="x.placeholder"
            :description="x.description"
            :class="(x.wide || x.type === 'textarea') && !isPhone && 'col-span-2'"
          />
        </div>
        <SettingsChoices v-if="section.choices" :choices="section.choices" :label="section.label" />
        <SettingsTable v-if="section.table" :table="section.table" />
      </section>
    </div>
    <template #actions>
      <div class="flex w-full items-center justify-end gap-2">
        <span v-if="form.note" class="me-auto text-sm text-ink-gray-5">{{ form.note }}</span>
        <Button label="Cancel" @click="open = false" />
        <Button variant="solid" :label="form.save ?? 'Save'" :disabled="missing" @click="save" />
      </div>
    </template>
  </Dialog>
</template>
