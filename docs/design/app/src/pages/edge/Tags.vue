<script setup>
import { Button } from 'frappe-ui'
import { computed, ref } from 'vue'
import EdgePage from '@/components/Edge/EdgePage.vue'
import FormDialog from '@/components/FormDialog.vue'
import SettingsTable from '@/components/Settings/SettingsTable.vue'
import { edge } from '@/data/edge'

// Every tag as the box last read it, with its register, read rate and scaling.
// Limits and alarms are Frappe Factory's.
const table = { edit: 'tag', columns: [{ key: 'name', label: 'Tag', width: 1, phone: true }, { key: 'device', label: 'Device', width: '5.5rem' }, { key: 'register', label: 'Register or topic', width: 1.5 }, { key: 'every', label: 'Read every', width: '5.5rem' }, { key: 'scale', label: 'Scaling', width: 1.1 }, { key: 'deadband', label: 'Deadband', width: '6rem' }, { key: 'reading', label: 'Value', align: 'right', width: '7rem', phone: true }, { key: 'quality', label: 'Quality', type: 'badge', theme: { Good: 'green', Old: 'amber', Bad: 'red', 'No value': 'gray' }, width: '5.5rem' }, { key: 'at', label: 'Read at', align: 'right', width: '5.5rem' }] }
const rows = computed({
  get: () => edge.tags(),
  set: (left) => edge.tags().filter((t) => !left.some((r) => r.name === t.name)).forEach((t) => edge.removeTag(t.name)),
})
const form = ref(null)
const open = ref(false)
const ask = (row) => {
  form.value = edge.forms.tag(row)
  open.value = true
}
</script>

<template>
  <EdgePage title="Live tags">
    <template #actions><Button variant="solid" label="Add tag" icon-left="lucide-plus" @click="ask()" /></template>
    <SettingsTable v-model:rows="rows" :table="table" search="name" filter="quality" @edit="(_, row) => ask(row)" />
    <FormDialog v-model:open="open" :form="form" />
  </EdgePage>
</template>
