<script setup>
import { Avatar, Badge, Button, Select, Skeleton, TabButtons, TextInput } from 'frappe-ui'
import { List, ListCell, ListHeader, ListHeaderCell, ListHeaderCellSort, ListRow, ListRows } from 'frappe-ui/list'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import StoppedPlants from '@/components/StoppedPlants.vue'
import { isPhone } from '@/composables/screen'
import { useAlarms } from '@/data/alarms'
import { statusTheme, usePlants } from '@/data/plants'

const router = useRouter()
const plants = usePlants()
const alarms = useAlarms()
const view = ref('cards')
const status = ref('all')
const query = ref('')
const sort = ref({ field: null, direction: 'asc' })

const statusOptions = [
  { label: 'Any status', value: 'all' },
  ...['Tripped', 'Alert', 'Running', 'Offline'].map((s) => ({ label: s, value: s })),
]
// Plants that need somebody come first.
const urgency = { Tripped: 0, Offline: 1, Alert: 2, Running: 3 }
const alarmCount = (id) => (alarms.data ?? []).filter((a) => a.plant === id).length

const rows = computed(() => {
  const q = query.value.trim().toLowerCase()
  const found = (plants.data ?? [])
    .map((p) => ({ ...p, alarms: alarmCount(p.id) }))
    .filter((p) => status.value === 'all' || p.status === status.value)
    .filter((p) => !q || `${p.name} ${p.makes} ${p.site}`.toLowerCase().includes(q))
  const { field, direction } = sort.value
  if (!field) return found.sort((a, b) => urgency[a.status] - urgency[b.status])
  const by = direction === 'asc' ? 1 : -1
  return found.sort((a, b) => by * (typeof a[field] === 'string' ? a[field].localeCompare(b[field]) : (a[field] ?? -1) - (b[field] ?? -1)))
})
const filtered = computed(() => status.value !== 'all' || query.value)
const clear = () => ((status.value = 'all'), (query.value = ''))
const toggleSort = (field) => {
  const same = sort.value.field === field
  sort.value = { field, direction: same && sort.value.direction === 'asc' ? 'desc' : 'asc' }
}
const directionOf = (field) => (sort.value.field === field ? sort.value.direction : null)

const openPlant = (id) => ({ name: 'Plant', params: { plant: id } })
const figures = (p) => [
  ['OEE', p.oee === null ? '—' : `${p.oee}%`],
  p.output ? ['Output today', p.output] : ['Last data', p.seen],
  ['Alarms', p.alarms],
]
</script>

<template>
  <AppHeader :items="[{ label: 'Plants' }]">
    <Button variant="solid" label="Add plant" icon-left="lucide-plus" :route="{ name: 'AddPlant' }" />
    <template #phone>
      <Button variant="ghost" icon="lucide-plus" label="Add plant" :route="{ name: 'AddPlant' }" />
    </template>
  </AppHeader>

  <EmptyState
    v-if="plants.data && !plants.data.length"
    icon="lucide-factory"
    title="No plants yet"
    text="Add your first plant to see it here."
    :action="{ label: 'Add plant', variant: 'solid', iconLeft: 'lucide-plus', onClick: () => router.push({ name: 'AddPlant' }) }"
  />
  <EmptyState
    v-else-if="plants.error"
    icon="lucide-cloud-off"
    title="Plants could not load"
    :text="plants.error.message"
    :action="{ label: 'Try again', iconLeft: 'lucide-refresh-cw', onClick: () => plants.reload() }"
  />

  <div v-else class="px-3 pb-10 pt-5 sm:px-5">
    <StoppedPlants class="mb-5" />

    <div class="flex flex-wrap items-center gap-2">
      <TextInput
        v-model="query"
        type="search"
        placeholder="Search plants"
        aria-label="Search plants"
        class="w-full sm:w-56"
      >
        <template #prefix><span class="lucide-search size-4 text-ink-gray-5" aria-hidden="true" /></template>
      </TextInput>
      <Select v-model="status" :options="statusOptions" aria-label="Status" />
      <Button v-if="filtered" variant="ghost" label="Clear" icon-left="lucide-x" @click="clear" />
      <TabButtons
        v-if="!isPhone"
        v-model="view"
        class="ms-auto"
        :options="[
          { label: 'Cards', value: 'cards' },
          { label: 'List', value: 'list' },
        ]"
      />
    </div>

    <div v-if="!plants.data" class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <Skeleton v-for="i in 6" :key="i" class="h-32 rounded-6" />
    </div>

    <EmptyState
      v-else-if="!rows.length"
      icon="lucide-search-x"
      title="No plants match"
      :action="{ label: 'Clear filters', onClick: clear }"
    />

    <!-- A plant card holds a name, a status and numbers. What went wrong is an
         Alert above the cards and on the plant's own page. -->
    <div v-else-if="view === 'cards' || isPhone" class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <RouterLink
        v-for="p in rows"
        :key="p.id"
        :to="openPlant(p.id)"
        class="rounded-6 border border-outline-gray-1 bg-surface-base p-4 hover:bg-surface-gray-1"
      >
        <div class="flex items-center gap-3">
          <Avatar :label="p.name" shape="square" size="xl" />
          <div class="min-w-0 flex-1">
            <div class="truncate text-base-medium text-ink-gray-8">{{ p.name }}</div>
            <div class="mt-1.5 truncate text-sm text-ink-gray-5">{{ p.makes }}, {{ p.site }}</div>
          </div>
          <Badge :theme="statusTheme[p.status]" :label="p.status" />
        </div>
        <dl class="mt-4 grid grid-cols-3 gap-3">
          <div v-for="[label, value] in figures(p)" :key="label" class="min-w-0">
            <dt class="truncate text-sm text-ink-gray-5">{{ label }}</dt>
            <dd class="mt-1.5 truncate text-base-medium tabular-nums text-ink-gray-8">{{ value }}</dd>
          </div>
        </dl>
      </RouterLink>
    </div>

    <List
      v-else
      class="-mx-3 mt-4 list-row-px-3"
      :columns="['minmax(0,1.4fr)', '7rem', '5rem', 'minmax(0,1fr)', '6rem', '7rem']"
      :row-height="60"
    >
      <ListHeader>
        <ListHeaderCellSort :direction="directionOf('name')" @click="toggleSort('name')">Plant</ListHeaderCellSort>
        <ListHeaderCell>Status</ListHeaderCell>
        <ListHeaderCellSort align="end" :direction="directionOf('oee')" @click="toggleSort('oee')">OEE</ListHeaderCellSort>
        <ListHeaderCell class="ps-6">Output today</ListHeaderCell>
        <ListHeaderCellSort align="end" :direction="directionOf('alarms')" @click="toggleSort('alarms')">Alarms</ListHeaderCellSort>
        <ListHeaderCell class="justify-end">Last data</ListHeaderCell>
      </ListHeader>
      <ListRows v-slot="{ item }" :items="rows">
        <ListRow :route="openPlant(item.id)">
          <ListCell>
            <div class="min-w-0">
              <div class="truncate text-base text-ink-gray-8">{{ item.name }}</div>
              <div class="mt-1.5 truncate text-sm text-ink-gray-5">{{ item.makes }}, {{ item.site }}</div>
            </div>
          </ListCell>
          <ListCell><Badge :theme="statusTheme[item.status]" :label="item.status" /></ListCell>
          <ListCell class="justify-end text-base tabular-nums text-ink-gray-7">{{ item.oee === null ? '—' : `${item.oee}%` }}</ListCell>
          <ListCell class="ps-6 text-base text-ink-gray-7">{{ item.output ?? '—' }}</ListCell>
          <ListCell class="justify-end text-base tabular-nums text-ink-gray-7">{{ item.alarms }}</ListCell>
          <ListCell class="justify-end text-sm text-ink-gray-5">{{ item.seen }}</ListCell>
        </ListRow>
      </ListRows>
    </List>

    <section v-if="plants.data" class="mt-8">
      <h2 class="flex h-7 items-center text-lg-semibold text-ink-gray-8">Connections</h2>
      <List
        class="-mx-3 mt-2 list-row-px-3"
        :columns="{
          base: ['minmax(0,1fr)', 'auto'],
          sm: ['minmax(0,1fr)', 'minmax(0,1.6fr)', 'minmax(0,1.2fr)', '6rem', '6rem'],
        }"
        :row-height="44"
      >
        <ListHeader class="max-sm:hidden">
          <ListHeaderCell>Plant</ListHeaderCell>
          <ListHeaderCell>Setup</ListHeaderCell>
          <ListHeaderCell>Edge box</ListHeaderCell>
          <ListHeaderCell>Last data</ListHeaderCell>
          <ListHeaderCell>Status</ListHeaderCell>
        </ListHeader>
        <ListRows v-slot="{ item }" :items="plants.data">
          <ListRow :route="{ name: 'PlantDevices', params: { plant: item.id } }">
            <ListCell><span class="truncate text-base text-ink-gray-8">{{ item.name }}</span></ListCell>
            <ListCell class="max-sm:hidden"><span class="truncate text-base text-ink-gray-7">{{ item.setup }}</span></ListCell>
            <ListCell class="max-sm:hidden"><span class="truncate text-base text-ink-gray-7">{{ item.box }}</span></ListCell>
            <ListCell class="max-sm:hidden"><span class="text-sm text-ink-gray-5">{{ item.seen }}</span></ListCell>
            <ListCell>
              <Badge :theme="item.status === 'Offline' ? 'gray' : 'green'" :label="item.status === 'Offline' ? 'Offline' : 'Live'" />
            </ListCell>
          </ListRow>
        </ListRows>
      </List>
    </section>
  </div>
</template>
