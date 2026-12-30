<script setup>
import { Button, DesktopShell, Dropdown, ScrollArea, Sidebar, SidebarCollapseToggle, SidebarHeader, SidebarItem } from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import { belowXl, isPhone } from '@/composables/screen'
import { control, edge } from '@/data/edge'

// The shell of OpsEdge, the edge box's own app: its own menu and login, no plant to
// pick, no Frappe account. A technician opens it on the plant network, also
// without internet.
defineProps({ title: { type: String, required: true } })
const route = useRoute()
const router = useRouter()
const chosen = ref(null)
const collapsed = computed({ get: () => chosen.value ?? belowXl.value, set: (v) => (chosen.value = v) })
const nav = [['Machines', 'EdgeMachines', 'lucide-power'], ['Commands', 'EdgeCommands', 'lucide-list-checks'], ['Status', 'EdgeStatus', 'lucide-activity'], ['Devices', 'EdgeDevices', 'lucide-cpu'], ['Live tags', 'EdgeTags', 'lucide-tag'], ['Scan', 'EdgeScan', 'lucide-radar'], ['Readings', 'EdgeStorage', 'lucide-database'], ['Pairing and network', 'EdgePair', 'lucide-network'], ['Logs and update', 'EdgeLogs', 'lucide-scroll-text'], ['Control settings', 'EdgeControl', 'lucide-sliders-horizontal']]
const open = (box, as) => router.push({ name: 'EdgeMachines', query: { box, as } })
const menu = [
  { label: 'Log out', icon: 'lucide-log-out', onClick: () => router.push({ name: 'EdgeLogin' }) },
  // PREVIEW ONLY
  { group: 'Preview', options: [{ label: 'Log in as', icon: 'lucide-users', submenu: control.accounts.map((a) => ({ label: `${a.name}, ${a.job.toLowerCase()}`, onClick: () => open(edge.here.value, a.user) })) }, { label: 'Open the box of', icon: 'lucide-hard-drive', submenu: [['koyo-1', 'Koyo 1'], ['oil-mill', 'Oil mill']].map(([box, label]) => ({ label, onClick: () => open(box) })) }] },
]
// A phone has no sidebar, so the pages are in the menu.
const phoneMenu = [...nav.map(([label, name, icon]) => ({ label, icon, onClick: () => router.push({ name }) })), ...menu]
</script>

<template>
  <div class="h-full">
    <DesktopShell :scroll="false">
      <template v-if="!isPhone" #sidebar>
        <Sidebar v-model:collapsed="collapsed" width="15rem" class="border-r">
          <SidebarHeader :title="edge.place().name" :subtitle="`${edge.place().plant}, ${control.me.value.name}`" :menu-items="menu" />
          <div class="space-y-0.5 px-2 pt-0.5"><SidebarItem v-for="[label, name, icon] in nav" :key="name" :label="label" :icon="icon" :route="{ name }" :active="route.name === name" /></div>
          <div class="mt-auto px-2 pb-2"><SidebarCollapseToggle /></div>
        </Sidebar>
      </template>
      <AppHeader :items="[{ label: title }]">
        <slot name="actions" />
        <template #phone><Dropdown align="end" :options="phoneMenu"><Button variant="ghost" icon="lucide-menu" label="Menu" /></Dropdown></template>
      </AppHeader>
      <ScrollArea class="min-h-0 flex-1">
        <div class="space-y-8 px-3 pb-10 pt-5 sm:px-5">
          <div v-if="isPhone && $slots.actions" class="flex flex-wrap gap-2"><slot name="actions" /></div>
          <slot />
        </div>
      </ScrollArea>
    </DesktopShell>
  </div>
</template>
