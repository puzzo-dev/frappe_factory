<script setup>
import { DesktopShell, MobileNav, MobileNavItem, MobileShell } from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { user } from '@/stores/session'
import AppSidebar from './AppSidebar.vue'
import AccountSheet from './AccountSheet.vue'
import { isPhone } from '@/composables/screen'

const route = useRoute()
const account = ref(false)
const plant = computed(() => user.value.plant)
</script>

<template>
  <!-- A kiosk, the log in page and the edge box have no sidebar. -->
  <div v-if="route.meta.shell === false" class="h-screen w-full overflow-y-auto bg-surface-base text-ink-gray-8"><slot /></div>
  <MobileShell v-else-if="isPhone" class="bg-surface-base text-ink-gray-8">
    <slot />
    <AccountSheet v-model:open="account" />
    <template #nav>
      <MobileNav>
        <template v-if="user.level === 'management'">
          <MobileNavItem label="Home" icon="lucide-gauge" :route="{ name: 'Dashboard' }" />
          <MobileNavItem
            label="Plants"
            icon="lucide-factory"
            :route="{ name: 'Plants' }"
            :active="route.path.startsWith('/plants')"
          />
          <MobileNavItem label="Alarms" icon="lucide-bell" :route="{ name: 'Alarms' }" />
        </template>
        <template v-else>
          <MobileNavItem label="Plant" icon="lucide-factory" :route="{ name: 'Plant', params: { plant } }" />
          <MobileNavItem label="Alarms" icon="lucide-bell" :route="{ name: 'PlantAlarms', params: { plant } }" />
          <MobileNavItem
            label="Handover"
            icon="lucide-clipboard-list"
            :route="{ name: 'PlantHandover', params: { plant } }"
          />
        </template>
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
