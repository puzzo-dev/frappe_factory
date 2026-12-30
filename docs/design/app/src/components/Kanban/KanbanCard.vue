<script setup>
import { Button, Dropdown } from 'frappe-ui'
import { computed } from 'vue'
import ListValue from '@/components/Lists/ListValue.vue'

// A record on the board: its title, then a few of its fields.
const props = defineProps({
  row: { type: Object, required: true },
  title: { type: Object, required: true },
  fields: { type: Array, required: true },
  route: { type: Object, default: null },
  // the columns this card may move to, for people who don't drag
  moves: { type: Array, default: () => [] },
})
const filled = computed(() => props.fields.filter((f) => props.row[f.key] != null && props.row[f.key] !== ''))
</script>

<template>
  <div class="group relative rounded-6 border border-outline-gray-1 bg-surface-base px-3.5 pb-3 pt-3 text-base text-ink-gray-9" :data-name="row.name">
    <RouterLink
      v-if="route"
      :to="route"
      class="absolute inset-0 rounded-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gray-4"
      :aria-label="row[title.key]"
    />
    <div class="pointer-events-none relative flex h-5 items-center truncate text-base-medium">
      <ListValue :column="title" :row="row" />
    </div>
    <div class="my-2.5 h-px border-b border-outline-gray-1" />
    <dl class="pointer-events-none relative space-y-2.5">
      <div v-for="f in filled" :key="f.key" class="flex min-w-0 items-center justify-between gap-3">
        <dt class="shrink-0 text-base text-ink-gray-5">{{ f.label }}</dt>
        <dd class="flex min-w-0 justify-end"><ListValue :column="f" :row="row" /></dd>
      </div>
    </dl>
    <div v-if="moves.length" class="absolute right-2 top-2 z-10 rounded-4 bg-surface-base focus-within:opacity-100 group-hover:opacity-100 has-[[data-state=open]]:opacity-100 sm:opacity-0">
      <Dropdown :options="[{ group: 'Move to', options: moves }]" align="end">
        <Button variant="ghost" size="sm" icon="lucide-ellipsis" :label="`Move ${row[title.key]}`" />
      </Dropdown>
    </div>
  </div>
</template>
