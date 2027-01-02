// What links to a record, in groups. In the app each count is `frappe.client.get_count`
// with the same filter as its link, asked for in one call: the DocType's own
// `get_data` in `<doctype>_dashboard.py` names the groups, as in ERPNext.
import { computed } from 'vue'
import { sampleLists } from '@/sample/lists'
import { passes } from '@/data/lists'
import { listOf } from '@/lists'
import { hasERPNext, user } from '@/stores/session'
import { pageOf } from '@/utils/pageOf'

const pages = { workOrders: 'WorkOrders', jobCards: 'JobCards', production: 'Production', rejects: 'Rejects', holds: 'Holds', shifts: 'ShiftAssignments', alarms: 'Alarms', trips: 'Trips', faults: 'Faults', downtime: 'Downtime', maintenance: 'Maintenance', devices: 'Devices', tags: 'Tags', kiosks: 'Kiosks', positions: 'Positions', interlocks: 'Interlocks', versions: 'Versions' }

// One DocType that links to a record: how many, its list with the filter, and
// whether this person may add one from here.
export function connection(key, plant, filter = {}, row = null) {
  const list = listOf(key)
  const c = list.create
  const rows = sampleLists[key].filter((r) => r.plant === plant && r.state !== 'Ignored' && Object.entries(filter).every(([k, v]) => passes(r, { key: k, op: 'is', value: v })))
  return { key, label: list.title, icon: list.icon, count: rows.length, route: pageOf(pages[key], plant, null, filter), form: c?.form && (user.value.edits || c.everyone) ? c.form : null, row }
}
const group = (label, keys, plant) => ({ label, items: keys.filter((k) => k !== 'jobCards' || hasERPNext.value).map((k) => connection(k, plant)) })

// What links to one device: the same lists, with the device in the filter too.
export const useDeviceConnections = (plant, device) =>
  computed(() => {
    const link = (k) => connection(k, plant, { device }, { device })
    return [{ label: 'Machines', items: ['alarms', 'trips', 'faults', 'downtime', 'maintenance'].map(link) }, { label: 'Production', items: [link('rejects')] }]
  })
export const usePlantConnections = (plant) =>
  computed(() => [
    group('Production', ['workOrders', 'jobCards', 'production', 'rejects', 'holds'], plant),
    group('Machines', ['alarms', 'trips', 'faults', 'downtime', 'maintenance'], plant),
    group('Setup', ['devices', 'tags', 'interlocks', 'versions'], plant),
    group('People', ['shifts', 'kiosks', 'positions'], plant),
  ])
