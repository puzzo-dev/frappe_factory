<script setup>
import { Badge } from 'frappe-ui'
import { statusTheme } from '@/data/plants'
import { number, timeAgo } from '@/utils/format'

// A person scanning plants asks, in this order: is it all right, how much has
// it made, how well, and does anything need me. So the status sits on the
// name's line, output leads, and OEE and alarms follow in columns that end at
// the card's edge. Every card has the same places: a figure that is not known
// is a dash, never another figure.
defineProps({ rows: { type: Array, required: true } })
</script>

<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
    <RouterLink
      v-for="p in rows"
      :key="p.name"
      :to="{ name: 'Plant', params: { plant: p.name } }"
      class="rounded-6 border border-outline-gray-1 bg-surface-base p-4 hover:bg-surface-gray-1"
    >
      <div class="flex h-5 items-center justify-between gap-3">
        <span class="truncate text-lg-medium text-ink-gray-9">{{ p.title }}</span>
        <Badge :theme="statusTheme[p.status]" :label="p.status" class="shrink-0" />
      </div>
      <div class="mt-1.5 flex items-center justify-between gap-3 text-sm text-ink-gray-5">
        <span class="truncate">{{ p.makes }}, {{ p.site }}</span>
        <span class="shrink-0">Last data {{ timeAgo(p.seen) }}</span>
      </div>
      <dl class="mt-5 grid grid-cols-[minmax(0,1fr)_3.5rem_3.5rem] items-baseline gap-x-3 gap-y-1.5">
        <dt class="row-start-1 text-sm text-ink-gray-5">Output today</dt>
        <dd class="row-start-2 truncate text-sm text-ink-gray-5">
          <span class="text-2xl-semibold tabular-nums text-ink-gray-9">{{ number(p.made) || '—' }}</span>
          <template v-if="p.made != null"> of {{ number(p.planned) }} {{ p.unit }}</template>
        </dd>
        <dt class="row-start-1 text-end text-sm text-ink-gray-5">OEE</dt>
        <dd class="row-start-2 text-end text-lg-medium tabular-nums text-ink-gray-8">{{ p.oee == null ? '—' : `${p.oee}%` }}</dd>
        <dt class="row-start-1 text-end text-sm text-ink-gray-5">Alarms</dt>
        <dd class="row-start-2 text-end text-lg-medium tabular-nums text-ink-gray-8">{{ p.alarms ?? '—' }}</dd>
      </dl>
    </RouterLink>
  </div>
</template>
