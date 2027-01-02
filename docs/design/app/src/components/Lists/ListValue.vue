<script setup>
import { Avatar, Badge, Button, Progress, Tooltip, toast } from 'frappe-ui'
import { computed } from 'vue'
import SymbolDrawing from '@/components/custom/SymbolDrawing.vue'
import { symbolById } from '@/data/hmi'
import { MAX_PINS, isPinned, togglePin } from '@/data/pins'
import { plantById } from '@/data/plants'
import { duration, fullDate, number, timeAgo } from '@/utils/format'

// One cell of a list, drawn by the column's type, like CRM's GenericCell.
const props = defineProps({ column: { type: Object, required: true }, row: { type: Object, required: true } })
const value = computed(() => props.row[props.column.key])
const theme = computed(() => props.column.theme?.[value.value] ?? 'gray')
const text = computed(() => {
  const { type, unit, show } = props.column
  if (show) return show(props.row)
  if (value.value == null || value.value === '') return props.column.blank ?? ''
  if (type === 'device' && Array.isArray(value.value)) return value.value.length > 1 ? `${value.value[0]} to ${value.value.at(-1)}` : value.value[0]
  if (type === 'plant') return plantById[value.value]?.name ?? value.value
  if (type === 'moment') return fullDate(value.value)
  if (type === 'duration') return duration(value.value)
  if (type === 'percent') return `${number(value.value)}%`
  if (type === 'number') return [number(value.value), typeof unit === 'function' ? unit(props.row) : unit].filter(Boolean).join(' ')
  return value.value
})
const pin = () => {
  const { plant, name, title } = props.row
  if (togglePin(plant, name)) toast.success(isPinned(plant, name) ? `${title} is pinned under Trends` : `${title} is no longer pinned`)
  else toast.info(`${MAX_PINS} tags are pinned already`, { description: 'Take one off under Trends first.' })
}
</script>

<template>
  <Badge v-if="column.type === 'badge' && value" :theme="theme" :label="column.labels?.[value] ?? value" />
  <Button v-else-if="column.type === 'pin' && value" variant="ghost" size="sm" :icon="value === 'Yes' ? 'lucide-pin-off' : 'lucide-pin'" :class="value === 'No' && '!text-ink-gray-4'" :label="`${value === 'Yes' ? 'Unpin' : 'Pin'} ${row.title}`" @click.stop.prevent="pin" />
  <Tooltip v-else-if="column.type === 'date'" :text="fullDate(value)" :disabled="!value">
    <div class="truncate text-base">{{ timeAgo(value) }}</div>
  </Tooltip>
  <div v-else-if="column.type === 'user' && value" class="flex min-w-0 items-center gap-2">
    <Avatar :label="value" size="sm" class="shrink-0" />
    <span class="truncate text-base">{{ value }}</span>
  </div>
  <div v-else-if="column.type === 'progress' && value != null" class="flex shrink-0 items-center gap-2">
    <div class="w-14 shrink-0"><Progress :value="value" size="sm" :aria-label="column.label" /></div>
    <span class="w-9 text-right text-base tabular-nums">{{ value }}%</span>
  </div>
  <div v-else-if="column.type === 'symbol'" class="flex min-w-0 items-center gap-3">
    <SymbolDrawing v-if="row.kind" :kind="row.kind" class="size-7 shrink-0" />
    <SymbolDrawing v-else-if="symbolById(row.symbol ?? row.name)" :symbol="symbolById(row.symbol ?? row.name)" class="size-7 shrink-0" />
    <span class="truncate text-base">{{ value }}</span>
  </div>
  <div v-else class="truncate text-base" :class="[/number|percent|duration/.test(column.type) && 'tabular-nums', !value && value !== 0 && 'text-ink-gray-4']">
    {{ text }}
  </div>
</template>
