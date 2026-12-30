<script setup>
import { Alert, Button, Dropdown, toast } from 'frappe-ui'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import EdgePage from '@/components/Edge/EdgePage.vue'
import Facts from '@/components/Edge/Facts.vue'
import SettingsTable from '@/components/Settings/SettingsTable.vue'
import { edge } from '@/data/edge'

const route = useRoute()
const updating = computed(() => route.query.state === 'updating')
const table = { columns: [{ key: 'at', label: 'Time', width: '6rem', phone: true }, { key: 'level', label: 'Level', type: 'badge', theme: { Info: 'gray', Warning: 'amber', Error: 'red' }, width: '6rem' }, { key: 'from', label: 'Service', width: '9rem' }, { key: 'text', label: 'Event', width: 1, phone: true }], rows: edge.logs }
const restart = ['Restart the agent', 'Restart the ERPNext link', 'Reboot the box'].map((label) => ({ label, onClick: () => toast.success(label === 'Reboot the box' ? 'The box is back in about 2 minutes' : 'Restarted') }))
const update = computed(() => [{ label: 'Installed', value: updating.value ? 'OpsEdge 0.4.2, on its way to 0.4.3' : 'OpsEdge 0.4.2' }, { label: 'Available', value: '0.4.3, signed' }, { label: 'Installs', value: 'Only when nothing waits for ERPNext' }, { label: 'If it fails', value: 'The box goes back to 0.4.2 by itself' }])
</script>

<template>
  <EdgePage title="Logs and update">
    <template #actions>
      <Button label="Download logs" icon-left="lucide-download" @click="toast.success('Logs of the last 24 hours downloaded')" />
      <Dropdown :options="restart" align="end"><Button label="Restart" icon-right="lucide-chevron-down" /></Dropdown>
      <Button variant="solid" :label="updating ? 'Installing' : 'Install 0.4.3'" :loading="updating" @click="toast.info('Installing 0.4.3')" />
    </template>
    <Alert v-if="updating" theme="blue" title="Installing OpsEdge 0.4.3, step 3 of 4" description="The agent already reads on 0.4.3. The ERPNext link is restarting." :dismissible="false" />
    <section>
      <h2 class="mb-2 text-lg-semibold text-ink-gray-8">Update</h2>
      <Facts :rows="update" />
    </section>
    <section>
      <h2 class="mb-3 text-lg-semibold text-ink-gray-8">Events, last 24 hours</h2>
      <SettingsTable :table="table" search="text" filter="level" />
    </section>
  </EdgePage>
</template>
