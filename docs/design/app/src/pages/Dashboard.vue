<script setup>
import { Badge, Button, Dropdown, Progress, Select, Skeleton, TabButtons, toast, Tooltip } from 'frappe-ui'
import { BarChart, ChartCard, LineChart, NumberCard } from 'frappe-ui/charts'
import { List, ListCell, ListHeader, ListHeaderCell, ListRow, ListRows } from 'frappe-ui/list'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import StoppedPlants from '@/components/StoppedPlants.vue'
import { isPhone } from '@/composables/screen'
import { periods, useDashboard, workOrderTheme } from '@/data/dashboard'
import { plantById, plantOptions, usePlants } from '@/data/plants'
import { exportCsv } from '@/utils/exportCsv'

const router = useRouter()
const period = ref('today')
const plant = ref('all')
const options = [{ label: 'All plants', value: 'all' }, ...plantOptions]

const plants = usePlants()
const dashboard = useDashboard(period, plant)
const view = computed(() => dashboard.data)
const percent = (v) => `${v}%`
const number = new Intl.NumberFormat('en')

const refresh = async () => {
  await dashboard.reload()
  toast.success('Dashboard refreshed')
}
const exportFigures = () =>
  view.value &&
  exportCsv(`dashboard-${period.value}.csv`, [
    ['Figure', 'Value', 'What it counts'],
    ...view.value.cards.map((c) => [c.title, c.value, c.help]),
  ])
</script>

<template>
  <AppHeader :items="[{ label: 'Dashboard' }]">
    <Button label="Refresh" icon-left="lucide-refresh-cw" :loading="dashboard.loading" @click="refresh" />
    <Button label="Export" icon-left="lucide-download" @click="exportFigures" />
    <template #phone>
      <Dropdown
        align="end"
        :options="[
          { group: 'Plant', options: options.map((o) => ({ label: o.label, selected: plant === o.value, onClick: () => (plant = o.value) })) },
          { label: 'Refresh', icon: 'lucide-refresh-cw', onClick: refresh },
          { label: 'Export', icon: 'lucide-download', onClick: exportFigures },
        ]"
      >
        <Button variant="ghost" icon="lucide-ellipsis" label="More" />
      </Dropdown>
    </template>
  </AppHeader>

  <EmptyState
    v-if="plants.data && !plants.data.length"
    icon="lucide-factory"
    title="No plants yet"
    text="Add a plant to see its output, downtime and alarms here."
    :action="{ label: 'Add plant', variant: 'solid', iconLeft: 'lucide-plus', onClick: () => router.push({ name: 'AddPlant' }) }"
  />

  <EmptyState
    v-else-if="dashboard.error"
    icon="lucide-cloud-off"
    title="The dashboard could not load"
    :text="dashboard.error.message"
    :action="{ label: 'Try again', iconLeft: 'lucide-refresh-cw', onClick: () => dashboard.reload() }"
  />

  <div v-else-if="!view" class="space-y-4 px-3 pb-10 pt-5 sm:px-5" aria-busy="true">
    <div class="grid grid-cols-2 gap-4 lg:grid-cols-5">
      <Skeleton v-for="i in 10" :key="i" class="h-24 rounded-6" />
    </div>
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Skeleton v-for="i in 2" :key="i" class="h-80 rounded-6" />
    </div>
    <Skeleton class="h-80 rounded-6" />
  </div>

  <div v-else class="space-y-4 px-3 pb-10 pt-5 sm:px-5">
    <TabButtons v-if="isPhone" v-model="period" :options="periods" fluid />
    <div v-else class="flex items-center gap-2">
      <TabButtons v-model="period" :options="periods" />
      <Select v-model="plant" :options="options" aria-label="Plant" />
    </div>

    <StoppedPlants :plant="plant === 'all' ? null : plant" />

    <div class="grid grid-cols-2 gap-4 lg:grid-cols-5">
      <Tooltip v-for="{ help, ...card } in view.cards" :key="card.title" :text="help">
        <NumberCard v-bind="card" />
      </Tooltip>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <ChartCard class="h-80">
        <BarChart
          title="OEE by plant"
          :subtitle="periods.find((p) => p.value === period).label"
          :data="view.oeeByPlant"
          x="plant"
          y="oee"
          horizontal
          :y-axis="{ min: 0, max: 100, format: percent }"
          :series-config="{ oee: { label: 'OEE', showDataLabels: true } }"
          :reference-lines="[{ value: 80, label: 'Target', dashed: true }]"
         
          @select="({ row }) => row?.id && router.push({ name: 'Plant', params: { plant: row.id } })"
        >
          <template #actions>
            <Button variant="ghost" label="View plants" :route="{ name: 'Plants' }" />
          </template>
        </BarChart>
      </ChartCard>
      <ChartCard class="h-80">
        <BarChart
          title="Downtime by reason"
          :subtitle="`Minutes ${view.words}`"
          :data="view.lostByReason"
          x="reason"
          y="minutes"
          horizontal
          :series-config="{ minutes: { label: 'Minutes lost', showDataLabels: true } }"
         
        >
          <template #actions>
            <Button variant="ghost" label="View downtime" :route="{ name: 'Downtime' }" />
          </template>
        </BarChart>
      </ChartCard>
    </div>

    <ChartCard class="h-80">
      <LineChart
        title="Plan attainment"
        subtitle="Last 14 days"
        :data="view.attainmentSeries.length ? view.attainment : []"
        x="day"
        :y="view.attainmentSeries"
        :x-axis="{ type: 'time', timeGrain: 'day' }"
        :y-axis="{ min: 60, max: 100, format: percent }"
       
      />
    </ChartCard>

    <section class="pt-2">
      <div class="flex h-7 items-center justify-between">
        <h2 class="text-lg-semibold text-ink-gray-8">Open work orders</h2>
        <Button variant="ghost" label="View all" :route="{ name: 'Production' }" />
      </div>
      <List
        class="-mx-3 mt-2 list-row-px-3"
        :columns="{
          base: ['minmax(0,1fr)', 'auto'],
          sm: ['minmax(0,1.6fr)', '7rem', 'minmax(0,1.2fr)', '6rem', '8rem'],
        }"
        :row-height="60"
      >
        <ListHeader class="max-sm:hidden">
          <ListHeaderCell>Work order</ListHeaderCell>
          <ListHeaderCell>Plant</ListHeaderCell>
          <ListHeaderCell>Done</ListHeaderCell>
          <ListHeaderCell>Due</ListHeaderCell>
          <ListHeaderCell>Status</ListHeaderCell>
        </ListHeader>
        <ListRows v-slot="{ item }" :items="view.workOrders" row-key="id">
          <ListRow :route="{ name: 'PlantRuns', params: { plant: item.plant } }">
            <ListCell>
              <div class="min-w-0">
                <div class="truncate text-base text-ink-gray-8">{{ item.item }}</div>
                <div class="mt-1.5 truncate text-sm text-ink-gray-5">
                  {{ item.id }}<span class="sm:hidden"> · {{ plantById[item.plant].name }}</span>
                </div>
              </div>
            </ListCell>
            <ListCell class="max-sm:hidden">
              <span class="truncate text-base text-ink-gray-7">{{ plantById[item.plant].name }}</span>
            </ListCell>
            <ListCell class="max-sm:hidden">
              <div class="w-full min-w-0 pe-4">
                <div class="mb-2 truncate text-sm tabular-nums text-ink-gray-7">
                  {{ number.format(item.done) }} of {{ number.format(item.planned) }} {{ item.unit }}
                </div>
                <Progress :value="Math.round((item.done / item.planned) * 100)" size="md" />
              </div>
            </ListCell>
            <ListCell class="max-sm:hidden">
              <span class="text-base" :class="item.status === 'Overdue' ? 'text-ink-red-6' : 'text-ink-gray-7'">
                {{ item.due }}
              </span>
            </ListCell>
            <ListCell>
              <Badge :theme="workOrderTheme[item.status]" :label="item.status" />
            </ListCell>
          </ListRow>
        </ListRows>
      </List>
    </section>
  </div>
</template>
