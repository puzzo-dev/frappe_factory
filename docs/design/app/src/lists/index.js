// What every list shows: one entry a DocType. `columns` are its fields, `quick`
// the quick filters, `filters` the ones that are set when it opens. Every entry
// has the List view. One with several statuses has a `kanban`, grouped by its
// `status`; one that ends or is valid for a time has a `gantt`. No other views, and a
// filter is never a view: see the README, checked by checks/views.mjs.
import { hasERPNext, hasHRMS } from '@/stores/session'
import { duration, fullDate, number, timeAgo } from '@/utils/format'
import { pageOf } from '@/utils/pageOf'

export const priorityTheme = { P1: 'red', P2: 'amber', P3: 'gray' }
// ERPNext's own statuses of a Work Order. In progress is amber and completed green on
// work orders and job cards, as in its own lists.
export const workOrderTheme = { Draft: 'gray', Submitted: 'gray', 'Not Started': 'gray', 'In Process': 'amber', Stopped: 'red', Completed: 'green', Closed: 'gray', Cancelled: 'gray' }
// Words for a Kanban card and a Gantt popup, where no label stands beside the value.
const ofPlan = (made) => ({ key: made, label: 'Made of what is planned', text: (r) => `${number(r[made])} of ${number(r.planned)} ${r.unit}` })
const ofShift = { ...ofPlan('good'), label: 'Made of what this shift should make', text: (r) => `${ofPlan('good').text(r)} this shift` }
const ago = (key, label, word) => ({ key, label, text: (r) => r[key] && `${word} ${timeAgo(r[key])}` })
const deviceFoot = { key: 'device', icon: 'lucide-cpu', route: (r) => pageOf('Device', r.plant, { device: r.device }) }
const belongsTo = (key, icon, name, id) => ({ key, icon, route: (r) => pageOf(name, r.plant, { [id]: r[key] }) })
const at = (name, id) => (row) => pageOf(name, row.plant, { [id]: row.name })
// The device a record is about. A stop of a whole line has several.
const device = { key: 'device', label: 'Device', type: 'device', width: '6rem' }
const shift = { key: 'shift', label: 'Shift', width: '5.5rem', options: ['Morning', 'Afternoon', 'Night'], hidden: true }
const run = { key: 'run', label: 'Production run', width: '7rem', blank: 'None' }
const plant = { key: 'plant', label: 'Plant', type: 'plant', width: '6.5rem' }
// Only where a plant has more than one product line: see data/productLines.js.
const line = { key: 'product_line', label: 'Line', type: 'line', width: '7rem' }
// The Plant Area a record is in. Every plant names its own: see data/areas.js.
const area = { key: 'area', label: 'Area', type: 'area', width: '8rem', blank: 'None' }
const assign = { label: 'Assign to me', icon: 'lucide-user-plus', done: 'Assigned', values: (u) => ({ assigned: u.name }) }
// A Kanban `move` gives the values that a card gets in another column, or the
// reason it can't go there.
const never = (why) => () => why

const orderCard = {
  title: 'name',
  fields: ['item', ofPlan('made'), { key: 'due', label: 'Planned end', text: (r) => `Due ${fullDate(r.due)}` }],
  foot: [{ key: 'job_cards', icon: 'lucide-id-card', label: 'job cards', erp: true }, { key: 'runs', icon: 'lucide-play', label: 'runs' }],
}
const orderGantt = { start: 'start', end: 'due', progress: 'done', label: 'name', about: (r) => r.item, details: (r) => [ofPlan('made').text(r)], zoom: 'Day' }

// A DocType has one list, for every plant you may see, with Plant as its first quick
// filter. Nothing is a list "of a plant": that is this list with the filter set. A
// Gantt has one group a plant, and a Kanban shows one plant at a time, as ERPNext's
// Task board does one project: the Plant filter says which, and with none it stays
// empty. So a Kanban card never has the plant in its `fields`.
export const lists = {
  plants: {
    doctype: 'Plant',
    title: 'Plants',
    noun: ['plant', 'plants'],
    icon: 'lucide-factory',
    empty: 'Add your first plant to see it here.',
    noKanban: 'List and Cards: the server works a plant’s status out, so nobody can move a card to another column',
    types: ['list', 'cards'],
    quick: ['title', 'status', 'industry'],
    // Plants that need somebody come first.
    sort: [{ key: 'urgency', direction: 'asc' }],
    create: { label: 'Add plant', route: () => ({ name: 'AddPlant' }) },
    columns: [
      { key: 'title', label: 'Plant', type: 'title', width: 1.1 },
      { key: 'status', label: 'Status', type: 'badge', theme: { Tripped: 'red', Offline: 'gray', Alert: 'amber', Running: 'green', Connecting: 'blue' }, width: '6.5rem' },
      { key: 'code', label: 'Code', width: '4rem' },
      { key: 'industry', label: 'Industry', width: 1.3 },
      { key: 'head', label: 'Plant head', type: 'user', width: '8.5rem' },
      { key: 'kiosks', label: 'Kiosks', type: 'number', width: '4rem', align: 'right' },
      { key: 'made', label: 'Output today', type: 'number', unit: (r) => r.unit, width: '8rem', align: 'right', blank: '—' },
      { key: 'oee', label: 'OEE', type: 'percent', width: '4rem', align: 'right', blank: '—' },
      { key: 'alarms', label: 'Alarms', type: 'number', width: '4.5rem', align: 'right', blank: '—' },
      { key: 'seen', label: 'Last data', type: 'date', width: '6rem' },
      { key: 'trips', label: 'Trips', type: 'number', width: '4rem', align: 'right', hidden: true },
      { key: 'holds', label: 'Holds', type: 'number', width: '4rem', align: 'right', hidden: true },
      { key: 'stops', label: 'Stops today', type: 'number', width: '6rem', align: 'right', blank: '—', hidden: true },
      { key: 'makes', label: 'Makes', width: '7rem', hidden: true },
      { key: 'site', label: 'Site', width: '5rem', hidden: true },
      { key: 'company', label: 'Company', width: '10rem', hidden: true, erp: true },
      { key: 'runs', label: 'Runs on', width: 1.9, hidden: true },
      { key: 'box', label: 'Read by', width: '10rem', hidden: true },
      { key: 'link', label: 'Connection', type: 'badge', theme: { Live: 'green', Offline: 'gray', 'Never connected': 'blue' }, width: '8rem', hidden: true },
    ],
    route: (r) => ({ name: 'Plant', params: { plant: r.name } }),
  },

  kiosks: {
    doctype: 'Kiosk',
    title: 'Kiosks',
    noun: ['kiosk', 'kiosks'],
    icon: 'lucide-tablet',
    empty: 'Add a tablet to put it to work at a plant.',
    noKanban: 'Not a status people set: the tablet answers or it doesn’t',
    quick: ['plant', 'product_line', 'title', 'positions', 'state'],
    sort: [{ key: 'plant', direction: 'asc' }, { key: 'title', direction: 'asc' }],
    create: { label: 'New kiosk', form: 'kiosk' },
    columns: [
      { key: 'title', label: 'Kiosk', type: 'title', width: 1.3 },
      { key: 'state', label: 'Status', type: 'badge', theme: { Online: 'green', Offline: 'red', 'Not registered': 'gray' }, width: '7.5rem' },
      plant,
      line,
      { key: 'positions', label: 'Positions', width: 1.8 },
      { key: 'areas', label: 'Areas', width: 1.4, blank: 'None' },
      { key: 'devices', label: 'Devices', type: 'number', width: '5rem', align: 'right', hidden: true },
      { key: 'people', label: 'People', type: 'number', width: '4.5rem', align: 'right' },
      { key: 'place', label: 'Place', width: '8rem' },
      { key: 'runs', label: 'Runs on', width: '6.5rem', options: ['OpsKiosk', 'Cloud site'] },
      { key: 'seen', label: 'Last seen', type: 'date', width: '6rem' },
      { key: 'tablet', label: 'Tablet', width: '5rem', hidden: true },
      { key: 'blocks', label: 'Blocks', type: 'number', width: '4.5rem', align: 'right', hidden: true },
      { key: 'version', label: 'Version', width: '6rem', hidden: true },
    ],
    route: at('KioskRecord', 'kiosk'),
    phone: (r) => ({ title: r.title, text: r.positions, badge: 'state', end: 'seen' }),
  },

  alarms: {
    doctype: 'Alarm',
    title: 'Alarms',
    noun: ['alarm', 'alarms'],
    icon: 'lucide-bell',
    empty: 'Nothing is outside its limits.',
    quick: ['plant', 'device', 'area', 'priority', 'state'],
    filters: [{ key: 'state', op: 'is not', value: 'Closed' }],
    sort: [{ key: 'priority', direction: 'asc' }, { key: 'raised', direction: 'desc' }],
    kanban: {
      fields: ['priority', { key: 'reading', label: 'Value and limit', text: (r) => [r.reading, r.limit].filter(Boolean).join(', ') }, ago('raised', 'Raised', 'Raised'), 'by'],
      foot: deviceFoot,
      move: (row, to, u) => {
        if (to === 'Acknowledged' && row.state === 'Unacknowledged') return { state: to, by: u.name }
        if (to === 'Closed' && row.state === 'Cleared, not acknowledged') return { state: to, by: u.name }
        if (to === 'Shelved') return 'Shelving needs an end time. Open the alarm to shelve it.'
        if (row.state === 'Shelved') return 'Open the alarm to end its shelving.'
        return 'An alarm clears by itself, when its reading is back inside the limit.'
      },
    },
    // An open alarm runs to now, a shelved one to the end of its shelving.
    gantt: { start: 'raised', end: ['cleared', 'ended'], time: true, label: 'title', about: (r) => r.title, details: (r) => [r.priority, [r.reading, r.limit].filter(Boolean).join(', '), r.device], zoom: 'Hour' },
    columns: [
      { key: 'title', label: 'Alarm', type: 'title', width: 2 },
      { key: 'priority', label: 'Priority', type: 'badge', theme: priorityTheme, width: '4rem' },
      plant,
      line,
      device,
      { key: 'source', label: 'Tag', width: '6rem', hidden: true },
      { ...area, hidden: true },
      { key: 'reading', label: 'Value', width: '5rem', align: 'right' },
      { key: 'limit', label: 'Limit', width: '6.5rem' },
      { key: 'state', label: 'State', type: 'badge', theme: { Unacknowledged: 'amber', Acknowledged: 'blue', 'Cleared, not acknowledged': 'green', Shelved: 'violet', Closed: 'gray' }, width: '10.5rem' },
      { key: 'by', label: 'Acknowledged by', type: 'user', width: '8.5rem' },
      { key: 'raised', label: 'Raised', type: 'date', width: '6rem' },
      { key: 'cleared', label: 'Cleared', type: 'date', width: '6rem', hidden: true },
      { key: 'ended', label: 'Shelved until', type: 'date', width: '6rem', hidden: true },
      { key: 'lasted', label: 'Lasted', type: 'duration', width: '6rem', hidden: true },
    ],
    route: at('Alarm', 'alarm'),
    phone: (r) => ({ title: r.title, text: [r.reading, r.limit].filter(Boolean).join(', '), badge: 'priority', end: 'raised' }),
    bulk: [
      { label: 'Acknowledge', icon: 'lucide-check', done: 'Acknowledged', everyone: true, values: (u) => ({ state: 'Acknowledged', by: u.name }), only: (r) => r.state !== 'Closed' },
      { label: 'Shelve', icon: 'lucide-bell-off', done: 'Shelved', values: (u) => ({ state: 'Shelved', by: u.name }), only: (r) => r.priority !== 'P1' },
    ],
  },

  trips: {
    doctype: 'Interlock Trip',
    title: 'Interlock trips',
    noun: ['trip', 'trips'],
    icon: 'lucide-octagon-alert',
    empty: 'No interlock has stopped a line.',
    quick: ['plant', 'product_line', 'device', 'interlock', 'state'],
    sort: [{ key: 'at', direction: 'desc' }],
    kanban: { title: 'name', fields: ['interlock', 'phase', { key: 'stopped', label: 'Stopped for', text: (r) => `Stopped for ${duration(r.stopped)}` }], foot: belongsTo('run', 'lucide-play', 'Run', 'run'), move: never('Recovery steps are done in order, on the trip itself.') },
    // Half an hour once in a while: weeks show how often.
    gantt: { start: 'at', end: 'restarted', time: true, label: 'name', about: (r) => r.interlock, details: (r) => [r.reading, `Stopped for ${duration(r.stopped)}`, r.phase], zoom: 'Week' },
    columns: [
      { key: 'name', label: 'Trip', type: 'title', width: '8rem' },
      { key: 'interlock', label: 'Interlock', width: 1.4 },
      device,
      { key: 'reading', label: 'Reading', width: '9rem', hidden: true },
      plant,
      line,
      { key: 'state', label: 'Status', type: 'badge', theme: { Draining: 'red', Sampling: 'red', 'Finding the cause': 'amber', 'Waiting for QA': 'amber', 'Waiting for the key': 'amber', Restarted: 'green', Closed: 'gray' }, width: '9.5rem' },
      { key: 'phase', label: 'Detail', width: 1.4 },
      { key: 'at', label: 'Tripped', type: 'date', width: '6rem' },
      { key: 'restarted', label: 'Restarted', type: 'date', width: '6rem', hidden: true },
      { key: 'stopped', label: 'Stopped for', type: 'duration', width: '7rem' },
      { ...run, hidden: true },
      { key: 'hold', label: 'Quality hold', width: '6rem', blank: 'None', hidden: true },
    ],
    route: at('Trip', 'trip'),
    phone: (r) => ({ title: `${r.name}, ${r.interlock}`, text: r.phase, badge: 'state', end: 'at' }),
  },

  interlocks: {
    doctype: 'Alarm Definition',
    title: 'Interlocks',
    noun: ['interlock', 'interlocks'],
    icon: 'lucide-lock',
    empty: 'No alarm definition is marked as an interlock.',
    quick: ['plant', 'product_line', 'title'],
    sort: [{ key: 'name', direction: 'asc' }],
    columns: [
      { key: 'title', label: 'Interlock', type: 'title', width: 1.5 },
      { key: 'name', label: 'Code', width: '6rem' },
      plant,
      line,
      { key: 'source', label: 'Tag', width: '6rem' },
      { key: 'limit', label: 'Trips at', width: '8rem' },
      { key: 'action', label: 'What it stops', width: 1.6 },
      { key: 'trips', label: 'Trips this year', type: 'number', align: 'right', width: '7rem' },
      { key: 'tested', label: 'Last tested', type: 'date', width: '6rem' },
    ],
    route: at('Interlock', 'interlock'),
    phone: (r) => ({ title: r.title, text: `${r.source}, ${r.limit}`, end: 'tested' }),
  },

  // Pieces thrown out, one row for one device and one reason. ERPNext takes them as
  // scrap when the run is posted.
  rejects: {
    doctype: 'Reject',
    title: 'Rejects',
    noun: ['reject', 'rejects'],
    icon: 'lucide-package-x',
    empty: 'Nothing has been rejected.',
    noKanban: 'A reject is a count, it has no status',
    quick: ['run', 'plant', 'product_line', 'device', 'reason'],
    sort: [{ key: 'at', direction: 'desc' }],
    create: { label: 'Log rejects', everyone: true, form: 'reject' },
    columns: [
      { key: 'name', label: 'Reject', type: 'title', width: '7rem' },
      run,
      { key: 'item', label: 'Product', width: 1.4 },
      plant,
      line,
      device,
      { key: 'reason', label: 'Reason', width: 1.1 },
      { key: 'quantity', label: 'Quantity', type: 'number', unit: (r) => r.unit, width: '8rem', align: 'right' },
      { key: 'by', label: 'Logged by', type: 'user', width: '9rem' },
      { key: 'at', label: 'Logged', type: 'date', width: '6rem' },
      shift,
    ],
    route: at('Reject', 'reject'),
    phone: (r) => ({ title: `${r.quantity.toLocaleString('en-US')} ${r.unit}, ${r.reason.toLowerCase()}`, text: `${r.run}, ${r.device}`, end: 'at' }),
  },
  holds: {
    doctype: 'Quality Hold',
    title: 'Quality holds',
    noun: ['hold', 'holds'],
    icon: 'lucide-shield',
    empty: 'No product is being held.',
    quick: ['run', 'plant', 'product_line', 'source', 'state'],
    sort: [{ key: 'state', direction: 'desc' }, { key: 'at', direction: 'desc' }],
    kanban: { title: 'name', fields: ['reason', { key: 'held', label: 'Held', text: (r) => `${r.held} held` }, ago('at', 'Opened', 'Opened')], foot: belongsTo('run', 'lucide-play', 'Run', 'run'), add: 'On hold', move: never('Held product is released or scrapped lot by lot, on the hold itself.') },
    gantt: { start: 'at', end: 'closed', time: true, label: 'name', about: (r) => r.reason, details: (r) => [`${r.held} held`, r.outcome, r.run], zoom: 'Week' },
    create: { label: 'Hold product', everyone: true, form: 'hold' },
    columns: [
      { key: 'name', label: 'Hold', type: 'title', width: '7rem' },
      run,
      { key: 'item', label: 'Product', width: 1.2 },
      { key: 'reason', label: 'Reason', width: 1.4 },
      { key: 'source', label: 'Raised by', width: '7.5rem', hidden: true, options: ['Interlock trip', 'Alarm rule', 'Routine check', 'By hand'] },
      plant,
      line,
      { key: 'held', label: 'Held', width: '8rem', align: 'right' },
      { key: 'state', label: 'Status', type: 'badge', theme: { 'On hold': 'amber', 'Waiting for approval': 'violet', 'Ready to close': 'blue', Closed: 'gray' }, width: '9.5rem' },
      { key: 'outcome', label: 'Outcome', width: 1.4, hidden: true },
      { key: 'at', label: 'Opened', type: 'date', width: '6rem' },
      { key: 'closed', label: 'Closed', type: 'date', width: '6rem', hidden: true },
    ],
    route: at('Hold', 'hold'),
    phone: (r) => ({ title: `${r.name}, ${r.reason}`, text: `${r.run}, ${r.held}`, badge: 'state', end: 'at' }),
  },

  // What a person saw wrong with a device. It makes its own maintenance job, and its
  // status is where that job is.
  faults: {
    doctype: 'Fault',
    title: 'Faults',
    noun: ['fault', 'faults'],
    icon: 'lucide-triangle-alert',
    empty: 'Nobody has reported a fault.',
    quick: ['plant', 'product_line', 'device', 'area', 'state'],
    filters: [{ key: 'state', op: 'is not', value: 'Fixed' }],
    sort: [{ key: 'at', direction: 'desc' }],
    kanban: { fields: [{ key: 'stopped', label: 'Device', text: (r) => `${r.device}, ${r.stopped.toLowerCase()}` }, ago('at', 'Reported', 'Reported'), 'by'], foot: belongsTo('job', 'lucide-wrench', 'Job', 'job'), add: 'Open', move: never('A fault follows its maintenance job. Move the job instead.') },
    gantt: { start: 'at', end: 'fixed', time: true, label: (r) => `${r.device}, ${r.what}`, about: (r) => r.what, details: (r) => [`${r.device}, ${r.stopped.toLowerCase()}`, `Reported by ${r.by}`, r.job], zoom: 'Week' },
    create: { label: 'Report a fault', everyone: true, form: 'fault' },
    columns: [
      { key: 'what', label: 'Fault', type: 'title', width: 2 },
      device,
      plant,
      line,
      { ...area, hidden: true },
      { key: 'stopped', label: 'Device is', type: 'badge', theme: { Stopped: 'red', 'Still running': 'gray' }, width: '7rem' },
      { key: 'state', label: 'Status', type: 'badge', theme: { Open: 'amber', 'In repair': 'blue', Fixed: 'green' }, width: '6.5rem' },
      { key: 'job', label: 'Maintenance job', width: '8rem' },
      { key: 'by', label: 'Reported by', type: 'user', width: '9rem' },
      { key: 'at', label: 'Reported', type: 'date', width: '6rem' },
      { key: 'fixed', label: 'Fixed', type: 'date', width: '6rem', hidden: true },
      shift,
      { key: 'name', label: 'ID', width: '6rem', hidden: true },
    ],
    route: at('Fault', 'fault'),
    phone: (r) => ({ title: r.what, text: `${r.device}, ${r.by}`, badge: 'state', end: 'at' }),
  },
  downtime: {
    doctype: 'Machine Stop',
    title: 'Downtime',
    noun: ['stop', 'stops'],
    icon: 'lucide-clock',
    empty: 'No machine has stopped.',
    quick: ['plant', 'product_line', 'device', 'state', 'type'],
    sort: [{ key: 'at', direction: 'desc' }],
    noKanban: 'List and Gantt only: a stop has a start and an end, and nobody moves it',
    gantt: { start: 'at', end: 'ended', time: true, label: (r) => `${r.where}, ${r.reason || 'reason not given'}`, about: (r) => r.reason || 'Reason not given', details: (r) => [`${r.type}, ${duration(r.lost)}`, r.run], zoom: 'Hour' },
    create: { label: 'Log downtime', everyone: true, form: 'downtime' },
    columns: [
      { ...device, type: 'title', width: 1.1, show: (r) => r.where },
      plant,
      line,
      run,
      { key: 'reason', label: 'Reason', width: 1.4, blank: 'Not given' },
      { key: 'type', label: 'Type', type: 'badge', theme: { Unplanned: 'amber', Planned: 'gray' }, width: '6.5rem' },
      { key: 'lost', label: 'Lost', type: 'duration', width: '6.5rem', align: 'right' },
      { key: 'state', label: 'Status', type: 'badge', theme: { Stopped: 'red', 'Needs a reason': 'amber', Over: 'gray' }, width: '7.5rem' },
      { key: 'fault', label: 'Fault', width: '6rem', hidden: true },
      { key: 'by', label: 'Logged by', type: 'user', width: '9rem' },
      { key: 'at', label: 'Started', type: 'date', width: '6rem' },
      { key: 'ended', label: 'Ended', type: 'date', width: '6rem', hidden: true },
      shift,
    ],
    route: at('Stop', 'stop'),
    phone: (r) => ({ title: `${r.where}, ${duration(r.lost)}`, text: r.reason || 'Reason not given', badge: 'type', end: 'at' }),
    bulk: [{ label: 'Set reason', icon: 'lucide-tag', done: 'Gave a reason to', everyone: true, values: () => ({ reason: 'Short stop, cleared', state: 'Over' }) }],
  },

  production: {
    doctype: 'Production Run',
    title: 'Production runs',
    noun: ['run', 'runs'],
    icon: 'lucide-play',
    empty: 'No run has started at this plant.',
    quick: ['plant', 'product_line', 'item', 'line', 'shift', 'state'],
    sort: [{ key: 'at', direction: 'desc' }],
    kanban: {
      title: 'name',
      fields: ['item', ofShift, { key: 'shift', label: 'Shift and start', text: (r) => `${r.shift}, ${fullDate(r.at)}` }],
      foot: belongsTo('order', 'lucide-clipboard-list', 'WorkOrder', 'order'),
      add: 'Running',
      move: (row, to) => (row.state === 'Completed' ? 'A completed run can’t be opened again.' : to === 'Completed' ? 'Open the run to end it. Its counts are checked first.' : 'The line sets this. A run follows its machines.'),
    },
    // A run lasts one shift. All plants at once fill a day; one plant has three runs a day.
    gantt: { start: 'at', end: 'ended', time: true, progress: 'done', label: 'name', about: (r) => r.item, details: (r) => [`${r.shift} shift`, ofShift.text(r), `Planned ${r.planned_start.slice(11, 16)} to ${r.planned_end.slice(11, 16)}`], zoom: 'Hour', plantZoom: 'Quarter Day' },
    create: { label: 'Start run', everyone: true, form: 'run' },
    columns: [
      { key: 'item', label: 'Product', type: 'title', width: 1.4 },
      { key: 'name', label: 'Run', width: '5.5rem' },
      plant,
      line,
      { key: 'order', label: 'Work order', width: '6rem' },
      { key: 'line', label: 'Workstation', width: '7rem', hidden: true },
      shift,
      { key: 'good', label: 'Good output', type: 'number', unit: (r) => r.unit, width: '7.5rem', align: 'right' },
      { key: 'done', label: 'Of plan', type: 'progress', width: '7.5rem' },
      { key: 'rejects', label: 'Rejects', type: 'percent', width: '4rem', align: 'right' },
      { key: 'oee', label: 'OEE', type: 'percent', width: '3.5rem', align: 'right' },
      { key: 'state', label: 'Status', type: 'badge', theme: { Running: 'blue', 'Stopped by trip': 'red', 'Not posted': 'amber', Completed: 'green' }, width: '7.5rem' },
      { key: 'at', label: 'Started', type: 'date', width: '6rem' },
      { key: 'ended', label: 'Ended', type: 'date', width: '6rem', hidden: true },
    ],
    route: at('Run', 'run'),
    phone: (r) => ({ title: r.item, text: `${r.shift}, ${r.good.toLocaleString('en-US')} ${r.unit}`, badge: 'state', end: 'at' }),
  },

  workOrders: {
    doctype: 'Work Order',
    title: 'Work orders',
    noun: ['work order', 'work orders'],
    icon: 'lucide-clipboard-list',
    empty: 'Work orders are made in ERPNext. One shows here when it finishes in this plant’s warehouse.',
    quick: ['plant', 'product_line', 'item', 'name', 'state'],
    filters: [{ key: 'state', op: 'is not', value: 'Completed' }],
    sort: [{ key: 'due', direction: 'asc' }],
    sortAll: [{ key: 'due', direction: 'desc' }],
    kanban: { ...orderCard, hidden: ['Draft', 'Submitted', 'Closed', 'Cancelled'], move: never('ERPNext sets this from the order’s job cards and stock entries.') },
    gantt: orderGantt,
    // Planned and made in ERPNext where it is linked. Here a run is started from one.
    columns: [
      { key: 'item', label: 'Product', type: 'title', width: 1.6 },
      { key: 'name', label: 'Work order', width: '7rem' },
      { key: 'code', label: 'Item code', width: '7rem', hidden: true },
      plant,
      line,
      { key: 'made', label: 'Produced', type: 'number', unit: (r) => r.unit, width: '8rem', align: 'right' },
      { key: 'planned', label: 'To make', type: 'number', unit: (r) => r.unit, width: '8rem', align: 'right' },
      { key: 'done', label: 'Done', type: 'progress', width: '8rem' },
      { key: 'state', label: 'Status', type: 'badge', theme: workOrderTheme, width: '7rem' },
      { key: 'warehouse', label: 'Finished goods warehouse', width: '14rem', hidden: true, erp: true },
      { key: 'start', label: 'Planned start', type: 'date', width: '7rem', hidden: true },
      { key: 'due', label: 'Planned end', type: 'date', width: '6.5rem' },
    ],
    route: at('WorkOrder', 'order'),
    // Without ERPNext the app makes them itself, in its own DocType, and a run
    // moves the status on. These take the place of the entries above.
    own: {
      doctype: 'Factory Work Order',
      create: { label: 'New work order', form: 'workOrder' },
      empty: 'Add one for what this plant has to make.',
      kanban: { ...orderCard, add: 'Not Started', hidden: ['Draft', 'Submitted', 'Cancelled'], move: (row, to) => (to === 'Completed' && row.made < row.planned ? 'It is short of what was ordered. Close it instead, or finish the run.' : row.state === 'Completed' ? 'A completed order can’t be opened again.' : { state: to }) },
      gantt: { ...orderGantt, move: true },
    },
    phone: (r) => ({ title: r.item, text: `${r.made.toLocaleString('en-US')} of ${r.planned.toLocaleString('en-US')} ${r.unit}`, badge: 'state', end: 'due' }),
  },

  jobCards: {
    doctype: 'Job Card',
    title: 'Job cards',
    noun: ['job card', 'job cards'],
    icon: 'lucide-id-card',
    empty: 'A work order makes one for each operation when it is submitted.',
    quick: ['plant', 'product_line', 'operation', 'workstation', 'state'],
    filters: [{ key: 'state', op: 'is not', value: 'Completed' }],
    sort: [{ key: 'start', direction: 'asc' }],
    sortAll: [{ key: 'start', direction: 'desc' }],
    kanban: {
      fields: [{ key: 'name', label: 'Job card and workstation', text: (r) => `${r.name}, ${r.workstation}` }, ofPlan('made')],
      foot: belongsTo('order', 'lucide-clipboard-list', 'WorkOrder', 'order'),
      hidden: ['Partially Transferred', 'Material Transferred', 'Submitted', 'Cancelled'],
      move: never('A run on its workstation starts, holds and completes a job card.'),
    },
    gantt: { start: 'start', end: ['ended', 'end'], time: true, progress: 'done', label: 'name', about: (r) => r.operation, details: (r) => [r.workstation, ofPlan('made').text(r), r.order], zoom: 'Quarter Day' },
    columns: [
      { key: 'operation', label: 'Operation', type: 'title', width: 1.3 },
      plant,
      { key: 'name', label: 'Job card', width: '6rem' },
      { key: 'order', label: 'Work order', width: '6rem' },
      { key: 'item', label: 'Product', width: 1.5 },
      { key: 'workstation', label: 'Workstation', width: '8rem' },
      line,
      { key: 'made', label: 'Completed', type: 'number', unit: (r) => r.unit, width: '8rem', align: 'right' },
      { key: 'done', label: 'Done', type: 'progress', width: '7rem' },
      { key: 'state', label: 'Status', type: 'badge', theme: { Open: 'gray', 'Work In Progress': 'amber', 'Partially Transferred': 'amber', 'Material Transferred': 'blue', 'On Hold': 'red', Submitted: 'blue', Completed: 'green', Cancelled: 'gray' }, width: '8.5rem' },
      { key: 'start', label: 'Expected start', type: 'date', width: '7rem' },
      { key: 'end', label: 'Expected end', type: 'date', width: '7rem', hidden: true },
      { key: 'ended', label: 'Actual end', type: 'date', width: '7rem', hidden: true },
    ],
    route: at('JobCard', 'card'),
    phone: (r) => ({ title: r.operation, text: `${r.order}, ${r.workstation}`, badge: 'state', end: 'start' }),
  },

  maintenance: {
    doctype: 'Maintenance Job',
    title: 'Maintenance',
    noun: ['job', 'jobs'],
    icon: 'lucide-wrench',
    empty: 'No maintenance job is open.',
    quick: ['plant', 'product_line', 'device', 'kind', 'state'],
    sort: [{ key: 'due', direction: 'asc' }],
    filters: [{ key: 'state', op: 'is not', value: 'Done' }],
    kanban: { fields: ['kind', { key: 'due', label: 'Due', text: (r) => `Due ${timeAgo(r.due)}` }, 'assigned'], foot: deviceFoot, add: 'Open', move: (row, to) => (to === 'Overdue' ? 'A job is overdue when its due date has passed.' : { state: to }) },
    gantt: { start: 'start', end: 'due', label: (r) => `${r.machine}, ${r.assigned}`, about: (r) => r.title, details: (r) => [r.kind, r.machine, r.assigned], zoom: 'Day', move: true },
    create: { label: 'New job', form: 'job' },
    columns: [
      { key: 'title', label: 'Job', type: 'title', width: 2 },
      device,
      plant,
      line,
      { key: 'kind', label: 'Kind', type: 'badge', theme: { Breakdown: 'red', Condition: 'amber', Planned: 'blue', Preventive: 'gray' }, width: '6.5rem' },
      { key: 'state', label: 'Status', type: 'badge', theme: { Open: 'gray', 'In progress': 'blue', 'Waiting for parts': 'amber', Overdue: 'red', Done: 'green' }, width: '8.5rem' },
      { key: 'assigned', label: 'Assigned to', type: 'user', width: '9.5rem' },
      { key: 'start', label: 'Planned start', type: 'date', width: '7rem', hidden: true },
      { key: 'due', label: 'Due', type: 'date', width: '6rem' },
      { key: 'fault', label: 'Fault', width: '6rem', hidden: true },
      { key: 'name', label: 'ID', width: '6.5rem', hidden: true },
    ],
    route: at('Job', 'job'),
    phone: (r) => ({ title: r.title, text: `${r.machine}, ${r.assigned}`, badge: 'state', end: 'due' }),
    bulk: [assign, { label: 'Mark done', icon: 'lucide-check', done: 'Finished', values: () => ({ state: 'Done' }) }],
  },

  // Who works when. HRMS's own Shift Assignment, read from there; the app has one
  // of its own only where HRMS isn't installed.
  shifts: {
    doctype: 'Shift Assignment',
    title: 'Shift assignments',
    noun: ['shift assignment', 'shift assignments'],
    icon: 'lucide-calendar-clock',
    empty: 'Give people their shifts in HRMS, and they show here.',
    noKanban: 'An assignment is active or it is not',
    own: { without: 'HRMS', doctype: 'Factory Shift Assignment', create: { label: 'New shift assignment', form: 'shiftAssignment' }, empty: 'Give each person a shift, from one date to another.' },
    quick: ['plant', 'shift', 'employee', 'state'],
    filters: [{ key: 'end_date', op: 'is on or after', value: '2026-11-22' }],
    sort: [{ key: 'start_date', direction: 'asc' }, { key: 'shift', direction: 'asc' }],
    sortAll: [{ key: 'start_date', direction: 'desc' }],
    // Coloured by shift, since nearly every assignment is active. Two weeks fit.
    gantt: { start: 'start_date', end: 'end_date', color: { key: 'shift', theme: { Morning: 'amber', Afternoon: 'blue', Night: 'violet' } }, label: 'employee', about: (r) => r.position, details: (r) => [`${r.shift} shift`], zoom: 'Day', width: 72 },
    columns: [
      { key: 'employee', label: 'Employee', type: 'user', width: 1.3 },
      plant,
      { key: 'position', label: 'Position', width: 1.2 },
      { key: 'shift', label: 'Shift type', width: '7rem', options: ['Morning', 'Afternoon', 'Night'] },
      { key: 'start_date', label: 'Start date', type: 'date', width: '7rem' },
      { key: 'end_date', label: 'End date', type: 'date', width: '7rem', blank: 'Open' },
      { key: 'state', label: 'Status', type: 'badge', theme: { Active: 'green', Inactive: 'gray' }, width: '6rem' },
      { key: 'name', label: 'ID', width: '10rem', hidden: true },
    ],
    route: at('ShiftAssignment', 'assignment'),
    phone: (r) => ({ title: r.employee, text: `${r.shift}, ${r.position}`, badge: 'state', end: 'start_date' }),
  },

  // Only without ERPNext, which has its own Item and BOM. Neither belongs to a plant.
  items: {
    doctype: 'Factory Item',
    title: 'Items',
    noun: ['item', 'items'],
    icon: 'lucide-package',
    empty: 'Add what you make, and what it is made from.',
    noKanban: 'An item has no status',
    quick: ['title', 'name', 'kind'],
    sort: [{ key: 'kind', direction: 'asc' }],
    create: { label: 'New item', form: 'item', noPlant: true },
    columns: [
      { key: 'title', label: 'Item', type: 'title', width: 1.6 },
      { key: 'name', label: 'Item code', width: 1 },
      { key: 'kind', label: 'Used as', type: 'badge', theme: { Product: 'blue', 'Raw material': 'gray' }, width: '8rem' },
      { key: 'unit', label: 'Unit', width: '6rem' },
    ],
    route: (r) => ({ name: 'Item', params: { item: r.name } }),
    phone: (r) => ({ title: r.title, text: r.name, badge: 'kind' }),
  },

  boms: {
    doctype: 'Factory BOM',
    title: 'BOMs',
    noun: ['BOM', 'BOMs'],
    icon: 'lucide-list-tree',
    empty: 'Say what one unit of a product takes. A work order then works out its materials.',
    noKanban: 'Active or not is a check on the BOM',
    quick: ['title', 'name', 'state'],
    sort: [{ key: 'title', direction: 'asc' }],
    create: { label: 'New BOM', form: 'bom', noPlant: true },
    columns: [
      { key: 'title', label: 'Product', type: 'title', width: 1.6 },
      { key: 'name', label: 'BOM', width: 1 },
      { key: 'materials', label: 'Materials', type: 'number', align: 'right', width: '6rem' },
      { key: 'unit', label: 'For one', width: '6rem' },
      { key: 'state', label: 'Status', type: 'badge', theme: { Active: 'green', Replaced: 'gray' }, width: '6.5rem' },
    ],
    route: (r) => ({ name: 'Bom', params: { bom: r.name } }),
    phone: (r) => ({ title: r.title, text: r.name, badge: 'state' }),
  },

  // One for each asset that is read or drawn. The asset itself is ERPNext's.
  devices: {
    doctype: 'Device',
    title: 'Devices',
    noun: ['device', 'devices'],
    icon: 'lucide-cpu',
    empty: 'Add a device for each asset you want to read or draw.',
    quick: ['plant', 'title', 'area', 'state'],
    filters: [{ key: 'state', op: 'is not', value: 'Ignored' }],
    sort: [{ key: 'state', direction: 'asc' }],
    kanban: {
      fields: ['name', 'location', { key: 'tags', label: 'Tags', text: (r) => `${r.tags} ${r.tags === 1 ? 'tag' : 'tags'}` }, ago('seen', 'Last data', 'Last data')],
      hidden: ['Ignored'],
      move: (row) => (row.state === 'Not linked' ? 'Open it to link it to an asset. It reports from then on.' : 'This follows the readings that arrive from the plant.'),
    },
    links: [{ label: 'Config versions', icon: 'lucide-history', route: (p) => ({ name: 'Versions', query: { plant: p } }) }],
    create: { label: 'Add device', form: 'device' },
    columns: [
      { key: 'title', label: 'Asset', alone: 'Name', type: 'symbol', width: 1.6 },
      plant,
      { key: 'name', label: 'Code', width: '6rem' },
      area,
      { key: 'location', label: 'Location', width: 1.2, hidden: true },
      line,
      { key: 'box', label: 'Read from', width: '7rem', blank: 'Nothing' },
      { key: 'edge', label: 'Edge device', width: '7rem' },
      { key: 'tags', label: 'Tags', type: 'number', align: 'right', width: '4rem' },
      { key: 'state', label: 'Status', type: 'badge', theme: { 'No data': 'red', 'Not linked': 'blue', Reporting: 'green', 'Not read': 'gray', Ignored: 'gray' }, width: '6rem' },
      { key: 'seen', label: 'Last data', type: 'date', width: '6rem' },
      { key: 'condition', label: 'Asset status', type: 'badge', theme: { Submitted: 'gray', 'In Maintenance': 'amber', 'Out of Order': 'red' }, width: '8rem', hidden: true },
      { key: 'asset', label: 'Asset ID', width: '11rem', hidden: true },
      { key: 'item', label: 'Item', width: '10rem', hidden: true },
      { key: 'part_of', label: 'Part of', width: '6rem', hidden: true },
    ],
    route: at('Device', 'device'),
    phone: (r) => ({ title: r.title, text: `${r.name}, ${r.tags} ${r.tags === 1 ? 'tag' : 'tags'}`, badge: 'state', end: 'seen' }),
    bulk: [{ label: 'Ignore', icon: 'lucide-eye-off', done: 'Ignored', values: () => ({ state: 'Ignored' }), only: (r) => r.state === 'Not linked' }],
  },

  tags: {
    doctype: 'Plant Tag',
    title: 'Tags',
    noun: ['tag', 'tags'],
    icon: 'lucide-tag',
    empty: 'Add a device first, then the tags it gives.',
    quick: ['plant', 'title', 'device', 'area', 'quality'],
    sort: [],
    create: { label: 'Add tag', form: 'tag' },
    noKanban: 'Not a status: the quality of the last reading',
    columns: [
      { key: 'title', label: 'Tag', type: 'title', width: 1.6 },
      plant,
      { key: 'name', label: 'Key', width: '7.5rem' },
      { key: 'device', label: 'Device', width: '6rem' },
      { key: 'machine', label: 'Asset', width: 1.2 },
      area,
      line,
      { key: 'reading', label: 'Value', width: '7rem', align: 'right' },
      { key: 'quality', label: 'Quality', type: 'badge', theme: { Bad: 'red', Good: 'green', Old: 'amber', 'No value': 'gray' }, width: '5.5rem' },
      { key: 'unit', label: 'Unit', width: '5rem' },
      { key: 'edge', label: 'Edge tag', width: '7.5rem', hidden: true },
      { key: 'box', label: 'Sent by', width: '7rem', hidden: true },
      { key: 'interlock', label: 'Interlock', width: '5.5rem', blank: 'None' },
    ],
    route: at('Tag', 'tag'),
    phone: (r) => ({ title: r.title, text: `${r.name}, ${r.machine}`, badge: 'quality', end: 'reading' }),
  },

  // The Tags tab of a plant's live page: every reading its edge tool sends, also the
  // ones that no Device here stands for yet. `tags` above is the setup of the ones
  // that are used.
  readings: {
    doctype: 'Plant Tag',
    title: 'Tags',
    noun: ['tag', 'tags'],
    icon: 'lucide-tag',
    empty: 'Readings show here when the plant’s edge tool sends the first ones.',
    quick: ['title', 'area', 'limit', 'quality'],
    sort: [],
    noKanban: 'Not a status: the last reading',
    columns: [
      { key: 'title', label: 'Tag', type: 'title', width: 1.6 },
      { key: 'reading', label: 'Value', width: '7rem', align: 'right' },
      { key: 'limit', label: 'Limits', type: 'badge', theme: { Trip: 'red', Alert: 'amber', 'In limits': 'green' }, width: '6rem', blank: '' },
      { key: 'quality', label: 'Quality', type: 'badge', theme: { Bad: 'red', Good: 'green', Old: 'amber', 'No value': 'gray' }, width: '5.5rem' },
      { key: 'name', label: 'Key', width: '8.5rem' },
      { key: 'device', label: 'Device', width: '7rem', blank: 'Not linked' },
      { ...area, blank: '' },
      line,
      { key: 'seen', label: 'Last reading', type: 'date', width: '7rem' },
      { key: 'machine', label: 'Asset', width: 1.2, hidden: true },
      { key: 'edge_device', label: 'Edge device', width: '7.5rem', hidden: true },
      { key: 'box', label: 'Sent by', width: '7rem', hidden: true },
      // Pinned tags are the cards and charts of the Trends tab.
      { key: 'pinned', label: 'Pinned', type: 'pin', width: '4rem' },
    ],
    // One that nobody has linked opens the device it comes from, to link it.
    route: (r) => (r.found ? { name: 'Device', params: { plant: r.plant, device: r.found } } : { name: 'Tag', params: { plant: r.plant, tag: r.name } }),
    phone: (r) => ({ title: r.title, text: [r.name, r.area].filter(Boolean).join(', '), badge: r.limit === 'Trip' || r.limit === 'Alert' ? 'limit' : null, end: 'reading' }),
  },

  versions: {
    doctype: 'Edge Config',
    title: 'Config versions',
    noun: ['version', 'versions'],
    icon: 'lucide-history',
    empty: 'No limit or alarm has changed yet.',
    quick: ['plant', 'title', 'by', 'state'],
    sort: [{ key: 'at', direction: 'desc' }],
    columns: [
      { key: 'title', label: 'What changed', type: 'title', width: 2.2 },
      plant,
      { key: 'name', label: 'Version', width: '5.5rem' },
      { key: 'by', label: 'Changed by', type: 'user', width: '9.5rem' },
      { key: 'state', label: 'Status', type: 'badge', theme: { Live: 'green', Replaced: 'gray' }, width: '6.5rem' },
      { key: 'at', label: 'Sent to the plant', type: 'date', width: '10rem' },
    ],
    route: at('Version', 'version'),
    phone: (r) => ({ title: r.title, text: `${r.name}, ${r.by}`, badge: 'state', end: 'at' }),
  },

  positions: {
    doctype: 'Factory Position',
    title: 'Positions',
    noun: ['position', 'positions'],
    icon: 'lucide-contact',
    empty: 'Positions come with a process template.',
    quick: ['plant', 'title', 'role'],
    sort: [{ key: 'title', direction: 'asc' }],
    columns: [
      { key: 'title', label: 'Position', type: 'title', width: 1 },
      plant,
      { key: 'after', label: 'Looks after', width: 1.8 },
      { key: 'role', label: 'Frappe role', width: '11rem', options: ['Machine Operator', 'Quality Inspector', 'Maintenance Technician', 'Floor Supervisor'] },
      { key: 'checks', label: 'Checks', type: 'number', align: 'right', width: '4.5rem' },
      { key: 'records', label: 'Records', type: 'number', align: 'right', width: '4.5rem' },
    ],
    route: (r) => ({ name: 'Position', params: { position: r.name } }),
    phone: (r) => ({ title: r.title, text: r.after }),
  },

  symbols: {
    doctype: 'HMI Symbol',
    title: 'Symbol library',
    noun: ['symbol', 'symbols'],
    icon: 'lucide-shapes',
    empty: 'Upload an SVG to add your own symbol.',
    quick: ['title', 'pack', 'owner'],
    sort: [{ key: 'pack', direction: 'asc' }],
    create: { label: 'New symbol', form: 'symbol', noPlant: true },
    columns: [
      { key: 'title', label: 'Symbol', type: 'symbol', width: 1.4 },
      { key: 'name', label: 'Code', width: '10rem' },
      { key: 'pack', label: 'Pack', width: 1.2, options: ['Connections', 'General', 'Water and beverage', 'Edible oil', 'Poultry farm', 'Rice milling'] },
      { key: 'ports', label: 'Ports', type: 'number', align: 'right', width: '4rem' },
      { key: 'reads', label: 'States it reads', width: 1.6 },
      { key: 'owner', label: 'From', width: '7.5rem', options: ['Built in', 'Your company'] },
      { key: 'used', label: 'Used by', type: 'number', unit: (r) => `${r.kind ? 'layout' : 'device'}${r.used === 1 ? '' : 's'}`, width: '6.5rem', align: 'right' },
      { key: 'version', label: 'Version', width: '5rem' },
    ],
    route: (r) => ({ name: 'Symbol', params: { symbol: r.name } }),
    phone: (r) => ({ title: r.title, text: r.pack }),
  },
}
// A list as this site has it: an app's own DocType stands in for one of ERPNext's or
// HRMS's where that isn't installed.
export function listOf(key) {
  const { own, ...entry } = lists[key]
  return own && !(own.without === 'HRMS' ? hasHRMS : hasERPNext).value ? { ...entry, ...own } : entry
}
for (const [key, list] of Object.entries(lists)) {
  list.key = key
  // How far a record has got: the Kanban's columns and the Gantt's colours.
  list.status = 'state'
  list.types ??= ['list', list.kanban && 'kanban', list.gantt && 'gantt'].filter(Boolean)
}
