<script setup>
import { Badge, Button, Progress } from 'frappe-ui'
import { List, ListCell, ListHeader, ListHeaderCell, ListRow, ListRows } from 'frappe-ui/list'
import { isPhone } from '@/composables/screen'
import { statusTheme } from '@/data/plants'
import { minutes } from '@/data/dashboard'
import { number } from '@/utils/format'

// What management sees of every plant: one row a plant, nothing added up. Each
// figure opens that plant's own list, with the same records in it.
defineProps({ rows: { type: Array, required: true } })
// `wide`: only where there is room for it, from `lg` up. The plant's page has them all.
const figures = [
  { key: 'alarms', label: 'Alarms', to: 'PlantAlarms', width: '4.5rem' },
  { key: 'trips', label: 'Trips', to: 'PlantTrips', width: '3.5rem', wide: true },
  { key: 'holds', label: 'Holds', to: 'PlantHolds', width: '3.5rem', wide: true },
  { key: 'down', label: 'Downtime', to: 'PlantDowntime', width: '6.5rem' },
  { key: 'jobs', label: 'Maintenance', to: 'PlantMaintenance', width: '6.5rem', wide: true },
  { key: 'orders', label: 'Work orders', to: 'PlantWorkOrders', width: '6.5rem', wide: true },
]
const tracks = (list) => ['minmax(0,1.1fr)', '5.5rem', 'minmax(0,1.5fr)', '3.5rem', ...list.map((f) => f.width)]
const columns = { base: tracks(figures.filter((f) => !f.wide)), lg: tracks(figures) }
const text = (row, f) => (row[f.key] == null ? '—' : f.key === 'down' ? minutes(row.down) : String(row[f.key]))
const to = (row, name) => ({ name, params: { plant: row.id } })
</script>

<template>
  <section class="pt-2">
    <h2 class="text-lg-semibold text-ink-gray-8">By plant</h2>

    <div v-if="isPhone" class="mt-1 divide-y divide-outline-gray-1">
      <div v-for="row in rows" :key="row.id" class="py-4">
        <RouterLink :to="to(row, 'Plant')" class="flex items-center justify-between">
          <span class="text-base-medium text-ink-gray-8">{{ row.name }}</span>
          <Badge :theme="statusTheme[row.status]" :label="row.status" />
        </RouterLink>
        <RouterLink :to="to(row, 'PlantProduction')" class="mt-2 block text-sm text-ink-gray-5">
          {{ row.made == null ? 'No output data' : `${number(row.made)} of ${number(row.planned)} ${row.unit}` }}<template v-if="row.oee != null">, OEE {{ row.oee }}%</template>
        </RouterLink>
        <dl class="mt-3 grid grid-cols-3 gap-y-3">
          <RouterLink v-for="f in figures" :key="f.key" :to="to(row, f.to)">
            <dt class="text-sm text-ink-gray-5">{{ f.label }}</dt>
            <dd class="mt-1 text-base-medium tabular-nums" :class="row[f.key] ? 'text-ink-gray-8' : 'text-ink-gray-4'">{{ text(row, f) }}</dd>
          </RouterLink>
        </dl>
      </div>
    </div>

    <List v-else class="-mx-3 mt-2 list-gap-4 list-row-px-3" :columns="columns" :row-height="52">
      <ListHeader>
        <ListHeaderCell>Plant</ListHeaderCell>
        <ListHeaderCell>Status</ListHeaderCell>
        <ListHeaderCell>Output today</ListHeaderCell>
        <ListHeaderCell class="justify-end">OEE</ListHeaderCell>
        <ListHeaderCell v-for="f in figures" :key="f.key" class="justify-end" :class="f.wide && 'max-lg:hidden'">{{ f.label }}</ListHeaderCell>
      </ListHeader>
      <ListRows v-slot="{ item: row }" :items="rows" row-key="id">
        <ListRow>
          <ListCell><Button variant="ghost" class="-ms-2" :label="row.name" :route="to(row, 'Plant')" /></ListCell>
          <ListCell><Badge :theme="statusTheme[row.status]" :label="row.status" /></ListCell>
          <ListCell>
            <RouterLink :to="to(row, 'PlantProduction')" class="block w-full min-w-0" :aria-label="`${row.name}, production`">
              <span class="block truncate text-sm tabular-nums text-ink-gray-7">{{ row.made == null ? '—' : `${number(row.made)} of ${number(row.planned)} ${row.unit}` }}</span>
              <Progress v-if="row.made != null" class="mt-2" :value="row.done" size="sm" :aria-label="`${row.name}, share of plan`" />
            </RouterLink>
          </ListCell>
          <ListCell class="justify-end tabular-nums text-ink-gray-7">{{ row.oee == null ? '—' : `${row.oee}%` }}</ListCell>
          <ListCell v-for="f in figures" :key="f.key" class="justify-end" :class="f.wide && 'max-lg:hidden'">
            <Button variant="ghost" class="-me-2 tabular-nums" :class="!row[f.key] && '!text-ink-gray-4'" :label="text(row, f)" :aria-label="`${row.name}, ${f.label.toLowerCase()}`" :route="to(row, f.to)" />
          </ListCell>
        </ListRow>
      </ListRows>
    </List>
  </section>
</template>
