<script setup>
import { Alert, Button, toast } from 'frappe-ui'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import EdgePage from '@/components/Edge/EdgePage.vue'
import SettingsTable from '@/components/Settings/SettingsTable.vue'
import { edge } from '@/data/edge'

// Devices are set up in Frappe Factory and arrive with a config version. This page
// only shows whether the box reaches them.
const route = useRoute()
const table = computed(() => ({
  columns: [{ key: 'title', label: 'Device', width: 1.4, phone: true }, { key: 'protocol', label: 'Protocol', width: 1 }, { key: 'address', label: 'Address', width: 1.4 }, { key: 'tags', label: 'Tags', align: 'right', width: '4rem' }, { key: 'answer', label: 'Answers in', align: 'right', width: '6rem' }, { key: 'every', label: 'Read every', align: 'right', width: '6rem' }, { key: 'state', label: 'Status', type: 'badge', theme: { Online: 'green', Offline: 'red' }, width: '7rem', phone: true }],
  rows: edge.devices(route.query.state),
}))
</script>

<template>
  <EdgePage title="Devices">
    <template #actions>
      <Button label="Reload config" icon-left="lucide-refresh-cw" @click="toast.success('Version 41 is the newest')" />
      <Button label="Scan" icon-left="lucide-radar" :route="{ name: 'EdgeScan' }" />
    </template>
    <Alert v-if="route.query.state === 'offline'" theme="red" title="Gen-1 controller stopped answering at 08:34" description="24 reads in a row had no answer. Check the RS-485 cable at the controller. Its tags show as bad in Frappe Factory." :dismissible="false" />
    <SettingsTable :table="table" search="title" filter="state" />
  </EdgePage>
</template>
