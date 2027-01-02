<script setup>
import { Alert, Badge, Button, Dropdown, ScrollArea, Skeleton, TabButtons, TabList, TabPanel, Tabs, TabTrigger, toast } from 'frappe-ui'
import { BarChart, ChartCard, NumberCard } from 'frappe-ui/charts'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DrawingTabs from '@/components/DrawingTabs.vue'
import EmptyState from '@/components/EmptyState.vue'
import FormDialog from '@/components/FormDialog.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import PlantTrends from '@/components/PlantTrends.vue'
import ActivityFeed from '@/components/Record/ActivityFeed.vue'
import Connections from '@/components/Record/Connections.vue'
import DetailFields from '@/components/Record/DetailFields.vue'
import JsonField from '@/components/Record/JsonField.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import PlantDrawing from '@/components/custom/PlantDrawing.vue'
import { isPhone } from '@/composables/screen'
import { openAlarms } from '@/data/alarms'
import { usePlantConnections } from '@/data/connections'
import { recordForm } from '@/data/forms'
import { areaMap, devicesOfPlant, drawingsOf, keyOf, plantDocs, symbols, tagsOfPlant, valuesOf } from '@/data/hmi'
import { removeArea } from '@/data/layouts'
import { usePlantPage } from '@/data/plantPage'
import { savePlant, usePlantRecord } from '@/data/plantRecords'
import { plantById, statusTheme } from '@/data/plants'
import { addLine, hasLines, linesOf, saveLine } from '@/data/productLines'
import { rejectCard, runNow } from '@/data/runs'
import List from '@/pages/List.vue'
import { hasERPNext, user } from '@/stores/session'
import { pageOf } from '@/utils/pageOf'

// The record of one Plant, in tabs like an ERPNext form. The first four are live:
// Tags is every reading its edge tool sends, Plant its drawings with the shift under
// them, Alarms its alarms, and Trends the pinned tags with their charts. Then its
// areas and lines, what links to it, and its own fields.
// Its devices, runs, kiosks and the rest are not here: they are records of their own
// lists, and Connections opens each with this plant in the filter.
// The tab and the drawing are in the address, so a link opens the right one.
const props = defineProps({ plant: { type: String, required: true } })
const router = useRouter()
const route = useRoute()
const info = computed(() => plantById[props.plant])
const page = usePlantPage(props.plant)
const record = usePlantRecord(props.plant)
const links = usePlantConnections(props.plant)
const go = (query) => router.replace({ query: { ...route.query, ...query } })
const to = (name, params, query) => pageOf(name, props.plant, params, query)
const tabs = computed(() => [
  { key: 'tags', label: 'Tags', icon: 'lucide-tag' },
  { key: 'plant', label: 'Plant', icon: 'lucide-map' },
  { key: 'alarms', label: 'Alarms', icon: 'lucide-bell', count: openAlarms(props.plant).length },
  { key: 'trends', label: 'Trends', icon: 'lucide-chart-line' },
  { key: 'areas', label: hasLines(props.plant) ? 'Areas and lines' : 'Areas', icon: 'lucide-layout-grid', count: record.data?.areas.length },
  { key: 'connections', label: 'Connections', icon: 'lucide-link' },
  { key: 'details', label: 'Details', icon: 'lucide-info' },
])
const tab = computed({ get: () => (tabs.value.some((t) => t.key === route.query.tab) ? route.query.tab : 'tags'), set: (key) => go({ tab: key }) })

// Drawings. Each is a JSON field: the whole plant's is on the Plant, an area's on
// the Plant Area.
const drawings = computed(() => drawingsOf(props.plant))
const drawing = computed(() => drawings.value.find((d) => keyOf(d) === route.query.drawing) ?? drawings.value[0] ?? null)
const drawn = computed({ get: () => drawing.value && keyOf(drawing.value), set: (key) => go({ drawing: key }) })
const as = ref('drawing')
const json = computed(() => (drawing.value?.area ? areaMap(props.plant)[drawing.value.area].layout : plantDocs[props.plant].layout))
const draft = computed(() => record.data?.drawings.find((d) => keyOf(d) === drawn.value)?.draft)
const editRoute = computed(() => to('Layout', { layout: drawn.value ?? 'plant' }))
const openPart = ({ area, item }) => (area ? go({ drawing: area }) : router.push(to('Device', { device: item })))

// The figures of a plant with several product lines are one line's at a time.
const line = computed({ get: () => route.query.line ?? linesOf(props.plant)[0]?.code, set: (code) => go({ line: code }) })
const now = computed(() => page.data && { ...page.data, ...page.data.lines?.[line.value], note: page.data.note })
// The run that is on now, for the figures that are the sum of its own records.
const making = computed(() => runNow(props.plant, hasLines(props.plant) ? linesOf(props.plant).find((l) => l.code === line.value)?.workstations : undefined))
const noted = ({ route: name, params, query }) => (name === 'Alarms' ? (tab.value = 'alarms') : router.push(to(name, params, query)))

const areaColumns = computed(() => [
  { key: 'title', label: 'Area', width: 1 },
  { key: 'assigned_to', label: 'Assigned to', width: 1.2, blank: 'Nobody yet', phone: true },
  { key: 'also', label: 'Also works here', width: 1.8 },
  ...(hasLines(props.plant) ? [{ key: 'lines', label: 'Product lines', width: 1.2, blank: 'All lines' }] : []),
  { key: 'devices', label: 'Devices', align: 'right', width: '5rem' },
  { key: 'state', label: 'Drawing', type: 'badge', theme: { Published: 'green', 'Draft open': 'blue', 'Pending approval': 'amber', 'Not drawn': 'gray' }, width: '8.5rem' },
])
const areaMenu = (row) => [
  { label: 'Edit', icon: 'lucide-pencil', onClick: () => ask('area', row) },
  { label: 'Edit drawing', icon: 'lucide-map', onClick: () => router.push(to('Layout', { layout: row.name })) },
  { label: 'Delete', icon: 'lucide-trash-2', theme: 'red', disabled: row.devices > 0, onClick: () => (removeArea(props.plant, row.name), toast.success(`${row.title} deleted`)) },
]
const lineColumns = [
  { key: 'title', label: 'Line', width: 1 },
  { key: 'makes', label: 'Makes', width: 1.6, blank: 'Not set' },
  { key: 'devices', label: 'Devices of its own', align: 'right', width: '9rem', phone: true },
  ...(hasERPNext.value ? [{ key: 'stations', label: 'Workstations', width: 1.6, blank: 'None' }] : []),
]
const lineRows = computed(() => linesOf(props.plant).map((l) => ({ ...l, name: l.code, stations: l.workstations.join(', '), devices: Object.values(devicesOfPlant(props.plant)).filter((d) => d.lines?.includes(l.code)).length })))

const form = ref(null)
const open = ref(false)
const ask = (name, row, title) => {
  form.value = recordForm(name, plantDocs[props.plant], row, title)
  open.value = true
}
const saved = (f, v) => {
  if (f.key === 'plant') savePlant(props.plant, f.read(v))
  if (f.key === 'line') f.row ? saveLine(props.plant, f.row.code, f.read(v)) : addLine(props.plant, f.read(v))
}
const active = computed(() => plantDocs[props.plant].is_active)
const menu = computed(() => [
  { label: 'Plant settings', icon: 'lucide-settings', onClick: () => router.push(to('PlantSettings')) },
  { label: 'Process flow', icon: 'lucide-workflow', onClick: () => router.push(to('PlantFlow')) },
  { label: 'Add area', icon: 'lucide-layout-grid', onClick: () => ask('area') },
  { label: 'Add a product line', icon: 'lucide-git-branch', onClick: () => ask('line') },
  { label: 'Duplicate', icon: 'lucide-copy', onClick: () => ask('plantCopy') },
  { label: active.value ? 'Deactivate' : 'Activate', icon: 'lucide-power', onClick: () => (savePlant(props.plant, { is_active: active.value ? 0 : 1 }, active.value ? 'deactivated the plant' : 'activated the plant'), toast.success(active.value ? 'Plant is active' : 'Plant is not active')) },
])
const flowOnly = [{ label: 'Process flow', icon: 'lucide-workflow', onClick: () => router.push(to('PlantFlow')) }]
</script>

<template>
  <AppHeader :items="[{ label: 'Plants', route: { name: 'Plants' } }, { label: info.name }]" :back="user.plant ? null : { name: 'Plants' }">
    <span v-if="now" class="me-1 flex items-center gap-1.5 text-sm text-ink-gray-5">
      <span class="size-2 rounded-full" :class="now.live === 'Live' ? 'bg-surface-green-7' : 'bg-surface-gray-5'" aria-hidden="true" />
      {{ now.live }}
    </span>
    <Badge v-if="now" :theme="statusTheme[now.status]" :label="now.status" size="lg" />
    <Dropdown :options="user.edits ? menu : flowOnly" align="end"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
    <Button v-if="user.edits" label="Edit" icon-left="lucide-pencil" @click="ask('plant')" />
    <template #phone>
      <Badge v-if="now" :theme="statusTheme[now.status]" :label="now.status" size="lg" />
      <Dropdown align="end" :options="user.edits ? [{ label: 'Edit', icon: 'lucide-pencil', onClick: () => ask('plant') }, ...menu] : flowOnly"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
    </template>
  </AppHeader>

  <EmptyState
    v-if="page.error"
    icon="lucide-cloud-off"
    :title="`${info.name} could not load`"
    :text="page.error.message"
    :action="{ label: 'Try again', iconLeft: 'lucide-refresh-cw', onClick: () => page.reload() }"
  />
  <div v-else-if="!now" class="space-y-5 px-3 pt-5 sm:px-5" aria-busy="true">
    <Skeleton class="h-8 w-72 rounded-4" />
    <Skeleton class="h-96 rounded-4" />
  </div>

  <div v-else class="flex min-h-0 flex-1 flex-col">
    <Alert
      v-if="now.note"
      class="mx-3 mt-4 shrink-0 sm:mx-5"
      :theme="now.note.theme"
      :icon="now.note.icon"
      :title="now.note.title"
      :description="now.note.description"
      :primary-action="{ label: now.note.action, onClick: () => noted(now.note) }"
    />
    <Tabs v-model="tab" class="flex min-h-0 flex-1 flex-col">
      <TabList class="shrink-0 overflow-x-auto overflow-y-hidden px-3 pt-1.5 sm:px-5">
        <TabTrigger v-for="t in tabs" :key="t.key" :value="t.key" :label="t.label">
          <template v-if="!isPhone" #prefix><span :class="t.icon" class="size-4" aria-hidden="true" /></template>
          <template v-if="t.count" #suffix><Badge :label="String(t.count)" size="sm" /></template>
        </TabTrigger>
      </TabList>

      <TabPanel v-if="tab === 'tags'" value="tags" class="flex min-h-0 flex-1 flex-col">
        <List :plant="plant" embed="readings" />
      </TabPanel>

      <TabPanel v-if="tab === 'plant'" value="plant" class="flex min-h-0 flex-1 flex-col">
        <component :is="isPhone ? 'div' : ScrollArea" class="min-h-0 flex-1">
          <div class="space-y-8 px-3 pb-10 pt-4 sm:px-5">
            <section>
              <div class="flex flex-wrap items-center gap-2">
                <DrawingTabs v-model="drawn" :drawings="drawings" />
                <Badge v-if="draft && user.edits" :theme="draft.pending ? 'amber' : 'blue'" :label="draft.pending ? 'Pending approval' : 'Draft open'" />
                <span class="flex-1" />
                <template v-if="user.edits && !isPhone">
                  <TabButtons v-model="as" :options="[{ label: 'Drawing', value: 'drawing' }, { label: 'JSON', value: 'json' }]" />
                  <Button label="Add drawing" icon-left="lucide-plus" @click="ask('area', null, 'Add drawing')" />
                  <Button v-if="drawing" :label="draft ? 'Open draft' : 'Edit layout'" icon-left="lucide-pencil" :route="editRoute" />
                </template>
              </div>
              <JsonField v-if="as === 'json' && json" class="mt-3" :label="`${drawing?.title ?? 'Layout'} JSON`" :value="json" />
              <PlantDrawing v-else-if="drawing?.items.length && now.values" class="mt-3" opens :layout="drawing" :symbols="symbols" :tags="tagsOfPlant(plant)" :live="valuesOf(now.values)" @open="openPart" />
              <EmptyState
                v-else
                icon="lucide-layout-dashboard"
                :title="drawing?.area ? `Nothing is drawn in ${drawing.title} yet` : 'No drawing yet'"
                text="Place its devices, or start from the process flow."
                :action="user.edits ? (drawing ? { label: 'Draw it', variant: 'solid', onClick: () => router.push(editRoute) } : { label: 'Add drawing', variant: 'solid', onClick: () => ask('area', null, 'Add drawing') }) : null"
              />
            </section>
            <section>
              <div class="flex min-h-7 flex-wrap items-center justify-between gap-2">
                <h2 class="text-lg-semibold text-ink-gray-8">This shift</h2>
                <TabButtons v-if="hasLines(plant)" v-model="line" :options="linesOf(plant).map((l) => ({ label: l.title, value: l.code }))" aria-label="Product line" />
              </div>
              <div class="mt-3 grid grid-cols-2 gap-4 max-xl:[&>:last-child]:col-span-2 xl:grid-cols-3">
                <NumberCard v-for="card in now.shift" :key="card.title" v-bind="card.title === 'Rejects' && card.value != null && making ? rejectCard(card, making) : card" />
              </div>
              <div class="mt-4">
                <ChartCard class="h-72">
                  <BarChart
                    :title="now.output.title"
                    :subtitle="now.output.subtitle"
                    :data="now.output.data"
                    x="hour"
                    y="good"
                    :series-config="{ good: { label: 'Good', showDataLabels: true } }"
                    :reference-lines="now.output.plan ? [{ value: now.output.plan, label: 'Plan', dashed: true }] : []"
                  >
                    <template #actions><Button variant="ghost" label="View runs" :route="to('Production')" /></template>
                  </BarChart>
                </ChartCard>
              </div>
            </section>
          </div>
        </component>
      </TabPanel>

      <TabPanel v-if="tab === 'alarms'" value="alarms" class="flex min-h-0 flex-1 flex-col">
        <List :plant="plant" embed="alarms" />
      </TabPanel>

      <TabPanel v-if="tab === 'trends'" value="trends" class="flex min-h-0 flex-1 flex-col">
        <PlantTrends :plant="plant" :now="now" :tag="route.query.tag" />
      </TabPanel>

      <TabPanel v-for="key in ['areas', 'connections', 'details'].filter((k) => k === tab)" :key="key" :value="key" class="flex min-h-0 flex-1 flex-col">
        <component :is="isPhone ? 'div' : ScrollArea" class="min-h-0 flex-1">
          <div v-if="record.data && key === 'areas'" class="space-y-8 px-3 pb-10 pt-4 sm:px-5">
            <section>
              <div class="mb-3 flex min-h-7 items-center justify-between">
                <h2 class="text-lg-semibold text-ink-gray-8">Areas</h2>
                <Button v-if="user.edits" label="Add area" icon-left="lucide-plus" @click="ask('area')" />
              </div>
              <RowsTable v-if="record.data.areas.length" :columns="areaColumns" :rows="record.data.areas" :end="user.edits ? '3rem' : null" :route="(r) => to('Plant', null, { tab: 'plant', drawing: r.name })">
                <template #end="{ row }"><Dropdown :options="areaMenu(row)" align="end"><Button variant="ghost" icon="lucide-ellipsis" :label="`${row.title}, more`" /></Dropdown></template>
              </RowsTable>
              <EmptyState v-else icon="lucide-layout-grid" title="No area yet" text="An area is a part of the plant that somebody looks after, such as power or packing. It has a drawing of its own." :action="user.edits ? { label: 'Add area', onClick: () => ask('area') } : null" />
            </section>
            <section v-if="hasLines(plant)">
              <div class="mb-3 flex min-h-7 items-center justify-between">
                <h2 class="text-lg-semibold text-ink-gray-8">Product lines</h2>
                <Button v-if="user.edits" label="Add a product line" icon-left="lucide-plus" @click="ask('line')" />
              </div>
              <RowsTable :columns="lineColumns" :rows="lineRows" :end="user.edits ? '4rem' : null">
                <template #end="{ row }"><Button label="Edit" @click="ask('line', row)" /></template>
              </RowsTable>
            </section>
          </div>
          <Connections v-else-if="key === 'connections'" class="px-3 pb-10 pt-5 sm:px-5" :groups="links" :plant="plant" />
          <div v-else-if="record.data" class="grid pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div class="[&>:first-child]:border-t-0"><DetailFields :sections="record.data.sections" /></div>
            <ActivityFeed :items="record.data.activity" />
          </div>
        </component>
      </TabPanel>
    </Tabs>
  </div>

  <FormDialog v-model:open="open" :form="form" @saved="saved" />
</template>
