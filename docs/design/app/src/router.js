import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import { homeFor } from '@/stores/session'
import { openBox } from '@/data/edge'
import { plantOf } from '@/data/records'
import { openSettings } from '@/stores/settings'
import { offline } from '@/utils/preview'

// Every list is the same page; `list` names its entry in `lists/`. The view
// type is in the path, as in CRM: /production/view/kanban. A DocType has one list,
// for every plant: a plant's own records are that list with its Plant filter set.
const list = (path, name, list) => ({
  path: `${path}/view/:viewType?`,
  alias: path,
  name,
  component: () => import('@/pages/List.vue'),
  props: true,
  meta: { list, scroll: false },
})

// A record's page. The panel and the tabs scroll by themselves. `parent` is its list.
const record = (path, name, component, title, parent) => ({ path, name, component, props: true, meta: { title, parent, record: true, scroll: false } })
// One whose name is enough to find it. The plant is a field of the record.
const named = (path, id, name, component, title, parent, from) => ({ ...record(path, name, component, title, parent), props: ({ params }) => ({ ...params, plant: plantOf(from, params[id]) }) })
// A Device and a Plant Tag are named {plant}-{code}, since two plants can both have a P-101.
// A plant's name is in small letters and a code starts with a capital one.
const own = ':plant([a-z0-9-]+?)-'

const routes = [
  { path: '/', redirect: () => homeFor() },
  { path: '/dashboard', name: 'Dashboard', component: () => import('@/pages/Dashboard.vue'), meta: { title: 'Dashboard' } },

  list('/plants', 'Plants', 'plants'),
  { path: '/plants/new', name: 'AddPlant', component: () => import('@/pages/NewPlant.vue'), meta: { title: 'New plant', parent: 'Plants', scroll: false } },
  { path: '/plants/new/kiosks/:kiosk', name: 'NewPlantKiosk', component: () => import('@/pages/KioskEdit.vue'), props: true, meta: { title: 'Kiosk builder', parent: 'Plants', scroll: false } },
  // The Plant: its live tabs, its areas, its fields and what links to it. The two
  // under it edit the plant's own JSON fields, `layout` and the flow behind it.
  record('/plants/:plant', 'Plant', () => import('@/pages/Plant.vue'), 'Plant', 'Plants'),
  record('/plants/:plant/layout/:layout', 'Layout', () => import('@/pages/LayoutEditor.vue'), 'Layout', 'Plants'),
  record('/plants/:plant/flow', 'PlantFlow', () => import('@/pages/Flow.vue'), 'Process flow', 'Plants'),
  { path: '/plants/:plant/settings', name: 'PlantSettings', component: { render: () => null } },

  list('/work-orders', 'WorkOrders', 'workOrders'),
  named('/work-orders/:order', 'order', 'WorkOrder', () => import('@/pages/records/WorkOrder.vue'), 'Work order', 'WorkOrders', 'workOrders'),
  // Items and BOMs are ERPNext's. The app has its own only where ERPNext isn't linked.
  list('/items', 'Items', 'items'),
  record('/items/:item', 'Item', () => import('@/pages/records/Item.vue'), 'Item', 'Items'),
  list('/boms', 'Boms', 'boms'),
  record('/boms/:bom', 'Bom', () => import('@/pages/records/Bom.vue'), 'BOM', 'Boms'),
  list('/job-cards', 'JobCards', 'jobCards'),
  named('/job-cards/:card', 'card', 'JobCard', () => import('@/pages/records/JobCard.vue'), 'Job card', 'JobCards', 'jobCards'),
  list('/production', 'Production', 'production'),
  named('/production/:run', 'run', 'Run', () => import('@/pages/records/Run.vue'), 'Production run', 'Production', 'production'),
  list('/rejects', 'Rejects', 'rejects'),
  named('/rejects/:reject', 'reject', 'Reject', () => import('@/pages/records/Reject.vue'), 'Reject', 'Rejects', 'rejects'),
  list('/holds', 'Holds', 'holds'),
  named('/holds/:hold', 'hold', 'Hold', () => import('@/pages/records/Hold.vue'), 'Quality hold', 'Holds', 'holds'),
  list('/shift-assignments', 'ShiftAssignments', 'shifts'),
  record('/shift-assignments/:assignment', 'ShiftAssignment', () => import('@/pages/records/ShiftAssignment.vue'), 'Shift assignment', 'ShiftAssignments'),

  list('/alarms', 'Alarms', 'alarms'),
  named('/alarms/:alarm', 'alarm', 'Alarm', () => import('@/pages/records/Alarm.vue'), 'Alarm', 'Alarms', 'alarms'),
  list('/trips', 'Trips', 'trips'),
  named('/trips/:trip', 'trip', 'Trip', () => import('@/pages/records/Trip.vue'), 'Interlock trip', 'Trips', 'trips'),
  list('/faults', 'Faults', 'faults'),
  named('/faults/:fault', 'fault', 'Fault', () => import('@/pages/records/Fault.vue'), 'Fault', 'Faults', 'faults'),
  list('/downtime', 'Downtime', 'downtime'),
  named('/downtime/:stop', 'stop', 'Stop', () => import('@/pages/records/Stop.vue'), 'Machine stop', 'Downtime', 'downtime'),
  list('/maintenance', 'Maintenance', 'maintenance'),
  named('/maintenance/:job', 'job', 'Job', () => import('@/pages/records/Job.vue'), 'Maintenance job', 'Maintenance', 'maintenance'),

  list('/devices', 'Devices', 'devices'),
  { ...record(`/devices/${own}:device([A-Z].*)`, 'Device', () => import('@/pages/records/Device.vue'), 'Device', 'Devices'), sensitive: true },
  list('/tags', 'Tags', 'tags'),
  { ...record(`/tags/${own}:tag([A-Z].*)`, 'Tag', () => import('@/pages/records/Tag.vue'), 'Tag', 'Tags'), sensitive: true },
  list('/kiosks', 'Kiosks', 'kiosks'),
  named('/kiosks/:kiosk', 'kiosk', 'KioskRecord', () => import('@/pages/records/Kiosk.vue'), 'Kiosk', 'Kiosks', 'kiosks'),
  // The builder of the Kiosk's JSON field `blocks`.
  named('/kiosks/:kiosk/screen', 'kiosk', 'KioskBuilder', () => import('@/pages/KioskEdit.vue'), 'Kiosk screen', 'Kiosks', 'kiosks'),
  list('/positions', 'Positions', 'positions'),
  record('/positions/:position', 'Position', () => import('@/pages/records/Position.vue'), 'Position', 'Positions'),
  record('/positions/compare/:title', 'PositionCompare', () => import('@/pages/PositionCompare.vue'), 'Compare plants', 'Positions'),
  list('/interlocks', 'Interlocks', 'interlocks'),
  // An interlock is an Alarm Definition that trips.
  named('/interlocks/:interlock', 'interlock', 'Interlock', () => import('@/pages/records/Interlock.vue'), 'Interlock', 'Interlocks', 'interlocks'),
  list('/config-versions', 'Versions', 'versions'),
  record(`/config-versions/${own}:version(v\\d+)`, 'Version', () => import('@/pages/records/Version.vue'), 'Config version', 'Versions'),
  list('/symbols', 'Symbols', 'symbols'),
  record('/symbols/:symbol', 'Symbol', () => import('@/pages/records/Symbol.vue'), 'Symbol', 'Symbols'),
  { path: '/settings', name: 'Settings', component: { render: () => null } },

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
  { path: '/:path(.*)*', name: 'NotFound', component: () => import('@/pages/NotFound.vue'), meta: { title: 'Page not found' } },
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
