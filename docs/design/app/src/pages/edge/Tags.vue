<script setup>
import EdgePage from '@/components/Edge/EdgePage.vue'
import SettingsTable from '@/components/Settings/SettingsTable.vue'
import { edge } from '@/data/edge'

// Every tag as the box last read it. An address or a scale is changed in Frappe Factory.
const table = {
  columns: [{ key: 'name', label: 'Tag', width: 1, phone: true }, { key: 'title', label: 'Name', width: 1.4 }, { key: 'device', label: 'Device', width: 1.1 }, { key: 'address', label: 'Address', width: 1.4 }, { key: 'reading', label: 'Value', align: 'right', width: '7rem', phone: true }, { key: 'quality', label: 'Quality', type: 'badge', theme: { Good: 'green', Old: 'amber', Bad: 'red' }, width: '6rem' }, { key: 'at', label: 'Read at', align: 'right', width: '6rem' }],
  rows: edge.tags,
}
</script>

<template>
  <EdgePage title="Live tags"><SettingsTable :table="table" search="name" filter="quality" /></EdgePage>
</template>
