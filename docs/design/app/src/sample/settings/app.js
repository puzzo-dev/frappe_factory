// The Settings window for the whole company. In the app each panel is a single
// DocType or a list: Factory Settings, User, Process Template,
// ERPNext Connector, Webhook, WhatsApp Settings.
import { shiftTypes } from '../shifts'
import { sourceOf, toolOf } from '@/data/hmi'
import { plants } from '../plants'
import { S, badge, button, pick, row, value } from './rows'

const roles = {
  columns: [
    { key: 'name', label: 'Role', type: 'title', width: 1 },
    { key: 'opens', label: 'Opens on', width: 1 },
    { key: 'can', label: 'Can do', width: 2 },
  ],
}
const R = (name, opens, can) => ({ name, opens, can })

export const appSettings = [
  {
    label: 'Company',
    panels: [
      {
        key: 'general', label: 'General', icon: 'lucide-settings', title: 'General', text: 'Defaults for every plant. A plant can change its own time zone.',
        sections: [
          { rows: [
            row('Company name', '', { type: 'text', value: 'Koyo Industries' }),
            { ...row('ERPNext company', 'Used for stock, work orders and quality records.', pick('Koyo Industries Ltd', 'Koyo Farms Ltd')), erp: true },
            row('Default time zone', '', pick('Africa/Lagos', 'Africa/Accra', 'Europe/London')),
            row('Show the machine unit next to packs', 'For example 1,743 bags, 34,860 sachets. A plant can turn it off.', S(true)),
          ] },
          { label: 'Data', rows: [
            row('Keep summaries', 'Hourly and shift summaries, trips, holds and stops. Readings stay in each plant’s edge tool.', pick('5 years', '2 years', '10 years')),
          ] },
        ],
      },
      {
        key: 'shifts', label: 'Shift types', icon: 'lucide-calendar-clock', title: 'Shift types', text: 'The hours a shift has. A run, a stop, a fault and a reject take their shift from the time.', actions: [{ ...button('Open in HRMS', 'lucide-external-link', 'desk'), hrms: true }, { ...button('Add shift type', 'lucide-plus', 'shift'), hrms: false }],
        sections: [
          { hrms: true, rows: [row('Read from', 'Shift types and shift assignments are made in HRMS. Nothing about them is changed here.', value('Frappe HRMS on this site'))] },
          { table: { edit: 'shift', rows: shiftTypes, columns: [{ key: 'name', label: 'Shift type', type: 'title', width: 1.4 }, { key: 'start_time', label: 'Start time', width: 1 }, { key: 'end_time', label: 'End time', width: 1 }] } },
        ],
      },
      {
        key: 'users', label: 'Users', icon: 'lucide-users', title: 'Users', text: 'Frappe users with a Frappe Factory role.', actions: [button('Invite user', 'lucide-plus', 'invite')],
        sections: [
          { search: 'user', filter: 'opens', table: {
            edit: 'invite',
            columns: [
              { key: 'user', label: 'User', type: 'user', width: 1.3 },
              { key: 'role', label: 'Role', width: 1.3 },
              { key: 'position', label: 'Position', width: 1.1, blank: '' },
              { key: 'plants', label: 'Plants', width: 1 },
              { key: 'opens', label: 'Opens on', type: 'badge', theme: { Management: 'violet', Plant: 'blue', Kiosk: 'gray' }, width: '7rem' },
            ],
            rows: [
              ['Tunde B.', 'Production Manager', '', 'All 6', 'Management'], ['Bola T.', 'Production Manager', '', 'Koyo 1, Plant B, Plant D', 'Management'], ['Adaeze K.', 'Operations Executive', '', 'All 6', 'Management'], ['Ngozi E.', 'Factory Manager', 'Plant head', 'Koyo 1', 'Plant'],
              ['Ifeoma D.', 'Factory Manager', 'Plant head', 'Poultry farm', 'Plant'], ['Musa A.', 'Floor Supervisor', 'Shift supervisor', 'Koyo 1', 'Plant'], ['Ibrahim K.', 'Maintenance Technician', 'Plant engineer', 'Koyo 1', 'Kiosk'],
              ['Grace O.', 'Quality Inspector', 'Quality engineer', 'Koyo 1', 'Kiosk'], ['Kemi E.', 'Machine Operator', 'Filling operator', 'Koyo 1', 'Kiosk'], ['Yusuf B.', 'Machine Operator', 'Filling operator', 'Koyo 1', 'Kiosk'],
            ].map(([user, role, position, plants, opens]) => ({ name: user, user, role, position, plants, opens })),
          } },
          { label: 'Rules', rows: [
            row('Restart and QA release need different people', 'Even when one person has both roles.', badge('Always on', 'gray')),
            row('A release with deviation needs a second person', 'The plant head or management approves, never the person who proposed it.', badge('Always on', 'gray')),
            row('Who edits process flows and layouts', 'Plant heads and management publish a change themselves. Other roles send it for approval.', value('Factory Manager')),
          ] },
        ],
      },
      {
        key: 'roles', label: 'Roles and levels', icon: 'lucide-shield-check', title: 'Roles and levels', text: 'The role decides what a person may do. The plants they are given decide where they open: one plant opens that plant, more than one opens the dashboard with those plants.',
        sections: [
          { label: 'Management', table: { ...roles, rows: [R('Production Manager', 'Dashboard, or their one plant', 'In a company with several product lines, runs and sets up the plants they are given, their pages and kiosks'), R('Operations Manager', 'Dashboard, or their one plant', 'The same, in a company with one product line. With several lines, even in one plant, they plan in ERPNext and need no role here'), R('Operations Executive', 'Dashboard', 'The same as a Production Manager, for every plant')] } },
          { label: 'Plant', table: { ...roles, rows: [R('Factory Manager', 'Their plant', 'Runs and sets up the plant, approves changes and deviations'), R('Floor Supervisor', 'Their plant, no setup', 'Alarms, trips, runs, stops')] } },
          { label: 'Kiosk', table: { ...roles, rows: [R('Maintenance Technician', 'Their kiosks', 'Equipment, readings, jobs and spare parts'), R('Quality Inspector', 'Their kiosks', 'Checks, held product and QA release'), R('Machine Operator', 'Their kiosks', 'Counts, stops and records')] } },
          { label: 'In Frappe', rows: [
            row('Change what a role may do', 'Rights come from Frappe, not from here.', button('Role Permissions Manager', 'lucide-external-link', 'desk')),
            row('Give a person some plants only', 'With a User Permission on each plant. Without one they see every plant.', button('User Permission', 'lucide-external-link', 'desk')),
          ] },
        ],
      },
    ],
  },
  {
    label: 'Floor',
    panels: [
      {
        key: 'templates', label: 'Process templates', icon: 'lucide-copy', title: 'Process templates', text: 'The first values a new plant gets for its industry. A plant is not linked to its template afterwards.', actions: [button('New template', 'lucide-plus', 'template')],
        sections: [
          { table: {
            columns: [
              { key: 'name', label: 'Template', type: 'title', width: 1.5 }, { key: 'fills', label: 'Fills in', width: 2 },
              { key: 'units', label: 'Units', type: 'number', align: 'right', width: '4rem' }, { key: 'alarms', label: 'Alarms', type: 'number', align: 'right', width: '4.5rem' }, { key: 'kiosks', label: 'Kiosks', type: 'number', align: 'right', width: '4.5rem' },
            ],
            rows: [['Sachet and bottled water', 'Treatment and filling', 6, 21, 3], ['Rice milling', 'Intake to bagging', 5, 17, 3], ['Edible oil', 'Pressing and refining', 6, 19, 3], ['Poultry farm', 'Feed mill, houses and egg room', 7, 16, 2], ['Blank', 'Nothing', 0, 0, 0]].map(([name, fills, units, alarms, kiosks]) => ({ name, fills, units, alarms, kiosks })),
          } },
        ],
      },
      {
        key: 'holds', label: 'Hold templates', icon: 'lucide-shield', title: 'Hold templates', text: 'The tests and decisions a quality hold opens with.', actions: [button('New template', 'lucide-plus', 'holdTemplate')],
        sections: [{ table: {
          edit: 'holdTemplate',
          columns: [{ key: 'name', label: 'Template', type: 'title', width: 1.6 }, { key: 'opens', label: 'Opens on', width: 1.4 }, { key: 'template', label: 'Process template', width: 1.4 }, { key: 'used', label: 'Last used', width: '6rem', blank: 'Never' }],
          rows: [['Lead trip, sachet water', 'Interlock IL-01', 'Sachet and bottled water', 'Today'], ['Turbidity trip', 'Interlock IL-02', 'Sachet and bottled water', '12 Nov'], ['Vacuum lost', 'Interlock IL-O1', 'Edible oil', '9 Nov'], ['Metal found', 'Interlock IL-R1', 'Rice milling', '4 Nov'], ['Heat stress, eggs', 'Alarm rule', 'Poultry farm', 'Today']].map(([name, opens, template, used]) => ({ name, opens, template, used })),
        } }],
      },
    ],
  },
  {
    label: 'Integrations',
    panels: [
      {
        key: 'erpnext', label: 'ERPNext', icon: 'lucide-boxes', title: 'ERPNext', text: 'Work orders, stock, quality and downtime shared between the two apps.', actions: [button('Sync log', 'lucide-external-link', 'desk')],
        sections: [
          { rows: [{ ...row('Link ERPNext', 'Without it, Frappe Factory makes its own work orders and keeps its own products and machine details.', S(true)), alone: { control: S(false, true), text: 'ERPNext isn’t installed here, so Frappe Factory makes its own work orders and keeps its own products and machine details. Nothing posts to stock.' } }, { ...row('Status', 'ERPNext 15.42 on this site, Koyo Industries Ltd. Last record at 08:45.', badge('Connected', 'green')), erp: true }] },
          { erp: true, label: 'Where ERPNext runs', choices: { value: 'this', options: [{ value: 'this', label: 'On this site', description: 'The two apps share their records, so there is no address or key.' }, { value: 'other', label: 'On another site', description: 'Linked by its address and an API key.' }] } },
          { erp: true, label: 'The other site', when: ['Where ERPNext runs', 'other'], rows: [row('Address', '', { type: 'text', value: 'https://erp.ivarse.ng', wide: true }), row('API key', 'Of a user there with the Manufacturing and Stock roles.', button('Set key', '', 'key'))] },
          { erp: true, label: 'What is posted', rows: [
            row('A run starts from a work order', 'Its counts and times update the Job Card.', S(true)),
            row('Post stock when a run ends', 'A Manufacture entry with the good quantity. Rejects go in as scrap.', S(true)),
            row('Send stops as Downtime Entry', 'With the operator and the reason.', S(true)),
            row('Set the Workstation status', 'So that ERPNext’s Plant Floor matches the machines.', S(false)),
            row('Warehouses', 'Each plant has its own, in its settings under In ERPNext.', value('Set per plant')), row('Default cost center', '', pick('Main, KI', 'Factories, KI')),
          ] },
          { erp: true, label: 'Plants', table: {
            columns: [{ key: 'plant', label: 'Plant', type: 'plant', width: 1 }, { key: 'runs', label: 'Runs on', width: 1.4 }, { key: 'key', label: 'API key', width: 1, blank: 'Not needed' }, { key: 'waiting', label: 'Waiting', type: 'number', align: 'right', width: '5rem', blank: '—' }, { key: 'state', label: 'Status', type: 'badge', theme: { Connected: 'green', 'No news for 3 h': 'amber', 'Same site': 'gray' }, width: '8.5rem' }],
            rows: [['koyo-1', 'Own box', 'Ends in a4f2', 0, 'Connected'], ['poultry-farm', 'Own box', 'Ends in 91c0', 0, 'Connected'], ['plant-d', 'Own box', 'Ends in 5be7', null, 'No news for 3 h'], ['rice-mill', 'Own box, with ERPNext', 'Ends in 20dd', 0, 'Connected'], ['oil-mill', 'This site', '', null, 'Same site'], ['plant-b', 'This site', '', null, 'Same site']].map(([plant, runs, key, waiting, state]) => ({ name: plant, plant, runs, key, waiting, state })),
          } },
        ],
      },
      {
        key: 'api', label: 'API and webhooks', icon: 'lucide-webhook', title: 'API and webhooks', text: 'For other ERP and MES systems.', actions: [button('Add webhook', 'lucide-plus', 'webhook')],
        sections: [
          { rows: [
            row('REST API', 'Frappe’s own API, with the Frappe Factory methods.', { type: 'text', value: 'https://erp.ivarse.ng/api', readonly: true, wide: true }),
            row('API keys', 'Each user makes keys on their User record. A key has that user’s roles and plants.', button('Open users', 'lucide-external-link', 'desk')),
            row('API reference', '', button('Open reference', 'lucide-external-link', 'desk')),
          ] },
          { label: 'Webhooks', text: 'Signed, and tried again for 24 h.', table: {
            edit: 'webhook',
            columns: [{ key: 'doc', label: 'Record', type: 'title', width: 1 }, { key: 'when', label: 'When', width: 1 }, { key: 'url', label: 'Address', width: 2 }, { key: 'state', label: 'Last delivery', type: 'badge', theme: { Delivered: 'green', 'Trying again': 'amber' }, width: '7.5rem', blank: 'Not sent yet' }],
            rows: [['Shift Summary', 'Closed', 'sap-bridge.ivarse.ng/hooks/shift', 'Delivered'], ['Machine Stop', 'Closed', 'sap-bridge.ivarse.ng/hooks/stop', 'Delivered'], ['Interlock Trip', 'Opened', 'sap-bridge.ivarse.ng/hooks/trip', 'Delivered'], ['Alarm', 'P1 raised', 'hooks.example-mes.com/ff', 'Trying again']].map(([doc, when, url, state]) => ({ name: doc, doc, when, url, state })),
          } },
        ],
      },
      {
        key: 'whatsapp', label: 'WhatsApp', icon: 'lucide-message-circle', title: 'WhatsApp', text: 'Messages through the frappe_whatsapp_openwa app.', actions: [button('Send a test', 'lucide-send', 'sent')],
        sections: [
          { rows: [row('Status', 'Last message at 08:14, about TRIP-0007.', badge('Connected', 'green')), row('Quiet hours', 'P1 alarms and trips always go.', pick('22:00 to 06:00', 'None')), row('Acknowledge by reply', 'Replying ACK acknowledges the alarm as that person.', S(true))] },
          { label: 'Who gets what', table: {
            columns: [{ key: 'name', label: 'When', type: 'title', width: 1.4 }, { key: 'who', label: 'Roles at that plant', width: 2 }, { key: 'on', label: '', type: 'switch', width: '3rem', align: 'right' }],
            rows: [['P1 alarm or interlock trip', 'Floor Supervisor, Quality Inspector, Factory Manager', true], ['Quality hold opened or decided', 'Quality Inspector, Factory Manager', true], ['Spare part request', 'Floor Supervisor', true], ['Shift summary', 'Factory Manager', true], ['P3 alarm', 'Nobody, in the app only', false]].map(([name, who, on]) => ({ name, who, on })),
          } },
        ],
      },
      {
        key: 'thingsboard', label: 'ThingsBoard', icon: 'lucide-radio-tower', title: 'ThingsBoard', text: 'For the plants that use ThingsBoard as their edge tool.', actions: [button('Test connection', 'lucide-activity', 'tested')],
        sections: [
          { rows: [row('Server', '', { type: 'text', value: 'https://tb.ivarse.ng', wide: true }), row('Tenant API key', '', button('Replace key', '', 'key')), row('Status', 'ThingsBoard CE 3.8.', badge('Connected', 'green'))] },
          { label: 'What reads each plant', table: {
            columns: [{ key: 'plant', label: 'Plant', type: 'plant', width: 1 }, { key: 'source', label: 'Edge tool', width: 1 }, { key: 'how', label: 'How', width: 1.4 }, { key: 'state', label: 'Status', type: 'badge', theme: { Live: 'green', Offline: 'gray', Waiting: 'blue' }, width: '6rem' }],
            // Each plant picks its own, in its Connector settings.
            get rows() { return plants.map((p) => ({ name: p.id, plant: p.id, source: toolOf(p.id), how: toolOf(p.id) === 'OpsEdge' ? sourceOf(p.id) : 'Its rule chain', state: { Offline: 'Offline', Connecting: 'Waiting' }[p.status] ?? 'Live' })) },
            set rows(v) {},
          } },
        ],
      },
    ],
  },
]

