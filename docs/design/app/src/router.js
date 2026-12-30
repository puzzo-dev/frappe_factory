import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import { homeFor } from '@/stores/session'

// `next` marks a route whose page is still only on the design canvas.
const next = (path, name, title, scope) => ({
  path,
  name,
  component: () => import('@/pages/NotRebuilt.vue'),
  props: true,
  meta: { title, scope },
})

const routes = [
  { path: '/', redirect: () => homeFor() },
  { path: '/dashboard', name: 'Dashboard', component: () => import('@/pages/Dashboard.vue'), meta: { title: 'Dashboard' } },
  { path: '/plants', name: 'Plants', component: () => import('@/pages/Plants.vue'), meta: { title: 'Plants' } },
  { path: '/plants/new', name: 'AddPlant', component: () => import('@/pages/NotRebuilt.vue'), meta: { title: 'New plant' } },
  {
    path: '/plants/:plant',
    name: 'Plant',
    component: () => import('@/pages/Plant.vue'),
    props: true,
    meta: { title: 'Plant', scope: 'plant', scroll: false },
  },
  next('/alarms', 'Alarms', 'Alarms'),
  next('/trips', 'Trips', 'Interlock trips'),
  next('/production', 'Production', 'Production'),
  next('/downtime', 'Downtime', 'Downtime'),
  next('/holds', 'Holds', 'Quality holds'),
  next('/maintenance', 'Maintenance', 'Maintenance'),
  next('/setups', 'Setups', 'Plant and kiosk setups'),
  next('/symbols', 'Symbols', 'Symbol library'),
  next('/settings', 'Settings', 'Settings'),
  next('/plants/:plant/alarms', 'PlantAlarms', 'Alarms', 'plant'),
  next('/plants/:plant/trips', 'PlantTrips', 'Interlock trips', 'plant'),
  next('/plants/:plant/trips/:trip', 'Trip', 'TRIP-0007', 'plant'),
  next('/plants/:plant/holds', 'PlantHolds', 'Quality holds', 'plant'),
  next('/plants/:plant/runs', 'PlantRuns', 'Production runs', 'plant'),
  next('/plants/:plant/downtime', 'PlantDowntime', 'Downtime', 'plant'),
  next('/plants/:plant/resources', 'PlantResources', 'Resources', 'plant'),
  next('/plants/:plant/trends', 'PlantTrends', 'Trends', 'plant'),
  next('/plants/:plant/handover', 'PlantHandover', 'Shift handover', 'plant'),
  next('/plants/:plant/devices', 'PlantDevices', 'Devices and tags', 'plant'),
  next('/plants/:plant/flow', 'PlantFlow', 'Process flow', 'plant'),
  next('/plants/:plant/layouts', 'PlantLayouts', 'Layouts', 'plant'),
  next('/plants/:plant/symbols', 'PlantSymbols', 'Symbol library', 'plant'),
  next('/plants/:plant/settings', 'PlantSettings', 'Plant settings', 'plant'),
]

const artifact = import.meta.env.MODE === 'artifact'

export const router = createRouter({
  // The app is served at /factory. The one-page build has no server, so it
  // keeps its route in memory.
  history: artifact ? createMemoryHistory() : createWebHistory('/factory'),
  routes,
})

if (artifact) router.push('/')
