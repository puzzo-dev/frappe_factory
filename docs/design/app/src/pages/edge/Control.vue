<script setup>
import { Button, Dropdown, FormControl, SettingsRow, Switch, TextInput, toast } from 'frappe-ui'
import { computed } from 'vue'
import EdgePage from '@/components/Edge/EdgePage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { control } from '@/data/edge'

// What a command needs on this box: the switch for the whole box, the switch of
// each machine, and the right of each person. Then the order machines start in.
const plant = computed(() => control.current())
const s = computed(() => plant.value.settings)
const head = computed(() => control.me.value.job === 'Plant head')
const said = () => toast.success('Saved')
const approvals = [{ value: 'none', label: 'Not needed' }, { value: 'group', label: 'For a line or all machines' }, { value: 'every', label: 'For every command' }]
const people = computed(() => control.accounts.map((a) => ({ ...a, title: a.name })))
const lineOf = (m) => plant.value.lines.find((l) => l.code === m.line)?.title ?? ''
const groups = computed(() => (plant.value.lines.length ? plant.value.lines : [{ code: null, title: 'Start order' }]).map((l) => ({ ...l, rows: plant.value.machines.filter((m) => m.inAll && (!l.code || m.line === l.code)).map((m, i) => ({ name: m.code, code: m.code, title: m.title, place: i + 1, m })) })))
const own = computed(() => plant.value.machines.filter((m) => !m.inAll).map((m) => ({ name: m.code, code: m.code, title: m.title, line: lineOf(m), m })))
const columns = computed(() => [{ key: 'place', label: '', width: '1.5rem', phone: true }, { key: 'title', label: 'Machine', width: 1.4, phone: true }, { key: 'code', label: 'Code', width: '6rem' }, { key: 'wait', label: 'Wait after it, seconds', width: '10rem' }, { key: 'needs', label: 'The PLC wants running', width: 1.2 }, { key: 'allowed', label: 'May be switched', width: '7.5rem', phone: true }])
const move = (m, by) => {
  const list = plant.value.machines
  const same = list.filter((x) => x.inAll && x.line === m.line)
  const other = same[same.indexOf(m) + by]
  if (!other) return
  const [a, b] = [list.indexOf(m), list.indexOf(other)]
  ;[list[a], list[b]] = [other, m]
  said()
}
const menu = (m) => [
  { label: 'Move up', icon: 'lucide-arrow-up', onClick: () => move(m, -1) }, { label: 'Move down', icon: 'lucide-arrow-down', onClick: () => move(m, 1) },
  { label: 'Take out of all on and off', icon: 'lucide-minus', onClick: () => ((m.inAll = false), said()) },
]
const settle = (key, value) => ((s.value[key] = value), said())
</script>

<template>
  <EdgePage title="Control settings">
    <section>
      <div class="divide-y divide-outline-gray-1">
        <SettingsRow title="Machines can be switched from this box" :description="`Turned on by ${s.by}. Interlocks and the emergency stop stay in the PLC and the wiring, whatever is set here.`"><Switch :model-value="s.on" :disabled="!head" aria-label="Machines can be switched from this box" @update:model-value="settle('on', $event)" /></SettingsRow>
        <SettingsRow title="A second person approves" description="Whoever asked can’t be the one who approves."><FormControl class="w-56" type="select" :model-value="s.approval" :options="approvals" :disabled="!head" aria-label="A second person approves" @update:model-value="settle('approval', $event)" /></SettingsRow>
        <SettingsRow title="Give up when nothing confirms" description="A machine that got the command and does not show it by then reads No confirmation."><FormControl class="w-56" type="select" :model-value="String(s.timeout)" :options="['5', '10', '20', '30'].map((v) => ({ value: v, label: `${v} seconds` }))" :disabled="!head" aria-label="Give up when nothing confirms" @update:model-value="settle('timeout', Number($event))" /></SettingsRow>
        <SettingsRow title="All off goes the other way round" description="The last machine to start is the first to stop."><Switch :model-value="s.reverse" :disabled="!head" aria-label="All off goes the other way round" @update:model-value="settle('reverse', $event)" /></SettingsRow>
      </div>
    </section>

    <section>
      <h2 class="mb-2 text-lg-semibold text-ink-gray-8">Who may switch machines</h2>
      <RowsTable :columns="[{ key: 'title', label: 'Person', type: 'user', width: 1.2, phone: true }, { key: 'job', label: 'Position', width: 1.2 }, { key: 'user', label: 'Account on this box', width: 1.2 }]" :rows="people" end="3rem">
        <template #end="{ row }"><Switch :model-value="s.rights[row.user]" :disabled="!head" :aria-label="`${row.name} may switch machines`" @update:model-value="((s.rights[row.user] = $event), said())" /></template>
      </RowsTable>
    </section>

    <section v-for="g in groups" :key="g.code ?? 'all'">
      <h2 class="mb-2 text-lg-semibold text-ink-gray-8">{{ g.code ? `Start order, ${g.title}` : g.title }}</h2>
      <RowsTable :columns="columns" :rows="g.rows" :end="head ? '1.75rem' : null">
        <template #cell="{ column, row }">
          <TextInput v-if="column.key === 'wait'" type="number" :model-value="String(row.m.wait)" :disabled="!head" class="w-20" :aria-label="`Wait after ${row.code}`" @change="((row.m.wait = Math.max(0, Number($event.target.value))), said())" />
          <Switch v-else-if="column.key === 'allowed'" :model-value="row.m.allowed" :disabled="!head" :aria-label="`${row.code} may be switched`" @update:model-value="((row.m.allowed = $event), said())" />
          <span v-else-if="column.key === 'needs'" class="truncate text-base">{{ row.m.needs.join(', ') || 'Nothing' }}</span>
          <span v-else class="truncate text-base">{{ row[column.key] }}</span>
        </template>
        <template #end="{ row }"><Dropdown :options="menu(row.m)" align="end"><Button variant="ghost" icon="lucide-ellipsis" :label="`${row.code}, options`" /></Dropdown></template>
      </RowsTable>
    </section>

    <section v-if="own.length">
      <h2 class="mb-2 text-lg-semibold text-ink-gray-8">Left out of all on and off</h2>
      <RowsTable :columns="[{ key: 'title', label: 'Machine', width: 1.4, phone: true }, { key: 'code', label: 'Code', width: '6rem' }]" :rows="own" :end="head ? '8rem' : null">
        <template #end="{ row }"><Button label="Put it back in" @click="((row.m.inAll = true), said())" /></template>
      </RowsTable>
    </section>
  </EdgePage>
</template>
