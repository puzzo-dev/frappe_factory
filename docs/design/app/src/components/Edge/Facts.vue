<script setup>
import { Badge } from 'frappe-ui'
defineProps({ rows: { type: Array, required: true } })
</script>

<template>
  <dl class="divide-y divide-outline-gray-1">
    <div v-for="r in rows" :key="r.label" class="flex items-center gap-4 py-2.5 text-p-base">
      <dt class="w-36 shrink-0 text-ink-gray-5">{{ r.label }}</dt>
      <dd class="min-w-0 flex-1 text-ink-gray-8">{{ r.value }}</dd>
      <Badge v-if="r.badge" :label="r.badge[0]" :theme="r.badge[1]" />
    </div>
  </dl>
</template>
