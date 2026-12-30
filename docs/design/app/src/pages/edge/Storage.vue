<script setup>
import { Select, toast } from 'frappe-ui'
import EdgePage from '@/components/Edge/EdgePage.vue'
import Facts from '@/components/Edge/Facts.vue'
import { edge } from '@/data/edge'

// Where the readings live: the box's own TimescaleDB, how long it keeps them, and
// what happens while Frappe Factory can't read.
const set = (k, value) => {
  k.value = value
  toast.success('Saved on this box')
}
</script>

<template>
  <EdgePage title="Readings">
    <div class="grid gap-8 xl:grid-cols-2">
      <section>
        <h2 class="mb-2 text-lg-semibold text-ink-gray-8">Database</h2>
        <Facts :rows="edge.storage.facts" />
      </section>
      <section>
        <h2 class="mb-2 text-lg-semibold text-ink-gray-8">How long it keeps them</h2>
        <div class="divide-y divide-outline-gray-1">
          <div v-for="k in edge.storage.keep" :key="k.name" class="flex items-center justify-between gap-4 py-3">
            <div class="min-w-0 flex-1">
              <p class="text-base-medium text-ink-gray-8">{{ k.label }}</p>
              <p v-if="k.text" class="mt-1 text-p-sm text-ink-gray-5">{{ k.text }}</p>
            </div>
            <div class="w-32 shrink-0"><Select class="w-full" :aria-label="k.label" :model-value="k.value" :options="k.options.map((o) => ({ label: o, value: o }))" @update:model-value="set(k, $event)" /></div>
          </div>
        </div>
      </section>
    </div>
  </EdgePage>
</template>
