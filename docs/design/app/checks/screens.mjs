// node checks/screens.mjs : which page and state replaces each board.
// Writes SCREENS.md and fails if a board is missing or listed twice.
import fs from 'node:fs'

// [page, route, archetype, done, { board: state }]
const groups = {
  'Signing in': [
    ['Log in', '/login', 'LoginBox', 0, { Login: 'Log in', LoginKiosk: 'A kiosk role is sent to its tablet', LoginNoPlant: 'No plant assigned' }],
  ],
  'On every page': [
    ['Account menu', 'menu', 'Dropdown, or a BottomSheet on a phone', 0, { DashboardMenu: 'Menu and app switcher', MYou: 'Phone', MYouSupervisor: 'Phone, supervisor', KioskPin: 'Change your kiosk PIN' }],
  ],
  Management: [
    ['Dashboard', '/dashboard', 'Dashboard', 1, { Dashboard: 'Live', DashboardLoading: 'Loading', DashboardFailed: 'Could not load', DashboardEmpty: 'No plants yet', MHome: 'Phone' }],
    ['Plants', '/plants', 'List, with cards as its first view', 1, { Plants: 'Cards', PlantsList: 'List', MPlants: 'Phone' }],
    ['New plant', '/plants/new', 'Steps', 0, { AddPlant: 'Industry', AddPlantDetails: 'Details', AddPlantEdge: 'Where it runs', AddPlantLayout: 'Layout', AddPlantDone: 'Done', BlankPositions: 'Blank type: positions', BlankChecks: 'Blank type: checks', BlankKiosks: 'Blank type: kiosks', BlankFinish: 'Blank type: done' }],
    ['Production', '/production', 'List', 1, { CoProduction: 'Runs', WorkOrders: 'Work orders' }],
    ['Maintenance', '/maintenance', 'List', 1, { CoMaint: 'Live' }],
    ['Plant and kiosk setups', '/setups', 'List', 1, { CoSetups: 'By plant', CoPositions: 'By position' }],
    ['Setup', '/setups/:plant', 'Detail and panel', 0, { SetupKoyo: 'Water', SetupPoultry: 'Poultry', SetupCopy: 'Copy to other plants', SetupReset: 'Back to the template', SetupUpdate: 'New template version' }],
    ['Compare a position', '/setups/positions/:position', 'Detail', 0, { PositionCompare: 'Three plants side by side' }],
    ['Settings', 'popup', 'SettingsDialog', 0, { CompanyGeneral: 'General', CompanyUsers: 'Users and roles', CompanyRoles: 'Roles and levels', CompanyKiosks: 'Kiosks', CompanyTemplates: 'Process templates', QHTemplate: 'Quality hold template', CompanyERPNext: 'ERPNext', CompanyAPI: 'API and webhooks', CompanyWhatsApp: 'WhatsApp', CompanyTB: 'ThingsBoard' }],
  ],
  'All plants and one plant': [
    ['Alarms', '/alarms, /plants/:plant/alarms', 'List', 1, { CoAlarms: 'All plants', Alarms: 'One plant', AlarmsPicked: 'Three picked', AlarmsShelved: 'Shelved', AlarmsHistory: 'History', AlarmsNone: 'Empty, as on any list', ListLoading: 'Loading, as on any list', ListFailed: 'Could not load, as on any list', MAlarms: 'Phone' }],
    ['Alarm', '/plants/:plant/alarms/:alarm', 'Detail and panel', 0, { AlarmDetail: 'Active', AlarmsCleared: 'Cleared, not acknowledged', AlarmsEscalated: 'Escalated', MAlarm: 'Phone' }],
    ['Interlock trips', '/trips, /plants/:plant/trips', 'List', 1, { CoTrips: 'All plants', TripList: 'One plant', Interlocks: 'The interlocks themselves' }],
    ['Interlock trip', '/plants/:plant/trips/:trip', 'Detail and panel', 0, { Trip: 'Sampling', TripSampleFailed: 'A sample failed', TripAwaitingRelease: 'Waiting for QA', TripAwaitingReset: 'Waiting for the key reset', TripRestarted: 'Restarted', MTrip: 'Phone' }],
    ['Quality holds', '/holds, /plants/:plant/holds', 'List', 1, { CoHolds: 'All plants', HoldList: 'One plant' }],
    ['Quality hold', '/plants/:plant/holds/:hold', 'Detail and panel', 0, { QualityHold: 'Deciding lots', HoldDeviation: 'Deviation needs a second person', HoldReadyClose: 'Ready to close', HoldPostFailed: 'ERPNext refused the stock move', HoldClosed: 'Closed', MHold: 'Phone' }],
    ['Downtime', '/downtime, /plants/:plant/downtime', 'List', 1, { CoDowntime: 'All plants', Downtime: 'One plant', DowntimeReasons: 'Needs a reason' }],
    ['Symbol library', '/symbols, /plants/:plant/symbols', 'List', 1, { Symbols: 'Equipment', SymbolsConnection: 'Connections' }],
  ],
  'One plant': [
    ['Plant', '/plants/:plant', 'Detail and panel', 1, { Main: 'Stopped by a trip', MainAlert: 'Over an alert limit', MainRun: 'Running', PlantLoading: 'Loading', MainHead: 'Opened by the plant head', MainSupervisor: 'Opened by a shift supervisor', PlantConnecting: 'Waiting for its first message', PlantDelayed: 'Data delayed', PlantD: 'Offline', PlantNoLayout: 'No layout yet', PinnedTags: 'Edit pinned tags', PlantB: 'Bottled water', RiceMill: 'Rice mill', OilMill: 'Oil mill', PoultryFarm: 'Poultry farm', MPlant: 'Phone', MPlantOffline: 'Phone, offline' }],
    ['Production runs', '/plants/:plant/runs', 'List', 1, { Runs: 'Live' }],
    ['Start a run', 'popup', 'Dialog', 0, { RunStart: 'With a work order', RunNoERPNext: 'Without ERPNext' }],
    ['Machine stop', '/plants/:plant/downtime/:stop', 'Detail and panel', 0, { MReason: 'Phone, pick a reason' }],
    ['Production run', '/plants/:plant/runs/:run', 'Detail and panel', 0, { RunDetail: 'Running', RunEndConfirm: 'End the run', RunPostFailed: 'Ended, not posted', MRun: 'Phone' }],
    ['Resources', '/plants/:plant/resources', 'Dashboard', 0, { Resources: 'Live', ResourcesDieselLow: 'Diesel low', ResourcesGrid: 'On the grid', ResourcesNotMeasured: 'Source not measured', MResources: 'Phone', MRefill: 'Phone, log a refill' }],
    ['Trends', '/plants/:plant/trends', 'Dashboard', 0, { Trends: 'Live' }],
    ['Shift handover', '/plants/:plant/handover', 'Detail and panel', 0, { Handover: 'Draft', HandoverBlocked: 'Can not close yet', HandoverSubmitted: 'Submitted', HandoverAccepted: 'Accepted', MHandover: 'Phone' }],
    ['Past handovers', '/plants/:plant/handovers', 'List', 0, { HandoverHistory: 'Live' }],
  ],
  'Plant setup': [
    ['Devices and tags', '/plants/:plant/devices', 'List', 1, { Devices: 'Devices', DevicesTags: 'Tags', DevicesSuggestions: 'New ones found', DevicesConfigHistory: 'Config versions' }],
    ['Process flow', '/plants/:plant/flow', 'Editor', 0, { AssetFlow: 'Editing', FlowProposing: 'Proposing a change', FlowRejected: 'Rejected', FlowDeadEnd: 'A path ends nowhere', FlowReadOnly: 'Read only' }],
    ['Layout editor', '/plants/:plant/layouts', 'Editor', 0, { LayoutEditor: 'Koyo 1', LayoutConnection: 'A pipe selected', LayoutConnect: 'Drawing a pipe', LayoutLooseEnd: 'A loose end', LayoutEmpty: 'Empty', LayoutFromFlow: 'Drawn from the flow', LayoutPreview: 'Preview', LayoutPublishConfirm: 'Publish', LayoutConflict: 'Someone else published first', LayoutPublished: 'Published', LayoutUtilities: 'Koyo 1 power', LayoutPlantB: 'Plant B', LayoutPlantD: 'Plant D', LayoutRice: 'Rice mill', LayoutOil: 'Oil mill', LayoutPoultry: 'Poultry farm' }],
    ['Plant settings', 'popup', 'SettingsDialog', 0, { SettingsGeneral: 'General', SettingsPlantPage: 'Plant page, water', SettingsPlantPagePoultry: 'Plant page, poultry', SettingsKiosks: 'Kiosks, water', SettingsKiosksPoultry: 'Kiosks, poultry', SettingsPositions: 'Positions, water', SettingsPositionsPoultry: 'Positions, poultry', SettingsChecks: 'Checks and records, water', SettingsChecksPoultry: 'Checks and records, poultry', PositionEdit: 'One position, water', PositionEditPoultry: 'One position, poultry', CheckEdit: 'One check: fill volume', CheckEditPoultry: 'One check: egg quality', CheckLocked: 'One check, tied to an interlock', RecordEdit: 'One record', AlarmDefs: 'Alarm definitions', SettingsUnits: 'Production units, water', SettingsUnitsReadings: 'Reading units, water', SettingsUnitsOil: 'Production units, oil', SettingsUnitsOilReadings: 'Reading units, oil', SettingsUnitsPoultry: 'Production units, poultry', SettingsUnitsPoultryReadings: 'Reading units, poultry', SettingsUnitAdd: 'Add a unit', SettingsUnitInUse: 'A unit in use', SettingsShifts: 'Shifts', SettingsReasons: 'Downtime reasons', SettingsRetention: 'Data retention', SettingsNotify: 'Notifications', SettingsWhatsApp: 'WhatsApp', SettingsCommands: 'Commands', SettingsPeople: 'People and roles', Settings: 'Connector: own box', SettingsCloud: 'Connector: on the ERPNext site', ConnUnsaved: 'Connector: unsaved', ConnTestFailed: 'Connector: test failed', ConnUplinkDown: 'Connector: on the ERPNext site, uplink down', ConnKeyRefused: 'Connector: key refused', SettingsSyncProblem: 'Connector: a record rejected', ConnNoFactory: 'Connector: no Frappe Factory there', ConnBackup: 'Connector: S3 backup', ConnBackupFailed: 'Connector: S3 backup failed', SettingsPlantSite: 'Connector: box with ERPNext', ConnERPDown: 'Connector: no internet, records wait', ConnCodeExpired: 'Connector: code expired' }],
    ['Kiosk builder', '/plants/:plant/kiosks/:kiosk', 'Editor', 0, { KioskEdit: 'Filling hall', KioskEditPoultry: 'Poultry houses', KioskEditQA: 'Quality lab, water', KioskEditQAPoultry: 'Quality lab, poultry', KioskEditBlank: 'Blank type', KioskPreview: 'Preview by position' }],
  ],
  'Kiosk (OpsKiosk)': [
    ['Sign in', '/kiosk', 'Kiosk', 0, { KioskOpen: 'Open a session', KioskLogin: 'Name and PIN', KioskFirstSignIn: 'First sign-in', KioskLocked: 'Locked', KioskTwoPositions: 'Choose a position' }],
    ['Kiosk', '/kiosk/:kiosk', 'Kiosk', 0, { KioskLine: 'Operator, water', KioskMaint: 'Maintenance, water', KioskQA: 'Quality, water', KioskQAPoultry: 'Quality, poultry', KioskEngineer: 'Engineers, oil mill', KioskPoultry: 'Houses, poultry', KioskIdle: 'Idle warning', KioskOffline: 'No internet', KioskSaveRetry: 'Save failed, retrying', KioskClosing: 'Close the session', KioskRejects: 'Log rejects', KioskFault: 'Report a fault', KioskSpare: 'Request a part' }],
    ['Kiosk check', '/kiosk/:kiosk/checks/:check', 'Kiosk', 0, { KioskSample: 'Record a sample', KioskEggCheck: 'Ten eggs', KioskEggFailed: 'Failed', KioskRelease: 'Release the line', KioskDecide: 'Decide a held lot' }],
  ],
  'Edge box (OpsEdge, its own local page)': [
    ['Sign in and pair', '/login', 'LoginBox', 0, { EdgeLogin: 'Log in', EdgeLocked: 'Locked', EdgeUnpaired: 'First boot', EdgePair: 'Pairing and network' }],
    ['Status', '/', 'Dashboard', 0, { EdgeStatus: 'Live', EdgeUplinkDown: 'No link', EdgeClockUnsynced: 'Clock not synced' }],
    ['Devices', '/devices', 'List', 0, { EdgeDevices: 'Live', EdgeDeviceOffline: 'A device offline', EdgeScan: 'Scan', EdgeScanEmpty: 'Scan found nothing' }],
    ['Live tags', '/tags', 'List', 0, { EdgeTags: 'Live' }],
    ['Logs and update', '/logs', 'List', 0, { EdgeLogs: 'Live', EdgeUpdating: 'Update installing' }],
  ],
}

const boards = fs.readdirSync('../boards').filter((f) => f.endsWith('.dc.html')).map((f) => f.slice(0, -8))
// Boards that get no page of their own.
const dropped = {
  LevelMap: 'A guide to the three levels, not a screen.',
  CoReports: 'Frappe already gives this in the workspace: its report list, and Auto Email Report for sending one on a schedule. The portal draws nothing for it.',
}
const listed = Object.values(groups).flat().flatMap((p) => Object.keys(p[4])).concat(Object.keys(dropped))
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
  `The ${boards.length} boards are ${pages.length} real pages with ${states} states between them, and ${Object.keys(dropped).length} boards that get no page. ${done.length} pages are built, covering ${doneStates} of the boards. Written by \`checks/screens.mjs\`, which fails if a board is missing or listed twice.`,
  '',
  'Settings open in a dialog over the page, as in Frappe CRM. Alarm definitions, positions, checks and records were pages of their own on the canvas and move into Plant settings. These stay pages because they need the room: Process flow, Layout editor and Kiosk builder (each a drawing area with a panel), Setup (two versions side by side) and New plant (steps).',
  '',
  'A list for all plants and the same list for one plant are one page. A phone board is the same page on a small screen. Routes of pages not built yet are proposals.',
  '',
]
for (const [name, list] of Object.entries(groups)) {
  out.push(`## ${name}`, '', '| Page | Route | Kind | Built | States (board) |', '| --- | --- | --- | --- | --- |')
  for (const [page, route, kind, built, map] of list) out.push(`| ${page} | \`${route}\` | ${kind} | ${built ? 'Yes' : 'No'} | ${Object.entries(map).map(([b, s]) => `${s} (\`${b}\`)`).join(', ')} |`)
  out.push('')
}
out.push('## Boards with no page', '', ...Object.entries(dropped).map(([b, why]) => `- \`${b}\`: ${why}`), '')
if (!bad.length) fs.writeFileSync('SCREENS.md', out.join('\n'))
console.log(bad.length ? bad.join('\n') : `${boards.length} boards, ${pages.length} pages, ${states} states, ${done.length} built covering ${doneStates}`)
process.exit(bad.length ? 1 : 0)
