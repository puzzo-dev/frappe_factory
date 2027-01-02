<script setup>
import EmptyState from '@/components/EmptyState.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
</script>

<template>
  <AppHeader :items="[{ label: 'Page not found' }]" />
  <EmptyState icon="lucide-file-x" title="Page not found" text="The address may be old, or the page was removed." :action="{ label: 'Go to the start page', route: '/' }" />
</template>
