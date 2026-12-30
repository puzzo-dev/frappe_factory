<script setup>
import { Button, FormControl, Switch } from 'frappe-ui'
import { computed } from 'vue'
import SymbolDrawing from '@/components/custom/SymbolDrawing.vue'
import { flows, kinds } from '@/hmi/looks'
import ConditionRow from './ConditionRow.vue'

// The picked connection. It takes its state from the items it follows, so it
// needs no tag of its own: it runs, is off, is blocked or has no data.
const props = defineProps({ editor: { type: Object, required: true }, symbols: { type: Object, required: true }, shown: { type: Object, default: null } })
const line = computed(() => props.editor.connection)
const change = (edit, field) => props.editor.change((l) => edit(l.connections.find((c) => c.id === line.value.id)), field && `${line.value.id} ${field}`)
const items = computed(() => props.editor.layout.items.map((i) => ({ label: i.id, value: i.id })))
const portsOf = (id) => {
  const item = props.editor.layout.items.find((i) => i.id === id)
  return (props.symbols[item?.symbol]?.ports ?? []).map((p) => ({ label: p.port_id, value: p.port_id }))
}
const join = (end, item) => change((c) => (c[end] = { item, port: portsOf(item).find((p) => p.value === (end === 'from' ? 'out' : 'in'))?.value ?? portsOf(item)[0]?.value }))
const state = (patch) => change((c) => {
  const next = { ...c.state, ...patch }
  for (const k of Object.keys(next)) if (!next[k] || next[k].length === 0) delete next[k]
  Object.keys(next).length ? (c.state = next) : delete c.state
})
const now = computed(() => props.shown?.connections.find((c) => c.id === line.value.id)?.flow)
</script>

<template>
  <div class="flex items-center gap-3 p-4">
    <span class="flex size-12 shrink-0 items-center justify-center rounded-6 bg-surface-gray-1 p-1"><SymbolDrawing :kind="line.kind" class="size-full" /></span>
    <div class="min-w-0 flex-1">
      <h2 class="truncate text-lg-semibold text-ink-gray-9">{{ kinds[line.kind].label }}</h2>
      <p class="truncate text-base text-ink-gray-5">{{ line.from.item ?? 'Loose end' }} to {{ line.to.item ?? 'loose end' }}</p>
    </div>
    <Button variant="ghost" icon="lucide-trash-2" label="Remove" @click="editor.remove()" />
  </div>
  <div class="space-y-6 border-t border-outline-gray-1 p-4">
    <section class="space-y-3">
      <FormControl type="select" label="Kind" :model-value="line.kind" :options="Object.entries(kinds).map(([value, k]) => ({ value, label: k.label }))" :description="kinds[line.kind].carries" @update:model-value="change((c) => (c.kind = $event))" />
      <div v-for="end in ['from', 'to']" :key="end" class="grid grid-cols-[minmax(0,1fr)_6.5rem] gap-2">
        <FormControl type="combobox" :label="end === 'from' ? 'From' : 'To'" :model-value="line[end].item ?? null" :options="items" placeholder="Not joined" @update:model-value="$event && join(end, $event)" />
        <FormControl type="select" label="Port" :model-value="line[end].port ?? ''" :options="portsOf(line[end].item)" :disabled="!line[end].item" @update:model-value="change((c) => (c[end].port = $event))" />
      </div>
      <FormControl label="Carries" :model-value="line.carries ?? ''" placeholder="Permeate" @update:model-value="change((c) => ($event ? (c.carries = $event) : delete c.carries), 'carries')" />
      <Switch label="Return line" description="Goes back up the process, like a recycle." :model-value="!!line.is_return" @update:model-value="change((c) => ($event ? (c.is_return = true) : delete c.is_return))" />
    </section>
    <section class="space-y-3">
      <h3 class="text-base-medium text-ink-gray-8">When it runs</h3>
      <FormControl type="multiselect" label="Follows" :model-value="line.state?.follows ?? (line.from.item ? [line.from.item] : [])" :options="items" description="Running while all of these run, off when one stops." @update:model-value="state({ follows: $event })" />
      <ConditionRow v-for="(w, k) in line.state?.when ?? []" :key="k" :condition="w" :tags="editor.tags" @change="change((c) => Object.assign(c.state.when[k], $event), `when ${k}`)" @remove="state({ when: line.state.when.filter((x, i) => i !== k) })" />
      <Button label="Add a tag" icon-left="lucide-plus" @click="state({ when: [...(line.state?.when ?? []), { tag: '', op: '=', value: true }] })" />
      <FormControl type="combobox" label="Blocked by" :model-value="line.state?.blocked_by ?? null" :options="items" placeholder="Nothing" description="Shows as blocked while this item is in fault." @update:model-value="state({ blocked_by: $event })" />
    </section>
    <section>
      <h3 class="text-base-medium text-ink-gray-8">States</h3>
      <div class="mt-2 grid grid-cols-2 gap-2">
        <div v-for="(look, key) in flows" :key="key" class="flex items-center gap-2 rounded-4 border px-2 py-1 text-base text-ink-gray-7" :class="now === key ? 'border-outline-gray-4' : 'border-outline-gray-1'">
          <SymbolDrawing :kind="line.kind" :state="key" class="size-8" />{{ look.label }}
        </div>
      </div>
    </section>
  </div>
</template>
