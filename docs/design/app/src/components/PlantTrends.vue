<script setup>
import { Badge, Button, Dialog, Dropdown, MultiSelect, ScrollArea, Switch, TabButtons, TextInput, toast } from 'frappe-ui'
import { AreaChart, ChartCard, NumberCard } from 'frappe-ui/charts'
import { computed, ref, watch } from 'vue'
import EmptyState from '@/components/EmptyState.vue'
import PinnedTagsDialog from '@/components/PinnedTagsDialog.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { isPhone } from '@/composables/screen'
import { pinCards, pinsOf } from '@/data/pins'
import { ranges, savedTrends, trendEvents, trendSeries, trendTags } from '@/data/trends'
import { exportCsv } from '@/utils/exportCsv'
import { number } from '@/utils/format'
import { user } from '@/stores/session'

// The Trends tab of a plant's live page. The pinned tags as cards, and under them any
// tags of the plant over the same time, one chart a tag so that each keeps its own
// unit and limits. It opens with the pinned ones.
const props = defineProps({ plant: { type: String, required: true }, now: { type: Object, required: true }, tag: { type: String, default: null } })
const all = computed(() => trendTags(props.plant))
const saved = ref([])
const charted = (keys) => keys.filter((k) => all.value.some((t) => t.name === k))
const picked = ref([])
const pins = computed(() => pinsOf(props.plant))
watch(() => props.plant, (p) => (saved.value = [...(savedTrends[p] ?? [])]), { immediate: true })
watch([pins, () => props.tag], () => (picked.value = props.tag ? charted([props.tag]) : charted(pins.value)), { immediate: true })
const cards = computed(() => pinCards(props.plant, props.now.values, props.now.live))
const editing = ref(false)
const range = ref('8h')
const events = ref(true)
const ink = { red: 'var(--ink-red-7)', gray: 'var(--ink-gray-5)' }

const charts = computed(() => picked.value.map((name) => all.value.find((t) => t.name === name)).filter(Boolean).map((tag) => {
  const data = trendSeries(props.plant, tag.name, range.value)
  const limit = (value, label, color, dashed) => (value == null ? [] : [{ value, label: `${label} ${value}`, color, dashed, labelPlacement: 'start-top' }])
  return {
    tag, data,
    lines: [
      ...limit(tag.hi_hi, 'Trip', ink.red), ...limit(tag.lo_lo, 'Trip', ink.red), ...limit(tag.hi, 'Alert', 'var(--ink-amber-7)', true), ...limit(tag.lo, 'Alert', 'var(--ink-amber-7)', true),
      ...(events.value ? trendEvents(props.plant, range.value).map((e) => ({ axis: 'x', value: nearest(data, e.at), label: e.label, color: ink[e.color], dashed: true, labelPlacement: 'end-top' })) : []),
    ],
  }
}))
const nearest = (data, at) => data.reduce((a, b) => (Math.abs(Date.parse(b.time) - Date.parse(at)) < Math.abs(Date.parse(a.time) - Date.parse(at)) ? b : a)).time
const rows = computed(() => charts.value.map(({ tag, data }) => {
  const v = data.map((d) => d.value)
  const show = (n) => number(+n.toFixed(tag.decimals + 1))
  return { name: tag.name, title: tag.label, unit: tag.unit, now: show(v.at(-1)), min: show(Math.min(...v)), average: show(v.reduce((a, b) => a + b, 0) / v.length), max: show(Math.max(...v)) }
}))
const columns = [
  { key: 'title', label: 'Tag', width: 1.6 },
  { key: 'name', label: 'Key', width: 1 },
  { key: 'unit', label: 'Unit', width: '5rem' },
  ...[['now', 'Now', true], ['min', 'Lowest'], ['average', 'Average'], ['max', 'Highest', true]].map(([key, label, phone]) => ({ key, label, phone, align: 'right', width: '5.5rem' })),
]
const naming = ref(false)
const title = ref('')
const save = ({ close }) => {
  saved.value = [...saved.value, { label: title.value.trim(), tags: [...picked.value] }]
  toast.success(`${title.value.trim()} saved`)
  title.value = ''
  close()
}
const sets = computed(() => [...(pins.value.length ? [{ label: 'Pinned tags', tags: charted(pins.value) }] : []), ...saved.value])
const open = computed(() => sets.value.find((s) => s.tags.join() === picked.value.join())?.label)
// One row a moment, one column a tag, with the unit in the heading.
const download = () => exportCsv(`trends-${props.plant}-${range.value}.csv`, [
  ['Time', ...charts.value.map(({ tag }) => `${tag.label}, ${tag.unit}`)],
  ...(charts.value[0]?.data ?? []).map((d, i) => [d.time, ...charts.value.map((c) => c.data[i]?.value ?? '')]),
])
</script>

<template>
  <component :is="isPhone ? 'div' : ScrollArea" class="min-h-0 flex-1">
    <div class="space-y-6 px-3 pb-10 pt-4 sm:px-5">
      <section>
        <div class="flex h-7 items-center justify-between">
          <h2 class="text-lg-semibold text-ink-gray-8">Pinned tags</h2>
          <Button v-if="user.edits" variant="ghost" label="Edit" @click="editing = true" />
        </div>
        <div v-if="cards.length" class="mt-3 grid grid-cols-2 gap-4 md:grid-cols-3 2xl:grid-cols-6">
          <NumberCard v-for="{ key, card, mark } in cards" :key="key" v-bind="card">
            <template v-if="mark" #actions><Badge :theme="mark.theme" :label="mark.label" /></template>
          </NumberCard>
        </div>
        <p v-else class="mt-2 text-p-base text-ink-gray-5">Nothing is pinned. Pin a tag on the Tags tab to see it here.</p>
      </section>
      <h2 class="!-mb-3 flex h-7 items-center text-lg-semibold text-ink-gray-8">Trends</h2>
      <div class="flex flex-wrap items-center gap-2">
        <TabButtons v-model="range" :options="ranges" :fluid="isPhone" :class="isPhone && 'w-full'" />
        <MultiSelect v-model="picked" :options="all.map((t) => ({ label: t.label, value: t.name, description: t.name }))" placeholder="Select tags" aria-label="Tags" :class="isPhone ? 'w-full' : 'w-64'" />
        <Dropdown v-if="sets.length" :options="sets.map((s) => ({ label: s.label, onClick: () => (picked = [...s.tags]) }))">
          <Button :label="open ?? 'Saved sets'" icon-right="lucide-chevron-down" />
        </Dropdown>
        <div class="ms-auto flex flex-wrap items-center gap-3">
          <Switch v-model="events" label="Show events" />
          <Button icon="lucide-bookmark" label="Save this set" :disabled="!picked.length || !!open" @click="naming = true" />
          <Button icon="lucide-download" label="Export CSV" :disabled="!picked.length" @click="download" />
        </div>
      </div>
      <EmptyState v-if="!charts.length" icon="lucide-chart-line" title="Select a tag to see its trend" text="Up to eight fit on one page." />
      <div v-else class="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <ChartCard v-for="c in charts" :key="c.tag.name" class="h-64">
        <AreaChart :title="c.tag.label" :subtitle="`${c.tag.name}, ${c.tag.unit}`" :data="c.data" x="time" y="value" :x-axis="{ type: 'time', timeGrain: ['7d', '30d'].includes(range) ? 'day' : 'minute' }" :series-config="{ value: { label: c.tag.label } }" :reference-lines="c.lines" />
      </ChartCard>
      </div>
      <section v-if="rows.length">
        <h2 class="mb-2 flex h-7 items-center text-lg-semibold text-ink-gray-8">Over this time</h2>
        <RowsTable :columns="columns" :rows="rows" :route="user.edits ? (r) => ({ name: 'Tag', params: { plant, tag: r.name } }) : null" />
      </section>
    </div>
  </component>
  <Dialog v-model:open="naming" title="Save this set" :actions="[{ label: 'Save', variant: 'solid', disabled: !title.trim(), onClick: save }]">
    <TextInput v-model="title" label="Name" placeholder="Lead and polishing" description="It keeps the tags. The time stays as you pick it." />
  </Dialog>
  <PinnedTagsDialog v-model:open="editing" :plant="plant" />
</template>
