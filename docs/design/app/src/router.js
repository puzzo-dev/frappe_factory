import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import { homeFor } from '@/stores/session'
import { openBox } from '@/data/edge'
import { openSettings } from '@/stores/settings'
import { offline } from '@/utils/preview'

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
// The same for a record that belongs to the company and not to one plant.
const company = (...args) => ({ ...record(...args), meta: { ...record(...args).meta, scope: undefined } })

const routes = [
  { path: '/', redirect: () => homeFor() },
  { path: '/dashboard', name: 'Dashboard', component: () => import('@/pages/Dashboard.vue'), meta: { title: 'Dashboard' } },
  list('/plants', 'Plants', 'plants'),
  { path: '/plants/new', name: 'AddPlant', component: () => import('@/pages/NewPlant.vue'), meta: { title: 'New plant', scroll: false } },
  { path: '/plants/new/kiosks/:kiosk', name: 'NewPlantKiosk', component: () => import('@/pages/KioskEdit.vue'), props: true, meta: { title: 'Kiosk builder', parent: 'Plants', scroll: false } },
  {
    path: '/plants/:plant',
    name: 'Plant',
    component: () => import('@/pages/Plant.vue'),
    props: true,
    meta: { title: 'Plant', scope: 'plant', scroll: false },
  },
  // The record behind it: the fields of the Plant, its layout among them.
  record('/plants/:plant/details', 'PlantRecord', () => import('@/pages/records/Plant.vue'), 'Plant details'),
  list('/alarms', 'Alarms', 'alarms'),
  list('/trips', 'Trips', 'trips'),
  list('/production', 'Production', 'production'),
  list('/work-orders', 'WorkOrders', 'workOrders'),
  list('/downtime', 'Downtime', 'downtime'),
  list('/holds', 'Holds', 'holds'),
  list('/maintenance', 'Maintenance', 'maintenance'),
  list('/kiosks', 'Kiosks', 'kiosks'),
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
  record('/plants/:plant/jobs/:job', 'Job', () => import('@/pages/records/Job.vue'), 'Maintenance job', 'PlantMaintenance'),
  record('/plants/:plant/devices/:device', 'Device', () => import('@/pages/records/Device.vue'), 'Device', 'PlantDevices'),
  record('/plants/:plant/tags/:tag', 'Tag', () => import('@/pages/records/Tag.vue'), 'Tag', 'PlantTags'),
  company('/positions/:position', 'Position', () => import('@/pages/records/Position.vue'), 'Position', 'Positions'),
  company('/positions/compare/:title', 'PositionCompare', () => import('@/pages/PositionCompare.vue'), 'Compare plants', 'Positions'),
  company('/symbols/:symbol', 'Symbol', () => import('@/pages/records/Symbol.vue'), 'Symbol', 'Symbols'),
  list('/plants/:plant/holds', 'PlantHolds', 'holds', 'plant'),
  list('/plants/:plant/production', 'PlantProduction', 'production', 'plant'),
  list('/plants/:plant/work-orders', 'PlantWorkOrders', 'workOrders', 'plant'),
  record('/plants/:plant/work-orders/:order', 'WorkOrder', () => import('@/pages/records/WorkOrder.vue'), 'Work order', 'PlantWorkOrders'),
  list('/plants/:plant/job-cards', 'PlantJobCards', 'jobCards', 'plant'),
  list('/plants/:plant/downtime', 'PlantDowntime', 'downtime', 'plant'),
  list('/plants/:plant/maintenance', 'PlantMaintenance', 'maintenance', 'plant'),
  record('/plants/:plant/resources', 'PlantResources', () => import('@/pages/Resources.vue'), 'Resources'),
  record('/plants/:plant/resources/:item', 'Resource', () => import('@/pages/records/Resource.vue'), 'Stock item', 'PlantResources'),
  record('/plants/:plant/trends', 'PlantTrends', () => import('@/pages/Trends.vue'), 'Trends'),
  record('/plants/:plant/handover/:handover?', 'PlantHandover', () => import('@/pages/records/Handover.vue'), 'Shift handover'),
  list('/plants/:plant/devices', 'PlantDevices', 'devices', 'plant'),
  list('/plants/:plant/tags', 'PlantTags', 'tags', 'plant'),
  list('/plants/:plant/interlocks', 'PlantInterlocks', 'interlocks', 'plant'),
  list('/plants/:plant/config-versions', 'PlantVersions', 'versions', 'plant'),
  record('/plants/:plant/flow', 'PlantFlow', () => import('@/pages/Flow.vue'), 'Process flow'),
  // The editor of the Plant's JSON field `layout`, opened on one drawing.
  record('/plants/:plant/layout/:layout', 'Layout', () => import('@/pages/LayoutEditor.vue'), 'Layout', 'PlantRecord'),
  list('/plants/:plant/symbols', 'PlantSymbols', 'symbols', 'plant'),
  { path: '/plants/:plant/settings', name: 'PlantSettings', component: { render: () => null } },
  list('/plants/:plant/kiosks', 'PlantKiosks', 'kiosks', 'plant'),
  record('/plants/:plant/kiosks/:kiosk', 'KioskRecord', () => import('@/pages/records/Kiosk.vue'), 'Kiosk', 'PlantKiosks'),
  // The builder of the Kiosk's JSON field `blocks`.
  record('/plants/:plant/kiosks/:kiosk/screen', 'KioskBuilder', () => import('@/pages/KioskEdit.vue'), 'Kiosk screen', 'PlantKiosks'),
  { path: '/login', name: 'Login', component: () => import('@/pages/Login.vue'), meta: { title: 'Log in', shell: false } },
  { path: '/kiosk', name: 'KioskOpen', component: () => import('@/pages/KioskOpen.vue'), meta: { title: 'Open a kiosk', shell: false } },
  { path: '/kiosk/:kiosk', name: 'Kiosk', component: () => import('@/pages/Kiosk.vue'), props: true, meta: { title: 'Kiosk', shell: false } },
  // OpsEdge serves these from the box itself, not from the Frappe site.
  { path: '/edge/login', name: 'EdgeLogin', component: () => import('@/pages/edge/Login.vue'), meta: { title: 'OpsEdge', shell: false } },
  { path: '/edge', name: 'EdgeStatus', component: () => import('@/pages/edge/Status.vue'), meta: { title: 'OpsEdge', shell: false } },
  { path: '/edge/machines', name: 'EdgeMachines', component: () => import('@/pages/edge/Machines.vue'), meta: { title: 'OpsEdge', shell: false } },
  { path: '/edge/commands', name: 'EdgeCommands', component: () => import('@/pages/edge/Commands.vue'), meta: { title: 'OpsEdge', shell: false } },
  { path: '/edge/control', name: 'EdgeControl', component: () => import('@/pages/edge/Control.vue'), meta: { title: 'OpsEdge', shell: false } },
  { path: '/edge/devices', name: 'EdgeDevices', component: () => import('@/pages/edge/Devices.vue'), meta: { title: 'OpsEdge', shell: false } },
  { path: '/edge/tags', name: 'EdgeTags', component: () => import('@/pages/edge/Tags.vue'), meta: { title: 'OpsEdge', shell: false } },
  { path: '/edge/scan', name: 'EdgeScan', component: () => import('@/pages/edge/Scan.vue'), meta: { title: 'OpsEdge', shell: false } },
  { path: '/edge/readings', name: 'EdgeStorage', component: () => import('@/pages/edge/Storage.vue'), meta: { title: 'OpsEdge', shell: false } },
  { path: '/edge/pairing', name: 'EdgePair', component: () => import('@/pages/edge/Pair.vue'), meta: { title: 'OpsEdge', shell: false } },
  { path: '/edge/logs', name: 'EdgeLogs', component: () => import('@/pages/edge/Logs.vue'), meta: { title: 'OpsEdge', shell: false } },
]

export const router = createRouter({
  // The app is served at /factory. The preview and the canvas have no server,
  // so they keep the route in memory.
  history: offline ? createMemoryHistory() : createWebHistory('/factory'),
  routes,
})

router.beforeEach((to) => void (to.path.startsWith('/edge') && openBox(to.query)))
// Settings are a window, not a page: its link opens it over the page you are
// on, or over the plant or the Dashboard when you come from outside.
router.beforeEach((to, from) => {
  if (to.name !== 'Settings' && to.name !== 'PlantSettings') return
  openSettings({ plant: to.params.plant ?? null, tab: to.query.tab, state: to.query.state })
  if (from.matched.length) return false
  return to.params.plant ? { name: 'Plant', params: { plant: to.params.plant } } : { name: 'Dashboard' }
})

if (import.meta.env.MODE === 'artifact') {
  router.push('/')
  window.previewRouter = router
}
