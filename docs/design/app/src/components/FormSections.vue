<script setup>
import { Button, FormControl } from 'frappe-ui'
import { ref } from 'vue'
import { isPhone } from '@/composables/screen'
import DeviceIcon from '@/components/Device/DeviceIcon.vue'
import PickOne from '@/components/PickOne.vue'
import SettingsChoices from '@/components/Settings/SettingsChoices.vue'
import SettingsTable from '@/components/Settings/SettingsTable.vue'
import { partKey } from '@/utils/form'

// The body of a form, for the form dialog and for the steps of a new plant:
// sections of fields, choices or an editable table. `values` starts as
// `startValues(sections)`, from utils/form.js.
defineProps({ sections: { type: Array, required: true }, large: Boolean })
const values = defineModel('values', { type: Object, required: true })
const emit = defineEmits(['choose'])
const set = (key, value) => (values.value = { ...values.value, [key]: value })
const choose = (key, value) => {
  set(key, value)
  emit('choose', value)
}
const tables = ref([]) // by the order they are in, as Vue collects them
</script>

<template>
  <div class="space-y-6">
    <section v-for="(section, i) in sections" :key="i">
      <div v-if="section.label" class="mb-3 flex h-7 items-center justify-between">
        <h3 class="text-base-medium text-ink-gray-8">{{ section.label }}</h3>
        <Button v-if="section.add" :label="section.add" icon-left="lucide-plus" @click="tables.find((t) => t.name === partKey(section, i)).add()" />
      </div>
      <div v-if="section.fields" class="grid gap-4" :class="!isPhone && 'grid-cols-2'">
        <template v-for="x in section.fields" :key="x.label">
        <PickOne v-if="x.type === 'pick'" :model-value="values[x.label]" :label="x.label" :options="x.options" :required="x.required" :size="large ? 'lg' : 'sm'" :class="!isPhone && 'col-span-2'" @update:model-value="set(x.label, $event)" />
        <DeviceIcon v-else-if="x.type === 'icon'" :model-value="values[x.label]" :label="x.label" :required="x.required" :class="x.wide && !isPhone && 'col-span-2'" @update:model-value="set(x.label, $event)" />
        <FormControl
          v-else
          :size="large ? 'lg' : 'sm'"
          :model-value="values[x.label]"
          :type="x.type"
          :label="x.label"
          :options="x.options?.map((o) => (typeof o === 'string' ? { label: o, value: o } : o))"
          :required="x.required"
          :disabled="x.disabled"
          :placeholder="x.placeholder"
          :description="x.description"
          :class="(x.wide || x.type === 'textarea') && !isPhone && 'col-span-2'"
          @update:model-value="set(x.label, $event)"
        />
        </template>
      </div>
      <SettingsChoices v-if="section.choices" :model-value="values[partKey(section, i)] ?? section.choices.value" :options="section.choices.options" :label="section.label" @update:model-value="choose(partKey(section, i), $event)" />
      <SettingsTable v-if="section.table && values[partKey(section, i)]" ref="tables" :name="partKey(section, i)" :table="section.table" :rows="values[partKey(section, i)]" @update:rows="set(partKey(section, i), $event)" />
    </section>
  </div>
</template>
