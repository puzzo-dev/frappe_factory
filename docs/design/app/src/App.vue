<script setup>
import { FrappeUIProvider } from 'frappe-ui'
import AppLayout from '@/components/Layouts/AppLayout.vue'
</script>

<template>
  <FrappeUIProvider>
    <AppLayout>
      <RouterView :key="$route.params.plant" />
    </AppLayout>
  </FrappeUIProvider>
</template>
