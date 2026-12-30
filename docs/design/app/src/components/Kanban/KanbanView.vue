<script setup>
import { Button, Dropdown, ScrollArea, TabList, TabPanel, TabTrigger, Tabs, toast } from 'frappe-ui'
import Draggable from 'vuedraggable'
import { computed, ref, watch } from 'vue'
import { isPhone } from '@/composables/screen'
import KanbanCard from './KanbanCard.vue'

// A list's records in columns, one for each value of its status field: CRM's
// KanbanView, with the same drag and drop package.
const props = defineProps({
  list: { type: Object, required: true },
  rows: { type: Array, required: true },
  // A board is one plant's, as ERPNext's Task board is one project's.
  plant: { type: String, required: true },
  // the list's fields that may show here (a plant's own list has no Plant)
  fields: { type: Array, required: true },
  // whether a column's status passes the filters that are set
  allows: { type: Function, required: true },
  // (row, column) => the values that move it there, or why it can't
  move: { type: Function, required: true },
  create: { type: Object, default: null },
})
const emit = defineEmits(['update', 'create'])

const PAGE = 20
const kanban = computed(() => props.list.kanban)
const field = computed(() => props.list.columns.find((c) => c.key === props.list.status))
const title = computed(() => props.list.columns[0])
const cardFields = computed(() => kanban.value.fields.map((key) => props.fields.find((f) => f.key === key)).filter(Boolean))

const order = ref([])
const hidden = ref([])
const limits = ref({})
watch(() => props.list, () => ((order.value = Object.keys(field.value.theme)), (hidden.value = [...(kanban.value.hidden ?? [])]), (limits.value = {})), { immediate: true })

const dots = { gray: 'text-ink-gray-5', blue: 'text-ink-blue-6', green: 'text-ink-green-6', amber: 'text-ink-amber-6', red: 'text-ink-red-6', violet: 'text-ink-violet-6' }
const columns = computed(() =>
  order.value
    .filter((name) => !hidden.value.includes(name) && props.allows(field.value.key, name))
    .map((name) => {
      const all = props.rows.filter((r) => r.plant === props.plant && r[field.value.key] === name)
      return { name, dot: dots[field.value.theme[name]], count: all.length, rows: all.slice(0, limits.value[name] ?? PAGE) }
    }),
)
const setOrder = (list) => (order.value = [...list.map((c) => c.name), ...order.value.filter((n) => !list.some((c) => c.name === n))])
const loadMore = (name) => (limits.value = { ...limits.value, [name]: (limits.value[name] ?? PAGE) + PAGE })

const place = (row, to) => {
  const result = props.move(row, to)
  if (typeof result === 'string') toast.info(`${row[title.value.key]} stays in ${row[field.value.key]}`, { description: result })
  else emit('update', row, result, to)
}
// Nothing is moved here: the board follows the records, so a card that may
// not move goes back to where it was.
const dropped = (event, to) => event.added && place(event.added.element, to)
const movesOf = (row) =>
  columns.value
    .filter((c) => c.name !== row[field.value.key] && typeof props.move(row, c.name) !== 'string')
    .map((c) => ({ label: c.name, onClick: () => place(row, c.name) }))

const open = ref(null)
watch(columns, (now) => { if (!now.some((c) => c.name === open.value)) open.value = (now.find((c) => c.count) ?? now[0])?.name }, { immediate: true })
</script>

<template>
  <!-- One column at a time on a phone, as CRM does. -->
  <Tabs v-if="isPhone" v-model="open" class="flex min-h-0 flex-1 flex-col">
    <TabList class="shrink-0 overflow-x-auto px-3">
      <TabTrigger v-for="c in columns" :key="c.name" :value="c.name">
        <span class="size-2 shrink-0 rounded-full bg-current" :class="c.dot" aria-hidden="true" />
        {{ c.name }}
        <span class="text-sm tabular-nums text-ink-gray-5">{{ c.count }}</span>
      </TabTrigger>
    </TabList>
    <TabPanel v-for="c in columns" :key="c.name" :value="c.name" class="min-h-0 flex-1 space-y-2 overflow-y-auto px-3 pb-6 pt-3">
      <KanbanCard v-for="row in c.rows" :key="row.name" :row="row" :title="title" :fields="cardFields" :route="list.route?.(row)" :moves="movesOf(row)" />
      <p v-if="!c.count" class="py-10 text-center text-sm text-ink-gray-5">Nothing in {{ c.name }}</p>
      <Button v-if="c.rows.length < c.count" label="Load More" @click="loadMore(c.name)" />
    </TabPanel>
  </Tabs>

  <ScrollArea v-else orientation="horizontal" class="min-h-0 flex-1" viewport-class="[&>div]:flex [&>div]:h-full">
    <Draggable :model-value="columns" item-key="name" handle="[data-column-header]" class="mx-2.5 flex pb-3.5" @update:model-value="setOrder">
      <template #item="{ element: column }">
        <section class="flex w-72 min-w-72 flex-col gap-2.5 rounded-6 p-2.5 hover:bg-surface-gray-2" :aria-label="column.name">
          <div class="group flex h-7 cursor-grab items-center justify-between gap-2" data-column-header>
            <div class="flex min-w-0 items-center gap-2 px-1.5 text-base">
              <span class="mx-1 size-2 shrink-0 rounded-full bg-current" :class="column.dot" aria-hidden="true" />
              <span class="truncate text-ink-gray-9">{{ column.name }}</span>
              <span class="text-sm tabular-nums text-ink-gray-4">{{ column.count }}</span>
            </div>
            <div class="flex">
              <Dropdown :options="[{ label: 'Hide column', icon: 'lucide-eye-off', onClick: () => hidden.push(column.name) }]" align="end">
                <Button variant="ghost" icon="lucide-ellipsis" :label="`${column.name}, options`" />
              </Dropdown>
              <Button v-if="create" variant="ghost" icon="lucide-plus" :label="create.label" @click="emit('create')" />
            </div>
          </div>
          <ScrollArea class="min-h-0 flex-1" viewport-class="[&>div]:flex [&>div]:min-h-full [&>div]:flex-col [&>div]:gap-2">
            <Draggable
              :model-value="column.rows"
              group="cards"
              item-key="name"
              :sort="false"
              :delay="200"
              delay-on-touch-only
              class="flex min-h-24 flex-1 flex-col gap-2"
              @change="(e) => dropped(e, column.name)"
            >
              <template #item="{ element: row }">
                <KanbanCard :row="row" :title="title" :fields="cardFields" :route="list.route?.(row)" :moves="movesOf(row)" />
              </template>
            </Draggable>
            <Button v-if="column.rows.length < column.count" class="self-center" label="Load More" @click="loadMore(column.name)" />
          </ScrollArea>
        </section>
      </template>
    </Draggable>
    <div v-if="hidden.length" class="min-w-64 shrink-0 pe-5 pt-2.5">
      <Dropdown :options="hidden.map((name) => ({ label: name, onClick: () => (hidden = hidden.filter((h) => h !== name)) }))">
        <Button class="w-full" label="Add column" icon-left="lucide-plus" />
      </Dropdown>
    </div>
  </ScrollArea>
</template>
