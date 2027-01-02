<script setup>
import { Avatar, Badge, Button, Progress } from 'frappe-ui'
import { ref } from 'vue'
import { openSite } from '@/utils/openSite'

// The panel beside a record: collapsible groups of label and value, as in CRM.
// A field is { label, value } and may have `badge` (a theme), `route`, `user`,
// `progress`, or `site`: a page of ERPNext, which opens beside this one.
defineProps({ sections: { type: Array, required: true } })
const closed = ref([])
const toggle = (label) => (closed.value = closed.value.includes(label) ? closed.value.filter((l) => l !== label) : [...closed.value, label])
</script>

<template>
  <section v-for="s in sections" :key="s.label" class="border-t border-outline-gray-1 px-5 py-3">
    <Button
      variant="ghost"
      class="-ms-2 !text-base-medium"
      :label="s.label"
      :icon-left="closed.includes(s.label) ? 'lucide-chevron-right' : 'lucide-chevron-down'"
      :aria-expanded="!closed.includes(s.label)"
      @click="toggle(s.label)"
    />
    <dl v-if="!closed.includes(s.label)" class="mt-1">
      <div v-for="(f, i) in s.fields" :key="`${f.label} ${i}`" class="flex min-h-8 items-start gap-3 py-1.5 text-base">
        <dt class="w-28 shrink-0 text-ink-gray-5">{{ f.label }}</dt>
        <dd class="min-w-0 flex-1 text-ink-gray-8">
          <Badge v-if="f.badge" :theme="f.badge" :label="f.value" />
          <span v-else-if="f.user" class="flex items-center gap-2">
            <Avatar :label="f.value" size="sm" />
            <RouterLink v-if="f.route" :to="f.route" class="underline decoration-outline-gray-3 underline-offset-2 hover:decoration-outline-gray-5">{{ f.value }}</RouterLink>
            <template v-else>{{ f.value }}</template>
          </span>
          <RouterLink v-else-if="f.route" :to="f.route" class="underline decoration-outline-gray-3 underline-offset-2 hover:decoration-outline-gray-5">{{ f.value }}</RouterLink>
          <Button v-else-if="f.site" variant="ghost" class="-my-1.5 -ms-2 !max-w-full" icon-right="lucide-external-link" :label="f.value" @click="openSite(f.value, f.site)" />
          <span v-else-if="f.progress != null" class="block space-y-1.5 pt-1">
            <Progress :value="f.progress" size="sm" :aria-label="f.label" />
            <span class="block text-sm text-ink-gray-5">{{ f.value }}</span>
          </span>
          <template v-else>{{ f.value || 'Not set' }}</template>
        </dd>
      </div>
    </dl>
  </section>
</template>
