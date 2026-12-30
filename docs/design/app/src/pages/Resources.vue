<script setup>
import { Alert, Button, ScrollArea, Skeleton } from 'frappe-ui'
import { NumberCard } from 'frappe-ui/charts'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import FormDialog from '@/components/FormDialog.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import PlantDrawing from '@/components/custom/PlantDrawing.vue'
import { isPhone } from '@/composables/screen'
import { listForm } from '@/data/forms'
import { publishedLayout, symbols, tagsOfPlant, valuesOf } from '@/data/hmi'
import { plantById } from '@/data/plants'
import { useResources } from '@/data/resources'
import { hasERPNext, user } from '@/stores/session'
import { openSite } from '@/utils/openSite'

// What the plant runs on and how long it lasts. Power is the plant's Utilities
// layout, drawn from its JSON like the process on the plant page.
const props = defineProps({ plant: { type: String, required: true } })
const router = useRouter()
const page = useResources(props.plant)
const layout = computed(() => publishedLayout(props.plant, 'Utilities'))
const crumbs = computed(() => [
  ...(user.value.level === 'management' ? [{ label: plantById[props.plant].name, route: { name: 'Plant', params: { plant: props.plant } } }] : []),
  { label: 'Resources' },
])
const columns = [
  { key: 'title', label: 'Item', width: 1.8 },
  { key: 'where', label: 'Used by', width: 1.2 },
  { key: 'have', label: 'On hand', width: '7rem' },
  { key: 'rate', label: 'Use rate', width: '9rem' },
  { key: 'left', label: 'Time left', width: '6rem', phone: true },
  { key: 'reorder', label: 'Reorder at', width: '6rem' },
  { key: 'store', label: 'In store', width: '9rem' },
  { key: 'state', label: 'Status', type: 'badge', theme: { Reorder: 'amber', Requested: 'blue' }, width: '6.5rem', phone: true },
].filter((c) => hasERPNext.value || c.key !== 'store')
const asking = ref(false)
const form = computed(() => listForm('materials', props.plant, page.data?.stock.filter((r) => r.state === 'Reorder')))
const act = (alert) => (alert.route ? router.push({ name: alert.route, params: { plant: props.plant } }) : openSite('MR-0201', '/app/material-request/MR-0201'))
</script>

<template>
  <AppHeader :items="crumbs" :back="{ name: 'Plant', params: { plant } }">
    <Button v-if="hasERPNext" variant="solid" label="Request materials" icon-left="lucide-plus" @click="asking = true" />
    <template #phone><Button v-if="hasERPNext" variant="ghost" icon="lucide-plus" label="Request materials" @click="asking = true" /></template>
  </AppHeader>
  <EmptyState v-if="page.error" icon="lucide-cloud-off" title="Resources could not load" :text="page.error.message" :action="{ label: 'Try again', iconLeft: 'lucide-refresh-cw', onClick: () => page.reload() }" />
  <div v-else-if="!page.data" class="grid grid-cols-2 gap-4 p-5 xl:grid-cols-4" aria-busy="true"><Skeleton v-for="i in 8" :key="i" class="h-28 rounded-6" /></div>
  <component :is="isPhone ? 'div' : ScrollArea" v-else class="min-h-0 flex-1">
    <div class="space-y-8 px-3 pb-10 pt-5 sm:px-5">
      <Alert v-if="page.data.alert" :theme="page.data.alert.theme" :title="page.data.alert.title" :description="page.data.alert.description" :primary-action="{ label: page.data.alert.action, onClick: () => act(page.data.alert) }" />
      <section>
        <h2 class="flex h-7 items-center text-lg-semibold text-ink-gray-8">Tanks and stores</h2>
        <div class="mt-3 grid grid-cols-2 gap-4 xl:grid-cols-4"><NumberCard v-for="{ note, tone, ...c } in page.data.cards" :key="c.title" v-bind="c" /></div>
      </section>
      <section v-if="layout">
        <div class="flex h-7 items-center justify-between">
          <h2 class="text-lg-semibold text-ink-gray-8">Power</h2>
          <Button v-if="user.edits && !isPhone" variant="ghost" label="Edit layout" :route="{ name: 'Layout', params: { plant, layout: layout.name } }" />
        </div>
        <PlantDrawing class="mt-3" :layout="layout" :symbols="symbols" :tags="tagsOfPlant(plant)" :live="valuesOf(page.data.values)" />
      </section>
      <section>
        <h2 class="mb-2 flex h-7 items-center text-lg-semibold text-ink-gray-8">Consumables</h2>
        <RowsTable :columns="columns" :rows="page.data.stock" :route="(r) => ({ name: 'Resource', params: { plant, item: r.name } })" />
      </section>
    </div>
  </component>
  <FormDialog v-model:open="asking" :form="form" />
</template>
