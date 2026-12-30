<script setup>
import { Alert, Badge, ScrollArea, Skeleton, TabList, TabPanel, Tabs, TabTrigger } from 'frappe-ui'
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import { belowLg, isPhone } from '@/composables/screen'
import { notes } from '@/data/records'
import { plantById } from '@/data/plants'
import { user } from '@/stores/session'
import ActivityFeed from './ActivityFeed.vue'
import DetailFields from './DetailFields.vue'

// The frame of every record, as in CRM: breadcrumbs and actions, a panel with
// the record's fields, then tabs with counts. Below `lg` the panel is the last tab.
const props = defineProps({
  resource: { type: Object, required: true },
  plant: { type: String, default: null },
  // The list this record belongs to: { label, route }
  parent: { type: Object, required: true },
  tabs: { type: Array, required: true },
})
const tab = defineModel('tab', { type: String, default: null })
const router = useRouter()
const route = useRoute()
const doc = computed(() => props.resource.data)
const crumbs = computed(() => [
  ...(props.plant && user.value.level === 'management' ? [{ label: plantById[props.plant].name, route: { name: 'Plant', params: { plant: props.plant } } }] : []),
  props.parent,
  { label: doc.value?.id ?? '' },
])
const shown = computed(() => [
  ...props.tabs,
  ...(doc.value?.activity ? [{ key: 'activity', label: 'Activity', icon: 'lucide-activity', count: doc.value.activity.length + (notes[route.path]?.length ?? 0) }] : []),
  ...(belowLg.value ? [{ key: 'details', label: 'Details', icon: 'lucide-info' }] : []),
])
const open = ref(null)
watch(() => props.tabs.map((t) => t.key).join(), () => (open.value = tab.value ?? props.tabs[0]?.key ?? 'activity'), { immediate: true })
</script>

<template>
  <AppHeader :items="crumbs" :back="parent.route">
    <slot v-if="doc" name="actions" />
    <template #phone><slot v-if="doc" name="phone" /></template>
  </AppHeader>

  <EmptyState
    v-if="resource.error"
    icon="lucide-cloud-off"
    title="This page could not load"
    :text="resource.error.message"
    :action="{ label: 'Try again', iconLeft: 'lucide-refresh-cw', onClick: () => resource.reload() }"
  />
  <EmptyState v-else-if="!doc && !resource.loading" icon="lucide-file-x" title="Not found" text="This record was deleted, or it never existed." :action="{ label: `Back to ${parent.label.toLowerCase()}`, route: parent.route }" />
  <div v-else-if="!doc" class="space-y-3 p-5" aria-busy="true">
    <Skeleton class="h-9 w-80 rounded-4" />
    <Skeleton class="h-64 rounded-4" />
  </div>

  <div v-else class="flex min-h-0 flex-1">
    <aside v-if="!belowLg" class="flex w-72 shrink-0 flex-col border-r border-outline-gray-1 xl:w-[22rem]">
      <ScrollArea class="min-h-0 flex-1">
        <div class="flex items-center gap-4 p-5">
          <span class="flex size-12 shrink-0 items-center justify-center rounded-6 bg-surface-gray-2 text-ink-gray-6">
            <span :class="doc.icon" class="size-6" aria-hidden="true" />
          </span>
          <div class="min-w-0 space-y-1.5">
            <h1 class="text-xl-medium text-ink-gray-9">{{ doc.title }}</h1>
            <Badge v-if="doc.status" :theme="doc.status[1]" :label="doc.status[0]" />
          </div>
        </div>
        <DetailFields :sections="doc.sections" />
        <slot name="side" :doc="doc" />
      </ScrollArea>
    </aside>
    <div class="flex min-w-0 flex-1 flex-col">
      <div v-if="belowLg" class="px-3 pt-4 sm:px-5">
        <div class="flex items-start justify-between gap-3">
          <h1 class="text-lg-semibold text-ink-gray-9">{{ doc.title }}</h1>
          <Badge v-if="doc.status" :theme="doc.status[1]" :label="doc.status[0]" />
        </div>
        <p class="mt-1.5 text-base text-ink-gray-5">{{ doc.subtitle }}</p>
      </div>
      <div v-if="doc.alert" class="px-3 pb-1.5 pt-4 sm:px-5">
        <Alert
          :theme="doc.alert.theme"
          :title="doc.alert.title"
          :description="doc.alert.text"
          :primary-action="doc.alert.action && { label: doc.alert.action, onClick: () => doc.alert.route && router.push(doc.alert.route) }"
        />
      </div>
      <Tabs v-model="open" class="flex min-h-0 flex-1 flex-col">
        <TabList class="overflow-x-auto overflow-y-hidden px-3 pt-1.5 sm:px-5">
          <TabTrigger v-for="t in shown" :key="t.key" :value="t.key" :label="t.label">
            <template v-if="t.icon && !isPhone" #prefix><span :class="t.icon" class="size-4" aria-hidden="true" /></template>
            <template v-if="t.count" #suffix><Badge :label="String(t.count)" size="sm" /></template>
          </TabTrigger>
        </TabList>
        <component :is="isPhone ? 'div' : ScrollArea" class="min-h-0 flex-1">
          <TabPanel v-for="t in shown" :key="t.key" :value="t.key">
            <ActivityFeed v-if="t.key === 'activity'" :items="doc.activity" />
            <DetailFields v-else-if="t.key === 'details'" :sections="doc.sections" class="first:border-t-0" />
            <div v-else class="px-3 py-5 sm:px-5"><slot :name="t.key" :doc="doc" /></div>
          </TabPanel>
        </component>
      </Tabs>
    </div>
  </div>
</template>
