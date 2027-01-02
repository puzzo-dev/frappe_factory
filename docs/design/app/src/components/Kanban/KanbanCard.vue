<script setup>
import { Button, Dropdown } from 'frappe-ui'
import { computed } from 'vue'
import ListValue from '@/components/Lists/ListValue.vue'

// A card of CRM's KanbanView, with its classes: the title, a line, the values
// without their labels, and a foot as on CRM's Tasks (the record it belongs to) and
// Deals (how many it has). A value has to say by itself what it is: "Due 22 Nov".
const props = defineProps({
  row: { type: Object, required: true },
  title: { type: Object, required: true },
  fields: { type: Array, required: true },
  // { key, icon, route } for the record it belongs to, or [{ key, icon, label }] for counts
  foot: { type: [Object, Array], default: null },
  route: { type: Object, default: null },
  // the columns this card may move to, for people who don't drag
  moves: { type: Array, default: () => [] },
})
const filled = computed(() => props.fields.filter((f) => (f.text ? f.text(props.row) : props.row[f.key] != null && props.row[f.key] !== '')))
const link = computed(() => (props.foot && !Array.isArray(props.foot) && props.row[props.foot.key] ? props.foot : null))
const counts = computed(() => (Array.isArray(props.foot) ? props.foot.filter((c) => props.row[c.key] != null) : []))
</script>

<template>
  <div class="relative flex flex-col rounded-6 border border-outline-gray-1 bg-surface-base px-3.5 pb-2.5 pt-3 text-base text-ink-gray-9" :data-name="row.name">
    <RouterLink
      v-if="route"
      :to="route"
      class="absolute inset-0 rounded-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gray-4"
      :aria-label="row[title.key]"
    />
    <div class="pointer-events-none relative flex h-5 items-center text-base-medium"><ListValue :column="title" :row="row" /></div>
    <div class="my-2.5 h-px border-b border-outline-gray-1" />
    <div class="pointer-events-none relative flex flex-col gap-3.5">
      <div v-for="f in filled" :key="f.key" class="truncate" :title="f.label">
        <template v-if="f.text">{{ f.text(row) }}</template>
        <ListValue v-else :column="f" :row="row" />
      </div>
    </div>
    <template v-if="link || counts.length || moves.length">
      <div class="mb-2 mt-2.5 h-px border-b border-outline-gray-1" />
      <div class="relative flex min-h-7 items-center justify-between gap-2">
        <Button v-if="link" class="-ms-2" variant="ghost" size="sm" :icon-left="link.icon" :label="row[link.key]" :route="link.route(row)" />
        <div v-else class="pointer-events-none flex items-center gap-3 text-ink-gray-5">
          <span v-for="c in counts" :key="c.key" class="flex items-center gap-1.5" :title="c.label">
            <span :class="c.icon" class="size-4" aria-hidden="true" />
            <span class="tabular-nums">{{ row[c.key] }}</span>
            <span class="sr-only">{{ c.label }}</span>
          </span>
        </div>
        <Dropdown v-if="moves.length" :options="[{ group: 'Move to', options: moves }]" align="end">
          <Button variant="ghost" size="sm" icon="lucide-ellipsis" :label="`Move ${row[title.key]}`" />
        </Dropdown>
      </div>
    </template>
  </div>
</template>
