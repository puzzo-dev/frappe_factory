<script setup>
import { Button, Combobox, Dropdown, FormControl, Switch, TabList, TabPanel, Tabs, TabTrigger } from 'frappe-ui'
import { computed, ref } from 'vue'
import SymbolDrawing from '@/components/custom/SymbolDrawing.vue'
import { states } from '@/hmi/looks'
import ConditionRow from './ConditionRow.vue'

// The picked item: what it is, where it stands and which tags move it. Every
// field is a key of the layout JSON (`Plant Floor Widget`).
const props = defineProps({ editor: { type: Object, required: true }, symbols: { type: Object, required: true } })
const tab = ref('tags')
const item = computed(() => props.editor.item)
const symbol = computed(() => props.symbols[item.value.symbol])
const change = (edit, field) => props.editor.change((l) => edit(l.items.find((i) => i.id === item.value.id)), field && `${item.value.id} ${field}`)
const set = (key, value) => change((i) => (value === '' || value == null || value === false ? delete i[key] : (i[key] = value)), key)
const number = (key, value) => Number.isFinite(+value) && value !== '' && change((i) => (i[key] = +value), key)
const tagOptions = computed(() => Object.entries(props.editor.tags).map(([value, t]) => ({ label: value, value, description: t.label })))
const symbolOptions = computed(() => Object.values(props.symbols).map((s) => ({ label: s.symbol_name, value: s.symbol_code })))

// Its id is the asset it stands for, and the lines hang on it.
const rename = (id) => {
  const old = item.value.id
  if (!id.trim() || props.editor.layout.items.some((i) => i.id === id)) return
  props.editor.change((l) => {
    const i = l.items.find((x) => x.id === old)
    Object.assign(i, { id, asset: id })
    for (const c of l.connections) for (const e of [c.from, c.to]) if (e.item === old) e.item = id
    for (const s of [...l.items, ...l.connections]) if (s.state?.follows) s.state.follows = s.state.follows.map((f) => (f === old ? id : f))
  })
  props.editor.pick({ item: id })
}

const stateNames = Object.entries(states).filter(([k]) => ['running', 'stopped', 'fault', 'blocked'].includes(k)).map(([value, s]) => ({ value, label: s.label }))
const word = (state) => symbol.value.states?.[state] ?? states[state].label
const rules = computed(() => item.value.state?.rules ?? [])
const addRule = (state) => change((i) => {
  if (!i.state?.rules) i.state = { rules: [], otherwise: 'stopped' }
  i.state.rules.push({ state, when: [{ tag: '', op: '=', value: true }] })
})
const dropRule = (n) => change((i) => {
  i.state.rules.splice(n, 1)
  if (!i.state.rules.length) delete i.state
})
const follow = (list) => change((i) => (list.length ? (i.state = { follows: list }) : delete i.state))
const others = computed(() => props.editor.layout.items.filter((i) => i.id !== item.value.id).map((i) => ({ label: i.id, value: i.id })))
const hasState = computed(() => symbol.value.bindings.some((b) => b.property === 'State'))
const hasLevel = computed(() => symbol.value.bindings.some((b) => b.property === 'Level'))
const figures = computed(() => item.value.figures ?? [])
const setLevel = (tag) => change((i) => (tag ? (i.level = { ...i.level, tag }) : delete i.level))
const contents = ['water', 'quarantine', 'solid', 'oil', 'diesel'].map((value) => ({ value, label: { water: 'Water', quarantine: 'Held water', solid: 'Grain or feed', oil: 'Oil', diesel: 'Diesel' }[value] }))
</script>

<template>
  <div class="flex items-center gap-3 p-4">
    <span class="flex size-12 shrink-0 items-center justify-center rounded-6 bg-surface-gray-1 p-1"><SymbolDrawing :symbol="symbol" class="size-full" /></span>
    <div class="min-w-0 flex-1">
      <h2 class="truncate text-lg-semibold text-ink-gray-9">{{ item.id }}</h2>
      <p class="truncate text-base text-ink-gray-5">{{ symbol.symbol_name }}</p>
    </div>
    <Button variant="ghost" icon="lucide-copy" label="Duplicate" @click="editor.duplicate()" />
    <Button variant="ghost" icon="lucide-trash-2" label="Remove" @click="editor.remove()" />
  </div>
  <Tabs v-model="tab">
    <TabList class="px-4"><TabTrigger value="tags" label="Tags" /><TabTrigger value="place" label="Look" /></TabList>
    <TabPanel value="tags" class="space-y-6 p-4">
      <section v-if="hasState || item.state" class="space-y-2">
        <div class="flex h-7 items-center justify-between">
          <h3 class="text-base-medium text-ink-gray-8">State</h3>
          <Dropdown v-if="!item.state?.follows" align="end" :options="stateNames.map((s) => ({ label: `${word(s.value)} when…`, onClick: () => addRule(s.value) }))">
            <Button variant="ghost" label="Add rule" icon-left="lucide-plus" />
          </Dropdown>
        </div>
        <p v-if="!item.state" class="text-p-sm text-ink-gray-5">No tag sets its state. Add a rule, or let it follow another item.</p>
        <div v-for="(rule, n) in rules" :key="n" class="space-y-2 rounded-4 border border-outline-gray-1 p-2.5">
          <div class="flex items-center gap-2">
            <FormControl type="select" class="w-28" :model-value="rule.state" :options="stateNames.map((s) => ({ ...s, label: word(s.value) }))" aria-label="State" @update:model-value="change((i) => (i.state.rules[n].state = $event))" />
            <span class="flex-1 text-base text-ink-gray-5">when</span>
            <Button variant="ghost" icon="lucide-trash-2" label="Remove rule" @click="dropRule(n)" />
          </div>
          <ConditionRow
            v-for="(w, k) in rule.when"
            :key="k"
            :condition="w"
            :tags="editor.tags"
            @change="change((i) => Object.assign(i.state.rules[n].when[k], $event), `rule ${n} ${k}`)"
            @remove="rule.when.length > 1 ? change((i) => i.state.rules[n].when.splice(k, 1)) : dropRule(n)"
          />
        </div>
        <FormControl
          v-if="rules.length"
          type="select"
          label="Otherwise"
          :model-value="item.state.otherwise"
          :options="stateNames.map((s) => ({ ...s, label: word(s.value) }))"
          @update:model-value="change((i) => (i.state.otherwise = $event))"
        />
        <FormControl v-else type="multiselect" label="Follows" :model-value="item.state?.follows ?? []" :options="others" placeholder="Select items" description="Runs while all of these run." @update:model-value="follow" />
      </section>

      <section v-if="hasLevel" class="space-y-3">
        <h3 class="text-base-medium text-ink-gray-8">Level</h3>
        <Combobox label="Tag" :model-value="item.level?.tag ?? null" :options="tagOptions" placeholder="Select a tag" class="w-full" @update:model-value="setLevel" />
        <FormControl type="select" label="Holds" :model-value="item.contents ?? 'solid'" :options="contents" @update:model-value="set('contents', $event)" />
      </section>

      <section class="space-y-2">
        <div class="flex h-7 items-center justify-between">
          <h3 class="text-base-medium text-ink-gray-8">Values shown</h3>
          <Button variant="ghost" label="Add value" icon-left="lucide-plus" @click="change((i) => (i.figures = [...(i.figures ?? []), { tag: '' }]))" />
        </div>
        <p v-if="!figures.length" class="text-p-sm text-ink-gray-5">None. Unit, decimals and limits come from the tag.</p>
        <div v-for="(f, n) in figures" :key="n" class="flex items-center gap-1.5">
          <Combobox v-if="f.tag != null" :model-value="f.tag || null" :options="tagOptions" placeholder="Select a tag" aria-label="Tag" class="w-full" @update:model-value="change((i) => (i.figures[n].tag = $event ?? ''))" />
          <p v-else-if="f.show_state" class="flex h-7 w-full items-center text-base text-ink-gray-7">Its state in words</p>
          <FormControl v-else :model-value="f.text" aria-label="Text" @update:model-value="change((i) => (i.figures[n].text = $event), `figure ${n}`)" />
          <Button variant="ghost" icon="lucide-x" label="Remove" @click="change((i) => (i.figures.splice(n, 1), i.figures.length || delete i.figures))" />
        </div>
      </section>
    </TabPanel>

    <TabPanel value="place" class="space-y-4 p-4">
      <FormControl label="Asset" :model-value="item.id" @change="rename($event.target.value)" />
      <Combobox label="Symbol" :model-value="item.symbol" :options="symbolOptions" class="w-full" @update:model-value="$event && change((i) => Object.assign(i, { symbol: $event, symbol_version: symbols[$event].version }))" />
      <div class="grid grid-cols-2 gap-3">
        <FormControl label="Label" :model-value="item.label?.text ?? ''" @update:model-value="change((i) => ($event ? (i.label = { at: 'bottom', ...i.label, text: $event }) : delete i.label), 'label')" />
        <FormControl type="select" label="Label place" :model-value="item.label?.at ?? 'bottom'" :options="['bottom', 'top', 'left', 'right'].map((v) => ({ value: v, label: { bottom: 'Below', top: 'Above', left: 'Left', right: 'Right' }[v] }))" @update:model-value="change((i) => (i.label = { text: '', ...i.label, at: $event }))" />
        <FormControl type="number" label="X" :model-value="item.x" @update:model-value="number('x', $event)" />
        <FormControl type="number" label="Y" :model-value="item.y" @update:model-value="number('y', $event)" />
        <FormControl type="number" label="Width" :model-value="item.w" @update:model-value="number('w', $event)" />
        <FormControl type="number" label="Height" :model-value="item.h" @update:model-value="number('h', $event)" />
      </div>
      <FormControl type="select" label="Rotation" :model-value="String(item.rotation ?? 0)" :options="['0', '90', '180', '270'].map((v) => ({ value: v, label: `${v}°` }))" @update:model-value="set('rotation', +$event || null)" />
      <Switch label="Mirror left to right" :model-value="!!item.flip" @update:model-value="set('flip', $event)" />
    </TabPanel>
  </Tabs>
</template>
