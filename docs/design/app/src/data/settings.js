// The panels of the Settings window and the forms that open from them. In the
// app: `useDoc` on Factory Settings or on the plant's Factory Configuration,
// `useList` for each table, and `setValue` or `save` where a control changes.
// Here a panel keeps what was changed in it until the page is reloaded.
import { computed, reactive } from 'vue'
import { forms } from '@/sample/settings/forms'
import { appSettings } from '@/sample/settings/app'
import { connector, placeOf } from '@/sample/settings/connector'
import { plantSettings } from '@/sample/settings/plant'
import { saveDevice } from '@/data/devices'
import { devicesOfPlant, plantDocs, toolOf } from '@/data/hmi'
import { runsOn, savePlant } from '@/data/plantRecords'
import { plantById } from '@/data/plants'
import { hasERPNext, hasHRMS } from '@/stores/session'

const company = reactive(appSettings)
// Shift types belong to HRMS where it is installed, so there is nothing to add or edit.
const shifts = (g) => ({ ...g, panels: g.panels.map((p) => (p.key !== 'shifts' ? p : { ...p, actions: p.actions.filter((a) => a.hrms === hasHRMS.value), sections: p.sections.filter((s) => !s.hrms || hasHRMS.value).map((s) => (s.table && hasHRMS.value ? { ...s, table: { ...s.table, edit: undefined } } : s)) })) })
// Without ERPNext the same window has no field that needs it.
const withoutERPNext = computed(() => company.map((g) => ({ ...g, panels: g.panels.map((p) => ({ ...p, actions: p.key === 'erpnext' ? [] : p.actions, sections: p.sections.filter((s) => !s.erp).map((s) => (s.rows ? { ...s, rows: s.rows.filter((r) => !r.erp).map((r) => (r.alone ? { ...r, ...r.alone } : r)) } : s)) })) })))
const opened = new Map()
const once = (key, make) => opened.get(key) ?? opened.set(key, reactive(make())).get(key)
const places = reactive({}) // where a plant runs, once somebody picks another setup

export function settingsGroups(plant, state = 'live') {
  if (!plant) return (hasERPNext.value ? company : withoutERPNext.value).map(shifts)
  const picked = places[plant]
  const link = once(`${plant}/${picked ? JSON.stringify(picked) : `${state}/${toolOf(plant)}/${plantDocs[plant].runs_on}`}/${hasERPNext.value}`, () => connector(plantById[plant], state, picked))
  return once(`${plant}/${hasERPNext.value}/${toolOf(plant)}`, () => plantSettings(plant)).map((g) => ({ ...g, panels: g.panels.map((p) => (p.key === 'connector' ? { ...p, ...link } : p)) }))
}
export const settingsForm = (name, row, plant) => forms[name]?.(row, plant)
const savedNow = (plant) => ({ place: placeOf(plant), tool: toolOf(plant), kept: true })
export const pickPlace = (plant, change) => (places[plant] = { ...savedNow(plant), ...places[plant], ...change, kept: false })
export const dropPlace = (plant) => delete places[plant]
// Another edge tool has other names for the same devices, so each link starts
// empty. The ones of the tool before are kept, for whoever changes back.
const links = {}
export function keepPlace(plant) {
  const { place, tool } = places[plant] ?? {}
  if (!place) return
  const doc = plantDocs[plant], before = toolOf(plant)
  if (tool !== before) {
    const devices = devicesOfPlant(plant)
    links[`${plant}/${before}`] = Object.fromEntries(Object.keys(devices).map((c) => [c, devices[c].edge_device]))
    const now = links[`${plant}/${tool}`] ?? {}
    Object.assign(doc, { edge_tool: tool, edge_box: tool === 'OpsEdge' ? doc.edge_box || `OpsEdge ${doc.plant_code}` : '' })
    Object.assign(plantById[plant], { box: tool === 'OpsEdge' ? `${doc.edge_box}, v0.4.2` : 'ThingsBoard' })
    for (const code of Object.keys(devices)) saveDevice(plant, code, { edge_device: now[code] ?? '' }, null)
  }
  savePlant(plant, { runs_on: runsOn(place, hasERPNext.value) }, tool !== before ? `changed the edge tool to ${tool}` : 'changed where it runs')
  delete places[plant]
}
