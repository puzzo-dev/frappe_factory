<script setup>
import { Button, Combobox, Dropdown, FormControl } from 'frappe-ui'
import { computed } from 'vue'
import DeviceIcon from './DeviceIcon.vue'
import ConditionRow from '@/components/LayoutEditor/ConditionRow.vue'
import { symbols } from '@/data/hmi'
import { states } from '@/hmi/looks'

// How a device looks on every layout: its icon, which of its tags give the state
// and the level, and the values beside it. These are the keys of `Device.shows`.
const props = defineProps({ device: { type: Object, required: true }, tags: { type: Object, required: true }, others: { type: Array, required: true } })
const emit = defineEmits(['change'])
const symbol = computed(() => symbols[props.device.symbol])
const shows = computed(() => props.device.shows)
// Its own tags come first; a rule may read another device's.
const own = computed(() => Object.fromEntries(Object.entries(props.tags).sort(([, a], [, b]) => (b.device === props.device.device_code) - (a.device === props.device.device_code))))
const tagOptions = computed(() => Object.entries(own.value).map(([value, t]) => ({ label: value, value, description: t.label })))
const change = (edit) => {
  const next = JSON.parse(JSON.stringify(props.device))
  edit(next.shows, next)
  emit('change', next)
}
const icon = (code) => code && change((s, d) => Object.assign(d, { symbol: code, symbol_version: symbols[code].version }))

const stateNames = Object.entries(states).filter(([k]) => ['running', 'stopped', 'fault', 'blocked'].includes(k)).map(([value, s]) => ({ value, label: s.label }))
const word = (state) => symbol.value?.states?.[state] ?? states[state].label
const rules = computed(() => shows.value.state?.rules ?? [])
const addRule = (state) => change((s) => {
  if (!s.state?.rules) s.state = { rules: [], otherwise: 'stopped' }
  s.state.rules.push({ state, when: [{ tag: '', op: '=', value: true }] })
})
const dropRule = (n) => change((s) => {
  s.state.rules.splice(n, 1)
  if (!s.state.rules.length) delete s.state
})
const follow = (list) => change((s) => (list.length ? (s.state = { follows: list }) : delete s.state))
const has = (property) => symbol.value?.bindings.some((b) => b.property === property)
const figures = computed(() => shows.value.figures ?? [])
const fills = [{ value: 'liquid', label: 'Liquid' }, { value: 'held', label: 'Held liquid' }, { value: 'solid', label: 'Solids' }]
</script>

<template>
  <div class="space-y-6">
    <DeviceIcon :model-value="device.symbol" @update:model-value="icon" />
    <FormControl label="Short name on drawings" :model-value="device.label ?? ''" :placeholder="device.device_code" description="Its code when empty." @update:model-value="change((s, d) => ($event ? (d.label = $event) : delete d.label))" />

    <section v-if="has('State') || shows.state" class="space-y-2">
      <div class="flex h-7 items-center justify-between">
        <h3 class="text-base-medium text-ink-gray-8">State</h3>
        <Dropdown v-if="!shows.state?.follows" align="end" :options="stateNames.map((s) => ({ label: `${word(s.value)} when…`, onClick: () => addRule(s.value) }))">
          <Button variant="ghost" label="Add rule" icon-left="lucide-plus" />
        </Dropdown>
      </div>
      <p v-if="!shows.state" class="text-p-sm text-ink-gray-5">No tag sets its state. Add a rule, or let it follow another device.</p>
      <div v-for="(rule, n) in rules" :key="n" class="space-y-2 rounded-4 border border-outline-gray-1 p-2.5">
        <div class="flex items-center gap-2">
          <FormControl type="select" class="w-28" :model-value="rule.state" :options="stateNames.map((s) => ({ ...s, label: word(s.value) }))" aria-label="State" @update:model-value="change((s) => (s.state.rules[n].state = $event))" />
          <span class="flex-1 text-base text-ink-gray-5">when</span>
          <Button variant="ghost" icon="lucide-trash-2" label="Remove rule" @click="dropRule(n)" />
        </div>
        <ConditionRow
          v-for="(w, k) in rule.when"
          :key="k"
          :condition="w"
          :tags="own"
          @change="change((s) => Object.assign(s.state.rules[n].when[k], $event))"
          @remove="rule.when.length > 1 ? change((s) => s.state.rules[n].when.splice(k, 1)) : dropRule(n)"
        />
      </div>
      <FormControl v-if="rules.length" type="select" label="Otherwise" :model-value="shows.state.otherwise" :options="stateNames.map((s) => ({ ...s, label: word(s.value) }))" @update:model-value="change((s) => (s.state.otherwise = $event))" />
      <FormControl v-else type="multiselect" label="Follows" :model-value="shows.state?.follows ?? []" :options="others" placeholder="Select devices" description="Runs while all of these run." @update:model-value="follow" />
    </section>

    <section v-if="has('Level')" class="space-y-3">
      <h3 class="text-base-medium text-ink-gray-8">Level</h3>
      <Combobox label="Tag" :model-value="shows.level?.tag ?? null" :options="tagOptions" placeholder="Select a tag" class="w-full" @update:model-value="change((s) => ($event ? (s.level = { ...s.level, tag: $event }) : delete s.level))" />
      <FormControl type="select" label="Filled with" :model-value="shows.contents ?? 'solid'" :options="fills" @update:model-value="change((s) => (s.contents = $event))" />
    </section>

    <section class="space-y-2">
      <div class="flex h-7 items-center justify-between">
        <h3 class="text-base-medium text-ink-gray-8">Values shown</h3>
        <Button variant="ghost" label="Add value" icon-left="lucide-plus" @click="change((s) => (s.figures = [...(s.figures ?? []), { tag: '' }]))" />
      </div>
      <p v-if="!figures.length" class="text-p-sm text-ink-gray-5">None. Unit, decimals and limits come from the tag.</p>
      <div v-for="(f, n) in figures" :key="n" class="flex items-center gap-1.5">
        <Combobox v-if="f.tag != null" :model-value="f.tag || null" :options="tagOptions" placeholder="Select a tag" aria-label="Tag" class="w-full" @update:model-value="change((s) => (s.figures[n].tag = $event ?? ''))" />
        <p v-else-if="f.show_state" class="flex h-7 w-full items-center text-base text-ink-gray-7">Its state in words</p>
        <FormControl v-else class="w-full" :model-value="f.text" aria-label="Text" @update:model-value="change((s) => (s.figures[n].text = $event))" />
        <Button variant="ghost" icon="lucide-x" label="Remove" @click="change((s) => (s.figures.splice(n, 1), s.figures.length || delete s.figures))" />
      </div>
    </section>
  </div>
</template>
