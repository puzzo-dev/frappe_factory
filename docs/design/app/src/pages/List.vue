<script setup>
import { Badge, Button, Dropdown, Select, Skeleton, toast } from 'frappe-ui'
import { ListFooter, ListHeader, ListHeaderItem, ListRow, ListRowItem, ListRows, ListSelectBanner, ListView } from 'frappe-ui/experimental'
import { List, ListCell, ListRow as FeedRow, ListRows as FeedRows } from 'frappe-ui/list'
import { computed, ref, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import FormDialog from '@/components/FormDialog.vue'
import GanttView from '@/components/Gantt/GanttView.vue'
import KanbanView from '@/components/Kanban/KanbanView.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import ColumnsButton from '@/components/Lists/ColumnsButton.vue'
import FilterButton from '@/components/Lists/FilterButton.vue'
import ListValue from '@/components/Lists/ListValue.vue'
import QuickFilters from '@/components/Lists/QuickFilters.vue'
import SortButton from '@/components/Lists/SortButton.vue'
import ViewSwitcher from '@/components/Lists/ViewSwitcher.vue'
import PlantCards from '@/components/PlantCards.vue'
import StoppedPlants from '@/components/StoppedPlants.vue'
import { belowLg, belowXl, isPhone } from '@/composables/screen'
import { listForm } from '@/data/forms'
import { areaTitles } from '@/data/areas'
import { anyLines, hasLines, titlesOf } from '@/data/productLines'
import { devicesIn, passes, useListRows } from '@/data/lists'
import { plantById, plantOptions } from '@/data/plants'
import { listOf } from '@/lists'
import { hasERPNext, sees, user } from '@/stores/session'
import { lastType } from '@/stores/views'
import { exportCsv } from '@/utils/exportCsv'
import { timeAgo } from '@/utils/format'

// Every list in the portal is this page. What a list shows is its entry in
// `lists/`, the way CRM's GenericList reads a DocType.
// With `embed` it is the body of that list inside another page, such as a tab of
// the live page, with no header and only as a list.
const props = defineProps({ plant: { type: String, default: null }, viewType: { type: String, default: '' }, embed: { type: String, default: null } })
const route = useRoute()
const router = useRouter()
// Somebody who is given one plant sees that plant's records only, and nothing asks
// them which: in the app Frappe's User Permission does it for every list.
const only = computed(() => props.plant ?? user.value.plant)

// The page header changes the view, the list holds the filters. So a type is
// only a way to look at the same records: List, Kanban or Gantt.
const list = computed(() => listOf(props.embed ?? route.meta.list))
const type = computed(() => props.embed ? 'list' : [props.viewType, lastType[list.value.key]].find((t) => list.value.types.includes(t)) ?? list.value.types[0])
watch([type, list], () => !props.embed && (lastType[list.value.key] = type.value), { immediate: true })
const openType = (viewType) => router.push({ name: route.name, params: { ...route.params, viewType } })

const quick = ref({})
// The one plant whose records show, if it is one: from the person or from the filter.
const at = computed(() => only.value ?? (quick.value.plant || null))
// Line shows only where a plant has more than one, and across plants it starts hidden.
const lined = computed(() => (at.value ? hasLines(at.value) : anyLines()))
// The devices the records of this list are about, at the plant in the filter.
const deviceCodes = computed(() => devicesIn(list.value.key, at.value))
const fields = computed(() => list.value.columns.filter((c) => !(only.value && c.type === 'plant') && !(c.type === 'line' && !lined.value) && !(c.erp && !hasERPNext.value)).map((c) => (c.key === 'device' && c.type !== 'link' ? { ...c, options: deviceCodes.value } : c.type === 'area' ? { ...c, options: areaTitles(at.value) } : c.type === 'line' ? { ...c, hidden: !at.value, options: titlesOf(at.value) } : c.alone && !hasERPNext.value ? { ...c, label: c.alone } : c)))
const filterFields = computed(() => fields.value.filter((f) => !(onePlant.value && f.key === 'plant')))
const sortable = computed(() => fields.value.filter((f) => f.type !== 'symbol'))
const byKey = (key) => fields.value.find((f) => f.key === key)
const quickFields = computed(() => list.value.quick.map(byKey).filter(Boolean))

const rem = (c) => (typeof c.width === 'number' ? 5.5 * c.width : parseFloat(c.width)) + 1
// On a tablet or a small laptop a list opens with the columns that fit: the
// first one, the status, then the others in order. Columns adds the rest.
const chosen = ref(null)
const room = computed(() => (belowLg.value ? 40 : belowXl.value ? 58 : Infinity))
const fitting = () => {
  const all = fields.value.filter((f) => !f.hidden).map((c) => ({ ...c, width: c.width ?? 1 }))
  const first = [all[0], ...all.slice(1).filter((c) => c.type === 'badge')]
  let left = room.value - 2 - first.reduce((sum, c) => sum + rem(c), 0)
  const rest = all.filter((c) => !first.includes(c) && (left -= rem(c)) >= 0)
  return all.filter((c) => first.includes(c) || rest.includes(c)).map((c) => c.key)
}
// On a Kanban the columns are the statuses.
const hiddenStatuses = ref([])
watch(list, () => (hiddenStatuses.value = [...(list.value.kanban?.hidden ?? [])]), { immediate: true })
const statuses = computed(() => Object.keys(byKey(list.value.status)?.theme ?? {}).map((key) => ({ key, label: key })))
const shownStatuses = computed({ get: () => statuses.value.map((s) => s.key).filter((k) => !hiddenStatuses.value.includes(k)), set: (keys) => (hiddenStatuses.value = statuses.value.map((s) => s.key).filter((k) => !keys.includes(k))) })
const shown = computed({ get: () => chosen.value ?? fitting(), set: (keys) => (chosen.value = keys) })

const filters = ref([])
const sort = ref([])
const selected = ref([])
// A link can bring its own filter: /downtime?state=Needs a reason
const fromLink = () => Object.entries(route.query).filter(([key]) => byKey(key))
const reset = () => {
  const link = fromLink()
  const isQuick = (key) => quickFields.value.some((f) => f.key === key)
  quick.value = Object.fromEntries(link.filter(([key]) => isQuick(key)))
  filters.value = link.length ? link.filter(([key]) => !isQuick(key)).map(([key, value]) => ({ key, op: 'is', value })) : (list.value.filters ?? []).map((f) => ({ ...f }))
  // A link that asks for more than what is open gets the newest first.
  sort.value = [...((link.length && list.value.sortAll) || list.value.sort || [])]
  chosen.value = null
}
watch([list, only], reset, { immediate: true })
watch(() => route.query, () => fromLink().length && reset())
const current = () => ({ type: type.value, quick: { ...quick.value }, filters: [...filters.value], sort: [...sort.value], shown: chosen.value && [...chosen.value] })
const apply = (saved) => {
  quick.value = saved.quick
  filters.value = saved.filters
  sort.value = saved.sort
  chosen.value = saved.shown
  openType(saved.type)
}

const applied = computed(() => [
  ...filters.value,
  ...Object.entries(quick.value).filter(([, v]) => v).map(([key, value]) => ({ key, value, op: key === 'device' || byKey(key)?.type && byKey(key).type !== 'title' ? 'is' : 'contains' })),
])
// Across plants a Kanban is one plant's board, and the list's own Plant filter
// says which. It carries over from the list and back. With no plant chosen the
// board shows nothing and asks for one; none is picked by default.
const onePlant = computed(() => type.value === 'kanban' && !only.value)
const board = computed(() => at.value)
watch(onePlant, (now) => {
  if (!now) return
  const set = filters.value.find((f) => f.key === 'plant' && f.op === 'is')
  if (set && !quick.value.plant) quick.value = { ...quick.value, plant: set.value }
  filters.value = filters.value.filter((f) => f.key !== 'plant')
}, { immediate: true })
const filtered = computed(() => applied.value.some((f) => !(onePlant.value && f.key === 'plant')))
const clear = () => {
  quick.value = {}
  filters.value = []
}

const rows = useListRows({ list, plant: only, filters: applied, sort, all: computed(() => type.value === 'kanban') })
const allows = (key, value) => applied.value.filter((f) => f.key === key).every((f) => passes({ [key]: value }, f))
const canMove = (row, to) => list.value.kanban.move(row, to, user.value)
const moved = (row, values, to) => {
  rows.update([row.key], values)
  toast.success(`${row[fields.value[0].key]} is now ${to}`)
}
const planned = (row, dates) => {
  rows.update([row.key], dates)
  toast.success(`${row[fields.value[0].key]} has new dates`)
}
const columns = computed(() => shown.value.map(byKey).filter(Boolean).map((c) => ({ ...c, align: c.align ?? 'left', width: c.width ?? 1 })))
// Below this the list scrolls sideways instead of squeezing its columns.
const minWidth = computed(() => `${columns.value.reduce((sum, c) => sum + rem(c), 2)}rem`)
const toggleSort = (c) => {
  const now = sort.value[0]
  sort.value = [{ key: c.key, direction: now?.key === c.key && now.direction === 'asc' ? 'desc' : 'asc' }]
}
const directionOf = (key) => sort.value.find((s) => s.key === key)?.direction

const openRow = (row) => list.value.route?.(row)
const crumbs = computed(() => [{ label: list.value.title, route: { name: route.name, params: route.params } }])

const create = computed(() => {
  const c = list.value.create
  return c && (user.value.edits || c.everyone) ? c : null
})
const form = shallowRef(null)
const formName = ref(null)
const formOpen = ref(false)
// A new record belongs to a plant: the one of the filter, or the one picked in the form.
const formPlant = ref(null)
const createNow = () => {
  if (create.value.route) return router.push(create.value.route())
  formPlant.value = at.value
  formName.value = create.value.form
  formOpen.value = true
}
watch([formName, formPlant, formOpen], ([name, plant, open]) => {
  if (open) form.value = plant || create.value.noPlant ? listForm(name, plant) : { title: create.value.label, save: 'Create', sections: [] }
})
const download = (picks) => {
  const picked = rows.data.filter((r) => !picks || picks.includes(r.key))
  exportCsv(`${list.value.key}.csv`, [columns.value.map((c) => c.label), ...picked.map((r) => columns.value.map((c) => (c.type === 'plant' ? plantById[r.plant]?.name : r[c.key]) ?? ''))])
}
const more = computed(() => [
  { label: 'Export', icon: 'lucide-download', onClick: () => download() },
  ...(list.value.links ?? []).map(({ route: to, ...link }) => ({ ...link, onClick: () => router.push(to(at.value)) })),
])
const bulk = computed(() => (list.value.bulk ?? []).filter((b) => user.value.edits || b.everyone))
const run = (action, keys, clearPicked) => {
  const fit = action.only ? rows.data.filter((r) => keys.includes(r.key) && action.only(r)).map((r) => r.key) : keys
  const count = (n) => `${n} ${n === 1 ? list.value.noun[0] : list.value.noun[1]}`
  if (action.values) rows.update(fit, action.values(user.value))
  // Some picked rows can't take it: a P1 alarm is never shelved.
  if (fit.length < keys.length) toast.info(`${action.done} ${count(fit.length)}`, { description: `Not possible for ${count(keys.length - fit.length)}` })
  else toast.success(`${action.done} ${count(fit.length)}`)
  clearPicked()
}
const textOf = (row) => {
  const { text } = list.value.phone(row)
  return !only.value && list.value.quick[0] === 'plant' ? `${plantById[row.plant].name}, ${text}` : text
}
const endOf = (row) => {
  const { end } = list.value.phone(row)
  return byKey(end)?.type === 'date' ? timeAgo(row[end]) : row[end]
}
</script>

<template>
  <AppHeader v-if="!embed" :items="crumbs" >
    <template v-if="list.types.length > 1" #view>
      <ViewSwitcher :list-key="list.key" :types="list.types" :type="type" :current="current" @open="openType" @apply="apply" />
    </template>
    <Button v-if="create" variant="solid" :label="create.label" icon-left="lucide-plus" @click="createNow" />
    <template #phone>
      <Button v-if="create" variant="ghost" icon="lucide-plus" :label="create.label" @click="createNow" />
    </template>
  </AppHeader>

  <div class="flex min-h-0 flex-1 flex-col">
    <StoppedPlants v-if="list.key === 'plants'" class="mx-3 mt-4 sm:mx-5" />
    <div class="flex items-start justify-between gap-2 px-3 pb-3 pt-4 sm:px-5">
      <template v-if="isPhone">
        <ViewSwitcher v-if="!embed && list.types.length > 1 && list.phone" plain :list-key="list.key" :types="list.types" :type="type" :current="current" @open="openType" @apply="apply" />
        <QuickFilters v-model="quick" :fields="[onePlant ? byKey('plant') : fields[0]]" class="flex-1" />
        <FilterButton v-model="filters" :fields="filterFields" />
      </template>
      <template v-else>
        <QuickFilters v-model="quick" :fields="quickFields" />
        <div class="flex shrink-0 items-center gap-2">
          <Button icon="lucide-refresh-cw" label="Refresh" :loading="rows.loading" @click="rows.reload()" />
          <FilterButton v-model="filters" :fields="filterFields" />
          <SortButton v-model="sort" :fields="sortable" />
          <ColumnsButton v-if="type === 'list'" v-model="shown" :fields="fields" @reset="chosen = null" />
          <ColumnsButton v-else-if="type === 'kanban'" v-model="shownStatuses" :fields="statuses" free @reset="hiddenStatuses = [...(list.kanban.hidden ?? [])]" />
          <Dropdown :options="more" align="end">
            <Button icon="lucide-ellipsis" label="More" />
          </Dropdown>
        </div>
      </template>
    </div>

    <EmptyState
      v-if="rows.error"
      icon="lucide-cloud-off"
      :title="`${list.title} could not load`"
      :text="rows.error.message"
      :action="{ label: 'Try again', iconLeft: 'lucide-refresh-cw', onClick: () => rows.reload() }"
      class="flex-1"
    />
    <div v-else-if="!rows.data" class="flex-1 space-y-2 px-3 sm:px-5" aria-busy="true">
      <Skeleton class="h-8 rounded-4" />
      <Skeleton v-for="i in 10" :key="i" class="h-9 rounded-4" />
    </div>
    <EmptyState
      v-else-if="onePlant && !board"
      icon="lucide-factory"
      title="Select a plant to see its board"
      :text="`A board shows the ${list.noun[1]} of one plant.`"
      class="flex-1"
    >
      <Select :model-value="null" :options="plantOptions" placeholder="Plant" class="mt-2 w-48" aria-label="Plant" @update:model-value="(id) => (quick = { ...quick, plant: id })" />
    </EmptyState>
    <EmptyState
      v-else-if="!rows.data.length"
      :icon="filtered ? 'lucide-search-x' : list.icon"
      :title="`No ${list.noun[1]} found`"
      :text="filtered ? 'Nothing matches these filters.' : list.empty"
      :action="filtered ? { label: 'Clear filters', onClick: clear } : create ? { label: create.label, iconLeft: 'lucide-plus', onClick: createNow } : undefined"
      class="flex-1"
    />

    <div v-else-if="type === 'cards' || (isPhone && !list.phone)" class="flex-1 overflow-y-auto px-3 pb-5 sm:px-5">
      <PlantCards :rows="rows.data" />
    </div>

    <KanbanView
      v-else-if="type === 'kanban'"
      :list="list"
      :rows="rows.data"
      :plant="board"
      :fields="fields"
      :allows="allows"
      :move="canMove"
      :create="create"
      v-model:hidden="hiddenStatuses"
      @update="moved"
      @create="createNow"
    />
    <GanttView v-else-if="type === 'gantt'" :list="list" :rows="rows.data" :plant="at" :edits="user.edits" @update="planned" />

    <List v-else-if="isPhone" class="list-row-px-3" :columns="['minmax(0,1fr)', 'auto']">
      <FeedRows v-slot="{ item }" :items="rows.data">
        <FeedRow :route="openRow(item)" class="py-3">
          <ListCell>
            <div class="min-w-0">
              <div class="truncate text-base-medium text-ink-gray-8">{{ list.phone(item).title }}</div>
              <div class="mt-1.5 truncate text-sm text-ink-gray-5">{{ textOf(item) }}</div>
            </div>
          </ListCell>
          <ListCell class="flex-col !items-end gap-1.5">
            <ListValue v-if="list.phone(item).badge" :column="byKey(list.phone(item).badge)" :row="item" />
            <span v-if="list.phone(item).end" class="text-sm text-ink-gray-5">{{ endOf(item) }}</span>
          </ListCell>
        </FeedRow>
      </FeedRows>
    </List>

    <ListView
      v-else
      :key="list.key"
      class="h-full"
      :style="{ width: '100%', minWidth }"
      :columns="columns"
      :rows="rows.data"
      row-key="key"
      :options="{
        getRowRoute: list.route ? openRow : null,
        selectable: true,
        showTooltip: false,
        resizeColumn: true,
        rowHeight: 40,
        selectionText: (n) => `${n} ${n === 1 ? list.noun[0] : list.noun[1]} selected`,
      }"
      @update:selections="(s) => (selected = [...s])"
    >
      <ListHeader class="mx-3 sm:mx-5">
        <ListHeaderItem v-for="c in columns" :key="c.key" :item="c">
          <Button
            variant="ghost"
            size="sm"
            class="!h-4 !px-0 !text-sm !font-normal !text-ink-gray-5 hover:!bg-transparent hover:!text-ink-gray-8"
            :label="c.label"
            :icon-right="directionOf(c.key) ? (directionOf(c.key) === 'asc' ? 'lucide-arrow-up' : 'lucide-arrow-down') : undefined"
            @click="toggleSort(c)"
          />
        </ListHeaderItem>
      </ListHeader>
      <ListRows class="flex-1">
        <ListRow v-for="row in rows.data" :key="row.key" v-slot="{ column }" :row="row" class="mx-3 sm:mx-5">
          <ListRowItem :column="column" :row="row" :item="row[column.key]" :align="column.align">
            <ListValue :column="column" :row="row" />
          </ListRowItem>
        </ListRow>
      </ListRows>
      <ListSelectBanner>
        <template #actions="{ selections, unselectAll }">
          <div class="flex items-center gap-1">
            <Button v-for="b in bulk" :key="b.label" variant="ghost" :label="b.label" :icon-left="b.icon" @click="run(b, [...selections], unselectAll)" />
            <Button variant="ghost" label="Export" icon-left="lucide-download" @click="download([...selections])" />
          </div>
        </template>
      </ListSelectBanner>
    </ListView>

    <ListFooter
      v-if="rows.data?.length && type !== 'kanban'"
      v-model="rows.pageLength"
      class="border-t border-outline-gray-1 px-3 py-2 sm:px-5"
      :options="{ rowCount: rows.data.length, totalCount: rows.total, pageLengthOptions: [20, 50, 100] }"
      @load-more="rows.loadMore()"
    />
  </div>
  <FormDialog v-model:open="formOpen" v-model:plant="formPlant" :form="form" :plants="only || create?.noPlant ? null : plantOptions" />
</template>
