<script setup>
import { DesktopShell, MobileNav, MobileNavItem, MobileShell } from 'frappe-ui'
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { user } from '@/stores/session'
import AppSidebar from './AppSidebar.vue'
import AccountSheet from './AccountSheet.vue'
import { isPhone } from '@/composables/screen'

const route = useRoute()
const account = ref(false)
</script>

<template>
  <!-- A kiosk, the log in page and the edge box have no sidebar. -->
  <div v-if="route.meta.shell === false" class="h-screen w-full overflow-y-auto bg-surface-base text-ink-gray-8"><slot /></div>
  <MobileShell v-else-if="isPhone" class="bg-surface-base text-ink-gray-8">
    <slot />
    <AccountSheet v-model:open="account" />
    <template #nav>
      <MobileNav>
        <MobileNavItem v-if="user.plant" label="Plant" icon="lucide-factory" :route="{ name: 'Plant', params: { plant: user.plant } }" />
        <template v-else>
          <MobileNavItem label="Home" icon="lucide-gauge" :route="{ name: 'Dashboard' }" />
          <MobileNavItem label="Plants" icon="lucide-factory" :route="{ name: 'Plants' }" :active="route.path.startsWith('/plants')" />
        </template>
        <MobileNavItem label="Alarms" icon="lucide-bell" :route="{ name: 'Alarms' }" />
        <MobileNavItem v-if="user.plant" label="Runs" icon="lucide-play" :route="{ name: 'Production' }" />
        <MobileNavItem label="Menu" icon="lucide-menu" :active="account" @click="account = true" />
      </MobileNav>
    </template>
  </MobileShell>

  <div v-else class="h-screen w-full bg-surface-base text-ink-gray-8">
    <DesktopShell :scroll="route.meta.scroll !== false">
      <template #sidebar>
        <AppSidebar />
      </template>
      <slot />
    </DesktopShell>
  </div>
</template>
