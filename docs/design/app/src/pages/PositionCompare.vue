<script setup>
import { Button, ScrollArea } from 'frappe-ui'
import { computed } from 'vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import { isPhone } from '@/composables/screen'
import { plantById } from '@/data/plants'
import { comparePositions } from '@/data/masterPages'

// The same title at several plants, side by side. The role is the same, the work isn't.
const props = defineProps({ title: { type: String, required: true } })
const plants = computed(() => comparePositions(props.title))
const parts = [['after', 'Looks after'], ['checks', 'Checks'], ['records', 'Writes down'], ['jobs', 'Jobs that reach them'], ['fails', 'When a check fails'], ['kiosk', 'Kiosk'], ['role', 'Frappe role'], ['people', 'People']]
const crumbs = computed(() => [{ label: 'Positions', route: { name: 'Positions' } }, { label: `${props.title}, compared` }])
</script>

<template>
  <AppHeader :items="crumbs" :back="{ name: 'Positions' }" />
  <component :is="isPhone ? 'div' : ScrollArea" class="min-h-0 flex-1">
    <div class="overflow-x-auto px-3 pb-10 pt-5 sm:px-5">
      <div class="min-w-[56rem]">
        <div class="grid gap-6 border-b border-outline-gray-1 pb-3" :style="{ gridTemplateColumns: `10rem repeat(${plants.length}, minmax(0, 1fr))` }">
          <span />
          <div v-for="p in plants" :key="p.name" class="flex items-start justify-between gap-2">
            <div>
              <h2 class="text-lg-semibold text-ink-gray-8">{{ plantById[p.plant].name }}</h2>
              <p class="mt-1 text-base text-ink-gray-5">{{ p.makes }}</p>
            </div>
            <Button variant="ghost" label="Open" :route="{ name: 'Position', params: { position: p.name } }" />
          </div>
        </div>
        <div v-for="[key, label] in parts" :key="key" class="grid gap-6 border-b border-outline-gray-1 py-3" :style="{ gridTemplateColumns: `10rem repeat(${plants.length}, minmax(0, 1fr))` }">
          <h3 class="text-base text-ink-gray-5">{{ label }}</h3>
          <ul v-for="p in plants" :key="p.name" class="space-y-1.5 text-base text-ink-gray-8">
            <li v-for="line in p[key]" :key="line">{{ line }}</li>
            <li v-if="!p[key].length" class="text-ink-gray-4">None</li>
          </ul>
        </div>
      </div>
    </div>
  </component>
</template>
