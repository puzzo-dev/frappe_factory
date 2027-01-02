// The Settings window of one plant. In the app each panel is a DocType of that
// plant: Factory Configuration, UOM, Position, Quality Check,
// Shift Type, Downtime Reason, Alarm Definition and ERPNext Connector.
import { plantDocs, sourceOf, tagsOfPlant } from '@/data/hmi'
import { kiosksOf } from '@/data/kiosks'
import { hasERPNext, hasHRMS } from '@/stores/session'
import { sampleLists } from '../lists'
import { pageOf } from '../plantPage'
import { plants } from '../plants'
import { rejectReasonsOf } from '../links'
import { hoursOf, shiftTypes } from '../shifts'
import { connector } from './connector'
import { alarmDefinitions, industryOf, workOf } from './industries'
import { S, badge, button, pick, row, value } from './rows'

const zip = (keys, list) => list.map((r) => Object.fromEntries(keys.map((k, i) => [k, r[i]])))
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export function plantSettings(id) {
  const plant = plants.find((p) => p.id === id)
  const it = industryOf(id)
  const doc = plantDocs[id]
  const pins = doc.pinned_tags.filter((k) => tagsOfPlant(id)[k]).map((k) => [tagsOfPlant(id)[k].label, [k, tagsOfPlant(id)[k].unit].filter(Boolean).join(', ')])
  const kiosksWith = (title) => kiosksOf(id).filter((k) => k.positions.includes(title)).map((k) => k.title).join(', ')
  const jobs = sampleLists.positions.filter((p) => p.plant === id).map((p) => ({ ...p, work: workOf(id, p.title) }))
  const erp = hasERPNext.value
  const [rates, packs, plans, held, posted] = it.shows
  return [
    {
      label: plant.name,
      panels: [
        {
          key: 'page', label: 'Plant page', icon: 'lucide-layout-dashboard', title: 'Plant page', text: `What people see when they open ${plant.name}.`,
          sections: [
            { label: 'Pinned tags', table: { move: true, columns: [{ key: 'name', label: 'Tag', type: 'title', width: 1.2 }, { key: 'text', label: 'Shows', width: 1.6 }], rows: zip(['name', 'text'], pins) } },
            { label: 'Parts of the page', table: { columns: [{ key: 'name', label: 'Part', type: 'title', width: 1.2 }, { key: 'text', label: 'Where', width: 1.6 }, { key: 'on', label: 'Show', type: 'switch', width: '3.5rem', align: 'right' }], rows: zip(['name', 'text', 'on', 'locked'], [['Tags', 'Every reading', true, true], ['Plant', 'The drawings of the plant', true, true], ['This shift', 'Under the drawing', true], ['Alarms', 'They always show', true, true], ['Trends', 'Pinned tags and charts', true]]) } },
            { label: 'Numbers for the shift', rows: doc.shift_numbers.map((n, i) => row(`Number ${i + 1}`, '', pick(n, ...['Good output', 'Downtime', 'OEE', 'Rejects', 'Energy'].filter((o) => o !== n)))) },
          ],
        },
        {
          key: 'units', label: 'Units', icon: 'lucide-package', title: 'Units', text: 'What this plant counts, packs and plans in.', actions: [button('Add unit', 'lucide-plus', 'unit'), ...(erp ? [] : [button('Add product', 'lucide-package-plus', 'product')])],
          sections: [
            // With ERPNext these are its Items. Without it the plant keeps its own list,
            // and a work order picks from it.
            { label: 'Products', table: { edit: erp ? undefined : 'product', columns: [{ key: 'name', label: 'Product', type: 'title', width: 1.5 }, { key: 'by', label: 'Counted by', width: 1.8 }, { key: 'unit', label: 'Machine unit', width: 1 }, { key: 'pack', label: 'Pack', width: 1, blank: 'None' }, { key: 'plan', label: 'Planned in', width: '6rem' }], rows: zip(['name', 'by', 'unit', 'pack', 'plan'], it.products) } },
            { label: 'Units', table: { edit: 'unit', columns: [{ key: 'name', label: 'Unit', type: 'title', width: 1 }, { key: 'kind', label: 'Type', width: 1 }, { key: 'equals', label: 'Equals', width: 1.4 }, { key: 'decimals', label: 'Decimals', type: 'number', align: 'right', width: '5rem' }, { key: 'used', label: 'Used by', width: 1.5, blank: 'Not used' }], rows: zip(['name', 'kind', 'equals', 'decimals', 'used'], it.units) } },
            { label: 'Where each unit shows', rows: [row('Machine rates and rejects', 'The unit the machine counts.', value(rates)), row('Kiosks and the plant page', 'Packs first.', value(packs)), row('Plans, output and reports', 'The unit the product is planned in.', value(plans)), row('Product on hold', 'Packs and loose units, so nothing is left out.', value(held)), ...(erp ? [row('Posted to ERPNext', 'The item’s stock unit.', value(posted))] : []), row('Show the machine unit next to packs', 'So that a bag count isn’t read as single units.', S(true))] },
          ],
        },
        {
          key: 'readings', label: 'Reading units', icon: 'lucide-ruler', title: 'Reading units', text: 'One choice for every screen, kiosk, trend and report at this plant.', actions: [button('Add quantity', 'lucide-plus', 'quantity')],
          sections: [
            { table: { columns: [{ key: 'name', label: 'Quantity', type: 'title', width: 1.2 }, { key: 'unit', label: 'Shown in', type: 'select', width: 1 }, { key: 'decimals', label: 'Decimals', type: 'select', width: '6rem' }, { key: 'tags', label: 'Tags', type: 'number', align: 'right', width: '4rem' }, { key: 'converted', label: 'Converted', width: 1.2, blank: 'None' }], rows: it.readings.map(([name, unit, others, decimals, , converted]) => ({ name, unit, decimals: String(decimals), tags: Object.values(tagsOfPlant(id)).filter((t) => t.unit === unit).length, converted, options: { unit: [unit, ...others], decimals: ['0', '1', '2', '3'] } })) } },
            { label: 'What a change does', rows: [row(`Tags keep the unit ${sourceOf(id)} sends`, 'Frappe Factory converts it. Nothing changes there.', button('Open tags', '', 'tags')), row('Limits stay where they are', 'A limit of 1.2 bar then reads 120 kPa.', button('Open alarm definitions', '', 'alarms')), row('Stored readings are not rewritten', 'Old trends show in the new unit too.', null)] },
          ],
        },
      ],
    },
    {
      label: 'People',
      panels: [
        {
          key: 'positions', label: 'Positions', icon: 'lucide-contact', title: 'Positions', text: `The jobs people do at ${plant.name}, in your own titles.`, actions: [button('New position', 'lucide-plus', 'position')],
          sections: [
            { table: { edit: 'position', columns: [{ key: 'name', label: 'Position', type: 'title', width: 1.1 }, { key: 'role', label: 'Frappe role', width: 1.45 }, { key: 'after', label: 'Looks after', width: 2 }, { key: 'does', label: 'Does', width: 1.15, blank: 'Plant pages only' }], rows: jobs.map(({ title, role, after, work }) => ({ name: title, role, after, where: kiosksWith(title), does: [work.checks.length && plural(work.checks.length, 'check'), work.records.length && plural(work.records.length, 'record')].filter(Boolean).join(', ') })) } },
            { label: 'How positions work', rows: [row('A position decides the work', 'The areas, checks, records and jobs a person gets, on any kiosk.', null), row('The Frappe role decides the rights', 'A new title never changes them.', null), row('Two positions', 'The kiosk asks which one after the PIN.', null)] },
          ],
        },
        {
          key: 'checks', label: 'Checks and records', icon: 'lucide-clipboard-check', title: 'Checks and records', text: 'A check can pass or fail. A record writes down what happened. A round is a list to tick off.', actions: [button('New', 'lucide-plus', 'check')],
          sections: [{ search: 'name', filter: 'kind', table: { edit: 'check', columns: [{ key: 'name', label: 'Name', type: 'title', width: 1.3 }, { key: 'kind', label: 'Kind', type: 'badge', theme: { Check: 'blue', Record: 'gray', Round: 'violet' }, width: '5rem' }, { key: 'limit', label: 'What', width: 1.6 }, { key: 'often', label: 'How often', width: 1.5 }, { key: 'who', label: 'Position', width: 1.1 }, { key: 'fails', label: 'If it fails', width: 1.2, blank: '' }], rows: zip(['name', 'kind', 'limit', 'often', 'who', 'fails'], it.checks) } }],
        },
        {
          key: 'people', label: 'People', icon: 'lucide-users', title: 'People', text: 'The position says what they do here, the Frappe role what they may do.', actions: [button('Add person', 'lucide-plus', 'person')],
          sections: [{ table: { edit: 'person', columns: [{ key: 'user', label: 'User', type: 'user', width: 1.2 }, { key: 'position', label: 'Position', width: 1.2 }, { key: 'role', label: 'Frappe role', width: 1.4 }, { key: 'kiosks', label: 'Kiosks', width: 1, blank: 'None' }], rows: it.people.map(([user, position, role, kiosks]) => ({ name: user, user, position, role, kiosks })) } }],
        },
      ],
    },
    {
      label: 'Floor',
      panels: [
        {
          key: 'shifts', label: 'Shifts', icon: 'lucide-calendar-clock', title: 'Shifts', text: hasHRMS.value ? 'Who works when is read from HRMS, by this plant’s shift location.' : 'Who works when is under Shift assignments.', actions: [button(hasHRMS.value ? 'Open in HRMS' : 'Shift types', hasHRMS.value ? 'lucide-external-link' : 'lucide-calendar-clock', hasHRMS.value ? 'desk' : 'shiftTypes')],
          sections: [
            ...(hasHRMS.value ? [{ rows: [row('Shift location', 'A shift assignment with this location is for this plant.', pick(doc.shift_location, ...plants.filter((p) => p.id !== id).map((p) => p.name)))] }] : []),
            { label: 'Shifts this plant works', table: { columns: [{ key: 'name', label: 'Shift type', type: 'title', width: 1.4 }, { key: 'hours', label: 'Hours', width: 1.4 }, { key: 'on', label: 'Works', type: 'switch', width: '4rem', align: 'right' }], rows: shiftTypes.map((t) => ({ name: t.name, hours: hoursOf(t.name), on: doc.shifts.includes(t.name) })) } },
          ],
        },
        {
          key: 'rejects', label: 'Reject reasons', icon: 'lucide-package-x', title: 'Reject reasons', text: 'The buttons on the kiosk when somebody logs rejects, in this order.', actions: [button('Add reason', 'lucide-plus', 'rejectReason')],
          sections: [{ table: { edit: 'rejectReason', move: true, columns: [{ key: 'name', label: 'Reason', type: 'title', width: 1 }], rows: rejectReasonsOf(id).map((name) => ({ name })) } }],
        },
        {
          key: 'reasons', label: 'Downtime reasons', icon: 'lucide-clock', title: 'Downtime reasons', text: 'The buttons on the kiosk when a machine stops, in this order.', actions: [button('Add reason', 'lucide-plus', 'reason')],
          sections: [
            { table: { edit: 'reason', move: true, columns: [{ key: 'name', label: 'Reason', type: 'title', width: 1.4 }, { key: 'kind', label: 'Type', type: 'badge', theme: { Unplanned: 'amber', Planned: 'gray' }, width: '6.5rem' }, ...(erp ? [{ key: 'erp', label: 'ERPNext stop reason', width: 1.4 }] : []), { key: 'by', label: 'Set', width: '6rem' }], rows: zip(['name', 'kind', 'erp', 'by'], it.reasons) } },
            { label: 'Rules', rows: [row('Ask for a reason after', 'Shorter stops are counted but not asked about.', pick('2 min', '1 min', '5 min')), row('Reasons that set themselves win', 'Operators can still add a note.', S(true))] },
          ],
        },
        {
          key: 'alarms', label: 'Alarm definitions', icon: 'lucide-bell', title: 'Alarm definitions', text: 'When an alarm is raised, how urgent it is and who is told.', actions: [button('New definition', 'lucide-plus', 'alarm')],
          sections: [{ search: 'name', filter: 'priority', table: { edit: 'alarm', columns: [{ key: 'name', label: 'Alarm', type: 'title', width: 1.6 }, { key: 'priority', label: 'Priority', type: 'badge', theme: { P1: 'red', P2: 'amber', P3: 'gray' }, width: '4.5rem' }, { key: 'tag', label: 'Tag', width: 1 }, { key: 'limit', label: 'Raised', width: 1.1 }, { key: 'answer', label: 'Respond in', width: 1.1 }], rows: zip(['name', 'tag', 'limit', 'priority', 'answer', 'keys', 'side'], alarmDefinitions(id)) } }],
        },
      ],
    },
    {
      label: 'Alerts',
      panels: [
        {
          key: 'notifications', label: 'Notifications', icon: 'lucide-bell-ring', title: 'Notifications', text: 'Who is told, and how. An alarm stays open until somebody acknowledges it.',
          sections: [
            { table: { columns: [{ key: 'name', label: 'About', type: 'title', width: 1.2 }, { key: 'who', label: 'Sent to', width: 2 }, { key: 'bell', label: 'In app', type: 'switch', width: '4rem' }, { key: 'wa', label: 'WhatsApp', type: 'switch', width: '4.5rem' }, { key: 'mail', label: 'Email', type: 'switch', width: '3.5rem' }], rows: zip(['name', 'who', 'bell', 'wa', 'mail'], [['P1 alarms', 'Supervisor on shift, plant head', true, true, true], ['P2 alarms', 'Supervisor on shift', true, true, false], ['P3 alarms', 'Supervisor on shift', true, false, false], ['Quality holds', 'Quality engineer, supervisor on shift', true, true, false], ['Maintenance jobs', 'Plant engineer', true, true, false]]) } },
            { rows: [row('Escalate when nobody answers', 'To the shift supervisor, then the plant head, after each alarm’s response time.', S(true)), row('Quiet hours', 'P3 waits for the next shift. P1 and P2 always go.', S(true))] },
          ],
        },
        {
          key: 'whatsapp', label: 'WhatsApp', icon: 'lucide-message-circle', title: 'WhatsApp', text: 'This plant’s groups. The account itself is in the company’s settings.',
          sections: [{ rows: [row(`${plant.name} floor group`, 'P1 and P2 alarms, trips and quality holds.', S(true)), row('Maintenance group', 'Faults and spare part requests from the kiosks.', S(true)), row('Supervisor on shift', 'Taken from the shift assignments when the message goes out.', S(true)), row('Acknowledge by reply', 'Replying ACK acknowledges the alarm, if the number is on their Frappe user.', S(true))] }],
        },
      ],
    },
    {
      label: 'System',
      panels: [
        { key: 'connector', label: 'Connector', icon: 'lucide-plug', ...connector(plant) },
        {
          key: 'retention', label: 'Data retention', icon: 'lucide-database', title: 'Data retention', text: `How long Frappe Factory keeps its records. The readings stay in ${sourceOf(id)}, which says for how long.`,
          sections: [
            { label: 'Records', rows: [row('Alarms and trips', 'With who did what.', pick('Always', '10 years')), row('Kiosk sessions', 'Sign-ins, stop reasons and samples.', pick('2 years', '1 year', '5 years'))] },
          ],
        },
      ],
    },
  ]
}
