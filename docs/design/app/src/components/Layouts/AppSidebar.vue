<script setup>
import {
  Badge,
  ScrollArea,
  Sidebar,
  SidebarCollapseToggle,
  SidebarHeader,
  SidebarItem,
  SidebarLabel,
} from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { belowXl } from '@/composables/screen'
import { useCounts } from '@/data/counts'
import { user } from '@/stores/session'
import { useAccountMenu } from './accountMenu'
import { navFor } from './sidebarMenu'

const route = useRoute()
const menu = useAccountMenu()
// Icons only on a tablet or a small laptop, until someone opens it.
const chosen = ref(null)
const collapsed = computed({ get: () => chosen.value ?? belowXl.value, set: (v) => (chosen.value = v) })

const groups = computed(() => navFor(user.value))
const counts = useCounts()
</script>

<template>
  <Sidebar v-model:collapsed="collapsed" width="15rem" class="border-r">
    <SidebarHeader
      title="Frappe Factory"
      :subtitle="user.name"
      :menu-items="menu"
    />
    <ScrollArea class="min-h-0 flex-1" viewport-class="px-2 pt-0.5 pb-10">
      <div v-for="(group, i) in groups" :key="i" :class="i && 'mt-4'">
        <SidebarLabel v-if="group.label" divider>{{ group.label }}</SidebarLabel>
        <div class="space-y-0.5">
          <SidebarItem
            v-for="item in group.items"
            :key="item.label"
            :label="item.label"
            :icon="item.icon"
            :route="item.route"
            :active="(route.meta.parent ?? route.name) === item.route.name"
          >
            <template v-if="counts[item.count]" #suffix>
              <Badge variant="ghost" :label="String(counts[item.count])" />
            </template>
          </SidebarItem>
        </div>
      </div>
    </ScrollArea>
    <div class="px-2 pb-2">
      <SidebarCollapseToggle />
    </div>
  </Sidebar>
</template>
