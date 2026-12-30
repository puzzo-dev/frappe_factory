<script setup>
import { Button, FormControl, toast } from 'frappe-ui'
import { isPhone } from '@/composables/screen'
import PickOne from '@/components/PickOne.vue'
import SettingsChoices from '@/components/Settings/SettingsChoices.vue'
import SettingsTable from '@/components/Settings/SettingsTable.vue'

// The body of a form, for the form dialog and for the steps of a new plant:
// sections of fields, choices or an editable table. `values` holds the fields.
defineProps({ sections: { type: Array, required: true }, large: Boolean })
const values = defineModel('values', { type: Object, required: true })
const emit = defineEmits(['choose'])
const set = (key, value) => (values.value = { ...values.value, [key]: value })
</script>

<template>
  <div class="space-y-6">
    <section v-for="(section, i) in sections" :key="i">
      <div v-if="section.label" class="mb-3 flex h-7 items-center justify-between">
        <h3 class="text-base-medium text-ink-gray-8">{{ section.label }}</h3>
        <Button v-if="section.add" :label="section.add" icon-left="lucide-plus" @click="toast.info('Adds a row here')" />
      </div>
      <div v-if="section.fields" class="grid gap-4" :class="!isPhone && 'grid-cols-2'">
        <template v-for="x in section.fields" :key="x.label">
        <PickOne v-if="x.type === 'pick'" :model-value="values[x.label]" :label="x.label" :options="x.options" :required="x.required" :size="large ? 'lg' : 'sm'" :class="!isPhone && 'col-span-2'" @update:model-value="set(x.label, $event)" />
        <FormControl
          v-else
          :size="large ? 'lg' : 'sm'"
          :model-value="values[x.label]"
          :type="x.type"
          :label="x.label"
          :options="x.options?.map((o) => ({ label: o, value: o }))"
          :required="x.required"
          :disabled="x.disabled"
          :placeholder="x.placeholder"
          :description="x.description"
          :class="(x.wide || x.type === 'textarea') && !isPhone && 'col-span-2'"
          @update:model-value="set(x.label, $event)"
        />
        </template>
      </div>
      <SettingsChoices v-if="section.choices" :choices="section.choices" :label="section.label" @change="emit('choose', $event)" />
      <SettingsTable v-if="section.table" :table="section.table" />
    </section>
  </div>
</template>
