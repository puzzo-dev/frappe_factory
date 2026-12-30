<script setup>
import { Button, FormControl, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import EdgePage from '@/components/Edge/EdgePage.vue'
import EmptyState from '@/components/EmptyState.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { edge } from '@/data/edge'

// Looks for devices on the plant's networks. It only reads, and what it finds goes
// to Frappe Factory, where someone names the tags.
const route = useRoute()
const none = computed(() => route.query.state === 'empty')
const network = ref(none.value ? '10.0.2.0/24' : '192.168.10.0/24')
const protocol = ref('Modbus TCP and MQTT')
const port = ref('COM2, 9600 8N1')
const as = (...o) => o.map((x) => ({ label: x, value: x }))
const columns = [{ key: 'address', label: 'Address', width: 1.2, phone: true }, { key: 'what', label: 'What answered', width: 1.2 }, { key: 'looks', label: 'Looks like', width: 1.4 }, { key: 'state', label: 'Status', type: 'badge', theme: { Found: 'blue', Known: 'gray' }, width: '6rem', phone: true }]
const registers = [{ key: 'name', label: 'Register', width: '7rem', phone: true }, { key: 'value', label: 'Value', width: 1, phone: true }, { key: 'looks', label: 'Looks like', width: 1 }]
const count = edge.found.filter((f) => f.state === 'Found').length
</script>

<template>
  <EdgePage title="Scan">
    <template #actions>
      <Button label="Scan again" icon-left="lucide-radar" @click="toast.success('Scan finished')" />
      <Button v-if="!none" variant="solid" :label="`Send ${count} to Frappe Factory`" @click="toast.success('They are in Devices, as found on the network')" />
    </template>
    <div class="grid gap-4 md:grid-cols-3">
      <FormControl v-model="network" type="select" label="Network" :options="as('192.168.10.0/24', '10.0.1.0/24', '10.0.2.0/24')" />
      <FormControl v-model="protocol" type="select" label="Protocols" :options="as('Modbus TCP and MQTT', 'OPC UA', 'All of them')" />
      <FormControl v-model="port" type="select" label="Serial port" :options="as('COM2, 9600 8N1', 'COM1, 9600 8N1', 'None')" />
    </div>
    <EmptyState v-if="none" icon="lucide-radar" title="Nothing answered on 10.0.2.0/24" text="254 addresses were tried. Check that the device is on this network, or scan the serial port." />
    <template v-else>
      <section>
        <h2 class="mb-2 text-lg-semibold text-ink-gray-8">What answered</h2>
        <RowsTable :columns="columns" :rows="edge.found" />
      </section>
      <section>
        <h2 class="mb-2 text-lg-semibold text-ink-gray-8">First registers of 192.168.10.44</h2>
        <RowsTable :columns="registers" :rows="edge.registers" />
      </section>
    </template>
  </EdgePage>
</template>
