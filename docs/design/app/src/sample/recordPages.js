// Sample records for the pages a list row opens. Each page has one full record
// with its states; any other id gets the fields its list row has.
import { hasERPNext } from '@/stores/session'
import { inERPNext, sampleLists } from './lists'
import { preview } from './preview'
import { rowPages } from './rowPages'
import { workOrderTheme } from '../lists'

const to = (name, params) => ({ name, params: { plant: 'koyo-1', ...params } })
const trip = to('Trip', { trip: 'TRIP-0007' })
const hold = to('Hold', { hold: 'QH-0031' })
const F = (label, value, more) => ({ label, value, ...more })
const A = (at, who, text, note, icon) => ({ at, who, text, note, icon })
const minutes = (from, values, step = 2) => values.map((value, i) => { const m = from + i * step; return { time: `2026-11-22T${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}:00`, value } })
export const leadHour = minutes(466, [1.4, 1.5, 1.4, 1.6, 1.7, 1.9, 2.2, 2.6, 3.1, 3.9, 4.8, 5.9, 6.9, 7.7, 9.4, 9.1, 8.6, 7.9, 7, 6.1, 5.2, 4.5, 3.8, 3.3, 2.9, 2.6, 2.4, 2.3, 2.2, 2.1, 2.1])
const limits = [{ value: 8, label: 'Trip 8', tone: 'red' }, { value: 5, label: 'Alert 5', tone: 'amber', dashed: true, labelPlacement: 'start-top' }]

// Names for the Preview menu: the first is the page as it opens.
export const pageStates = {
  Alarm: { live: 'Not acknowledged', acknowledged: 'Acknowledged', cleared: 'Cleared, not acknowledged', escalated: 'Escalated' },
  Trip: { live: 'Sampling', failed: 'A sample failed', release: 'Waiting for QA', reset: 'Waiting for the key reset', restarted: 'Restarted' },
  Hold: { live: 'Deciding lots', deviation: 'Deviation needs a second person', ready: 'Ready to close', refused: 'ERPNext refused the stock move', closed: 'Closed' },
  Run: { live: 'Running', refused: 'Ended, not posted', alone: 'Without ERPNext' },
  PlantHandover: { live: 'Draft', blocked: 'Can not close yet', submitted: 'Submitted', accepted: 'Accepted' },
  Stop: { live: 'Needs a reason', given: 'Reason given' },
  Layout: { live: 'Editing', blank: 'New and empty', loose: 'A pipe with a loose end', conflict: 'Someone else published first' },
  PlantFlow: { live: 'Published', waiting: 'A change to approve', rejected: 'A change was rejected', deadend: 'A path ends nowhere', locked: 'No approval workflow' },
  PlantResources: { live: 'Live', diesel: 'Diesel low', grid: 'On the grid', unmeasured: 'A source not measured' },
}

// ---- Alarm
const alarmSeen = [A('08:26', null, 'WhatsApp to Musa A., Floor Supervisor on duty, delivered', null, 'lucide-message-circle'), A('08:26', 'Grace O.', "raised it with a lab entry, 6.1 µg/L")]
const alarm = {
  id: 'ALM-2294', title: 'T4 failed verification', subtitle: 'Koyo 1, raised 20 min ago', icon: 'lucide-bell', status: ['Not acknowledged', 'amber'], priority: 'P2', open: true,
  reading: { title: 'SP-2 lead', unit: 'µg/L', data: minutes(456, [1.6, 1.6, 1.7, 1.8, 1.9, 2.1, 2.4, 2.9, 3.6, 4.4, 5.2, 5.8, 6.1, 6.1, 6.1], 5), limits },
  advice: [['Likely cause', 'Water that passed SP-1 before the trip reached T4.'], ['If nobody acts', 'Contaminated water reaches the sachets.'], ['What to do', 'Keep XV-402 open to T5 and don’t release T4. Take a second sample after T4 is drained and rinsed.']],
  told: [{ name: 'Musa A.', role: 'Floor Supervisor', how: 'WhatsApp', at: '08:26', state: 'Delivered' }, { name: 'Grace O.', role: 'Quality Inspector', how: 'In the app', at: '08:26', state: 'Read' }],
  sections: [
    { label: 'Details', fields: [F('Priority', 'P2', { badge: 'amber' }), F('Value', '6.1 µg/L'), F('Limit', 'Alert at 5 µg/L'), F('Tag', 'SP-2, grab sample'), F('Area', 'Verification'), F('Raised', 'Today, 08:26'), F('Respond by', '08:41'), F('Acknowledged by', 'Nobody yet')] },
    { label: 'Linked records', fields: [F('Interlock trip', 'TRIP-0007', { route: trip }), F('Quality hold', 'QH-0031', { route: hold }), F('Definition', 'ALD-0014', { route: { ...to('PlantSettings'), query: { tab: 'alarms' } } })] },
  ],
  activity: alarmSeen,
}
export const setField = (sections, changes) => sections.map((s) => ({ ...s, fields: s.fields.map((f) => (f.label in changes ? { ...f, ...(typeof changes[f.label] === 'object' ? changes[f.label] : { value: changes[f.label] }) } : f)) }))
const alarmStates = {
  acknowledged: { status: ['Acknowledged', 'blue'], open: false, sections: setField(alarm.sections, { 'Acknowledged by': { value: 'Musa A.', user: true } }), activity: [A('08:44', 'Musa A.', 'acknowledged it', 'Going to T4 now.'), ...alarmSeen] },
  cleared: { status: ['Cleared, not acknowledged', 'amber'], alert: { theme: 'amber', title: 'The reading is back inside its limit, but nobody has acknowledged the alarm', text: 'It keeps escalating until somebody does.' }, activity: [A('08:41', null, 'Cleared, 4.8 µg/L', null, 'lucide-check'), ...alarmSeen] },
  escalated: { status: ['Escalated', 'red'], alert: { theme: 'red', title: 'It went up to Ngozi E. at 08:46', text: 'P2 alarms get 15 minutes. Musa A. was told again at 08:41.' }, told: [...alarm.told, { name: 'Ngozi E.', role: 'Factory Manager', how: 'WhatsApp', at: '08:46', state: 'Delivered' }], activity: [A('08:46', null, 'WhatsApp to Ngozi E., delivered', null, 'lucide-message-circle'), A('08:41', null, 'WhatsApp to Musa A., second time', null, 'lucide-message-circle'), ...alarmSeen] },
}

// ---- Interlock trip
const recovery = [['stop', 'Line stopped and water diverted'], ['drain', 'Drain and rinse T4', 'Floor Supervisor'], ['samples', 'Two lab results under 3 µg/L', 'Quality Inspector'], ['cause', 'Record the cause', 'Floor Supervisor'], ['release', 'QA release', 'Quality Inspector'], ['reset', 'Key reset at the panel', 'Floor Supervisor'], ['restart', 'Restart the line', 'Floor Supervisor']]
const steps = (done, current) => ({ current, steps: recovery.map(([value, label, role], i) => ({ value, label, description: done[i] ?? role, role })) })
const d1 = ['The PLC did this at 08:14', 'Musa A., 08:38']
const d3 = [...d1, 'Grace O., 08:47', 'Musa A., 09:02']
const tripLog = [A('08:40', 'Grace O.', 'recorded sample 1, 2.1 µg/L'), A('08:38', 'Musa A.', 'marked T4 rinsed'), A('08:15', null, 'WhatsApp to Ngozi E., read', null, 'lucide-message-circle'), A('08:15', 'Musa A.', 'acknowledged the alarm'), A('08:14', null, 'The PLC tripped IL-01', null, 'lucide-octagon-alert')]
const passed = [A('09:02', 'Musa A.', 'recorded the cause', 'Borehole pump restarted after the grid dropped at 07:40.'), A('08:52', 'Grace O.', 'recorded sample 2, 1.8 µg/L')]
const S = (n, value, at, method, result) => ({ name: `Sample ${n}`, value, at, by: 'Grace O.', method, result })
const tripBase = {
  id: 'TRIP-0007', title: 'Lead high-high', subtitle: 'Koyo 1, tripped at 08:14', icon: 'lucide-octagon-alert', status: ['Sampling', 'red'], done: 2,
  alert: { theme: 'red', title: 'Filling stopped by the lead interlock at 08:14', text: 'AT-401 read 9.4 µg/L against a trip limit of 8. Water is going to T5 quarantine and back through the resin.' },
  ...steps(d1, 'samples'),
  samples: [S(1, '2.1 µg/L', '08:36', 'ICP-MS lab', 'Pass')], next: 2,
  reading: { title: 'AT-401 lead', unit: 'µg/L', data: leadHour, limits },
  sections: [
    { label: 'Details', fields: [F('Interlock', 'IL-01 Lead high-high'), F('Reading', '9.4 µg/L, trips at 8'), F('Tripped', 'Today, 08:14:06'), F('Stopped for', '32 min'), F('Output lost', 'About 480 bags'), F('Fillers', '9 stopped, F9 in repair')] },
    { label: 'T5 quarantine', fields: [F('Level', '2.3 of 5 m³, full in 1 h 10 min', { progress: 46 })] },
    { label: 'Linked records', fields: [F('Quality hold', 'QH-0031', { route: hold }), F('Machine stop', 'STOP-1042', { route: to('Stop', { stop: 'STOP-1042' }) }), F('Production run', 'RUN-0412', { route: to('Run', { run: 'RUN-0412' }) })] },
  ],
  activity: tripLog,
}
const tripFields = (stopped, lost, level, full, more) => setField(tripBase.sections, { 'Stopped for': stopped, 'Output lost': lost, Level: { value: full, progress: level }, ...more })
const both = [S(1, '2.1 µg/L', '08:36', 'ICP-MS lab', 'Pass'), S(2, '1.8 µg/L', '08:47', 'Portable ASV meter', 'Pass')]
const tripStates = {
  failed: { alert: { theme: 'red', title: 'Sample 2 failed at 4.2 µg/L', text: 'The limit is 3 µg/L, so sampling starts over. Check the borehole and the remineralization dosing first.' }, samples: [both[0], S(2, '4.2 µg/L', '08:47', 'Portable ASV meter', 'Fail')], next: 1, sections: tripFields('58 min', 'About 870 bags', 60, '3.0 of 5 m³, full in 50 min'), activity: [A('08:52', 'Grace O.', 'recorded sample 2, 4.2 µg/L, over the limit'), ...tripLog] },
  release: { status: ['Waiting for QA', 'amber'], done: 4, ...steps(d3, 'release'), samples: both, alert: { theme: 'blue', title: 'Both lab results passed', text: 'Grace O. was told on Quality lab T-06. Filling stays stopped until the release.' }, sections: tripFields('1 h 06 min', 'About 990 bags', 66, '3.3 of 5 m³, full in 42 min'), activity: [...passed, ...tripLog] },
  reset: { status: ['Waiting for the key', 'amber'], done: 5, ...steps([...d3, 'Grace O., 09:20'], 'reset'), samples: both, alert: { theme: 'blue', title: 'Released by Grace O. at 09:20', text: 'Turn key KS-401 at the filler panel. Only the PLC can clear the interlock.' }, sections: tripFields('1 h 12 min', 'About 1,080 bags', 70, '3.5 of 5 m³, full in 36 min'), activity: [A('09:20', 'Grace O.', 'released the line'), ...passed, ...tripLog] },
  restarted: { status: ['Restarted', 'green'], done: 7, completed: true, ...steps([...d3, 'Grace O., 09:20', 'Musa A., 09:31', 'Musa A., 09:32'], 'restart'), samples: both, alert: { theme: 'green', title: 'Filling restarted at 09:32', text: 'The trip closes when quality hold QH-0031 is closed.', action: 'Open hold', route: hold }, sections: tripFields('1 h 18 min', 'About 1,170 bags', 72, '3.6 of 5 m³, draining through the resin', { Fillers: '9 running, F9 in repair' }), activity: [A('09:32', null, 'The fillers restarted', null, 'lucide-play'), A('09:31', 'Musa A.', 'turned key KS-401'), A('09:20', 'Grace O.', 'released the line'), ...passed, ...tripLog] },
}

// ---- Quality hold
export const decisions = ['Release', 'Release with deviation', 'Rework', 'Scrap']
const lot = (name, what, quantity, where, tests, decision) => ({ name, what, quantity, where, tests, decision })
const lots = (first, tests, third = 'Rework') => [lot('L1', '07:56 to 08:03', '100 bags', 'Store bay 3', tests, first), lot('L2', '08:03 to 08:14, over the limit', '156 bags, 14 loose', 'Store bay 3', '1 failed', 'Scrap'), lot('L3', 'Water in T5, never filled', '2.3 m³', 'T5 quarantine', 'By template', third)]
const test = (name, taken, method, lot, value, result) => ({ name, taken, method, lot, value, result })
const tests = (last) => [test('S-1', 'F1, 07:58', 'ASV meter', 'L1', '2.4 µg/L', 'Pass'), test('S-2', 'F6, 08:01', 'ASV meter', 'L1', '3.1 µg/L', 'Pass'), test('S-3', 'F4, 08:06', 'ASV meter', 'L2', '6.8 µg/L', 'Fail'), last ? test('S-4', 'F8, 08:02', 'ICP-MS lab', 'L1', '2.6 µg/L', 'Pass') : test('S-4', 'F8, 08:02', 'ICP-MS lab', 'L1', '', 'At the lab')]
const holdLog = [A('08:44', 'Grace O.', 'recorded S-3, 6.8 µg/L, over the limit'), A('08:14', null, 'WhatsApp to Grace O. and Ngozi E.', null, 'lucide-message-circle'), A('08:14', null, 'Opened by TRIP-0007', null, 'lucide-shield')]
const holdBase = {
  id: 'QH-0031', title: 'Lead trip, 256 bags held', subtitle: 'Koyo 1, held since 08:14', icon: 'lucide-shield', status: ['On hold', 'amber'],
  alert: { theme: 'amber', title: '256 bags, 14 loose sachets and 2.3 m³ of water are on hold', text: 'Everything made between the last passing check at 07:55 and the trip at 08:14.' },
  lots: lots('', '2 of 3 passed'), tests: tests(false), editable: true, close: { off: true, why: 'L1 has no decision yet' },
  sections: [
    { label: 'Details', fields: [F('Opened by', 'TRIP-0007', { route: trip }), F('Opened', 'Today, 08:14'), F('Inspector', 'Grace O.', { user: true }), F('Approver', 'Ngozi E.', { user: true }), F('Template', 'Lead trip, water')] },
    { label: 'In ERPNext', fields: [F('Batch', 'PW-50CL-221126-M, on hold'), F('Inspections', '3 in process'), F('Non conformance', 'NC-0019, open')] },
  ],
  activity: holdLog,
}
const holdStates = {
  deviation: { status: ['Waiting for approval', 'amber'], approve: true, close: null, editable: false, lots: lots('Release with deviation', '2 of 3 passed'), alert: { theme: 'amber', title: 'Releasing L1 with a deviation needs a second person', text: 'The S-4 result isn’t back. Grace O. proposed it, so Ngozi E. or management must approve.' }, sections: setField(holdBase.sections, { Approver: { value: 'Ngozi E. or management', user: false } }), activity: [A('09:40', 'Grace O.', 'proposed a deviation on L1', 'S-1 and S-2 passed and L1 was filled before the reading passed 5.'), ...holdLog] },
  ready: { status: ['Ready to close', 'blue'], close: {}, lots: lots('Release', '3 of 3 passed'), tests: tests(true), alert: { theme: 'blue', title: 'Every lot has a decision', text: 'Closing posts the stock moves to ERPNext and finishes TRIP-0007.' }, sections: setField(holdBase.sections, { Inspections: '4 done' }), activity: [A('09:58', 'Grace O.', 'decided L1, L2 and L3'), ...holdLog] },
  refused: { status: ['Posting failed', 'red'], close: { label: 'Try posting again' }, editable: false, lots: lots('Release', '3 of 3 passed'), tests: tests(true), alert: { theme: 'red', title: 'ERPNext didn’t accept the scrap entry', text: '“Insufficient stock of PW-50CL in Koyo 1, Stores”. Nothing was posted. Fix the stock in ERPNext, then try again.' }, activity: [A('10:05', null, 'ERPNext refused the Material Issue for L2', null, 'lucide-circle-x'), ...holdLog] },
  closed: { status: ['Closed', 'gray'], close: null, editable: false, lots: lots('Release', '3 of 3 passed'), tests: tests(true), alert: { theme: 'green', title: 'Closed by Grace O. at 10:05', text: 'L1 went to Finished Goods and L2 to scrap, MI-0921. L3 was reprocessed. TRIP-0007 is closed too.' }, sections: setField(holdBase.sections, { Batch: 'PW-50CL-221126-M, released', Inspections: '4 done', 'Non conformance': 'NC-0019, closed' }), activity: [A('10:05', 'Grace O.', 'closed the hold'), ...holdLog] },
}

// ---- Production run
const runBase = {
  id: 'RUN-0412', title: 'Pure water, 50 cl sachet', subtitle: 'Koyo 1, morning shift', icon: 'lucide-play', status: ['Stopped by trip', 'red'], canEnd: true,
  cards: [{ title: 'Good output', value: 1743, target: 2490, deltaCaption: 'Bags, plan to now' }, { title: 'OEE', value: 70, suffix: '%', target: 80 }, { title: 'Rejects', value: 1.4, suffix: '%', deltaCaption: '500 sachets' }, { title: 'Run time', value: '2 h 04 min', deltaCaption: 'Of 2 h 46 min' }],
  output: [{ hour: '06:00', good: 800 }, { hour: '07:00', good: 760 }, { hour: '08:00', good: 183 }], plan: 900,
  oee: [{ part: 'Availability', value: 75 }, { part: 'Performance', value: 95 }, { part: 'Quality', value: 98.6 }],
  fillers: Array.from({ length: 10 }, (_, i) => ({ name: `F${i + 1}`, operator: i < 5 ? 'Kemi E.' : 'Sani I.', good: i === 8 ? 0 : 3486 - i * 41, rejects: i === 8 ? 0 : 38 + ((i * 17) % 41), speed: i === 8 ? 0 : 32, state: i === 8 ? 'In repair' : 'Stopped' })),
  stops: sampleLists.downtime.filter((s) => s.plant === 'koyo-1' && ['STOP-1042', 'STOP-1040', 'STOP-1039', 'STOP-1036'].includes(s.name)),
  materials: [{ name: 'Printed film, 50 cl', code: 'FILM-50CL', planned: '149 kg', used: '107 kg', batch: 'FLM-2611', state: 'Enough' }, { name: 'Outer bag', code: 'BAG-20', planned: '2,490', used: '1,768', batch: 'BAG-1108', state: 'Enough' }, { name: 'Antiscalant', code: 'AS-20L', planned: '1.2 L', used: '0.8 L', batch: 'AS-0911', state: 'Low' }],
  sections: [
    { label: 'Details', fields: [F('Pack', 'Bag of 20, 10 L'), F('Shift', 'Morning, 06:00 to 14:00'), F('Started', 'Today, 06:00'), F('Fillers', 'F1 to F10, F9 out'), F('Interlock trip', 'TRIP-0007', { route: trip })] },
    { label: 'In ERPNext', fields: [F('Work order', 'WO-0412', { route: to('WorkOrder', { order: 'WO-0412' }) }), F('Job card', 'JC-0412, on hold', { route: to('PlantJobCards') }), F('Workstation', 'Sachet line'), F('Plant floor', 'Koyo 1'), F('Takes from', inERPNext['koyo-1'].source), F('Posts to', inERPNext['koyo-1'].finished)] },
    { label: 'Crew', fields: [F('Supervisor', 'Musa A.', { user: true }), F('F1 to F5', 'Kemi E.', { user: true }), F('F6 to F10', 'Sani I.', { user: true }), F('Quality', 'Grace O.', { user: true })] },
  ],
  activity: [A('08:14', null, 'Stopped by TRIP-0007', null, 'lucide-octagon-alert'), A('07:26', 'Kemi E.', 'gave a reason for the F4 stop, film change or splice'), A('06:00', 'Musa A.', 'started the run from WO-0412')],
}
const runStates = {
  refused: { status: ['Ended, not posted', 'amber'], canEnd: false, retry: true, alert: { theme: 'red', title: 'ERPNext didn’t accept the Manufacture entry', text: '“Job Card JC-0412 is already completed.” The counts are kept. Reopen the job card in ERPNext, then try again.' }, activity: [A('14:06', null, 'ERPNext refused the Manufacture entry', null, 'lucide-circle-x'), A('14:05', 'Musa A.', 'ended the run'), ...runBase.activity] },
  alone: { alert: { theme: 'blue', title: 'ERPNext isn’t linked', text: 'Counts, OEE and stops work the same, but nothing posts to stock.', action: 'Open connector', route: { ...to('PlantSettings'), query: { tab: 'connector' } } }, sections: runBase.sections.filter((s) => s.label !== 'In ERPNext') },
}

// ---- Shift handover
const handItems = [{ name: 'H1', title: 'Finish TRIP-0007: second sample, cause, key reset', who: 'Bola N.', by: 'Before restart' }, { name: 'H2', title: 'Backwash the carbon filter, ΔP at 1.3 bar', who: 'Ibrahim K.', by: 'Today, 16:00' }, { name: 'H3', title: 'Collect antiscalant from the store, MR-0193', who: 'Funmi T.', by: 'Today, 15:00' }, { name: 'H4', title: 'Put F9 back after the jaw heater swap, run 40 test sachets', who: 'Ibrahim K.', by: 'Today, 10:00' }]
const handCards = (final) => (final ? [{ title: 'Good output', value: 4910, target: 7200, deltaCaption: 'Bags' }, { title: 'Downtime', value: '1 h 31 min', deltaCaption: '1 h 18 min from the trip' }, { title: 'Alarms', value: 6, deltaCaption: 'All acknowledged' }, { title: 'Rejects', value: 1.5, suffix: '%', deltaCaption: '1,480 sachets' }] : [{ title: 'Good output', value: 1743, target: 2490, deltaCaption: 'Bags, plan to now' }, { title: 'Downtime', value: '45 min', deltaCaption: '32 min still running' }, { title: 'Alarms', value: 4, deltaCaption: '1 not acknowledged' }, { title: 'Rejects', value: 1.4, suffix: '%', deltaCaption: '500 sachets' }])
const checks = (n) => [['Lead grab sample every 2 hours', '06:30 and 08:30, Grace O.'], ['Filler seal and date code check', '07:05, Kemi E.'], ['Diesel dip reading logged', '13:40, Funmi T.'], ['Filling hall cleaned', '13:50, Sani I.']].map(([label, done], i) => ({ label, done: i < n, by: i < n ? done : 'Due by 14:00' }))
const handBase = {
  id: 'Morning to afternoon', row: 'HO-412', title: 'Morning to afternoon', subtitle: 'Koyo 1, 22 Nov', icon: 'lucide-handshake', status: ['Draft', 'gray'], draft: true,
  cards: handCards(false), items: handItems, checks: checks(2),
  openItems: [{ name: 'O1', title: 'TRIP-0007 is still open', text: 'Lead interlock at 08:14, 2 of 7 steps done', state: 'Tripped', route: trip }, { name: 'O2', title: '3 stops have no reason', text: 'All fillers at 07:40, F7 at 05:32, F3 at 01:18', state: 'Needs a reason', route: { ...to('PlantDowntime'), query: { state: 'Needs a reason' } } }, { name: 'O3', title: 'Antiscalant 22 h, diesel 41 h', text: 'MR-0193 is raised for antiscalant', state: 'Low', route: to('PlantResources') }],
  safety: 'Lead spike started after the grid dropped at 07:40 and the borehole pump restarted. Suspect sediment from T1. The T4 batch from 07:55 to 08:14 is in T5, do not release it.',
  sections: [
    { label: 'Details', fields: [F('Shift', 'Morning, 06:00 to 14:00'), F('Date', '22 Nov 2026'), F('Outgoing', 'Musa A.', { user: true }), F('Incoming', 'Bola N.', { user: true }), F('Run', 'RUN-0412', { route: to('Run', { run: 'RUN-0412' }) })] },
    { label: 'Crew', fields: [F('06:02', 'Kemi E.', { user: true }), F('05:58', 'Sani I.', { user: true }), F('06:00', 'Grace O.', { user: true }), F('06:10', 'Ibrahim K.', { user: true }), F('06:01', 'Ade O.', { user: true }), F('07:30', 'Funmi T.', { user: true }), F('Absent', 'Yusuf B.', { user: true })] },
    { label: 'Last handover', fields: [F('Signed', '06:04, Ibrahim K. to Musa A.'), F('Said', 'F9 jaw heater was failing and was swapped at 05:32.')] },
  ],
  activity: [A('08:44', 'Musa A.', 'saved the draft'), A('06:04', 'Musa A.', 'accepted the shift from Ibrahim K.')],
}
const handStates = {
  blocked: { status: ['Overdue', 'red'], checks: checks(3), alert: { theme: 'red', title: 'The morning shift can’t close yet', text: 'It is 14:12 and nothing has been submitted, so Bola N. can’t start the afternoon run.' } },
  submitted: { status: ['Submitted', 'blue'], draft: false, remind: true, cards: handCards(true), checks: checks(4), openItems: [], alert: { theme: 'blue', title: 'Waiting for Bola N. to accept', text: 'Musa A. submitted it at 13:58. The morning shift closes when Bola accepts.' }, activity: [A('13:58', 'Musa A.', 'submitted the handover'), ...handBase.activity] },
  accepted: { status: ['Accepted', 'green'], draft: false, cards: handCards(true), checks: checks(4), openItems: [], alert: { theme: 'green', title: 'Accepted by Bola N. at 14:06', text: '“T5 nearly full, starting the recycle pump.” The morning shift is closed.' }, activity: [A('14:06', 'Bola N.', 'accepted the shift'), A('13:58', 'Musa A.', 'submitted the handover'), ...handBase.activity] },
}

// ---- Machine stop
const stopBase = {
  id: 'STOP-1040', title: 'All fillers, 3 min', subtitle: 'Koyo 1, stopped at 07:40', icon: 'lucide-clock', status: ['Needs a reason', 'amber'], given: '',
  sections: [{ label: 'Details', fields: [F('Machine', 'All fillers'), F('Started', 'Today, 07:40'), F('Ended', 'Today, 07:43'), F('Type', 'Unplanned', { badge: 'amber' }), F('Logged by', 'Automatic'), F('Output lost', 'About 45 bags')] }, { label: 'Linked records', fields: [F('Production run', 'RUN-0412', { route: to('Run', { run: 'RUN-0412' }) })] }],
  activity: [A('07:43', null, 'The fillers restarted', null, 'lucide-play'), A('07:40', null, 'All fillers stopped', null, 'lucide-square')],
  hint: 'The grid dropped at 07:40.',
}
const stopStates = { given: { status: ['Over', 'gray'], given: 'Power dip', activity: [A('08:46', 'Musa A.', 'gave the reason, power dip'), ...stopBase.activity] } }

// ---- Work order, from its list row
const dated = (iso) => new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const qty = (r, key) => `${r[key].toLocaleString('en-US')} ${r.unit}`
function workOrder(id) {
  const o = sampleLists.workOrders.find((r) => r.name === id)
  if (!o) return null
  const at = inERPNext[o.plant]
  const erp = hasERPNext.value
  const cards = sampleLists.jobCards.filter((c) => c.order === o.name)
  const runs = sampleLists.production.filter((r) => r.order === o.name)
  const open = !['Completed', 'Closed'].includes(o.state)
  return {
    id: o.name, title: o.item, subtitle: `${o.site}, ${qty(o, 'planned')}`, icon: 'lucide-clipboard-list', status: [o.state, workOrderTheme[o.state]], open, row: o,
    cards: [{ title: 'Produced', value: o.made, target: o.planned, deltaCaption: o.unit }, { title: 'Done', value: o.done, suffix: '%' }, ...(erp ? [{ title: 'Job cards', value: cards.length }] : [{ title: 'Still to make', value: Math.max(0, o.planned - o.made), deltaCaption: o.unit }]), { title: 'Runs', value: runs.length }],
    jobCards: cards, runs,
    materials: o.code === 'PW-50CL'
      ? [{ name: 'Printed film, 50 cl', code: 'FILM-50CL', needed: '432 kg', moved: '149 kg', used: '107 kg' }, { name: 'Outer bag', code: 'BAG-20', needed: '7,200', moved: '2,490', used: '1,768' }, { name: 'Antiscalant', code: 'AS-20L', needed: '3.5 L', moved: '1.2 L', used: '0.8 L' }]
      : [],
    sections: [
      { label: 'Details', fields: [...(erp ? [F('Item', o.code)] : []), F('To make', qty(o, 'planned')), F('Produced', qty(o, 'made'), { progress: o.done }), F('Planned start', dated(o.start)), F('Planned end', dated(o.due)), ...(erp ? [F('BOM', `BOM-${o.code}-001`)] : [F('Ordered for', o.customer || 'Stock'), ...(o.notes ? [F('Notes', o.notes)] : [])])] },
      { label: 'Plant', fields: [F('Plant', o.site, { route: { name: 'Plant', params: { plant: o.plant } } }), ...(!erp ? [] : [F('Company', at.company), F('Plant floor', at.floor), F('Source', at.source), F('In progress', at.wip), F('Finished', at.finished)])] },
    ],
    activity: [...(o.made ? [A('06:00', 'Musa A.', `started ${runs[0]?.name ?? 'a run'}`)] : []), A(o.own ? 'Today, 08:46' : dated(o.start), o.own ?? 'Bisi O.', erp ? 'submitted the work order in ERPNext' : 'created the work order')],
  }
}

const pages = { WorkOrder: workOrder, Alarm: [alarm, alarmStates], Trip: [tripBase, tripStates], Hold: [holdBase, holdStates], Run: [runBase, runStates], PlantHandover: [handBase, handStates], Stop: [stopBase, stopStates] }

// The record a page asks for: one of the records above in the state picked under
// Preview, or the page made from the list row with that id.
export function sampleRecord(page, id, listKey) {
  if (typeof pages[page] === 'function') return pages[page](id)
  const [base, states] = pages[page]
  if (!id || id === base.id || id === base.row) return { ...base, ...states[preview.state] }
  const row = sampleLists[listKey]?.find((r) => r.name === id)
  return row ? rowPages[page](row) : null
}
