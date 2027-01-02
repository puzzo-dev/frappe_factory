<script setup>
import { Badge } from 'frappe-ui'
import { statusTheme } from '@/data/plants'
import { number, timeAgo } from '@/utils/format'
import { pageOf } from '@/utils/pageOf'

// A person scanning plants asks, in this order: is it all right, how much has
// it made, how well, and does anything need me. So the status sits on the
// name's line, output leads with OEE beside it, and the plant's open records
// follow in columns that are the same on every card. Each opens that
// list with the plant in its filter. A figure that is not known is a dash, never another figure.
defineProps({ rows: { type: Array, required: true } })
const figures = [
  { key: 'alarms', label: 'Alarms', to: 'Alarms' },
  { key: 'trips', label: 'Trips', to: 'Trips' },
  { key: 'holds', label: 'Holds', to: 'Holds' },
  { key: 'stops', label: 'Stops', to: 'Downtime' },
]
const to = (p, name) => pageOf(name, p.name)
</script>

<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
    <div v-for="p in rows" :key="p.name" class="rounded-6 border border-outline-gray-1 bg-surface-base">
      <RouterLink :to="to(p, 'Plant')" class="block rounded-t-6 p-4 hover:bg-surface-gray-1">
        <div class="flex h-5 items-center justify-between gap-3">
          <span class="truncate text-lg-medium text-ink-gray-9">{{ p.title }}</span>
          <Badge :theme="statusTheme[p.status]" :label="p.status" class="shrink-0" />
        </div>
        <div class="mt-1.5 flex items-center justify-between gap-3 text-sm text-ink-gray-5">
          <span class="truncate">{{ p.makes }}, {{ p.site }}</span>
          <span class="shrink-0">Last data {{ timeAgo(p.seen) }}</span>
        </div>
        <dl class="mt-5 grid grid-cols-[minmax(0,1fr)_3.5rem] items-baseline gap-x-3 gap-y-1.5">
          <dt class="row-start-1 text-sm text-ink-gray-5">Output today</dt>
          <dd class="row-start-2 truncate text-sm text-ink-gray-5">
            <span class="text-2xl-semibold tabular-nums text-ink-gray-9">{{ number(p.made) || '—' }}</span>
            <template v-if="p.made != null"> of {{ number(p.planned) }} {{ p.unit }}</template>
          </dd>
          <dt class="row-start-1 text-end text-sm text-ink-gray-5">OEE</dt>
          <dd class="row-start-2 text-end text-lg-medium tabular-nums text-ink-gray-8">{{ p.oee == null ? '—' : `${p.oee}%` }}</dd>
        </dl>
      </RouterLink>
      <dl class="grid grid-cols-4 border-t border-outline-gray-1 px-2 py-2">
        <RouterLink v-for="f in figures" :key="f.key" :to="to(p, f.to)" class="rounded-4 px-2 py-1.5 hover:bg-surface-gray-2">
          <dt class="truncate text-sm text-ink-gray-5">{{ f.label }}</dt>
          <dd class="mt-1.5 text-base-medium tabular-nums" :class="p[f.key] ? 'text-ink-gray-8' : 'text-ink-gray-4'">{{ p[f.key] ?? '—' }}</dd>
        </RouterLink>
      </dl>
    </div>
  </div>
</template>
