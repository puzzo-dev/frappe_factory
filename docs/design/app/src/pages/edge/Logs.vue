<script setup>
import { Alert, Button, Dialog, Dropdown, toast } from 'frappe-ui'
import { computed, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import EdgePage from '@/components/Edge/EdgePage.vue'
import Facts from '@/components/Edge/Facts.vue'
import SettingsTable from '@/components/Settings/SettingsTable.vue'
import { control, edge } from '@/data/edge'
import { exportCsv } from '@/utils/exportCsv'

const route = useRoute()
// An update goes through four steps by itself; the box says which one it is on.
const steps = ['Downloading', 'Checking the signature', 'The agent already reads on 0.4.3. The link to Frappe Factory is restarting', 'Checking that readings come in']
const step = ref(route.query.state === 'updating' ? 2 : null)
const updating = computed(() => step.value !== null)
let timer
const say = (level, from, text) => edge.logs.unshift({ name: `new-${edge.logs.length}`, at: '08:46', level, from, text })
const install = () => {
  step.value = 0
  timer = setInterval(() => {
    if (++step.value < steps.length) return
    clearInterval(timer)
    step.value = null
    edge.installed.version = '0.4.3'
    say('Info', 'Updater', 'OpsEdge 0.4.3 installed')
    toast.success('OpsEdge 0.4.3 is installed')
  }, 1500)
}
onUnmounted(() => clearInterval(timer))
const table = { columns: [{ key: 'at', label: 'Time', width: '6rem', phone: true }, { key: 'level', label: 'Level', type: 'badge', theme: { Info: 'gray', Warning: 'amber', Error: 'red' }, width: '6rem' }, { key: 'from', label: 'Service', width: '9rem' }, { key: 'text', label: 'Event', width: 1, phone: true }], rows: edge.logs }
const effect = { 'Restart the agent': 'Reading stops for about 20 seconds.', 'Restart TimescaleDB': 'Readings wait in memory for about 30 seconds, then are written.', 'Reboot the box': 'Reading stops for about 2 minutes. Interlocks and trips stay on the PLCs and keep working.' }
const asking = ref(null)
const restart = ['Restart the agent', 'Restart TimescaleDB', 'Reboot the box'].map((label) => ({ label, onClick: () => (asking.value = label) }))
const goOn = ({ close }) => {
  say('Warning', 'OpsEdge', `${asking.value}, by ${control.me.value.name}`)
  close()
  toast.success(asking.value === 'Reboot the box' ? 'The box is back in about 2 minutes' : 'Restarted')
}
const download = () => exportCsv(`${edge.place().name.toLowerCase().replace(' ', '-')}-logs.csv`, [['Time', 'Level', 'Service', 'Event'], ...edge.logs.map((l) => [l.at, l.level, l.from, l.text])])
const update = computed(() => [{ label: 'Installed', value: updating.value ? 'OpsEdge 0.4.2, on its way to 0.4.3' : `OpsEdge ${edge.installed.version}` }, { label: 'Available', value: edge.installed.version === '0.4.3' ? 'You have the newest version' : '0.4.3, signed' }, { label: 'Installs', value: 'When you say so. Reading stops for about 20 s' }, { label: 'If it fails', value: 'The box goes back to 0.4.2 by itself' }])
</script>

<template>
  <EdgePage title="Logs and update">
    <template #actions>
      <Button label="Download logs" icon-left="lucide-download" @click="download" />
      <Dropdown :options="restart" align="end"><Button label="Restart" icon-right="lucide-chevron-down" /></Dropdown>
      <Button v-if="edge.installed.version !== '0.4.3'" variant="solid" :label="updating ? 'Installing' : 'Install 0.4.3'" :loading="updating" @click="install" />
    </template>
    <Alert v-if="updating" theme="blue" :title="`Installing OpsEdge 0.4.3, step ${step + 1} of 4`" :description="`${steps[step]}.`" :dismissible="false" />
    <section>
      <h2 class="mb-2 text-lg-semibold text-ink-gray-8">Update</h2>
      <Facts :rows="update" />
    </section>
    <section>
      <h2 class="mb-3 text-lg-semibold text-ink-gray-8">Events, last 24 hours</h2>
      <SettingsTable :table="table" :rows="table.rows" search="text" filter="level" />
    </section>
  </EdgePage>
  <Dialog :open="!!asking" :title="`${asking}?`" size="md" :actions="[{ label: asking ?? '', variant: 'solid', onClick: goOn }]" @update:open="!$event && (asking = null)">
    <p class="text-p-base text-ink-gray-7">{{ effect[asking] }}</p>
  </Dialog>
</template>
