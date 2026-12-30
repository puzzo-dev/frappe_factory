<script setup>
import { Alert, Badge, Button, Dialog, FormControl, Progress, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import EdgePage from '@/components/Edge/EdgePage.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { belowXl, isPhone } from '@/composables/screen'
import { control } from '@/data/edge'

// Every machine with an on and off: one at a time, a product line, or all of them.
// This is the only place that switches a machine. Frappe Factory and the kiosks
// show what runs and have no such button.
const plant = computed(() => control.current())
const may = computed(() => control.maySwitch(plant.value))
const busy = computed(() => !!plant.value.run && !plant.value.run.over)
const run = computed(() => plant.value.run)

const groups = computed(() => {
  const p = plant.value
  const lines = p.lines.length ? p.lines : [{ code: null, title: 'In the order they start' }]
  return [
    ...lines.map((l) => ({ ...l, group: true, machines: p.machines.filter((m) => m.inAll && (!l.code || m.line === l.code)) })),
    { code: 'own', title: 'Not part of all on and off', machines: p.machines.filter((m) => !m.inAll) },
  ].filter((g) => g.machines.length)
})
const count = (list) => `${list.filter((m) => m.on).length} of ${list.length} on`
const rowsOf = (list) => list.map((m) => ({ name: m.code, code: m.code, title: m.title, state: control.stateOf(m), at: m.at, note: m.failed || m.said || m.why, m }))
const columns = computed(() => [
  { key: 'title', label: 'Machine', width: 1.3 },
  { key: 'code', label: 'Code', width: '5rem' },
  { key: 'state', label: 'Status', type: 'badge', theme: control.themes, width: isPhone.value ? '6.5rem' : '8rem', phone: true },
  { key: 'at', label: 'Since', width: '4rem' },
  { key: 'note', label: 'What to know', width: 2.6 },
])
// A machine that doesn't confirm can be asked again, either way.
const wants = (m) => (m.failed ? true : !m.on)

// ---- Asking. Each command is confirmed first, with what it reaches and why.
// { on, code, line, title }. It stays while the dialog fades out.
const asked = ref(null)
const asking = ref(false)
const plan = ref(null)
const reason = ref('')
const other = ref('')
const reasons = ['Start of shift', 'End of shift', 'Cleaning', 'Maintenance', 'A fault', 'Test after repair', 'Other']
const ask = (what) => {
  reason.value = ''
  other.value = ''
  asked.value = what
  plan.value = what.code ? null : control.planOf(plant.value, what.on, what.line)
  asking.value = true
}
const verb = computed(() => (asked.value?.on ? 'Turn on' : 'Turn off'))
const title = computed(() => {
  if (!asked.value) return ''
  if (asked.value.code) return `${verb.value} ${asked.value.code}, ${asked.value.title.toLowerCase()}?`
  return plan.value.go.length ? `${verb.value} ${plan.value.go.length} ${plan.value.go.length === 1 ? 'machine' : 'machines'}${asked.value.line ? ` of ${asked.value.title}` : ''}?` : `Nothing to turn ${asked.value.on ? 'on' : 'off'}`
})
const said = computed(() => (reason.value === 'Other' ? other.value.trim() : reason.value))
const second = computed(() => plant.value.settings.approval === 'every' || (plant.value.settings.approval === 'group' && !asked.value?.code))
const send = ({ close }) => {
  const c = control.request(plant.value, { ...asked.value, reason: said.value })
  close()
  if (c.result === 'Waiting for approval') toast.info(`${c.name} waits for a second person`, { description: 'Anyone else with the right can approve it under Commands.' })
}
const actions = computed(() => (plan.value && !plan.value.go.length ? [] : [{ label: second.value ? 'Ask for approval' : verb.value, variant: 'solid', theme: asked.value?.on ? undefined : 'red', disabled: !said.value, onClick: send }]))
</script>

<template>
  <EdgePage title="Machines">
    <template v-if="may" #actions>
      <Button label="Turn all off" icon-left="lucide-power-off" :disabled="busy" @click="ask({ on: false })" />
      <Button variant="solid" label="Turn all on" icon-left="lucide-power" :disabled="busy" @click="ask({ on: true })" />
    </template>

    <Alert v-if="!plant.settings.on" theme="gray" title="Switching machines is off on this box" description="A plant head turns it on under Control settings." :dismissible="false" />
    <Alert v-else-if="!may" theme="gray" :title="`${control.me.value.name} can see the machines and not switch them`" description="A plant head gives the right under Control settings." :dismissible="false" />

    <section v-if="run" aria-live="polite">
      <div class="flex items-center justify-between gap-3">
        <h2 class="text-lg-semibold text-ink-gray-8">{{ run.title }}: {{ run.over ? (run.halted ? 'halted' : 'finished') : run.now }}</h2>
        <Button v-if="!run.over" theme="red" :label="run.halted ? 'Halting' : 'Halt'" icon-left="lucide-octagon-x" :disabled="run.halted" @click="control.halt(plant)" />
        <Button v-else label="Close" @click="plant.run = null" />
      </div>
      <p class="mt-1.5 text-p-base text-ink-gray-6">{{ run.done.length }} of {{ run.total }} {{ run.on ? 'on' : 'off' }}{{ run.halted && !run.over ? '. No other machine is asked' : '' }}</p>
      <Progress class="mt-3" :value="run.total ? (run.at / run.total) * 100 : 100" size="md" aria-label="Machines asked" />
      <template v-if="run.left.length && run.over">
        <h3 class="mb-1 mt-5 text-base-medium text-ink-gray-8">Not changed</h3>
        <dl class="divide-y divide-outline-gray-1">
          <div v-for="m in run.left" :key="m.code" class="flex gap-4 py-2 text-p-base">
            <dt class="w-14 shrink-0 text-ink-gray-8">{{ m.code }}</dt>
            <dd class="min-w-0 text-ink-gray-6">{{ m.why }}</dd>
          </div>
        </dl>
      </template>
    </section>

    <section v-for="g in groups" :key="g.code ?? 'all'">
      <div class="mb-2 flex min-h-7 flex-wrap items-center gap-2">
        <h2 class="text-lg-semibold text-ink-gray-8">{{ g.title }}</h2>
        <span class="text-base text-ink-gray-5">{{ count(g.machines) }}</span>
        <span class="flex-1" />
        <template v-if="g.group && g.code && may">
          <Button label="Turn line off" :aria-label="`Turn ${g.title} off`" :disabled="busy" @click="ask({ on: false, line: g.code, title: g.title })" />
          <Button label="Turn line on" :aria-label="`Turn ${g.title} on`" :disabled="busy" @click="ask({ on: true, line: g.code, title: g.title })" />
        </template>
      </div>
      <RowsTable :columns="columns" :rows="rowsOf(g.machines)" :height="isPhone && rowsOf(g.machines).some((r) => r.note) ? 76 : belowXl ? 56 : 44" :end="may ? '5.5rem' : null">
        <template #cell="{ column, row }">
          <Badge v-if="column.key === 'state'" :theme="control.themes[row.state]" :label="row.state" />
          <div v-else-if="column.key === 'title'" class="min-w-0">
            <div class="truncate text-base">{{ isPhone ? row.code : row.title }}</div>
            <div v-if="isPhone || (belowXl && row.note)" class="mt-1 text-sm text-ink-gray-5" :class="isPhone ? 'line-clamp-2' : 'truncate'">{{ row.note || row.title }}</div>
          </div>
          <span v-else class="truncate text-base" :title="row[column.key]">{{ row[column.key] }}</span>
        </template>
        <template #end="{ row }">
          <Button
            :label="row.m.pending ? '' : wants(row.m) ? 'Turn on' : 'Turn off'"
            :aria-label="`${wants(row.m) ? 'Turn on' : 'Turn off'} ${row.code}`"
            :loading="!!row.m.pending"
            :disabled="busy || !!control.blocked(row.m, wants(row.m))"
            :tooltip="control.blocked(row.m, wants(row.m)) || undefined"
            @click="ask({ on: wants(row.m), code: row.code, title: row.title })"
          />
        </template>
      </RowsTable>
    </section>
  </EdgePage>

  <Dialog v-model:open="asking" :title="title" size="lg" :actions="actions">
    <div v-if="asked" class="space-y-5">
      <p v-if="plan?.go.length" class="text-p-base text-ink-gray-7">One after the other, in the plant’s own order: {{ plan.go.map((m) => m.code).join(', ') }}. You can halt it at any time.</p>
      <p v-else-if="asked.code" class="text-p-base text-ink-gray-7">The PLC may refuse. It shows as {{ asked.on ? 'on' : 'off' }} once its own running signal says so.</p>
      <div v-if="plan?.out.length">
        <h3 class="mb-1 text-base-medium text-ink-gray-8">Left out</h3>
        <dl class="divide-y divide-outline-gray-1">
          <div v-for="m in plan.out" :key="m.code" class="flex gap-4 py-2 text-p-base">
            <dt class="w-14 shrink-0 text-ink-gray-8">{{ m.code }}</dt>
            <dd class="min-w-0 text-ink-gray-6">{{ m.why }}</dd>
          </div>
        </dl>
      </div>
      <template v-if="!plan || plan.go.length">
        <FormControl v-model="reason" type="select" label="Reason" :options="reasons.map((r) => ({ label: r, value: r }))" placeholder="Select a reason" required />
        <FormControl v-if="reason === 'Other'" v-model="other" type="text" label="Which reason" required />
        <p class="text-p-sm text-ink-gray-6">{{ asked.on ? 'See that nobody works on or near the machines first.' : 'In an emergency press the stop at the machine. This one is an ordinary stop.' }} It is recorded with your name.</p>
      </template>
    </div>
  </Dialog>
</template>
