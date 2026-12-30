<script setup>
import { Avatar, Badge, BottomSheet, Button, Dropdown, SidebarItem } from 'frappe-ui'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCounts } from '@/data/counts'
import { plantById } from '@/data/plants'
import { user } from '@/stores/session'
import { useAccountMenu } from './accountMenu'
import { managementNav, plantNav } from './sidebarMenu'

// The sidebar on a phone: every page of the level you are on, then the account.
const open = defineModel('open', { type: Boolean })
const menu = useAccountMenu()
const route = useRoute()
const plant = computed(() => plantById[route.params.plant ?? user.value.plant])
const counts = useCounts(computed(() => plant.value?.id))
const groups = computed(() => (plant.value ? plantNav(plant.value.id, false) : managementNav))
</script>

<template>
  <BottomSheet v-model:open="open" :title="plant?.name ?? 'Menu'">
    <div class="space-y-4 px-3 pb-6">
      <div v-for="(group, i) in groups" :key="i" class="space-y-0.5">
        <SidebarItem v-for="item in group.items" :key="item.label" :label="item.label" :icon="item.icon" :route="item.route" :active="(route.meta.parent ?? route.name) === item.route.name" @click="open = false">
          <template v-if="counts[item.count]" #suffix><Badge variant="ghost" :label="String(counts[item.count])" /></template>
        </SidebarItem>
      </div>
      <div class="flex items-center gap-3 border-t border-outline-gray-1 px-2 pt-4">
        <Avatar :label="user.name" size="xl" />
        <div class="min-w-0 flex-1">
          <div class="truncate text-base-medium text-ink-gray-8">{{ user.name }}</div>
          <div class="mt-1.5 text-sm text-ink-gray-5">{{ user.role }}</div>
        </div>
        <Dropdown :options="menu" side="top" align="end">
          <Button label="Account" icon-right="lucide-chevron-up" />
        </Dropdown>
      </div>
    </div>
  </BottomSheet>
</template>
