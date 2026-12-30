<script setup>
import { DesktopShell, ScrollArea, Sidebar, SidebarHeader, SidebarItem } from 'frappe-ui'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import { isPhone } from '@/composables/screen'

// The shell of the edge box's own page: six pages, no plant to pick, no Frappe
// account. A technician opens it on the plant network, also without internet.
defineProps({ title: { type: String, required: true } })
const route = useRoute()
const router = useRouter()
const nav = [['Status', 'EdgeStatus', 'lucide-activity'], ['Devices', 'EdgeDevices', 'lucide-cpu'], ['Live tags', 'EdgeTags', 'lucide-tag'], ['Scan', 'EdgeScan', 'lucide-radar'], ['Pairing and network', 'EdgePair', 'lucide-network'], ['Logs and update', 'EdgeLogs', 'lucide-scroll-text']]
const menu = [{ label: 'Log out', icon: 'lucide-log-out', onClick: () => router.push({ name: 'EdgeLogin' }) }]
</script>

<template>
  <div class="h-full">
    <DesktopShell :scroll="false">
      <template v-if="!isPhone" #sidebar>
        <Sidebar width="15rem" class="border-r">
          <SidebarHeader title="OpsEdge K1" subtitle="Koyo 1" :menu-items="menu" />
          <div class="space-y-0.5 px-2 pt-0.5"><SidebarItem v-for="[label, name, icon] in nav" :key="name" :label="label" :icon="icon" :route="{ name }" :active="route.name === name" /></div>
        </Sidebar>
      </template>
      <AppHeader :items="[{ label: title }]"><slot name="actions" /></AppHeader>
      <ScrollArea class="min-h-0 flex-1"><div class="space-y-8 px-3 pb-10 pt-5 sm:px-5"><slot /></div></ScrollArea>
    </DesktopShell>
  </div>
</template>
