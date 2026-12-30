import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import { homeFor } from '@/stores/session'
import { openSettings } from '@/stores/settings'

// `next` marks a route whose page is still only on the design canvas.
const next = (path, name, title, scope) => ({
  path,
  name,
  component: () => import('@/pages/NotRebuilt.vue'),
  props: true,
  meta: { title, scope },
})

// Every list is the same page; `list` names its entry in `lists/`. The view
// type is in the path, as in CRM: /plants/koyo-1/production/view/kanban.
const list = (path, name, list, scope) => ({
  path: `${path}/view/:viewType?`,
  alias: path,
  name,
  component: () => import('@/pages/List.vue'),
  props: true,
  meta: { list, scope, scroll: false },
})

// A record's page. The panel and the tabs scroll by themselves.
const record = (path, name, component, title, parent) => ({ path, name, component, props: true, meta: { title, parent, scope: 'plant', scroll: false } })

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
  list('/work-orders', 'WorkOrders', 'workOrders'),
  list('/downtime', 'Downtime', 'downtime'),
  list('/holds', 'Holds', 'holds'),
  list('/maintenance', 'Maintenance', 'maintenance'),
  list('/setups', 'Setups', 'setups'),
  list('/positions', 'Positions', 'positions'),
  list('/interlocks', 'Interlocks', 'interlocks'),
  list('/symbols', 'Symbols', 'symbols'),
  { path: '/settings', name: 'Settings', component: { render: () => null } },
  list('/plants/:plant/alarms', 'PlantAlarms', 'alarms', 'plant'),
  list('/plants/:plant/trips', 'PlantTrips', 'trips', 'plant'),
  record('/plants/:plant/trips/:trip', 'Trip', () => import('@/pages/records/Trip.vue'), 'Interlock trip', 'PlantTrips'),
  list('/plants/:plant/handovers', 'PlantHandovers', 'handovers', 'plant'),
  record('/plants/:plant/alarms/:alarm', 'Alarm', () => import('@/pages/records/Alarm.vue'), 'Alarm', 'PlantAlarms'),
  record('/plants/:plant/holds/:hold', 'Hold', () => import('@/pages/records/Hold.vue'), 'Quality hold', 'PlantHolds'),
  record('/plants/:plant/production/:run', 'Run', () => import('@/pages/records/Run.vue'), 'Production run', 'PlantProduction'),
  record('/plants/:plant/downtime/:stop', 'Stop', () => import('@/pages/records/Stop.vue'), 'Machine stop', 'PlantDowntime'),
  next('/plants/:plant/jobs/:job', 'Job', 'Maintenance job', 'plant'),
  next('/plants/:plant/devices/:device', 'Device', 'Device', 'plant'),
  next('/plants/:plant/tags/:tag', 'Tag', 'Tag', 'plant'),
  next('/setups/:setup', 'Setup', 'Setup'),
  next('/positions/:position', 'Position', 'Position'),
  next('/symbols/:symbol', 'Symbol', 'Symbol'),
  list('/plants/:plant/holds', 'PlantHolds', 'holds', 'plant'),
  list('/plants/:plant/production', 'PlantProduction', 'production', 'plant'),
  list('/plants/:plant/work-orders', 'PlantWorkOrders', 'workOrders', 'plant'),
  record('/plants/:plant/work-orders/:order', 'WorkOrder', () => import('@/pages/records/WorkOrder.vue'), 'Work order', 'PlantWorkOrders'),
  list('/plants/:plant/job-cards', 'PlantJobCards', 'jobCards', 'plant'),
  list('/plants/:plant/downtime', 'PlantDowntime', 'downtime', 'plant'),
  list('/plants/:plant/maintenance', 'PlantMaintenance', 'maintenance', 'plant'),
  next('/plants/:plant/resources', 'PlantResources', 'Resources', 'plant'),
  next('/plants/:plant/trends', 'PlantTrends', 'Trends', 'plant'),
  record('/plants/:plant/handover', 'PlantHandover', () => import('@/pages/records/Handover.vue'), 'Shift handover'),
  list('/plants/:plant/devices', 'PlantDevices', 'devices', 'plant'),
  list('/plants/:plant/tags', 'PlantTags', 'tags', 'plant'),
  list('/plants/:plant/interlocks', 'PlantInterlocks', 'interlocks', 'plant'),
  list('/plants/:plant/config-versions', 'PlantVersions', 'versions', 'plant'),
  record('/plants/:plant/flow', 'PlantFlow', () => import('@/pages/Flow.vue'), 'Process flow'),
  list('/plants/:plant/layouts', 'PlantLayouts', 'layouts', 'plant'),
  record('/plants/:plant/layouts/:layout', 'Layout', () => import('@/pages/LayoutEditor.vue'), 'Layout', 'PlantLayouts'),
  list('/plants/:plant/symbols', 'PlantSymbols', 'symbols', 'plant'),
  { path: '/plants/:plant/settings', name: 'PlantSettings', component: { render: () => null } },
  next('/plants/:plant/kiosks/:kiosk', 'KioskBuilder', 'Kiosk builder', 'plant'),
]

const artifact = import.meta.env.MODE === 'artifact'

export const router = createRouter({
  // The app is served at /factory. The one-page build has no server, so it
  // keeps its route in memory.
  history: artifact ? createMemoryHistory() : createWebHistory('/factory'),
  routes,
})

// Settings are a window, not a page: its link opens it over the page you are
// on, or over the plant or the Dashboard when you come from outside.
router.beforeEach((to, from) => {
  if (to.name !== 'Settings' && to.name !== 'PlantSettings') return
  openSettings({ plant: to.params.plant ?? null, tab: to.query.tab, state: to.query.state })
  if (from.matched.length) return false
  return to.params.plant ? { name: 'Plant', params: { plant: to.params.plant } } : { name: 'Dashboard' }
})

if (artifact) {
  router.push('/')
  // The canvas boards are taken from this build, page by page.
  window.previewRouter = router
}
