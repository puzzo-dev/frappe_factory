<script setup>
import { FrappeUIProvider } from 'frappe-ui'
import AccountDialogs from '@/components/AccountDialogs.vue'
import AppLayout from '@/components/Layouts/AppLayout.vue'
import SettingsWindow from '@/components/Settings/SettingsWindow.vue'
</script>

<template>
  <FrappeUIProvider>
    <AppLayout>
      <RouterView :key="$route.meta.record ? $route.path : $route.name" />
    </AppLayout>
    <SettingsWindow />
    <AccountDialogs />
  </FrappeUIProvider>
</template>
