<script setup>
import { Alert, Button, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import EdgePage from '@/components/Edge/EdgePage.vue'
import FormDialog from '@/components/FormDialog.vue'
import SettingsTable from '@/components/Settings/SettingsTable.vue'
import { edge } from '@/data/edge'

// What the box reads, and how: protocol, address and the PLC it goes through. This
// is set here and nowhere else. Frappe Factory sees the names and the values.
const route = useRoute()
const table = { edit: 'device', columns: [{ key: 'name', label: 'Device', width: '6rem', phone: true }, { key: 'title', label: 'Name', width: 1.4 }, { key: 'through', label: 'Read through', width: 1.1 }, { key: 'protocol', label: 'Protocol', width: '7rem' }, { key: 'address', label: 'Address', width: 1.4 }, { key: 'tags', label: 'Tags', align: 'right', width: '4rem' }, { key: 'answer', label: 'Answers in', align: 'right', width: '6rem' }, { key: 'state', label: 'Status', type: 'badge', theme: { Online: 'green', Offline: 'red' }, width: '6rem', phone: true }] }
const rows = computed({
  get: () => edge.devices(route.query.state),
  set: (left) => edge.devices().filter((d) => !left.some((r) => r.name === d.name)).forEach((d) => edge.removeDevice(d.name)),
})
const form = ref(null)
const open = ref(false)
const ask = (row) => {
  form.value = edge.forms.device(row)
  open.value = true
}
const test = () => {
  const all = rows.value, down = all.filter((d) => d.state === 'Offline').map((d) => d.name)
  toast.promise(new Promise((done) => setTimeout(done, 900)), { loading: 'Asking every device', success: `${all.length - down.length} of ${all.length} answered. No answer from ${down.join(', ')}`, error: 'The test stopped' })
}
</script>

<template>
  <EdgePage title="Devices">
    <template #actions>
      <Button label="Test all" icon-left="lucide-activity" @click="test" />
      <Button label="Scan" icon-left="lucide-radar" :route="{ name: 'EdgeScan' }" />
      <Button variant="solid" label="Add device" icon-left="lucide-plus" @click="ask()" />
    </template>
    <Alert v-if="route.query.state === 'offline'" theme="red" title="The generator controller stopped answering at 08:34" description="24 reads in a row had no answer. Check the RS-485 cable at the controller. GEN-1 and DT-1 show no data in Frappe Factory." :dismissible="false" />
    <SettingsTable v-model:rows="rows" :table="table" search="title" filter="state" @edit="(_, row) => ask(row)" />
    <FormDialog v-model:open="open" :form="form" />
  </EdgePage>
</template>
