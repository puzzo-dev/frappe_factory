// The Plant and the Kiosk record: their fields, tabs and activity.
import { areaTitle, areasOf, devicesIn, drawingsOf, flowOfPlant, hasBox, tagsOfPlant } from '@/data/hmi'
import { hasDraft } from '@/data/layouts'
import { linesOf } from '@/data/productLines'
import { kinds } from '@/data/kiosks'
import { hasERPNext, hasHRMS, user } from '@/stores/session'
import { layoutInfo } from './layouts'
import { sampleLists } from './lists'
import { people } from './kiosks'
import { plantById } from './plants'

const F = (label, value, more) => ({ label, value: value ?? '', ...more })
const A = (at, who, text, note = null, icon = 'lucide-pencil') => ({ at, who, text, note, icon })
const theme = { Tripped: 'red', Offline: 'gray', Alert: 'amber', Running: 'green', Connecting: 'blue' }
export const kioskTheme = { Online: 'green', Offline: 'red', 'Not registered': 'gray' }

const past = {
  'koyo-1': [A('Yesterday, 16:20', 'Ngozi E.', 'published version 4 of the layout', 'XV-402 added after T4', 'lucide-map'), A('18 Nov, 16:22', 'Ngozi E.', 'added AT-301 pH to the readings at the top'), A('4 Nov, 09:15', 'Ngozi E.', 'turned power on for the live page')],
  'poultry-farm': [A('20 Nov, 09:15', 'Ifeoma D.', 'changed the readings at the top', 'House H3 temperature and ammonia'), A('20 Nov, 08:25', 'Yusuf G.', 'published version 1 of the layout', null, 'lucide-map')],
}

export function plantPage(doc, row) {
  const drawings = drawingsOf(doc.name).map((l) => ({ ...l, ...layoutInfo[l.name], draft: hasDraft(doc.name, l.area) ? layoutInfo[l.name]?.draft ?? { by: user.value.name } : null }))
  const draft = drawings.find((d) => d.draft)
  return {
    id: doc.plant_name, title: doc.plant_name, subtitle: `${doc.plant_code}, ${doc.industry.toLowerCase()}`, icon: 'lucide-factory', status: [row.status, theme[row.status]], doc, row, drawings,
    areas: areasOf(doc.name).map((a) => ({ ...a, name: a.area_code, title: a.area_name, also: (a.also_here ?? []).join(', '), lines: (a.product_lines ?? []).map((c) => linesOf(doc.name).find((l) => l.code === c)?.title).join(', '), devices: devicesIn(doc.name, a.area_code).length, drawn: a.layout.assets.length, state: hasDraft(doc.name, a.area_code) ? (layoutInfo[`${doc.name}-${a.area_code}`]?.draft?.pending ? 'Pending approval' : 'Draft open') : a.layout.assets.length ? 'Published' : 'Not drawn' })),
    flow: flowOfPlant(doc.name),
    devices: sampleLists.devices.filter((d) => d.plant === doc.name && d.state !== 'Ignored'),
    kiosks: sampleLists.kiosks.filter((k) => k.plant === doc.name),
    sections: [
      { label: 'Details', fields: [F('Code', doc.plant_code), F('Industry', doc.industry), F('Plant head', doc.plant_head, { user: true }), F('Address', doc.address), F('Time zone', doc.time_zone), F('Active', doc.is_active ? 'Yes' : 'No')] },
      { label: 'In ERPNext', fields: [F('Company', doc.company), F('Plant floor', doc.plant_floor), F('Source', doc.source_warehouse), F('In progress', doc.wip_warehouse), F('Finished goods', doc.fg_warehouse), F('Scrap', doc.scrap_warehouse)] },
      { label: 'Shifts', fields: [...(hasHRMS.value ? [F('Shift location', doc.shift_location)] : []), F('Shifts', doc.shifts.join(', '))] },
      { label: 'Layout', fields: [F('Areas', areasOf(doc.name).map((a) => a.area_name).join(', ')), F('Whole plant', `v${doc.layout_version}`), F('Draft', draft ? (draft.draft.pending ? 'Pending approval' : `Open on ${draft.title}`) : 'None', { badge: draft ? (draft.draft.pending ? 'amber' : 'blue') : 'gray' }), ...(draft ? [F('Draft by', draft.draft.by, { user: true })] : [])] },
      { label: 'Live page', fields: [F('Pinned tags', doc.pinned_tags.map((k) => tagsOfPlant(doc.name)[k]?.label ?? k).join(', ')), F('Shift numbers', doc.shift_numbers.join(', '))] },
      { label: 'Where it runs', fields: [F('Runs on', hasERPNext.value ? doc.runs_on : doc.runs_on.replace(/,.*/, '').replace('the ERPNext site', 'your own Frappe site')), F('Edge tool', doc.edge_tool), ...(doc.edge_box ? [F('Box', doc.edge_box)] : []), F('Connection', row.link, { badge: row.link === 'Live' ? 'green' : 'gray' })] },
    ],
    activity: [...(row.log ?? []), ...(past[doc.name] ?? []), ...(row.added ? [] : [A('26 Oct, 10:00', doc.plant_head, 'added the plant', null, 'lucide-plus')])],
  }
}

export function kioskPage(doc, row) {
  return {
    id: doc.title, title: doc.title, subtitle: `${plantById[doc.plant].name}, ${doc.place.toLowerCase()}`, icon: 'lucide-tablet', status: [row.state, kioskTheme[row.state]], doc, row,
    people: doc.people.map(({ user: name, position }) => ({ name, position, login: people[name]?.until ? `Until ${people[name].until}` : 'Not yet', pin: people[name]?.first ? 'Not set' : 'Set' })),
    blocks: doc.blocks.map((b) => ({ name: b.id, title: b.title, kind: kinds[b.kind].label, width: { full: 'Full', half: 'Half', quarter: 'Button' }[b.width], shown: b.shown_to.join(', ') || 'Everyone' })),
    sections: [
      { label: 'Details', fields: [F('Plant', plantById[doc.plant].name, { route: { name: 'Plant', params: { plant: doc.plant } } }), F('Areas', doc.areas.map((a) => areaTitle(doc.plant, a)).join(', ')), F('Place', doc.place), F('Tablet', doc.tablet), F('Runs on', doc.runs_on), F('Version', row.version || 'None'), F('Last seen', row.seen ? (row.state === 'Offline' ? `Today, ${row.seen.slice(11, 16)}` : 'Now') : 'Never')] },
      { label: 'Sign in', fields: [F('Frappe login', `Again after ${doc.login_again}`), F('Then', hasBox(doc.plant) ? 'A PIN, checked at the plant' : 'A PIN'), F('Signs out', `After ${doc.sign_out} with no taps`)] },
    ],
    activity: [...(row.log ?? []), ...(row.state === 'Offline' ? [A('Today, 07:12', null, 'The tablet stopped answering', null, 'lucide-wifi-off')] : []), ...(row.added ? [] : [A('3 Nov, 10:11', plantById[doc.plant].head, 'changed the screen'), A('26 Oct, 11:20', plantById[doc.plant].head, 'added the kiosk', null, 'lucide-plus')])],
  }
}
