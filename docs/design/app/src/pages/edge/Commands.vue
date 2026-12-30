<script setup>
import { Alert, Button, toast } from 'frappe-ui'
import { computed } from 'vue'
import EdgePage from '@/components/Edge/EdgePage.vue'
import SettingsTable from '@/components/Settings/SettingsTable.vue'
import { control, edge } from '@/data/edge'
import { exportCsv } from '@/utils/exportCsv'

// Every command, with who asked, why, and what the machine did. Nothing here can
// be changed or removed. Frappe Factory reads this list for a device's activity.
const plant = computed(() => control.current())
const waiting = computed(() => plant.value.commands.filter((c) => c.result === 'Waiting for approval'))
const mayApprove = (c) => control.maySwitch(plant.value) && c.who !== control.me.value.name
const theme = { Done: 'green', Sent: 'blue', 'Waiting for approval': 'amber', 'Not approved': 'gray', 'Refused by the PLC': 'red', 'No confirmation': 'amber' }
const columns = [
  { key: 'at', label: 'When', width: '8rem', phone: true }, { key: 'name', label: 'Command', width: '6rem' }, { key: 'who', label: 'Who', type: 'user', width: 1 }, { key: 'action', label: 'Asked for', width: 1.1 }, { key: 'what', label: 'Reaches', width: '7rem' }, { key: 'reason', label: 'Reason', width: 1.4 },
  { key: 'approved', label: 'Approved by', width: '7rem', blank: 'Not needed' }, { key: 'result', label: 'Result', type: 'badge', theme, width: '9.5rem', phone: true }, { key: 'note', label: 'Note', width: 1.6 },
]
const approve = (c) => (control.approve(plant.value, c), toast.success(`${c.name} approved and sent`))
const reject = (c) => (control.reject(plant.value, c), toast.info(`${c.name} was not approved`))
const download = () => exportCsv(`${edge.place().name.toLowerCase().replace(' ', '-')}-commands.csv`, [columns.map((c) => c.label), ...plant.value.commands.map((r) => columns.map((c) => r[c.key] ?? ''))])
</script>

<template>
  <EdgePage title="Commands">
    <template #actions><Button label="Export" icon-left="lucide-download" @click="download" /></template>
    <Alert v-for="c in waiting" :key="c.name" theme="amber" :title="`${c.who} asks: ${c.action.toLowerCase()}, ${c.what}`" :description="`${c.reason}. ${c.who === control.me.value.name ? 'You asked, so somebody else approves it.' : ''}`" :dismissible="false">
      <template v-if="mayApprove(c)" #actions>
        <Button variant="solid" label="Approve and send" @click="approve(c)" />
        <Button label="Don’t approve" @click="reject(c)" />
      </template>
    </Alert>
    <SettingsTable :table="{ columns }" :rows="plant.commands" search="what" filter="result" />
  </EdgePage>
</template>
