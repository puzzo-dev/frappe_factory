<script setup>
import { List, ListCell, ListHeader, ListHeaderCell, ListRow, ListRows } from 'frappe-ui/list'
import { computed } from 'vue'
import ListValue from '@/components/Lists/ListValue.vue'
import { belowLg, belowXl, isPhone } from '@/composables/screen'

// A short table inside a record: a child table, or the records linked to it.
// Columns are the ones a list page uses. The `cell` slot replaces one cell and
// the `end` slot adds a control at the end of each row.
const props = defineProps({
  columns: { type: Array, required: true },
  rows: { type: Array, required: true },
  route: { type: Function, default: null },
  height: { type: Number, default: 44 },
  end: { type: String, default: null },
  // What there is room for in rem on a tablet, where the table is in a window.
  room: { type: Number, default: 38 },
})
// A phone shows the first column and those marked `phone`. Between a phone and
// `xl` the others join them, in order, while there is room.
const rem = (c) => (typeof c.width === 'string' ? parseFloat(c.width) : 5 * (c.width ?? 1)) + 1
const wide = (list) => list.reduce((sum, c) => sum + rem(c), props.end ? parseFloat(props.end) + 1.5 : 0.5)
const shown = computed(() => {
  const main = props.columns.filter((c, i) => !i || c.phone)
  if (isPhone.value) return main
  if (!belowXl.value) return props.columns
  let left = (belowLg.value ? props.room : 40) - wide(main)
  const rest = props.columns.filter((c) => !main.includes(c) && (left -= rem(c)) >= 0)
  return props.columns.filter((c) => main.includes(c) || rest.includes(c))
})
const tracks = computed(() => [
  ...shown.value.map((c) => (typeof c.width === 'string' ? c.width : `minmax(0,${c.width ?? 1}fr)`)),
  ...(props.end ? [props.end] : []),
])
// Below this the table scrolls in its own box instead of squeezing its columns.
const minWidth = computed(() => (isPhone.value ? null : `${wide(shown.value)}rem`))
</script>

<template>
  <div class="-mx-3 overflow-x-auto">
  <List :style="{ minWidth }" class="list-gap-4 list-row-px-3" :columns="tracks" :row-height="height">
    <ListHeader v-if="!isPhone">
      <ListHeaderCell v-for="c in shown" :key="c.key" :class="c.align === 'right' && 'justify-end'">{{ c.label }}</ListHeaderCell>
      <ListHeaderCell v-if="end" />
    </ListHeader>
    <ListRows v-slot="{ item }" :items="rows">
      <ListRow :route="route?.(item)">
        <ListCell v-for="(c, i) in shown" :key="c.key" :class="[c.align === 'right' && 'justify-end', i ? 'text-ink-gray-7' : 'text-ink-gray-8']">
          <slot name="cell" :column="c" :row="item"><ListValue :column="c" :row="item" /></slot>
        </ListCell>
        <ListCell v-if="end" class="justify-end"><slot name="end" :row="item" /></ListCell>
      </ListRow>
    </ListRows>
  </List>
  </div>
</template>
