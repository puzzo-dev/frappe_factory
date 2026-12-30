<script setup>
import { List, ListCell, ListHeader, ListHeaderCell, ListRow, ListRows } from 'frappe-ui/list'
import { computed } from 'vue'
import ListValue from '@/components/Lists/ListValue.vue'
import { isPhone } from '@/composables/screen'

// A short table inside a record: a child table, or the records linked to it.
// Columns are the ones a list page uses. The `cell` slot replaces one cell and
// the `end` slot adds a control at the end of each row.
const props = defineProps({
  columns: { type: Array, required: true },
  rows: { type: Array, required: true },
  route: { type: Function, default: null },
  height: { type: Number, default: 44 },
  end: { type: String, default: null },
})
const shown = computed(() => (isPhone.value ? props.columns.filter((c, i) => !i || c.phone) : props.columns))
const tracks = computed(() => [
  ...shown.value.map((c) => (typeof c.width === 'string' ? c.width : `minmax(0,${c.width ?? 1}fr)`)),
  ...(props.end ? [props.end] : []),
])
</script>

<template>
  <List class="-mx-3 list-gap-4 list-row-px-3" :columns="tracks" :row-height="height">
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
</template>
