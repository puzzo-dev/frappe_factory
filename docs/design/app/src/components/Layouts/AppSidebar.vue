<script setup>
import {
  Badge,
  ScrollArea,
  Select,
  Sidebar,
  SidebarCollapseToggle,
  SidebarHeader,
  SidebarItem,
  SidebarLabel,
} from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { belowXl } from '@/composables/screen'
import { useCounts } from '@/data/counts'
import { plantById, plantOptions } from '@/data/plants'
import { user } from '@/stores/session'
import { useAccountMenu } from './accountMenu'
import { managementNav, plantNav } from './sidebarMenu'

const route = useRoute()
const router = useRouter()
const menu = useAccountMenu()
// Icons only on a tablet or a small laptop, until someone opens it.
const chosen = ref(null)
const collapsed = computed({ get: () => chosen.value ?? belowXl.value, set: (v) => (chosen.value = v) })

const plant = computed(() => plantById[route.params.plant])
const groups = computed(() =>
  plant.value ? plantNav(plant.value.id, user.value.edits) : managementNav,
)
const counts = useCounts(computed(() => route.params.plant))
const visiting = computed(() => plant.value && user.value.level === 'management')

// Management can move between plants and stay on the same page.
const openPlant = computed({
  get: () => plant.value?.id,
  set: (id) => router.push({ name: route.meta.parent ?? route.name, params: { plant: id } }),
})
</script>

<template>
  <Sidebar v-model:collapsed="collapsed" width="15rem" class="border-r">
    <SidebarHeader
      title="Frappe Factory"
      :subtitle="plant && !visiting ? plant.name : user.name"
      :menu-items="menu"
    />
    <ScrollArea class="min-h-0 flex-1" viewport-class="px-2 pt-0.5 pb-10">
      <div v-if="visiting" class="mb-3 space-y-1">
        <SidebarItem label="All plants" icon="lucide-arrow-left" :route="{ name: 'Plants' }" :active="false" />
        <Select v-if="!collapsed" v-model="openPlant" :options="plantOptions" class="w-full" aria-label="Plant" />
      </div>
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
