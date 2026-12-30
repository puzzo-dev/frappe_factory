<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import EmptyState from '@/components/EmptyState.vue'
import { plantById } from '@/data/plants'
import { homeFor, user } from '@/stores/session'

const route = useRoute()
const plant = computed(() => plantById[route.params.plant])
const items = computed(() => [
  ...(plant.value && user.value.level === 'management' ? [{ label: 'Plants', route: { name: 'Plants' } }] : []),
  ...(plant.value ? [{ label: plant.value.name, route: { name: 'Plant', params: { plant: plant.value.id } } }] : []),
  { label: route.meta.title },
])
</script>

<template>
  <AppHeader :items="items" :back="plant ? { name: 'Plant', params: { plant: plant.id } } : homeFor()" />
  <EmptyState
    icon="lucide-hammer"
    :title="`${route.meta.title} is not rebuilt yet`"
    text="Its design is on the canvas. It gets real components in the next round."
    :action="{ label: 'Go back', onClick: () => $router.back() }"
  />
</template>
