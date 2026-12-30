<script setup>
import { Alert, Badge, Button, Dropdown, Progress, Skeleton, TabButtons, toast } from 'frappe-ui'
import { AreaChart, BarChart, ChartCard, NumberCard } from 'frappe-ui/charts'
import { List, ListCell, ListRow } from 'frappe-ui/list'
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import PageWithPanel from '@/components/Layouts/PageWithPanel.vue'
import PinnedTagsDialog from '@/components/PinnedTagsDialog.vue'
import PlantDrawing from '@/components/custom/PlantDrawing.vue'
import { isPhone } from '@/composables/screen'
import { priorityTheme, useAlarms } from '@/data/alarms'
import { publishedLayout, symbols, tagsOfPlant, valuesOf } from '@/data/hmi'
import { usePlantPage } from '@/data/plantPage'
import { plantById, statusTheme } from '@/data/plants'
import { hasLines, linesOf, servesLine } from '@/data/productLines'
import { user } from '@/stores/session'

const props = defineProps({ plant: { type: String, required: true } })
const router = useRouter()
const info = computed(() => plantById[props.plant])
const page = usePlantPage(props.plant)
const alarms = useAlarms(props.plant)
// A plant with several product lines shows one at a time, and ?line= says which. A
// plant with one never asks.
const route = useRoute()
const line = computed({ get: () => route.query.line ?? linesOf(props.plant)[0]?.code, set: (code) => router.replace({ query: { ...route.query, line: code } }) })
const now = computed(() => page.data && { ...page.data, ...page.data.lines?.[line.value] })
const layout = computed(() => publishedLayout(props.plant, 'Process', hasLines(props.plant) ? line.value : null))
const active = computed(() => alarms.data.filter((a) => !hasLines(props.plant) || servesLine(props.plant, line.value, a.source)))
const to = (name, params, query) => ({ name, params: { plant: props.plant, ...params }, query })
const editRoute = computed(() => (layout.value ? to('Layout', { layout: layout.value.name }) : to('PlantRecord')))
const crumbs = computed(() => [
  ...(user.value.level === 'management' ? [{ label: 'Plants', route: { name: 'Plants' } }] : []),
  { label: info.value.name, route: to('Plant') },
])

// Pinned tags
const ink = { trip: 'var(--ink-red-7)', alert: 'var(--ink-amber-7)', old: 'var(--ink-gray-5)' }
const mark = {
  trip: { label: 'Trip', theme: 'red' },
  alert: { label: 'Alert', theme: 'amber' },
  old: { label: 'Old', theme: 'gray' },
}
const tags = computed(() => (now.value ? [...now.value.pins, ...now.value.more] : []))
const picked = ref(null)
watch(line, () => (picked.value = null))
const pinned = computed({
  get: () => picked.value ?? now.value?.pins.map((p) => p.tag) ?? [],
  set: (list) => (picked.value = list),
})
const editing = ref(false)
const pinCards = computed(() =>
  pinned.value
    .map((name) => tags.value.find((t) => t.tag === name))
    .filter(Boolean)
    .map((t) => ({ ...t, suffix: t.unit === '%' ? '%' : t.unit && ` ${t.unit}` }))
    .map((t) => ({
      mark: mark[t.state],
      card: {
        title: t.tag,
        // A string is printed as it stands, so it carries its own unit.
        value: typeof t.value === 'string' ? t.value + t.suffix : t.value,
        suffix: t.suffix,
        color: ink[t.state],
        deltaCaption: t.limit || undefined,
        sparkline: t.history ? { data: t.history, color: ink[t.state] } : undefined,
      },
    })),
)

const acknowledge = async (alarm) => {
  await alarms.acknowledge(alarm.id)
  toast.success(`${alarm.title} acknowledged`)
}

// Alarm limits are frappe-ui reference lines.
const limitInk = { red: 'var(--ink-red-7)', amber: 'var(--ink-amber-7)' }
const limits = computed(() => now.value.trend.limits.map((l) => ({ ...l, color: limitInk[l.color] })))
</script>

<template>
  <AppHeader :items="crumbs" :back="user.level === 'management' ? { name: 'Plants' } : null">
    <span v-if="now" class="me-1 flex items-center gap-1.5 text-sm text-ink-gray-5">
      <span
        class="size-2 rounded-full"
        :class="now.live === 'Live' ? 'bg-surface-green-7' : 'bg-surface-gray-5'"
        aria-hidden="true"
      />
      {{ now.live }}
    </span>
    <Badge v-if="now" :theme="statusTheme[now.status]" :label="now.status" size="lg" />
    <Button label="Plant details" icon-left="lucide-factory" :route="to('PlantRecord')" />
    <Button v-if="user.edits" label="Edit layout" icon-left="lucide-pencil" :route="editRoute" />
    <template #phone>
      <Badge v-if="now" :theme="statusTheme[now.status]" :label="now.status" size="lg" />
      <Dropdown
        align="end"
        :options="[
          { label: 'Plant details', icon: 'lucide-factory', onClick: () => router.push(to('PlantRecord')) },
          ...(user.edits ? [
            { label: 'Edit pinned tags', icon: 'lucide-pin', onClick: () => (editing = true) },
            { label: 'Edit layout', icon: 'lucide-pencil', onClick: () => router.push(editRoute) },
          ] : []),
        ]"
      >
        <Button variant="ghost" icon="lucide-ellipsis" label="More" />
      </Dropdown>
    </template>
  </AppHeader>

  <EmptyState
    v-if="page.error"
    icon="lucide-cloud-off"
    :title="`${info.name} could not load`"
    :text="page.error.message"
    :action="{ label: 'Try again', iconLeft: 'lucide-refresh-cw', onClick: () => page.reload() }"
  />

  <PageWithPanel v-else-if="!now" aria-busy="true">
    <div class="space-y-8 px-3 pb-10 pt-5 sm:px-5">
      <div class="grid grid-cols-2 gap-4 xl:grid-cols-3">
        <Skeleton v-for="i in 6" :key="i" class="h-32 rounded-6" />
      </div>
      <Skeleton class="h-96 rounded-4" />
    </div>
    <template #panel>
      <div class="space-y-2 px-3 pt-5 sm:px-5"><Skeleton v-for="i in 6" :key="i" class="h-10" /></div>
    </template>
  </PageWithPanel>

  <PageWithPanel v-else>
    <div class="space-y-8 px-3 pb-10 pt-5 sm:px-5">
      <TabButtons v-if="hasLines(plant)" v-model="line" :options="linesOf(plant).map((l) => ({ label: l.title, value: l.code }))" aria-label="Product line" />

      <Alert
        v-if="now.note"
        :theme="now.note.theme"
        :icon="now.note.icon"
        :title="now.note.title"
        :description="now.note.description"
        :primary-action="{ label: now.note.action, onClick: () => router.push(to(now.note.route, now.note.params, now.note.query)) }"
      />

      <section>
        <div class="flex h-7 items-center justify-between">
          <h2 class="text-lg-semibold text-ink-gray-8">Pinned tags</h2>
          <Button v-if="user.edits && !isPhone" variant="ghost" label="Edit" @click="editing = true" />
        </div>
        <div class="mt-3 grid grid-cols-2 gap-4 xl:grid-cols-3">
          <NumberCard v-for="{ card, mark: m } in pinCards" :key="card.title" v-bind="card">
            <template v-if="m" #actions><Badge :theme="m.theme" :label="m.label" /></template>
          </NumberCard>
        </div>
      </section>

      <section>
        <h2 class="flex h-7 items-center text-lg-semibold text-ink-gray-8">Layout</h2>
        <PlantDrawing v-if="layout && now.values" class="mt-3" :layout="layout" :symbols="symbols" :tags="tagsOfPlant(plant)" :live="valuesOf(now.values)" />
        <EmptyState
          v-else
          icon="lucide-layout-dashboard"
          title="No layout yet"
          text="Draw one from the process flow, or start blank."
          :action="user.edits ? { label: 'Create layout', variant: 'solid', onClick: () => router.push(editRoute) } : null"
        />
      </section>

      <section>
        <h2 class="flex h-7 items-center text-lg-semibold text-ink-gray-8">This shift</h2>
        <div class="mt-3 grid grid-cols-2 gap-4 max-xl:[&>:last-child]:col-span-2 xl:grid-cols-3">
          <NumberCard v-for="card in now.shift" :key="card.title" v-bind="card" />
        </div>
        <div class="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
          <ChartCard class="h-80">
            <AreaChart
              :title="now.trend.title"
              :subtitle="now.trend.subtitle"
              :data="now.trend.data"
              x="time"
              y="value"
              :x-axis="{ type: 'time', timeGrain: 'minute' }"
              :y-axis="{ min: now.trend.min, max: now.trend.max }"
              :series-config="{ value: { label: now.trend.title } }"
              :reference-lines="limits"
            >
              <template #actions><Button variant="ghost" label="View trends" :route="to('PlantTrends')" /></template>
            </AreaChart>
          </ChartCard>
          <ChartCard class="h-80">
            <BarChart
              :title="now.output.title"
              :subtitle="now.output.subtitle"
              :data="now.output.data"
              x="hour"
              y="good"
              :series-config="{ good: { label: 'Good', showDataLabels: true } }"
              :reference-lines="now.output.plan ? [{ value: now.output.plan, label: 'Plan', dashed: true }] : []"
             
            >
              <template #actions><Button variant="ghost" label="View runs" :route="to('PlantProduction')" /></template>
            </BarChart>
          </ChartCard>
        </div>
      </section>
    </div>

    <template #panel>
      <aside class="grid grid-cols-1 gap-x-8 gap-y-6 px-3 pb-10 pt-5 sm:max-lg:grid-cols-2 sm:px-5" aria-label="Now">
        <section>
          <div class="flex h-7 items-center justify-between">
            <h2 class="text-base-semibold text-ink-gray-8">Active alarms</h2>
            <Button variant="ghost" size="xs" label="View all" :route="to('PlantAlarms')" />
          </div>
          <p v-if="!active.length" class="mt-2 text-p-sm text-ink-gray-5">No active alarms</p>
          <List v-else class="mt-1 list-gap-2">
            <ListRow v-for="a in active" :key="a.id" class="py-2.5">
              <ListCell class="self-start"><Badge :theme="priorityTheme[a.priority]" :label="`P${a.priority}`" /></ListCell>
              <ListCell>
                <div class="min-w-0">
                  <div class="text-base text-ink-gray-8">{{ a.title }}</div>
                  <div class="mt-1.5 truncate text-sm text-ink-gray-5">{{ a.value }}, {{ a.raised }}</div>
                </div>
              </ListCell>
              <ListCell>
                <Button v-if="!a.by" size="xs" label="Acknowledge" @click="acknowledge(a)" />
              </ListCell>
            </ListRow>
          </List>
        </section>

        <section v-if="now.power">
          <div class="flex h-7 items-center justify-between">
            <h2 class="text-base-semibold text-ink-gray-8">Power</h2>
            <Button variant="ghost" size="xs" label="Details" :route="to('PlantResources')" />
          </div>
          <dl class="mt-1 divide-y divide-outline-gray-1">
            <div v-for="[label, value] in now.power" :key="label" class="flex h-9 items-center justify-between gap-3 text-sm">
              <dt class="text-ink-gray-5">{{ label }}</dt>
              <dd class="truncate text-ink-gray-8">{{ value }}</dd>
            </div>
          </dl>
        </section>

        <section>
          <h2 class="flex h-7 items-center text-base-semibold text-ink-gray-8">Time left</h2>
          <div class="mt-2 space-y-4">
            <div v-for="[label, value, percent, low] in now.timeLeft" :key="label">
              <div class="mb-2 flex justify-between gap-3 text-sm">
                <span class="text-ink-gray-7">{{ label }}</span>
                <span class="tabular-nums" :class="low ? 'text-ink-amber-7' : 'text-ink-gray-8'">{{ value }}</span>
              </div>
              <Progress :value="percent" size="md" />
            </div>
          </div>
        </section>
      </aside>
    </template>
  </PageWithPanel>

  <PinnedTagsDialog v-model:open="editing" v-model:pinned="pinned" :tags="tags" />
</template>
