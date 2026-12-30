<script setup>
import { FrappeUIProvider } from 'frappe-ui'
import AppLayout from '@/components/Layouts/AppLayout.vue'
import SettingsWindow from '@/components/Settings/SettingsWindow.vue'
</script>

<template>
  <FrappeUIProvider>
    <AppLayout>
      <RouterView :key="$route.params.plant" />
    </AppLayout>
    <SettingsWindow />
  </FrappeUIProvider>
</template>
