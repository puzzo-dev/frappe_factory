<script setup>
import { Button, toast } from 'frappe-ui'
import { computed } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import SymbolDrawing from '@/components/custom/SymbolDrawing.vue'
import { useSetupPage } from '@/data/setupPages'
import { flows, states } from '@/hmi/looks'

// One symbol of the library in every state it can show, its ports and what moves
// in it. A kind of connection opens here too.
const props = defineProps({ symbol: { type: String, required: true }, plant: { type: String, default: null } })
const record = useSetupPage('Symbol', props.symbol)
const tabs = computed(() => [
  { key: 'states', label: 'States', icon: 'lucide-shapes' },
  ...(record.data?.kind ? [] : [{ key: 'ports', label: 'Ports', icon: 'lucide-plug', count: record.data?.symbol.ports.length }, { key: 'moves', label: 'What moves', icon: 'lucide-activity', count: record.data?.symbol.bindings.length }]),
  { key: 'used', label: 'Used in', icon: 'lucide-layout-dashboard', count: record.data?.used.length },
])
const looks = computed(() => {
  const { kind, symbol } = record.data
  if (kind) return Object.entries(flows).map(([state, f]) => ({ state, label: f.label }))
  const runs = symbol.bindings.some((b) => b.property === 'State')
  return Object.entries(states).filter(([s]) => (runs ? s !== 'passive' : ['passive', 'stale', 'offline', 'unmeasured'].includes(s))).map(([state, s]) => ({ state, label: symbol.states?.[state] ?? (s.label || 'Normal') }))
})
const ports = [{ key: 'port_id', label: 'Port', width: 1 }, { key: 'direction', label: 'Direction', width: 1, phone: true }, { key: 'x', label: 'X', align: 'right', width: '5rem' }, { key: 'y', label: 'Y', align: 'right', width: '5rem' }]
const moves = [{ key: 'property', label: 'Shows', width: 1 }, { key: 'effect', label: 'How', width: 1.2, phone: true }, { key: 'element', label: 'Part of the drawing', width: 1 }]
const used = [{ key: 'title', label: 'Layout', width: 1.6 }, { key: 'plant', label: 'Plant', type: 'plant', width: 1 }, { key: 'times', label: 'Times', align: 'right', width: '5rem', phone: true }]
const named = (list, key) => list.map((r) => ({ ...r, name: r[key] }))
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Symbol library', route: plant ? { name: 'PlantSymbols', params: { plant } } : { name: 'Symbols' } }" :tabs="tabs">
    <template #actions><Button v-if="!record.data.kind" label="New version" icon-left="lucide-copy-plus" @click="toast.info('Starts version 2 as a draft. Layouts keep version 1 until they are updated')" /></template>
    <template #states="{ doc }">
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
        <div v-for="l in looks" :key="l.state" class="flex flex-col items-center gap-3 rounded-6 border border-outline-gray-1 p-5">
          <SymbolDrawing :symbol="doc.symbol" :kind="doc.kind" :state="l.state" class="h-24 max-w-full" />
          <span class="text-base text-ink-gray-7">{{ l.label }}</span>
        </div>
      </div>
    </template>
    <template #ports="{ doc }"><RowsTable :columns="ports" :rows="named(doc.symbol.ports, 'port_id')" /></template>
    <template #moves="{ doc }"><RowsTable :columns="moves" :rows="named(doc.symbol.bindings, 'property')" /></template>
    <template #used="{ doc }">
      <RowsTable v-if="doc.used.length" :columns="used" :rows="doc.used" :route="(r) => ({ name: 'Layout', params: { plant: r.plant, layout: r.name } })" />
      <p v-else class="py-8 text-center text-base text-ink-gray-5">No layout uses it yet</p>
    </template>
  </RecordPage>
</template>
