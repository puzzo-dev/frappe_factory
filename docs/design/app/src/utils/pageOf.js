// The address of a page, from anywhere. A record has its own address and never one
// inside a plant: /alarms/ALM-2294. A list of one plant's records is the global
// list with that plant in its filter: /alarms?plant=koyo-1, as ERPNext opens the
// tasks of a project.
const lists = ['Kiosks', 'Devices', 'Tags', 'Alarms', 'Trips', 'Interlocks', 'Holds', 'Rejects', 'Faults', 'Production', 'WorkOrders', 'JobCards', 'Downtime', 'Maintenance', 'ShiftAssignments', 'Positions', 'Versions']
// Pages of the plant itself, and the DocTypes named {plant}-{code}.
const withPlant = ['Plant', 'PlantFlow', 'PlantSettings', 'Layout', 'Device', 'Tag', 'Version']

export function pageOf(name, plant, params, query) {
  if (lists.includes(name)) return { name, query: { ...(plant && { plant }), ...query } }
  return { name, params: { ...(withPlant.includes(name) && { plant }), ...params }, ...(query && { query }) }
}
