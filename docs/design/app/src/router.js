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

// Every list is the same page; `list` names its entry in `lists/`.
const list = (path, name, list, scope) => ({
  path,
  name,
  component: () => import('@/pages/List.vue'),
  props: true,
  meta: { list, scope, scroll: false },
})

const routes = [
  { path: '/', redirect: () => homeFor() },
  { path: '/dashboard', name: 'Dashboard', component: () => import('@/pages/Dashboard.vue'), meta: { title: 'Dashboard' } },
  list('/plants', 'Plants', 'plants'),
  { path: '/plants/new', name: 'AddPlant', component: () => import('@/pages/NotRebuilt.vue'), meta: { title: 'New plant' } },
  {
    path: '/plants/:plant',
    name: 'Plant',
    component: () => import('@/pages/Plant.vue'),
    props: true,
    meta: { title: 'Plant', scope: 'plant', scroll: false },
  },
  list('/alarms', 'Alarms', 'alarms'),
  list('/trips', 'Trips', 'trips'),
  list('/production', 'Production', 'production'),
  list('/downtime', 'Downtime', 'downtime'),
  list('/holds', 'Holds', 'holds'),
  list('/maintenance', 'Maintenance', 'maintenance'),
  list('/setups', 'Setups', 'setups'),
  list('/symbols', 'Symbols', 'symbols'),
  next('/settings', 'Settings', 'Settings'),
  list('/plants/:plant/alarms', 'PlantAlarms', 'alarms', 'plant'),
  list('/plants/:plant/trips', 'PlantTrips', 'trips', 'plant'),
  next('/plants/:plant/trips/:trip', 'Trip', 'TRIP-0007', 'plant'),
  list('/plants/:plant/handovers', 'PlantHandovers', 'handovers', 'plant'),
  next('/plants/:plant/alarms/:alarm', 'Alarm', 'Alarm', 'plant'),
  next('/plants/:plant/holds/:hold', 'Hold', 'Quality hold', 'plant'),
  next('/plants/:plant/runs/:run', 'Run', 'Production run', 'plant'),
  next('/plants/:plant/downtime/:stop', 'Stop', 'Machine stop', 'plant'),
  next('/plants/:plant/jobs/:job', 'Job', 'Maintenance job', 'plant'),
  next('/plants/:plant/devices/:device', 'Device', 'Device', 'plant'),
  next('/plants/:plant/tags/:tag', 'Tag', 'Tag', 'plant'),
  next('/setups/:setup', 'Setup', 'Setup'),
  next('/positions/:position', 'Position', 'Position'),
  next('/symbols/:symbol', 'Symbol', 'Symbol'),
  list('/plants/:plant/holds', 'PlantHolds', 'holds', 'plant'),
  list('/plants/:plant/runs', 'PlantRuns', 'production', 'plant'),
  list('/plants/:plant/downtime', 'PlantDowntime', 'downtime', 'plant'),
  next('/plants/:plant/resources', 'PlantResources', 'Resources', 'plant'),
  next('/plants/:plant/trends', 'PlantTrends', 'Trends', 'plant'),
  next('/plants/:plant/handover', 'PlantHandover', 'Shift handover', 'plant'),
  list('/plants/:plant/devices', 'PlantDevices', 'devices', 'plant'),
  next('/plants/:plant/flow', 'PlantFlow', 'Process flow', 'plant'),
  next('/plants/:plant/layouts', 'PlantLayouts', 'Layouts', 'plant'),
  list('/plants/:plant/symbols', 'PlantSymbols', 'symbols', 'plant'),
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
