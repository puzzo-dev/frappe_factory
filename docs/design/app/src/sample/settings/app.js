// The Settings window for the whole company. In the app each panel is a single
// DocType or a list: Factory Settings, User, Kiosk Profile, Process Template,
// ERPNext Connector, Webhook, WhatsApp Settings.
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
        key: 'general', label: 'General', icon: 'lucide-settings', title: 'General', text: 'Defaults for every plant. A plant can change its own shifts and time zone.',
        sections: [
          { rows: [
            row('Company name', '', { type: 'text', value: 'Koyo Industries' }),
            row('ERPNext company', 'Used for stock, work orders and quality records.', pick('Koyo Industries Ltd', 'Koyo Farms Ltd')),
            row('Default time zone', '', pick('Africa/Lagos', 'Africa/Accra', 'Europe/London')),
            row('Default shift pattern', 'New plants start with this.', pick('3 shifts of 8 h', '2 shifts of 12 h')),
            row('Shift handover is required', 'A shift can’t close until the outgoing supervisor signs the handover.', S(true)),
            row('Show the machine unit next to packs', 'For example 1,743 bags, 34,860 sachets. A plant can turn it off.', S(true)),
          ] },
          { label: 'Data', rows: [
            row('Keep raw readings', 'Every reading at full rate, then 1-minute averages.', pick('90 days', '30 days', '180 days', '1 year')),
            row('Keep summaries', 'Hourly and shift summaries, trips, holds and stops.', pick('5 years', '2 years', '10 years')),
          ] },
        ],
      },
      {
        key: 'users', label: 'Users', icon: 'lucide-users', title: 'Users', text: 'Frappe users with a Frappe Factory role.', actions: [button('Invite user', 'lucide-plus', 'invite')],
        sections: [
          { search: 'user', filter: 'opens', table: {
            columns: [
              { key: 'user', label: 'User', type: 'user', width: 1.3 },
              { key: 'role', label: 'Role', width: 1.3 },
              { key: 'position', label: 'Position', width: 1.1, blank: '' },
              { key: 'plants', label: 'Plants', width: 1 },
              { key: 'opens', label: 'Opens on', type: 'badge', theme: { Management: 'violet', Plant: 'blue', Kiosk: 'gray' }, width: '7rem' },
            ],
            rows: [
              ['Tunde B.', 'Operations Manager', '', 'All 6', 'Management'], ['Adaeze K.', 'Operations Executive', '', 'All 6', 'Management'], ['Ngozi E.', 'Factory Manager', 'Plant head', 'Koyo 1', 'Plant'],
              ['Ifeoma D.', 'Factory Manager', 'Plant head', 'Poultry farm', 'Plant'], ['Musa A.', 'Floor Supervisor', 'Shift supervisor', 'Koyo 1', 'Plant'], ['Ibrahim K.', 'Maintenance Technician', 'Plant engineer', 'Koyo 1', 'Kiosk'],
              ['Grace O.', 'Quality Inspector', 'Quality engineer', 'Koyo 1', 'Kiosk'], ['Kemi E.', 'Machine Operator', 'Filling operator', 'Koyo 1', 'Kiosk'], ['Yusuf B.', 'Machine Operator', 'Filling operator', 'Koyo 1', 'Kiosk'],
            ].map(([user, role, position, plants, opens]) => ({ name: user, user, role, position, plants, opens })),
          } },
          { label: 'Rules', rows: [
            row('Restart and QA release need different people', 'Even when one person has both roles.', badge('Always on', 'gray')),
            row('A release with deviation needs a second person', 'The plant head or management approves, never the person who proposed it.', badge('Always on', 'gray')),
            row('Who edits process flows and layouts', 'Plant heads and management edit directly. Other roles propose a change through a Frappe Workflow.', value('1 workflow')),
          ] },
        ],
      },
      {
        key: 'roles', label: 'Roles and levels', icon: 'lucide-shield-check', title: 'Roles and levels', text: 'The role decides which level a person opens on. The highest one wins.',
        sections: [
          { label: 'Management', table: { ...roles, rows: [R('Operations Manager', 'Dashboard, every plant', 'Runs and sets up all plants, their pages and kiosks'), R('Operations Executive', 'Dashboard, every plant', 'The same as an Operations Manager')] } },
          { label: 'Plant', table: { ...roles, rows: [R('Factory Manager', 'Their plant', 'Runs and sets up the plant, approves changes and deviations'), R('Floor Supervisor', 'Their plant, no setup', 'Alarms, trips, runs, stops and handover'), R('Storekeeper', 'Resources at their plant', 'Refills, stock and material requests')] } },
          { label: 'Kiosk', table: { ...roles, rows: [R('Maintenance Technician', 'Their kiosks', 'Equipment, readings, jobs and spare parts'), R('Quality Inspector', 'Their kiosks', 'Checks, held product and QA release'), R('Machine Operator', 'Their kiosks', 'Counts, stops and records')] } },
          { label: 'In Frappe', rows: [
            row('Change what a role may do', 'Rights come from Frappe, not from here.', button('Role Permissions Manager', 'lucide-external-link', 'desk')),
            row('Give a person one plant only', 'With a User Permission on the plant.', button('User Permission', 'lucide-external-link', 'desk')),
          ] },
        ],
      },
    ],
  },
  {
    label: 'Floor',
    panels: [
      {
        key: 'kiosks', label: 'Kiosks', icon: 'lucide-tablet', title: 'Kiosks', text: 'Every tablet at every plant. Plant heads manage their own.', actions: [button('New kiosk', 'lucide-plus', 'kiosk')],
        sections: [{ search: 'name', filter: 'plant', table: {
          edit: 'kiosk',
          columns: [
            { key: 'name', label: 'Kiosk', type: 'title', width: 1.4 },
            { key: 'plant', label: 'Plant', type: 'plant', width: '6.5rem' },
            { key: 'from', label: 'Started from', width: 1 },
            { key: 'runs', label: 'Runs on', type: 'badge', theme: { OpsKiosk: 'blue', 'Cloud site': 'gray' }, width: '6.5rem' },
            { key: 'users', label: 'Users', type: 'number', align: 'right', width: '4rem' },
          ],
          rows: [
            ['Filling hall T-02', 'koyo-1', 'Line', 'OpsKiosk', 5], ['Filling hall T-03', 'koyo-1', 'Line', 'OpsKiosk', 4], ['Maintenance T-05', 'koyo-1', 'Maintenance', 'OpsKiosk', 3], ['Quality lab T-06', 'koyo-1', 'Quality', 'OpsKiosk', 2],
            ['Bottling T-01', 'oil-mill', 'Line', 'Cloud site', 4], ['Engineers T-03', 'oil-mill', 'Maintenance', 'OpsKiosk', 2], ['Houses T-01', 'poultry-farm', 'Houses', 'OpsKiosk', 3], ['Flock and egg lab T-02', 'poultry-farm', 'Quality', 'OpsKiosk', 1],
          ].map(([name, plant, from, runs, users]) => ({ name, plant, from, runs, users })),
        } }],
      },
      {
        key: 'templates', label: 'Process templates', icon: 'lucide-copy', title: 'Process templates', text: 'What a new plant starts with for its industry. Plants keep their own changes.', actions: [button('New template', 'lucide-plus', 'saved')],
        sections: [
          { table: {
            columns: [
              { key: 'name', label: 'Template', type: 'title', width: 1.5 }, { key: 'version', label: 'Version', width: '5rem' }, { key: 'used', label: 'Used by', width: 1.6 },
              { key: 'units', label: 'Units', type: 'number', align: 'right', width: '4rem' }, { key: 'alarms', label: 'Alarms', type: 'number', align: 'right', width: '4.5rem' }, { key: 'kiosks', label: 'Kiosks', type: 'number', align: 'right', width: '4.5rem' },
            ],
            rows: [['Sachet and bottled water', 'v3', 'Koyo 1, Plant B, Plant D', 6, 21, 3], ['Rice milling', 'v2', 'Rice mill', 5, 17, 3], ['Edible oil', 'v1', 'Oil mill', 6, 19, 3], ['Poultry farm', 'v1', 'Poultry farm', 7, 16, 2], ['Blank', 'v1', '', 0, 0, 0]].map(([name, version, used, units, alarms, kiosks]) => ({ name, version, used, units, alarms, kiosks })),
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
          { rows: [row('Link ERPNext', 'Without it, Frappe Factory works on its own.', S(true)), row('Status', 'ERPNext 15.42 on this site, Koyo Industries Ltd. Last record at 08:45.', badge('Connected', 'green'))] },
          { label: 'Where ERPNext runs', choices: { value: 'this', options: [{ value: 'this', label: 'On this site', description: 'The two apps share their records, so there is no address or key.' }, { value: 'other', label: 'On another site', description: 'Linked by its address and an API key.' }] } },
          { label: 'What is posted', rows: [
            row('A run starts from a work order', 'Its counts and times update the Job Card.', S(true)),
            row('Post stock when a run ends', 'A Manufacture entry with the good quantity. Rejects go in as scrap.', S(true)),
            row('Send stops as Downtime Entry', 'With the operator and the reason.', S(true)),
            row('Set the Workstation status', 'So that ERPNext’s Plant Floor matches the machines.', S(false)),
            row('Warehouses', 'Each plant has its own, in its settings under In ERPNext.', value('Set per plant')), row('Default cost center', '', pick('Main, KI', 'Factories, KI')),
          ] },
          { label: 'Plants', table: {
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
            columns: [{ key: 'doc', label: 'Record', type: 'title', width: 1 }, { key: 'when', label: 'When', width: 1 }, { key: 'url', label: 'Address', width: 2 }, { key: 'state', label: 'Last delivery', type: 'badge', theme: { Delivered: 'green', 'Trying again': 'amber' }, width: '7.5rem' }],
            rows: [['Shift Summary', 'Closed', 'sap-bridge.ivarse.ng/hooks/shift', 'Delivered'], ['Machine Stop', 'Closed', 'sap-bridge.ivarse.ng/hooks/stop', 'Delivered'], ['Interlock Trip', 'Opened', 'sap-bridge.ivarse.ng/hooks/trip', 'Delivered'], ['Alarm', 'P1 raised', 'hooks.example-mes.com/ff', 'Trying again']].map(([doc, when, url, state]) => ({ name: doc, doc, when, url, state })),
          } },
        ],
      },
      {
        key: 'whatsapp', label: 'WhatsApp', icon: 'lucide-message-circle', title: 'WhatsApp', text: 'Messages through the frappe_whatsapp_openwa app.', actions: [button('Send a test', 'lucide-send', 'saved')],
        sections: [
          { rows: [row('Status', 'Last message at 08:14, about TRIP-0007.', badge('Connected', 'green')), row('Quiet hours', 'P1 alarms and trips always go.', pick('22:00 to 06:00', 'None')), row('Acknowledge by reply', 'Replying ACK acknowledges the alarm as that person.', S(true))] },
          { label: 'Who gets what', table: {
            columns: [{ key: 'name', label: 'When', type: 'title', width: 1.4 }, { key: 'who', label: 'Roles at that plant', width: 2 }, { key: 'on', label: '', type: 'switch', width: '3rem', align: 'right' }],
            rows: [['P1 alarm or interlock trip', 'Floor Supervisor, Quality Inspector, Factory Manager', true], ['Quality hold opened or decided', 'Quality Inspector, Factory Manager', true], ['Spare part request', 'Storekeeper', true], ['A supply runs out within 24 h', 'Floor Supervisor, Storekeeper', true], ['Shift summary', 'Factory Manager', true], ['P3 alarm', 'Nobody, in the app only', false]].map(([name, who, on]) => ({ name, who, on })),
          } },
        ],
      },
      {
        key: 'thingsboard', label: 'ThingsBoard', icon: 'lucide-radio-tower', title: 'ThingsBoard', text: 'For plants whose readings already go to a ThingsBoard server.', actions: [button('Test connection', 'lucide-activity', 'tested')],
        sections: [
          { rows: [row('Server', '', { type: 'text', value: 'https://tb.ivarse.ng', wide: true }), row('Tenant API key', '', button('Replace key', '', 'key')), row('Status', 'ThingsBoard CE 3.8, 1 plant.', badge('Connected', 'green'))] },
          { label: 'Where each plant’s readings come from', table: {
            columns: [{ key: 'plant', label: 'Plant', type: 'plant', width: 1 }, { key: 'source', label: 'Source', width: 1 }, { key: 'how', label: 'How', width: 1.4 }, { key: 'state', label: 'Status', type: 'badge', theme: { Live: 'green', Offline: 'gray' }, width: '6rem' }],
            rows: [['koyo-1', 'Edge box', 'Own box, 2 s', 'Live'], ['plant-b', 'ThingsBoard', 'Rule chain, 5 s', 'Live'], ['plant-d', 'Edge box', 'Own box, 2 s', 'Offline'], ['oil-mill', 'Edge box', 'Uplink, 2 s', 'Live'], ['rice-mill', 'Edge box', 'Own box, 2 s', 'Live'], ['poultry-farm', 'Edge box', 'Own box, 10 s', 'Live']].map(([plant, source, how, state]) => ({ name: plant, plant, source, how, state })),
          } },
        ],
      },
    ],
  },
]

