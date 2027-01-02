<script setup>
import { Button, Dropdown, Select, Skeleton, TabButtons, toast, Tooltip } from 'frappe-ui'
import { BarChart, ChartCard, LineChart, NumberCard } from 'frappe-ui/charts'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import PlantFigures from '@/components/PlantFigures.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import StoppedPlants from '@/components/StoppedPlants.vue'
import { isPhone } from '@/composables/screen'
import { periods, useDashboard } from '@/data/dashboard'
import { plantOptions, usePlants } from '@/data/plants'
import { user } from '@/stores/session'
import { lists } from '@/lists'
import { exportCsv } from '@/utils/exportCsv'

const router = useRouter()
const period = ref('today')
const plant = ref(user.value.plant ?? 'all')
const options = computed(() => [{ label: 'All plants', value: 'all' }, ...plantOptions.value])

const plants = usePlants()
const dashboard = useDashboard(period, plant)
const view = computed(() => dashboard.data)
const percent = (v) => `${v}%`
const everyPlant = computed(() => plant.value === 'all')
const orderColumns = ['item', 'name', 'made', 'planned', 'done', 'state', 'due'].map((key) => ({ ...lists.workOrders.columns.find((c) => c.key === key), phone: key === 'state' }))

const refresh = async () => {
  await dashboard.reload()
  toast.success('Dashboard refreshed')
}
const exportFigures = () =>
  view.value &&
  exportCsv(`dashboard-${period.value}.csv`, [
    ['Figure', 'Value', 'What it counts'],
    ...(everyPlant.value ? view.value.plantCards : view.value.cards).map((c) => [c.title, c.value, c.help]),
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
    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      <Skeleton v-for="i in 10" :key="i" class="h-24 rounded-6" />
    </div>
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Skeleton v-for="i in 2" :key="i" class="h-80 rounded-6" />
    </div>
    <Skeleton class="h-80 rounded-6" />
  </div>

  <div v-else class="space-y-4 px-3 pb-10 pt-5 sm:px-5">
    <div v-if="isPhone" class="space-y-2">
      <TabButtons v-model="period" :options="periods" fluid />
      <Select v-if="!user.plant" v-model="plant" :options="options" class="w-full" aria-label="Plant" />
    </div>
    <div v-else class="flex items-center gap-2">
      <TabButtons v-model="period" :options="periods" />
      <Select v-if="!user.plant" v-model="plant" :options="options" aria-label="Plant" />
    </div>

    <StoppedPlants :plant="plant === 'all' ? null : plant" />

    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      <Tooltip v-for="{ help, ...card } in everyPlant ? view.plantCards : view.cards" :key="card.title" :text="help">
        <NumberCard v-bind="card" />
      </Tooltip>
    </div>

    <PlantFigures v-if="everyPlant" :rows="view.byPlant" />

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
          v-if="everyPlant"
          title="Downtime by plant"
          :subtitle="`Minutes lost ${view.words}`"
          :data="view.lostByPlant"
          x="plant"
          y="minutes"
          horizontal
          :series-config="{ minutes: { label: 'Minutes lost', showDataLabels: true } }"
          @select="({ row }) => row?.id && router.push({ name: 'Downtime', query: { plant: row.id } })"
        />
        <BarChart
          v-else
          title="Downtime by reason"
          :subtitle="`Minutes lost ${view.words}`"
          :data="view.lostByReason"
          x="reason"
          y="minutes"
          horizontal
          :series-config="{ minutes: { label: 'Minutes lost', showDataLabels: true } }"
        >
          <template #actions>
            <Button variant="ghost" label="View downtime" :route="{ name: 'Downtime', query: { plant } }" />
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
        <Button v-if="everyPlant" variant="ghost" label="View all" :route="{ name: 'WorkOrders' }" />
      </div>
      <div v-for="g in view.orders" :key="g.plant" class="mt-5">
        <div class="mb-1 flex h-7 items-center justify-between">
          <h3 class="text-base-medium text-ink-gray-8">{{ g.name }} <span class="text-ink-gray-5">{{ g.rows.length }}</span></h3>
          <Button variant="ghost" label="Open list" :route="{ name: 'WorkOrders', query: { plant: g.plant } }" />
        </div>
        <RowsTable :columns="orderColumns" :rows="g.rows" :route="(r) => ({ name: 'WorkOrder', params: { order: r.name } })" />
      </div>
    </section>
  </div>
</template>
