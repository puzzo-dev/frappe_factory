// node checks/screens.mjs : which page and state replaces each board.
// Writes SCREENS.md and fails if a board is missing or listed twice.
import fs from 'node:fs'

// [page, route, archetype, done, { board: state }]
const groups = {
  'Signing in': [
    ['Log in', '/login', 'LoginBox', 1, { Login: 'Log in', LoginKiosk: 'A kiosk role is sent to its tablet', LoginNoPlant: 'No plant assigned', MLogin: 'Phone' }],
  ],
  'On every page': [
    ['Account menu', 'menu', 'Dropdown, or a BottomSheet on a phone', 1, { MAlarmSounds: 'Phone, how alarms sound', DashboardMenu: 'Menu and app switcher', MYou: 'Phone', MYouSupervisor: 'Phone, supervisor', KioskPin: 'Change your kiosk PIN' }],
  ],
  Management: [
    ['Dashboard', '/dashboard', 'Dashboard', 1, { Dashboard: 'Live', DashboardLoading: 'Loading', DashboardFailed: 'Could not load', DashboardEmpty: 'No plants yet', MHome: 'Phone' }],
    ['Plants', '/plants', 'List, with cards as its first view', 1, { Plants: 'Cards', PlantsList: 'List', MPlants: 'Phone' }],
    ['New plant', '/plants/new', 'Steps', 1, { MAddPlant: 'Phone', AddPlant: 'Industry', AddPlantDetails: 'Details', AddPlantEdge: 'Where it runs', AddPlantLayout: 'Layout', AddPlantDone: 'Done', BlankPositions: 'Blank type: positions', BlankChecks: 'Blank type: checks', BlankKiosks: 'Blank type: kiosks', BlankFinish: 'Blank type: done' }],
    ['Production', '/production, /plants/:plant/production', 'List, Kanban, Gantt', 1, { CoProduction: 'List', CoProductionKanban: 'Kanban, one plant selected', KanbanPickPlant: 'Kanban, no plant selected', MKanbanPickPlant: 'Phone, no plant selected', CoProductionGantt: 'Gantt', Runs: 'One plant, List', RunsKanban: 'One plant, Kanban', RunsGantt: 'One plant, Gantt', RunsGanttDay: 'Gantt by day', ViewMenu: 'The view menu open', MProduction: 'Phone, List', MProductionKanban: 'Phone, Kanban', MProductionGantt: 'Phone, Gantt' }],
    ['Work orders', '/work-orders, /plants/:plant/work-orders', 'List, Kanban, Gantt', 1, { WorkOrders: 'List', WorkOrdersKanban: 'Kanban, one plant selected', WorkOrdersGantt: 'Gantt', PlantWorkOrders: 'One plant, List', PlantWorkOrdersKanban: 'One plant, Kanban', PlantWorkOrdersGantt: 'One plant, Gantt', WorkOrderNew: 'New work order', MWorkOrdersGantt: 'Phone, Gantt' }],
    ['Work order', '/plants/:plant/work-orders/:order', 'Record', 1, { WorkOrder: 'With its job cards and runs', MWorkOrder: 'Phone' }],
    ['Job cards', '/plants/:plant/job-cards', 'List, Kanban, Gantt', 1, { JobCards: 'List', JobCardsKanban: 'Kanban', JobCardsGantt: 'Gantt by workstation' }],
    ['Maintenance', '/maintenance, /plants/:plant/maintenance', 'List, Kanban, Gantt', 1, { CoMaint: 'List', PlantMaint: 'One plant, List', PlantMaintKanban: 'One plant, Kanban', CoMaintKanban: 'Kanban, one plant selected', CoMaintGantt: 'Gantt', MMaintKanban: 'Phone, Kanban' }],
    ['Plant and kiosk setups', '/setups', 'List', 1, { CoSetups: 'Live' }],
    ['Positions', '/positions', 'List', 1, { CoPositions: 'Live' }],
    ['Setup', '/setups/:setup', 'Record', 1, { SetupKoyo: 'Water', SetupPoultry: 'Poultry', SetupKiosks: 'Its kiosks', SetupCopy: 'Copy to other plants', SetupReset: 'Back to the template', SetupUpdate: 'New template version' }],
    ['Position', '/positions/:position', 'Record', 1, { Position: 'Water', PositionPoultry: 'Poultry' }],
    ['Compare a position', '/positions/compare/:title', 'Page', 1, { PositionCompare: 'Every plant that has it, side by side' }],
    ['Symbol', '/symbols/:symbol', 'Record', 1, { Symbol: 'Its states', SymbolMoves: 'What moves in it', SymbolPipe: 'A pipe' }],
    ['Settings', '/settings, over any page', 'SettingsDialog', 1, { CompanyGeneral: 'General', CompanyHolds: 'Hold templates', CompanyUsers: 'Users', CompanyRoles: 'Roles and levels', CompanyKiosks: 'Kiosks', CompanyTemplates: 'Process templates', QHTemplate: 'Quality hold template', CompanyERPNext: 'ERPNext', CompanyAPI: 'API and webhooks', CompanyWhatsApp: 'WhatsApp', CompanyTB: 'ThingsBoard' }],
  ],
  'All plants and one plant': [
    ['Alarms', '/alarms, /plants/:plant/alarms', 'List, Kanban, Gantt', 1, { CoAlarms: 'List', CoAlarmsKanban: 'Kanban', CoAlarmsGantt: 'Gantt', Alarms: 'One plant, List', AlarmsKanban: 'One plant, Kanban', AlarmsGantt: 'One plant, Gantt', AlarmsPicked: 'Three picked', AlarmsShelved: 'Filtered to shelved', AlarmsHistory: 'Filtered to closed', AlarmsNone: 'Nothing found, as on any list', ListLoading: 'Loading, as on any list', ListFailed: 'Could not load, as on any list', MAlarms: 'Phone, List', MAlarmsKanban: 'Phone, Kanban', MAlarmsGantt: 'Phone, Gantt' }],
    ['Alarm', '/plants/:plant/alarms/:alarm', 'Record', 1, { AlarmDetail: 'Not acknowledged', AlarmAcked: 'Acknowledged', AlarmsCleared: 'Cleared, not acknowledged', AlarmsEscalated: 'Escalated', AlarmShelve: 'Shelve it', MAlarm: 'Phone' }],
    ['Interlock trips', '/trips, /plants/:plant/trips', 'List, Kanban, Gantt', 1, { CoTrips: 'List', CoTripsKanban: 'Kanban', CoTripsGantt: 'Gantt', TripList: 'One plant', MTripsKanban: 'Phone, Kanban' }],
    ['Interlocks', '/interlocks, /plants/:plant/interlocks', 'List', 1, { Interlocks: 'Live' }],
    ['Interlock trip', '/plants/:plant/trips/:trip', 'Record', 1, { Trip: 'Sampling', TripSampleFailed: 'A sample failed', TripAwaitingRelease: 'Waiting for QA', TripAwaitingReset: 'Waiting for the key reset', TripRestarted: 'Restarted', TripReading: 'The reading', MTrip: 'Phone' }],
    ['Quality holds', '/holds, /plants/:plant/holds', 'List, Kanban, Gantt', 1, { CoHolds: 'List', CoHoldsKanban: 'Kanban', CoHoldsGantt: 'Gantt', HoldList: 'One plant', MHoldsKanban: 'Phone, Kanban' }],
    ['Quality hold', '/plants/:plant/holds/:hold', 'Record', 1, { QualityHold: 'Deciding lots', HoldTests: 'Tests', HoldDeviation: 'Deviation needs a second person', HoldReadyClose: 'Ready to close', HoldPostFailed: 'ERPNext refused the stock move', HoldClosed: 'Closed', MHold: 'Phone' }],
    ['Downtime', '/downtime, /plants/:plant/downtime', 'List, Gantt', 1, { CoDowntime: 'List', CoDowntimeGantt: 'Gantt', Downtime: 'One plant, List', DowntimeReasons: 'Filtered to needs a reason', DowntimeGantt: 'One plant, Gantt by machine', MDowntimeGantt: 'Phone, Gantt' }],
    ['Symbol library', '/symbols, /plants/:plant/symbols', 'List', 1, { Symbols: 'Live', SymbolsConnection: 'Filtered to connections' }],
  ],
  'One plant': [
    ['Plant', '/plants/:plant', 'Detail and panel', 1, { Main: 'Stopped by a trip', MainAlert: 'Over an alert limit', MainRun: 'Running', PlantLoading: 'Loading', MainHead: 'Opened by the plant head', MainSupervisor: 'Opened by a shift supervisor', PlantConnecting: 'Waiting for its first message', PlantDelayed: 'Data delayed', PlantD: 'Offline', PlantNoLayout: 'No layout yet', PinnedTags: 'Edit pinned tags', PlantB: 'Bottled water', RiceMill: 'Rice mill', OilMill: 'Oil mill', PoultryFarm: 'Poultry farm', MPlant: 'Phone', MPlantOffline: 'Phone, offline' }],
    ['Start a run', 'popup', 'FormDialog', 1, { RunStart: 'From one of the plant’s work orders' }],
    ['Machine stop', '/plants/:plant/downtime/:stop', 'Record', 1, { StopReason: 'Needs a reason', MReason: 'Phone, pick a reason' }],
    ['Production run', '/plants/:plant/production/:run', 'Record', 1, { RunDetail: 'Running', RunFillers: 'Fillers', RunStops: 'Stops', RunMaterials: 'Materials', RunEndConfirm: 'End the run', RunPostFailed: 'Ended, not posted', RunNoERPNext: 'Without ERPNext', MRun: 'Phone' }],
    ['Resources', '/plants/:plant/resources', 'Dashboard', 1, { ResourcesPoultry: 'Poultry farm', MaterialsRequest: 'Request materials', Resources: 'Live', ResourcesDieselLow: 'Diesel low', ResourcesGrid: 'On the grid', ResourcesNotMeasured: 'Source not measured', MResources: 'Phone' }],
    ['Consumable', '/plants/:plant/resources/:item', 'Record', 1, { Resource: 'Stock', ResourceRefill: 'Log a refill', MRefill: 'Phone, log a refill' }],
    ['Trends', '/plants/:plant/trends', 'Dashboard', 1, { Trends: 'Lead and polishing', TrendsDay: 'RO health, 24 hours', TrendsPoultry: 'Poultry farm', MTrends: 'Phone' }],
    ['Shift handover', '/plants/:plant/handover', 'Record', 1, { Handover: 'Draft', HandoverItems: 'Handed over', HandoverChecks: 'Checks', HandoverBlocked: 'Can not close yet', HandoverSubmitted: 'Submitted', HandoverAccepted: 'Accepted', MHandover: 'Phone' }],
    ['Past handovers', '/plants/:plant/handovers', 'List, Kanban', 1, { HandoverHistory: 'List', HandoverKanban: 'Kanban' }],
  ],
  'Plant setup': [
    ['Maintenance job', '/plants/:plant/jobs/:job', 'Record', 1, { Job: 'In progress', JobParts: 'Parts', MJob: 'Phone' }],
    ['Device', '/plants/:plant/devices/:device', 'Record', 1, { Device: 'Online', DeviceTags: 'Its tags', DeviceOffline: 'Offline', DeviceFound: 'Found, not added' }],
    ['Tag', '/plants/:plant/tags/:tag', 'Record', 1, { Tag: 'Its reading', TagUses: 'What uses it' }],
    ['Devices', '/plants/:plant/devices', 'List, Kanban', 1, { Devices: 'Live', DevicesKanban: 'Kanban', DevicesSuggestions: 'Filtered to found on the network' }],
    ['Tags', '/plants/:plant/tags', 'List', 1, { DevicesTags: 'Live' }],
    ['Config versions', '/plants/:plant/config-versions', 'List', 1, { DevicesConfigHistory: 'Live' }],
    ['Process flow', '/plants/:plant/flow', 'Drawing, links and panel', 1, { AssetFlow: 'An asset picked', FlowApprove: 'A change to approve', FlowProposing: 'Proposing a change', FlowRejected: 'Rejected', FlowDeadEnd: 'A path ends nowhere', FlowReadOnly: 'No approval workflow', FlowAdd: 'Add a link', FlowRice: 'Rice mill', FlowPoultry: 'Poultry farm', MFlow: 'Phone' }],
    ['Layouts', '/plants/:plant/layouts', 'List', 1, { Layouts: 'Live', LayoutNew: 'New layout' }],
    ['Layout editor', '/plants/:plant/layouts/:layout', 'Editor of the layout JSON', 1, { LayoutLook: 'How an item looks', LayoutJson: 'The layout as JSON', LayoutImport: 'Import JSON', MLayout: 'Phone', LayoutEditor: 'Koyo 1', LayoutConnection: 'A pipe selected', LayoutConnect: 'Drawing a pipe', LayoutLooseEnd: 'A loose end', LayoutEmpty: 'Empty', LayoutFromFlow: 'Drawn from the flow', LayoutPreview: 'Preview', LayoutPublishConfirm: 'Publish', LayoutConflict: 'Someone else published first', LayoutPublished: 'Published', LayoutUtilities: 'Koyo 1 power', LayoutPlantB: 'Plant B', LayoutPlantD: 'Plant D', LayoutRice: 'Rice mill', LayoutOil: 'Oil mill', LayoutPoultry: 'Poultry farm' }],
    ['Plant settings', '/plants/:plant/settings, over any page', 'SettingsDialog', 1, { AlarmDefEdit: 'An alarm definition', SettingsGeneral: 'General', SettingsPlantPage: 'Plant page, water', SettingsPlantPagePoultry: 'Plant page, poultry', SettingsKiosks: 'Kiosks, water', SettingsKiosksPoultry: 'Kiosks, poultry', SettingsPositions: 'Positions, water', SettingsPositionsPoultry: 'Positions, poultry', SettingsChecks: 'Checks and records, water', SettingsChecksPoultry: 'Checks and records, poultry', PositionEdit: 'One position, water', PositionEditPoultry: 'One position, poultry', CheckEdit: 'One check: fill volume', CheckEditPoultry: 'One check: egg quality', CheckLocked: 'One check, tied to an interlock', RecordEdit: 'One record', AlarmDefs: 'Alarm definitions', SettingsUnits: 'Production units, water', SettingsUnitsReadings: 'Reading units, water', SettingsUnitsOil: 'Production units, oil', SettingsUnitsOilReadings: 'Reading units, oil', SettingsUnitsPoultry: 'Production units, poultry', SettingsUnitsPoultryReadings: 'Reading units, poultry', SettingsUnitAdd: 'Add a unit', SettingsUnitInUse: 'A unit in use', SettingsShifts: 'Shifts', SettingsReasons: 'Downtime reasons', SettingsRetention: 'Data retention', SettingsNotify: 'Notifications', SettingsWhatsApp: 'WhatsApp', SettingsCommands: 'Commands', SettingsPeople: 'People and roles', Settings: 'Connector: own box', SettingsCloud: 'Connector: on the ERPNext site', ConnUnsaved: 'Connector: unsaved', ConnTestFailed: 'Connector: test failed', ConnUplinkDown: 'Connector: on the ERPNext site, uplink down', ConnKeyRefused: 'Connector: key refused', SettingsSyncProblem: 'Connector: a record rejected', ConnNoFactory: 'Connector: no Frappe Factory there', ConnBackup: 'Connector: S3 backup', ConnBackupFailed: 'Connector: S3 backup failed', SettingsPlantSite: 'Connector: box with ERPNext', ConnERPDown: 'Connector: no internet, records wait', ConnCodeExpired: 'Connector: code expired' }],
    ['Kiosk builder', '/plants/:plant/kiosks/:kiosk', 'Editor of the kiosk’s JSON', 1, { KioskEditAdd: 'Add a block', KioskJson: 'As JSON', KioskEdit: 'Filling hall', KioskEditPoultry: 'Poultry houses', KioskEditQA: 'Quality lab, water', KioskEditQAPoultry: 'Quality lab, poultry', KioskEditBlank: 'Blank type', KioskPreview: 'Preview by position' }],
  ],
  'Kiosk (OpsKiosk)': [
    ['Sign in', '/kiosk, /kiosk/:kiosk', 'Kiosk', 1, { KioskNames: 'Who is working here', KioskOpen: 'Open a session', KioskLogin: 'Name and PIN', KioskFirstSignIn: 'First sign-in', KioskLocked: 'Locked', KioskTwoPositions: 'Choose a position' }],
    ['Kiosk', '/kiosk/:kiosk', 'Kiosk', 1, { KioskLine: 'Operator, water', KioskMaint: 'Maintenance, water', KioskQA: 'Quality, water', KioskQAPoultry: 'Quality, poultry', KioskEngineer: 'Engineers, oil mill', KioskPoultry: 'Houses, poultry', KioskIdle: 'Idle warning', KioskOffline: 'No internet', KioskSaveRetry: 'Save failed, retrying', KioskClosing: 'Close the session', KioskRejects: 'Log rejects', KioskFault: 'Report a fault', KioskSpare: 'Request a part' }],
    ['Kiosk check', '/kiosk/:kiosk', 'Form over the kiosk', 1, { KioskSample: 'Record a sample', KioskEggCheck: 'Ten eggs', KioskEggFailed: 'Failed', KioskRelease: 'Release the line', KioskDecide: 'Decide a held lot' }],
  ],
  'Edge box (OpsEdge, its own local page)': [
    ['Sign in and pair', '/edge/login, /edge/pairing', 'LoginBox, page', 1, { EdgeLogin: 'Log in', EdgeLocked: 'Locked', EdgeUnpaired: 'First boot', EdgePair: 'Pairing and network' }],
    ['Status', '/edge', 'Dashboard', 1, { EdgeStatus: 'Live', EdgeUplinkDown: 'No link', EdgeClockUnsynced: 'Clock not synced' }],
    ['Devices and scan', '/edge/devices, /edge/scan', 'Table', 1, { EdgeDevices: 'Live', EdgeDeviceOffline: 'A device offline', EdgeScan: 'Scan', EdgeScanEmpty: 'Scan found nothing' }],
    ['Live tags', '/edge/tags', 'Table', 1, { EdgeTags: 'Live' }],
    ['Logs and update', '/edge/logs', 'Table', 1, { EdgeLogs: 'Live', EdgeUpdating: 'Update installing' }],
  ],
}

const boards = fs.readdirSync('../boards').filter((f) => f.endsWith('.dc.html')).map((f) => f.slice(0, -8))
// Boards that get no page of their own.
const dropped = {
  LevelMap: 'It was a guide to the three levels, not a screen. The levels are described in ../README.md and on the canvas.',
  CoReports: 'Frappe already gives this in the workspace: its report list, and Auto Email Report for sending one on a schedule. The portal draws nothing for it.',
}
const listed = Object.values(groups).flat().flatMap((p) => Object.keys(p[4]))
const bad = [
  ...boards.filter((b) => !listed.includes(b)).map((b) => `${b} has no page`),
  ...listed.filter((b, i) => listed.indexOf(b) !== i).map((b) => `${b} is listed twice`),
  ...listed.filter((b) => !boards.includes(b)).map((b) => `${b} is not a board`),
]
const pages = Object.values(groups).flat()
const states = pages.reduce((n, p) => n + Object.keys(p[4]).length, 0)
const done = pages.filter((p) => p[3])
const doneStates = done.reduce((n, p) => n + Object.keys(p[4]).length, 0)
const out = [
  '# Boards to pages',
  '',
  `The ${boards.length} boards are ${pages.length} real pages with ${states} states between them, ${done.length} pages are built, covering ${doneStates} of the boards. Written by \`checks/screens.mjs\`, which fails if a board is missing or listed twice.`,
  '',
  'Settings open in a dialog over the page, as in Frappe CRM. Alarm definitions, positions, checks and records were pages of their own on the canvas and move into Plant settings. These stay pages because they need the room: Process flow, Layout editor and Kiosk builder (each a drawing area with a panel), Setup (two versions side by side) and New plant (steps).',
  '',
  'A list for all plants and the same list for one plant are one page. A phone board is the same page on a small screen. The kiosk pages run on tablets at the plant and the edge pages on the box itself, so neither has the sidebar.',
  '',
]
for (const [name, list] of Object.entries(groups)) {
  out.push(`## ${name}`, '', '| Page | Route | Kind | Built | States (board) |', '| --- | --- | --- | --- | --- |')
  for (const [page, route, kind, built, map] of list) out.push(`| ${page} | \`${route}\` | ${kind} | ${built ? 'Yes' : 'No'} | ${Object.entries(map).map(([b, s]) => `${s} (\`${b}\`)`).join(', ')} |`)
  out.push('')
}
out.push('## First drawings that got no page', '', ...Object.entries(dropped).map(([b, why]) => `- \`${b}\`: ${why}`), '')
if (!bad.length) fs.writeFileSync('SCREENS.md', out.join('\n'))
console.log(bad.length ? bad.join('\n') : `${boards.length} boards, ${pages.length} pages, ${states} states, ${done.length} built covering ${doneStates}`)
process.exit(bad.length ? 1 : 0)
