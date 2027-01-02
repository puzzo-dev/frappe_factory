# Every control, and what it does

**From before the structure of 30 December: menus, Resources, handover and the plant pages have changed since. The new list follows in the next commit.**

6332 controls on 96 pages, pressed one by one on 30 December 2026.

How it was done: each page was opened from its board at 1440 pixels, in a simulated page (jsdom with a layout engine), not in a real browser. Every control a page shows was pressed or filled in once, and so was everything in each menu, window and list of options it opened, up to four deep; long lists of options stop at the fourth. Every menu and window was also closed with Escape. Things that only make sense by hand were tried apart: a kiosk from PIN to a saved check, a stop reason and a release, turning machines on and off with refusals, no answer, Halt and approval, and making a plant, a work order and a run from start to end.

- What changes, changes on sample data and stays until the page is loaded again.
- The sidebar and the account menu are listed once for the company and once for a plant. The buttons every list has (Refresh, Filter, Sort, Columns, the page sizes) are listed under Production.
- "Goes to" is the route in the app. "Says" is the message shown.
- A link out of the app, such as Desk or a record in ERPNext, says where it goes, because there is no site behind the design.
- What a chart hides and what the file picker sends could not be seen in the simulated page.
- **Not tried:** dragging a Kanban card, a Gantt bar or an asset in the layout editor. The simulated page can't drag, so try those in a real browser.

## Logging in, and the account menu

### Frappe Factory: Log in

`/login`, board `Login`

| Control | Kind | What it does |
| --- | --- | --- |
| Email | field | can be filled in |
| Password | field | can be filled in |
| Show password | button | changes what is shown |

## Dashboard

### Frappe Factory: Dashboard

`/dashboard`, board `Dashboard`

| Control | Kind | What it does |
| --- | --- | --- |
| Account menu | button | opens a menu |
| Account menu › Apps | menu item | opens a menu |
| Account menu › Apps › Desk | menu item | says “Desk opens in the app, not in this preview” |
| Account menu › Settings | menu item | opens a window |
| Account menu › Settings › General | tab | is the one shown |
| Account menu › Settings › Users | tab | changes what is shown |
| Account menu › Settings › Roles and levels | tab | changes what is shown |
| Account menu › Settings › Process templates | tab | changes what is shown |
| Account menu › Settings › Hold templates | tab | changes what is shown |
| Account menu › Settings › ERPNext | tab | changes what is shown |
| Account menu › Settings › API and webhooks | tab | changes what is shown |
| Account menu › Settings › WhatsApp | tab | changes what is shown |
| Account menu › Settings › ThingsBoard | tab | changes what is shown |
| Account menu › Settings › Company name | field | can be filled in |
| Account menu › Settings › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Account menu › Settings › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| Account menu › Settings › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| Account menu › Settings › Shift handover is required | switch | says “Saved” |
| Account menu › Settings › Show the machine unit next to packs | switch | says “Saved” |
| Account menu › Settings › Keep summaries | select | opens its options: 5 years; 2 years; 10 years |
| Account menu › Dark theme | menu item | works, and closes |
| Account menu › Log out | menu item | goes to `/login` |
| Account menu › Sign in as | menu item | opens a menu |
| Account menu › Sign in as › Production Manager | menu item | works, and closes |
| Account menu › Sign in as › Production Manager, water plants only | menu item | works, and closes |
| Dashboard | link | is the one shown |
| Plants | link | goes to `/plants/view` |
| Kiosks | link | goes to `/kiosks/view` |
| Alarms | link | goes to `/alarms/view` |
| Interlock trips | link | goes to `/trips/view` |
| Production | link | goes to `/production/view` |
| Work orders | link | goes to `/work-orders/view` |
| Downtime | link | goes to `/downtime/view` |
| Quality holds | link | goes to `/holds/view` |
| Maintenance | link | goes to `/maintenance/view` |
| Positions | link | goes to `/positions/view` |
| Interlocks | link | goes to `/interlocks/view` |
| Symbol library | link | goes to `/symbols/view` |
| Collapse | button | changes what is shown |
| Dashboard | button | changes what is shown |
| Refresh | button | says “Dashboard refreshed” |
| Export | button | says “dashboard-today.csv: the rows shown. The file downloads in the app.” |
| Today | choice | is the one shown |
| This week | choice | changes what is shown |
| This month | choice | changes what is shown |
| Plant | select | opens its options: All plants; Koyo 1; Plant B; Plant D |
| Open trip | button | goes to `/plants/koyo-1/trips/TRIP-0007` |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Koyo 1, production | link | goes to `/plants/koyo-1/production/view` |
| Koyo 1, alarms | link | goes to `/plants/koyo-1/alarms/view` |
| Koyo 1, trips | link | goes to `/plants/koyo-1/trips/view` |
| Koyo 1, holds | link | goes to `/plants/koyo-1/holds/view` |
| Koyo 1, downtime | link | goes to `/plants/koyo-1/downtime/view` |
| Koyo 1, maintenance | link | goes to `/plants/koyo-1/maintenance/view` |
| Koyo 1, work orders | link | goes to `/plants/koyo-1/work-orders/view` |
| Oil mill | link | goes to `/plants/oil-mill` |
| Oil mill, production | link | goes to `/plants/oil-mill/production/view` |
| Oil mill, alarms | link | goes to `/plants/oil-mill/alarms/view` |
| Oil mill, trips | link | goes to `/plants/oil-mill/trips/view` |
| Oil mill, holds | link | goes to `/plants/oil-mill/holds/view` |
| Oil mill, downtime | link | goes to `/plants/oil-mill/downtime/view` |
| Oil mill, maintenance | link | goes to `/plants/oil-mill/maintenance/view` |
| Oil mill, work orders | link | goes to `/plants/oil-mill/work-orders/view` |
| Plant B | link | goes to `/plants/plant-b` |
| Plant B, production | link | goes to `/plants/plant-b/production/view` |
| Plant B, alarms | link | goes to `/plants/plant-b/alarms/view` |
| Plant B, trips | link | goes to `/plants/plant-b/trips/view` |
| Plant B, holds | link | goes to `/plants/plant-b/holds/view` |
| Plant B, downtime | link | goes to `/plants/plant-b/downtime/view` |
| Plant B, maintenance | link | goes to `/plants/plant-b/maintenance/view` |
| Plant B, work orders | link | goes to `/plants/plant-b/work-orders/view` |
| Rice mill | link | goes to `/plants/rice-mill` |
| Rice mill, production | link | goes to `/plants/rice-mill/production/view` |
| Rice mill, alarms | link | goes to `/plants/rice-mill/alarms/view` |
| Rice mill, trips | link | goes to `/plants/rice-mill/trips/view` |
| Rice mill, holds | link | goes to `/plants/rice-mill/holds/view` |
| Rice mill, downtime | link | goes to `/plants/rice-mill/downtime/view` |
| Rice mill, maintenance | link | goes to `/plants/rice-mill/maintenance/view` |
| Rice mill, work orders | link | goes to `/plants/rice-mill/work-orders/view` |
| Poultry farm | link | goes to `/plants/poultry-farm` |
| Poultry farm, production | link | goes to `/plants/poultry-farm/production/view` |
| Poultry farm, alarms | link | goes to `/plants/poultry-farm/alarms/view` |
| Poultry farm, trips | link | goes to `/plants/poultry-farm/trips/view` |
| Poultry farm, holds | link | goes to `/plants/poultry-farm/holds/view` |
| Poultry farm, downtime | link | goes to `/plants/poultry-farm/downtime/view` |
| Poultry farm, maintenance | link | goes to `/plants/poultry-farm/maintenance/view` |
| Poultry farm, work orders | link | goes to `/plants/poultry-farm/work-orders/view` |
| Plant D | link | goes to `/plants/plant-d` |
| Plant D, production | link | goes to `/plants/plant-d/production/view` |
| Plant D, alarms | link | goes to `/plants/plant-d/alarms/view` |
| Plant D, trips | link | goes to `/plants/plant-d/trips/view` |
| Plant D, holds | link | goes to `/plants/plant-d/holds/view` |
| Plant D, downtime | link | goes to `/plants/plant-d/downtime/view` |
| Plant D, maintenance | link | goes to `/plants/plant-d/maintenance/view` |
| Plant D, work orders | link | goes to `/plants/plant-d/work-orders/view` |
| View plants | link | goes to `/plants/view` |
| Hide Koyo 1 | button | changes what is shown |
| Hide Oil mill | button | changes what is shown |
| Hide Plant B | button | changes what is shown |
| Hide Rice mill | button | changes what is shown |
| Hide Poultry farm | button | hides or shows it in the chart |
| View all | link | goes to `/work-orders/view` |
| Open list (one of 6) | link | goes to `/plants/koyo-1/work-orders/view` |
| Pure water, 50 cl sachetWO-04121,743 bags7,200 b | row | goes to `/plants/koyo-1/work-orders/WO-0412` |
| Pure water, 50 cl sachetWO-04130 bags7,200 bags0 | row | goes to `/plants/koyo-1/work-orders/WO-0413` |
| Pure water, 50 cl sachetWO-04140 bags7,200 bags0 | row | goes to `/plants/koyo-1/work-orders/WO-0414` |
| Refined soybean oil, bulkWO-01186.1 t8.4 t73%In  | row | goes to `/plants/oil-mill/work-orders/WO-0118` |
| Refined soybean oil, 1 LWO-0121582 cartons1,800  | row | goes to `/plants/oil-mill/work-orders/WO-0121` |
| Refined soybean oil, bulkWO-01190 t8.4 t0%Not St | row | goes to `/plants/oil-mill/work-orders/WO-0119` |
| Refined soybean oil, 5 LWO-01220 cartons900 cart | row | goes to `/plants/oil-mill/work-orders/WO-0122` |
| Bottled water, 75 clWO-079014,200 bottles18,000  | row | goes to `/plants/plant-b/work-orders/WO-0790` |
| Bottled water, 75 clWO-07910 bottles18,000 bottl | row | goes to `/plants/plant-b/work-orders/WO-0791` |
| Parboiled long grain, 50 kgWO-0233432 bags600 ba | row | goes to `/plants/rice-mill/work-orders/WO-0233` |
| Parboiled long grain, 25 kgWO-02340 bags800 bags | row | goes to `/plants/rice-mill/work-orders/WO-0234` |
| Table eggs, tray of 30WO-0051329 trays440 trays7 | row | goes to `/plants/poultry-farm/work-orders/WO-0051` |
| Layer mash, bulkWO-00521.2 t2 t60%In Processtoda | row | goes to `/plants/poultry-farm/work-orders/WO-0052` |
| Table eggs, tray of 30WO-00530 trays440 trays0%N | row | goes to `/plants/poultry-farm/work-orders/WO-0053` |
| Pure water, 50 cl sachetWO-03098,820 bags10,000  | row | goes to `/plants/plant-d/work-orders/WO-0309` |
| Pure water, 50 cl sachetWO-03100 bags10,000 bags | row | goes to `/plants/plant-d/work-orders/WO-0310` |

## Plants: the list and the record

### Frappe Factory: Plants / List

`/plants/view/list`, board `PlantsList`

| Control | Kind | What it does |
| --- | --- | --- |
| Account menu | button | opens a menu |
| Account menu › Apps | menu item | opens a menu |
| Account menu › Apps › Desk | menu item | says “Desk opens in the app, not in this preview” |
| Account menu › Settings | menu item | opens a window |
| Account menu › Settings › General | tab | is the one shown |
| Account menu › Settings › Users | tab | changes what is shown |
| Account menu › Settings › Roles and levels | tab | changes what is shown |
| Account menu › Settings › Process templates | tab | changes what is shown |
| Account menu › Settings › Hold templates | tab | changes what is shown |
| Account menu › Settings › ERPNext | tab | changes what is shown |
| Account menu › Settings › API and webhooks | tab | changes what is shown |
| Account menu › Settings › WhatsApp | tab | changes what is shown |
| Account menu › Settings › ThingsBoard | tab | changes what is shown |
| Account menu › Settings › Company name | field | can be filled in |
| Account menu › Settings › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Account menu › Settings › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| Account menu › Settings › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| Account menu › Settings › Shift handover is required | switch | says “Saved” |
| Account menu › Settings › Show the machine unit next to packs | switch | says “Saved” |
| Account menu › Settings › Keep summaries | select | opens its options: 5 years; 2 years; 10 years |
| Account menu › Dark theme | menu item | works, and closes |
| Account menu › Log out | menu item | goes to `/login` |
| Account menu › Sign in as | menu item | opens a menu |
| Account menu › Sign in as › Production Manager | menu item | goes to `/dashboard` |
| Account menu › Sign in as › Production Manager, water plants only | menu item | goes to `/dashboard` |
| Dashboard | link | goes to `/dashboard` |
| Plants (one of 2) | link | goes to `/plants/view` |
| Kiosks | link | goes to `/kiosks/view` |
| Alarms | link | goes to `/alarms/view` |
| Interlock trips | link | goes to `/trips/view` |
| Production | link | goes to `/production/view` |
| Work orders | link | goes to `/work-orders/view` |
| Downtime | link | goes to `/downtime/view` |
| Quality holds | link | goes to `/holds/view` |
| Maintenance | link | goes to `/maintenance/view` |
| Positions | link | goes to `/positions/view` |
| Interlocks | link | goes to `/interlocks/view` |
| Symbol library | link | goes to `/symbols/view` |
| Collapse | button | changes what is shown |
| List | button | opens a menu |
| List › List | menu item | works, and closes |
| List › Cards | menu item | goes to `/plants/view/cards` |
| List › Save this view | menu item | opens a window |
| List › Save this view › Name | field | can be filled in |
| Add plant | button | goes to `/plants/new` |
| Open trip | button | goes to `/plants/koyo-1/trips/TRIP-0007` |
| Plant | field | can be filled in |
| Status | select | opens its options: Any status; Tripped; Offline; Alert; Running; Connecting |
| Industry | field | can be filled in |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Sort | button | opens a window |
| Sort › Sort by | select | opens its options: Plant |
| Columns | button | opens a window |
| Columns › Status | tick box | changes what is shown |
| Columns › Code | tick box | changes what is shown |
| Columns › Industry | tick box | changes what is shown |
| Columns › Plant head | tick box | changes what is shown |
| Columns › Kiosks | tick box | changes what is shown |
| Columns › Output today | tick box | changes what is shown |
| Columns › OEE | tick box | changes what is shown |
| Columns › Alarms | tick box | changes what is shown |
| Columns › Last data | tick box | changes what is shown |
| Columns › Trips | tick box | changes what is shown |
| Columns › Holds | tick box | changes what is shown |
| Columns › Stops today | tick box | changes what is shown |
| Columns › Makes | tick box | changes what is shown |
| Columns › Site | tick box | changes what is shown |
| Columns › Company | tick box | changes what is shown |
| Columns › Runs on | tick box | changes what is shown |
| Columns › Read by | tick box | changes what is shown |
| Columns › Connection | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “plants.csv: the rows shown. The file downloads in the app.” |
| no name (one of 7) | tick box | changes what is shown |
| Plant | button | changes what is shown |
| Status | button | changes what is shown |
| Code | button | changes what is shown |
| Industry | button | changes what is shown |
| Plant head | button | changes what is shown |
| Kiosks | button | changes what is shown |
| Output today | button | changes what is shown |
| OEE | button | changes what is shown |
| Alarms | button | changes what is shown |
| Last data | button | changes what is shown |
| Koyo 1TrippedK1Sachet and bottled waterNNgozi E. | link | goes to `/plants/koyo-1/details` |
| Plant DOfflinePDSachet and bottled waterKKunle A | link | goes to `/plants/plant-d/details` |
| Oil millAlertOMEdible oilZZainab U.26.1 t61%22 s | link | goes to `/plants/oil-mill/details` |
| Plant BAlertPBSachet and bottled waterTTunde B.1 | link | goes to `/plants/plant-b/details` |
| Poultry farmAlertPFPoultry farmIIfeoma D.29,870  | link | goes to `/plants/poultry-farm/details` |
| Rice millRunningRMRice millingIIbrahim S.021.6 t | link | goes to `/plants/rice-mill/details` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: Plants / Cards

`/plants/view/cards`, board `Plants`

| Control | Kind | What it does |
| --- | --- | --- |
| Account menu | button | opens a menu |
| Account menu › Apps | menu item | opens a menu |
| Account menu › Apps › Desk | menu item | says “Desk opens in the app, not in this preview” |
| Account menu › Settings | menu item | opens a window |
| Account menu › Settings › General | tab | is the one shown |
| Account menu › Settings › Users | tab | changes what is shown |
| Account menu › Settings › Roles and levels | tab | changes what is shown |
| Account menu › Settings › Process templates | tab | changes what is shown |
| Account menu › Settings › Hold templates | tab | changes what is shown |
| Account menu › Settings › ERPNext | tab | changes what is shown |
| Account menu › Settings › API and webhooks | tab | changes what is shown |
| Account menu › Settings › WhatsApp | tab | changes what is shown |
| Account menu › Settings › ThingsBoard | tab | changes what is shown |
| Account menu › Settings › Company name | field | can be filled in |
| Account menu › Settings › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Account menu › Settings › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| Account menu › Settings › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| Account menu › Settings › Shift handover is required | switch | says “Saved” |
| Account menu › Settings › Show the machine unit next to packs | switch | says “Saved” |
| Account menu › Settings › Keep summaries | select | opens its options: 5 years; 2 years; 10 years |
| Account menu › Dark theme | menu item | works, and closes |
| Account menu › Log out | menu item | goes to `/login` |
| Account menu › Sign in as | menu item | opens a menu |
| Account menu › Sign in as › Production Manager | menu item | goes to `/dashboard` |
| Account menu › Sign in as › Production Manager, water plants only | menu item | goes to `/dashboard` |
| Dashboard | link | goes to `/dashboard` |
| Plants (one of 2) | link | goes to `/plants/view` |
| Kiosks | link | goes to `/kiosks/view` |
| Alarms | link | goes to `/alarms/view` |
| Interlock trips | link | goes to `/trips/view` |
| Production | link | goes to `/production/view` |
| Work orders | link | goes to `/work-orders/view` |
| Downtime | link | goes to `/downtime/view` |
| Quality holds | link | goes to `/holds/view` |
| Maintenance | link | goes to `/maintenance/view` |
| Positions | link | goes to `/positions/view` |
| Interlocks | link | goes to `/interlocks/view` |
| Symbol library | link | goes to `/symbols/view` |
| Collapse | button | changes what is shown |
| Cards | button | opens a menu |
| Cards › List | menu item | goes to `/plants/view/list` |
| Cards › Cards | menu item | works, and closes |
| Cards › Save this view | menu item | opens a window |
| Cards › Save this view › Name | field | can be filled in |
| Add plant | button | goes to `/plants/new` |
| Open trip | button | goes to `/plants/koyo-1/trips/TRIP-0007` |
| Plant | field | can be filled in |
| Status | select | opens its options: Any status; Tripped; Offline; Alert; Running; Connecting |
| Industry | field | can be filled in |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Sort | button | opens a window |
| Sort › Sort by | select | opens its options: Plant |
| More | button | opens a menu |
| More › Export | menu item | says “plants.csv: the rows shown. The file downloads in the app.” |
| Koyo 1TrippedSachet water, KoyoLast data 2 s ago | link | goes to `/plants/koyo-1/details` |
| Alarms4 | link | goes to `/plants/koyo-1/alarms/view` |
| Trips1 | link | goes to `/plants/koyo-1/trips/view` |
| Holds1 (one of 2) | link | goes to `/plants/koyo-1/holds/view` |
| Stops8 | link | goes to `/plants/koyo-1/downtime/view` |
| Plant DOfflineSachet water, KoyoLast data 3 h ag | link | goes to `/plants/plant-d/details` |
| Alarms— | link | goes to `/plants/plant-d/alarms/view` |
| Trips0 (one of 5) | link | goes to `/plants/plant-d/trips/view` |
| Holds0 (one of 4) | link | goes to `/plants/plant-d/holds/view` |
| Stops— | link | goes to `/plants/plant-d/downtime/view` |
| Oil millAlertEdible oil, IbadanLast data 2 s ago | link | goes to `/plants/oil-mill/details` |
| Alarms2 (one of 3) | link | goes to `/plants/oil-mill/alarms/view` |
| Stops1 (one of 3) | link | goes to `/plants/oil-mill/downtime/view` |
| Plant BAlertBottled water, KoyoLast data 5 s ago | link | goes to `/plants/plant-b/details` |
| Alarms1 | link | goes to `/plants/plant-b/alarms/view` |
| Poultry farmAlertEggs, OgunLast data 10 s agoOut | link | goes to `/plants/poultry-farm/details` |
| Rice millRunningMilled rice, KanoLast data 2 s a | link | goes to `/plants/rice-mill/details` |
| Stops2 | link | goes to `/plants/rice-mill/downtime/view` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: Plant: its fields, and its layout as drawings

`/plants/koyo-1/details`, board `PlantRecord`

| Control | Kind | What it does |
| --- | --- | --- |
| More | button | opens a menu |
| More › Plant settings | menu item | opens a window |
| More › Plant settings › Plant page | tab | is the one shown |
| More › Plant settings › Units | tab | changes what is shown |
| More › Plant settings › Reading units | tab | changes what is shown |
| More › Plant settings › Positions | tab | changes what is shown |
| More › Plant settings › Checks and records | tab | changes what is shown |
| More › Plant settings › People | tab | changes what is shown |
| More › Plant settings › Shifts | tab | changes what is shown |
| More › Plant settings › Downtime reasons | tab | changes what is shown |
| More › Plant settings › Alarm definitions | tab | changes what is shown |
| More › Plant settings › Notifications | tab | changes what is shown |
| More › Plant settings › WhatsApp | tab | changes what is shown |
| More › Plant settings › Connector | tab | changes what is shown |
| More › Plant settings › Data retention | tab | changes what is shown |
| More › Plant settings › Pinned tags, Show | switch | changes what is shown |
| More › Plant settings › Layout, Show | switch | changes what is shown |
| More › Plant settings › This shift, Show | switch | changes what is shown |
| More › Plant settings › Active alarms, Show | switch | changes what is shown |
| More › Plant settings › Power, Show | switch | changes what is shown |
| More › Plant settings › Time left, Show | switch | changes what is shown |
| More › Plant settings › Work orders, Show | switch | changes what is shown |
| More › Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| More › Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › AT-401 Lead, options | button | opens a menu |
| More › Plant settings › AT-401 Lead, options › Move up | menu item | opens a window |
| More › Plant settings › AT-401 Lead, options › Move down | menu item | works, and closes |
| More › Plant settings › AT-401 Lead, options › Remove | menu item | says “Removed” |
| More › Plant settings › AT-301 pH, options | button | opens a menu |
| More › Plant settings › AT-301 pH, options › Move up | menu item | opens a window |
| More › Plant settings › AT-301 pH, options › Move down | menu item | works, and closes |
| More › Plant settings › AT-301 pH, options › Remove | menu item | says “Removed” |
| More › Plant settings › AT-302 Conductivity, options | button | opens a menu |
| More › Plant settings › AT-302 Conductivity, options › Move up | menu item | opens a window |
| More › Plant settings › AT-302 Conductivity, options › Move down | menu item | works, and closes |
| More › Plant settings › AT-302 Conductivity, options › Remove | menu item | says “Removed” |
| More › Plant settings › AT-303 Turbidity, options | button | opens a menu |
| More › Plant settings › AT-303 Turbidity, options › Move up | menu item | opens a window |
| More › Plant settings › AT-303 Turbidity, options › Move down | menu item | works, and closes |
| More › Plant settings › AT-303 Turbidity, options › Remove | menu item | says “Removed” |
| More › Plant settings › UV-301 Intensity, options | button | opens a menu |
| More › Plant settings › UV-301 Intensity, options › Move up | menu item | opens a window |
| More › Plant settings › UV-301 Intensity, options › Move down | menu item | works, and closes |
| More › Plant settings › UV-301 Intensity, options › Remove | menu item | says “Removed” |
| More › Plant settings › FT-201 Permeate, options | button | opens a menu |
| More › Plant settings › FT-201 Permeate, options › Move up | menu item | opens a window |
| More › Plant settings › FT-201 Permeate, options › Move down | menu item | works, and closes |
| More › Plant settings › FT-201 Permeate, options › Remove | menu item | says “Removed” |
| More › Process flow | menu item | goes to `/plants/koyo-1/flow` |
| More › Add a product line | menu item | opens a window |
| More › Add a product line › Name | field | can be filled in |
| More › Add a product line › What it makes | field | can be filled in |
| More › Add a product line › Sachet line, In this line | switch | changes what is shown |
| More › Add a product line › Packing table, In this line | switch | changes what is shown |
| More › Add a product line › Spare bay, In this line | switch | changes what is shown |
| More › Add a product line › Cancel | button | works, and closes |
| More › Duplicate | menu item | opens a window |
| More › Duplicate › Plant name | field | can be filled in |
| More › Duplicate › Code | field | can be filled in |
| More › Duplicate › Industry | select | opens its options: Sachet and bottled water; Edible oil; Rice milling; Poultry farm; Bakery; Other |
| More › Duplicate › Plant head | select | opens its options: Ngozi E.; Ifeoma D.; Zainab U.; Kunle A. |
| More › Duplicate › Address | field | can be filled in |
| More › Duplicate › Time zone | select | opens its options: Africa/Lagos; Africa/Accra |
| More › Duplicate › Company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| More › Duplicate › Plant floor | field | can be filled in |
| More › Duplicate › Source warehouse | field | can be filled in |
| More › Duplicate › Work in progress warehouse | field | can be filled in |
| More › Duplicate › Finished goods warehouse | field | can be filled in |
| More › Duplicate › Scrap warehouse | field | can be filled in |
| More › Duplicate › Cancel | button | works, and closes |
| More › Deactivate | menu item | says “Plant deactivated. Its history is kept” |
| Edit | button | opens a window |
| Edit › Plant name | field | can be filled in |
| Edit › Code | field | can be filled in |
| Edit › Industry | select | opens its options: Sachet and bottled water; Edible oil; Rice milling; Poultry farm; Bakery; Other |
| Edit › Plant head | select | opens its options: Ngozi E.; Ifeoma D.; Zainab U.; Kunle A. |
| Edit › Address | field | can be filled in |
| Edit › Time zone | select | opens its options: Africa/Lagos; Africa/Accra |
| Edit › Company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Edit › Plant floor | select | opens its options: Koyo 1; Main floor |
| Edit › Source warehouse | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Edit › Work in progress warehouse | select | opens its options: Koyo 1 WIP - KI; Koyo 1 Stores - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Edit › Finished goods warehouse | select | opens its options: Koyo 1 Finished Goods - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Scrap - KI |
| Edit › Scrap warehouse | select | opens its options: Koyo 1 Scrap - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI |
| Edit › Cancel | button | works, and closes |
| Edit › Save | button | says “Plant saved” |
| Open live page | link | goes to `/plants/koyo-1` |
| Details | button | changes what is shown |
| In ERPNext | button | changes what is shown |
| Layout | button | changes what is shown |
| Live page | button | changes what is shown |
| Where it runs | button | changes what is shown |
| Layout | tab | is the one shown |
| Devices | tab | changes what is shown |
| Kiosks | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Drawing | choice | is the one shown |
| JSON | choice | changes what is shown |
| Add drawing | button | opens a window |
| Add drawing › Title | field | can be filled in |
| Add drawing › Area | select | opens its options: Utilities; Process |
| Add drawing › Cancel | button | works, and closes |
| Open draft | button | goes to `/plants/koyo-1/layout/koyo-1-sachet-line` |
| Edit layout | button | goes to `/plants/koyo-1/layout/koyo-1-utilities` |

### Frappe Factory: Plant: its devices

`/plants/koyo-1/details`, board `PlantRecordDevices`

| Control | Kind | What it does |
| --- | --- | --- |
| More | button | opens a menu |
| More › Plant settings | menu item | opens a window |
| More › Plant settings › Plant page | tab | is the one shown |
| More › Plant settings › Units | tab | changes what is shown |
| More › Plant settings › Reading units | tab | changes what is shown |
| More › Plant settings › Positions | tab | changes what is shown |
| More › Plant settings › Checks and records | tab | changes what is shown |
| More › Plant settings › People | tab | changes what is shown |
| More › Plant settings › Shifts | tab | changes what is shown |
| More › Plant settings › Downtime reasons | tab | changes what is shown |
| More › Plant settings › Alarm definitions | tab | changes what is shown |
| More › Plant settings › Notifications | tab | changes what is shown |
| More › Plant settings › WhatsApp | tab | changes what is shown |
| More › Plant settings › Connector | tab | changes what is shown |
| More › Plant settings › Data retention | tab | changes what is shown |
| More › Plant settings › Pinned tags, Show | switch | changes what is shown |
| More › Plant settings › Layout, Show | switch | changes what is shown |
| More › Plant settings › This shift, Show | switch | changes what is shown |
| More › Plant settings › Active alarms, Show | switch | changes what is shown |
| More › Plant settings › Power, Show | switch | changes what is shown |
| More › Plant settings › Time left, Show | switch | changes what is shown |
| More › Plant settings › Work orders, Show | switch | changes what is shown |
| More › Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| More › Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › AT-401 Lead, options | button | opens a menu |
| More › Plant settings › AT-401 Lead, options › Move up | menu item | opens a window |
| More › Plant settings › AT-401 Lead, options › Move down | menu item | works, and closes |
| More › Plant settings › AT-401 Lead, options › Remove | menu item | says “Removed” |
| More › Plant settings › AT-301 pH, options | button | opens a menu |
| More › Plant settings › AT-301 pH, options › Move up | menu item | opens a window |
| More › Plant settings › AT-301 pH, options › Move down | menu item | works, and closes |
| More › Plant settings › AT-301 pH, options › Remove | menu item | says “Removed” |
| More › Plant settings › AT-302 Conductivity, options | button | opens a menu |
| More › Plant settings › AT-302 Conductivity, options › Move up | menu item | opens a window |
| More › Plant settings › AT-302 Conductivity, options › Move down | menu item | works, and closes |
| More › Plant settings › AT-302 Conductivity, options › Remove | menu item | says “Removed” |
| More › Plant settings › AT-303 Turbidity, options | button | opens a menu |
| More › Plant settings › AT-303 Turbidity, options › Move up | menu item | opens a window |
| More › Plant settings › AT-303 Turbidity, options › Move down | menu item | works, and closes |
| More › Plant settings › AT-303 Turbidity, options › Remove | menu item | says “Removed” |
| More › Plant settings › UV-301 Intensity, options | button | opens a menu |
| More › Plant settings › UV-301 Intensity, options › Move up | menu item | opens a window |
| More › Plant settings › UV-301 Intensity, options › Move down | menu item | works, and closes |
| More › Plant settings › UV-301 Intensity, options › Remove | menu item | says “Removed” |
| More › Plant settings › FT-201 Permeate, options | button | opens a menu |
| More › Plant settings › FT-201 Permeate, options › Move up | menu item | opens a window |
| More › Plant settings › FT-201 Permeate, options › Move down | menu item | works, and closes |
| More › Plant settings › FT-201 Permeate, options › Remove | menu item | says “Removed” |
| More › Process flow | menu item | goes to `/plants/koyo-1/flow` |
| More › Add a product line | menu item | opens a window |
| More › Add a product line › Name | field | can be filled in |
| More › Add a product line › What it makes | field | can be filled in |
| More › Add a product line › Sachet line, In this line | switch | changes what is shown |
| More › Add a product line › Packing table, In this line | switch | changes what is shown |
| More › Add a product line › Spare bay, In this line | switch | changes what is shown |
| More › Add a product line › Cancel | button | works, and closes |
| More › Duplicate | menu item | opens a window |
| More › Duplicate › Plant name | field | can be filled in |
| More › Duplicate › Code | field | can be filled in |
| More › Duplicate › Industry | select | opens its options: Sachet and bottled water; Edible oil; Rice milling; Poultry farm; Bakery; Other |
| More › Duplicate › Plant head | select | opens its options: Ngozi E.; Ifeoma D.; Zainab U.; Kunle A. |
| More › Duplicate › Address | field | can be filled in |
| More › Duplicate › Time zone | select | opens its options: Africa/Lagos; Africa/Accra |
| More › Duplicate › Company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| More › Duplicate › Plant floor | field | can be filled in |
| More › Duplicate › Source warehouse | field | can be filled in |
| More › Duplicate › Work in progress warehouse | field | can be filled in |
| More › Duplicate › Finished goods warehouse | field | can be filled in |
| More › Duplicate › Scrap warehouse | field | can be filled in |
| More › Duplicate › Cancel | button | works, and closes |
| More › Deactivate | menu item | says “Plant deactivated. Its history is kept” |
| Edit | button | opens a window |
| Edit › Plant name | field | can be filled in |
| Edit › Code | field | can be filled in |
| Edit › Industry | select | opens its options: Sachet and bottled water; Edible oil; Rice milling; Poultry farm; Bakery; Other |
| Edit › Plant head | select | opens its options: Ngozi E.; Ifeoma D.; Zainab U.; Kunle A. |
| Edit › Address | field | can be filled in |
| Edit › Time zone | select | opens its options: Africa/Lagos; Africa/Accra |
| Edit › Company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Edit › Plant floor | select | opens its options: Koyo 1; Main floor |
| Edit › Source warehouse | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Edit › Work in progress warehouse | select | opens its options: Koyo 1 WIP - KI; Koyo 1 Stores - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Edit › Finished goods warehouse | select | opens its options: Koyo 1 Finished Goods - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Scrap - KI |
| Edit › Scrap warehouse | select | opens its options: Koyo 1 Scrap - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI |
| Edit › Cancel | button | works, and closes |
| Edit › Save | button | says “Plant saved” |
| Open live page | link | goes to `/plants/koyo-1` |
| Details | button | changes what is shown |
| In ERPNext | button | changes what is shown |
| Layout | button | changes what is shown |
| Live page | button | changes what is shown |
| Where it runs | button | changes what is shown |
| Layout | tab | is the one shown |
| Devices | tab | changes what is shown |
| Kiosks | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Open as a list | link | goes to `/plants/koyo-1/devices/view` |
| Add device | button | opens a window |
| Add device › Asset | select | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Air compressorACC-ASS-2025-00050, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Add device › Code | field | can be filled in |
| Add device › Part of | select | opens its options: Nothing; BH-1; T1; P-101 |
| Add device › Icon | select | opens its options: AnalyserGeneral; BaggerGeneral; Belt conveyorGeneral; Borehole pumpWater and beverage |
| Add device › Edge device | select | opens its options: Nothing, it has no signal; F11Filler 11; LT-902Second diesel tank level; AC-1Air compressor |
| Add device › Show popup (one of 3) | button | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Air compressorACC-ASS-2025-00050, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Add device › Cancel | button | works, and closes |
| Filler 11F11F114Not linked | row | goes to `/plants/koyo-1/devices/F11` |
| LTSecond diesel tank levelLT-902LT-9021Not linke | row | goes to `/plants/koyo-1/devices/LT-902` |
| Air compressorAC-1AC-12Not linked | row | goes to `/plants/koyo-1/devices/AC-1` |
| Borehole pumpBH-1Borehole - Koyo 1BH-11Reporting | row | goes to `/plants/koyo-1/devices/BH-1` |
| Raw water tankT1Treatment room - Koyo 1T11Report | row | goes to `/plants/koyo-1/devices/T1` |
| Raw water pumpP-101Treatment room - Koyo 1P-1011 | row | goes to `/plants/koyo-1/devices/P-101` |
| Media filterMMF-101Treatment room - Koyo 1MMF-10 | row | goes to `/plants/koyo-1/devices/MMF-101` |
| Carbon filterCF-102Treatment room - Koyo 1CF-102 | row | goes to `/plants/koyo-1/devices/CF-102` |
| Antiscalant dosing pumpDS-1Treatment room - Koyo | row | goes to `/plants/koyo-1/devices/DS-1` |
| Cartridge filter, 5 µmCF-201Treatment room - Koy | row | goes to `/plants/koyo-1/devices/CF-201` |
| High pressure pumpP-201Treatment room - Koyo 1P- | row | goes to `/plants/koyo-1/devices/P-201` |
| Reverse osmosisRO-1Treatment room - Koyo 1RO-12R | row | goes to `/plants/koyo-1/devices/RO-1` |
| Reject drainRJ-1Treatment room - Koyo 10Not read | row | goes to `/plants/koyo-1/devices/RJ-1` |
| Permeate tankT2Treatment room - Koyo 1T21Reporti | row | goes to `/plants/koyo-1/devices/T2` |
| Transfer pumpP-301Treatment room - Koyo 1P-3011R | row | goes to `/plants/koyo-1/devices/P-301` |
| Mineral A dosing pumpDP-ATreatment room - Koyo 1 | row | goes to `/plants/koyo-1/devices/DP-A` |
| Mineral B dosing pumpDP-BTreatment room - Koyo 1 | row | goes to `/plants/koyo-1/devices/DP-B` |
| Mineral C dosing pumpDP-CTreatment room - Koyo 1 | row | goes to `/plants/koyo-1/devices/DP-C` |
| Cartridge filter, 1 µmCF-301Treatment room - Koy | row | goes to `/plants/koyo-1/devices/CF-301` |
| UV unitUV-301Treatment room - Koyo 1UV-3012Repor | row | goes to `/plants/koyo-1/devices/UV-301` |
| ALead analyserAT-401Treatment room - Koyo 1AT-40 | row | goes to `/plants/koyo-1/devices/AT-401` |
| Diverter valveXV-301Treatment room - Koyo 1XV-30 | row | goes to `/plants/koyo-1/devices/XV-301` |
| Verification tankT4Treatment room - Koyo 1T41Rep | row | goes to `/plants/koyo-1/devices/T4` |
| Fill pumpP-401Treatment room - Koyo 1P-4012Repor | row | goes to `/plants/koyo-1/devices/P-401` |
| Drain valve of T4XV-402Treatment room - Koyo 1XV | row | goes to `/plants/koyo-1/devices/XV-402` |
| Quarantine tankT5Treatment room - Koyo 1T51Repor | row | goes to `/plants/koyo-1/devices/T5` |
| Recycle pumpP-501Treatment room - Koyo 1P-5011Re | row | goes to `/plants/koyo-1/devices/P-501` |
| Resin columnIX-501Treatment room - Koyo 1IX-5011 | row | goes to `/plants/koyo-1/devices/IX-501` |
| Filler 1F1Filling hall - Koyo 1F14Reporting | row | goes to `/plants/koyo-1/devices/F1` |
| Filler 2F2Filling hall - Koyo 1F24Reporting | row | goes to `/plants/koyo-1/devices/F2` |
| Filler 3F3Filling hall - Koyo 1F34Reporting | row | goes to `/plants/koyo-1/devices/F3` |
| Filler 4F4Filling hall - Koyo 1F44Reporting | row | goes to `/plants/koyo-1/devices/F4` |
| Filler 5F5Filling hall - Koyo 1F54Reporting | row | goes to `/plants/koyo-1/devices/F5` |
| Filler 6F6Filling hall - Koyo 1F64Reporting | row | goes to `/plants/koyo-1/devices/F6` |
| Filler 7F7Filling hall - Koyo 1F74Reporting | row | goes to `/plants/koyo-1/devices/F7` |
| Filler 8F8Filling hall - Koyo 1F84Reporting | row | goes to `/plants/koyo-1/devices/F8` |
| Filler 9F9Filling hall - Koyo 1F94Reporting | row | goes to `/plants/koyo-1/devices/F9` |
| Filler 10F10Filling hall - Koyo 1F104Reporting | row | goes to `/plants/koyo-1/devices/F10` |
| Grid incomerGRIDPower room - Koyo 1GRID1Reportin | row | goes to `/plants/koyo-1/devices/GRID` |
| kWhGrid energy meterEM-1Power room - Koyo 1EM-12 | row | goes to `/plants/koyo-1/devices/EM-1` |
| Changeover switchATS-1Power room - Koyo 1ATS-11R | row | goes to `/plants/koyo-1/devices/ATS-1` |
| Diesel day tankDT-1Power room - Koyo 1DT-11Repor | row | goes to `/plants/koyo-1/devices/DT-1` |
| GeneratorGEN-1Power room - Koyo 1GEN-12Reporting | row | goes to `/plants/koyo-1/devices/GEN-1` |
| Board, RO and pumpsDB-ROPower room - Koyo 10Not  | row | goes to `/plants/koyo-1/devices/DB-RO` |
| Board, fillersDB-FILLPower room - Koyo 10Not rea | row | goes to `/plants/koyo-1/devices/DB-FILL` |
| Board, lights and officeDB-AUXPower room - Koyo  | row | goes to `/plants/koyo-1/devices/DB-AUX` |
| ApH analyserAT-301Treatment room - Koyo 1AT-3011 | row | goes to `/plants/koyo-1/devices/AT-301` |
| AConductivity analyserAT-302Treatment room - Koy | row | goes to `/plants/koyo-1/devices/AT-302` |
| ATurbidity analyserAT-303Treatment room - Koyo 1 | row | goes to `/plants/koyo-1/devices/AT-303` |
| ASecond lead analyserAT-402Treatment room - Koyo | row | goes to `/plants/koyo-1/devices/AT-402` |
| Filler panel and key switchLCP-1Filling hall - K | row | goes to `/plants/koyo-1/devices/LCP-1` |

### Frappe Factory: Plant: its kiosks

`/plants/koyo-1/details`, board `PlantRecordKiosks`

| Control | Kind | What it does |
| --- | --- | --- |
| More | button | opens a menu |
| More › Plant settings | menu item | opens a window |
| More › Plant settings › Plant page | tab | is the one shown |
| More › Plant settings › Units | tab | changes what is shown |
| More › Plant settings › Reading units | tab | changes what is shown |
| More › Plant settings › Positions | tab | changes what is shown |
| More › Plant settings › Checks and records | tab | changes what is shown |
| More › Plant settings › People | tab | changes what is shown |
| More › Plant settings › Shifts | tab | changes what is shown |
| More › Plant settings › Downtime reasons | tab | changes what is shown |
| More › Plant settings › Alarm definitions | tab | changes what is shown |
| More › Plant settings › Notifications | tab | changes what is shown |
| More › Plant settings › WhatsApp | tab | changes what is shown |
| More › Plant settings › Connector | tab | changes what is shown |
| More › Plant settings › Data retention | tab | changes what is shown |
| More › Plant settings › Pinned tags, Show | switch | changes what is shown |
| More › Plant settings › Layout, Show | switch | changes what is shown |
| More › Plant settings › This shift, Show | switch | changes what is shown |
| More › Plant settings › Active alarms, Show | switch | changes what is shown |
| More › Plant settings › Power, Show | switch | changes what is shown |
| More › Plant settings › Time left, Show | switch | changes what is shown |
| More › Plant settings › Work orders, Show | switch | changes what is shown |
| More › Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| More › Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › AT-401 Lead, options | button | opens a menu |
| More › Plant settings › AT-401 Lead, options › Move up | menu item | opens a window |
| More › Plant settings › AT-401 Lead, options › Move down | menu item | works, and closes |
| More › Plant settings › AT-401 Lead, options › Remove | menu item | says “Removed” |
| More › Plant settings › AT-301 pH, options | button | opens a menu |
| More › Plant settings › AT-301 pH, options › Move up | menu item | opens a window |
| More › Plant settings › AT-301 pH, options › Move down | menu item | works, and closes |
| More › Plant settings › AT-301 pH, options › Remove | menu item | says “Removed” |
| More › Plant settings › AT-302 Conductivity, options | button | opens a menu |
| More › Plant settings › AT-302 Conductivity, options › Move up | menu item | opens a window |
| More › Plant settings › AT-302 Conductivity, options › Move down | menu item | works, and closes |
| More › Plant settings › AT-302 Conductivity, options › Remove | menu item | says “Removed” |
| More › Plant settings › AT-303 Turbidity, options | button | opens a menu |
| More › Plant settings › AT-303 Turbidity, options › Move up | menu item | opens a window |
| More › Plant settings › AT-303 Turbidity, options › Move down | menu item | works, and closes |
| More › Plant settings › AT-303 Turbidity, options › Remove | menu item | says “Removed” |
| More › Plant settings › UV-301 Intensity, options | button | opens a menu |
| More › Plant settings › UV-301 Intensity, options › Move up | menu item | opens a window |
| More › Plant settings › UV-301 Intensity, options › Move down | menu item | works, and closes |
| More › Plant settings › UV-301 Intensity, options › Remove | menu item | says “Removed” |
| More › Plant settings › FT-201 Permeate, options | button | opens a menu |
| More › Plant settings › FT-201 Permeate, options › Move up | menu item | opens a window |
| More › Plant settings › FT-201 Permeate, options › Move down | menu item | works, and closes |
| More › Plant settings › FT-201 Permeate, options › Remove | menu item | says “Removed” |
| More › Process flow | menu item | goes to `/plants/koyo-1/flow` |
| More › Add a product line | menu item | opens a window |
| More › Add a product line › Name | field | can be filled in |
| More › Add a product line › What it makes | field | can be filled in |
| More › Add a product line › Sachet line, In this line | switch | changes what is shown |
| More › Add a product line › Packing table, In this line | switch | changes what is shown |
| More › Add a product line › Spare bay, In this line | switch | changes what is shown |
| More › Add a product line › Cancel | button | works, and closes |
| More › Duplicate | menu item | opens a window |
| More › Duplicate › Plant name | field | can be filled in |
| More › Duplicate › Code | field | can be filled in |
| More › Duplicate › Industry | select | opens its options: Sachet and bottled water; Edible oil; Rice milling; Poultry farm; Bakery; Other |
| More › Duplicate › Plant head | select | opens its options: Ngozi E.; Ifeoma D.; Zainab U.; Kunle A. |
| More › Duplicate › Address | field | can be filled in |
| More › Duplicate › Time zone | select | opens its options: Africa/Lagos; Africa/Accra |
| More › Duplicate › Company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| More › Duplicate › Plant floor | field | can be filled in |
| More › Duplicate › Source warehouse | field | can be filled in |
| More › Duplicate › Work in progress warehouse | field | can be filled in |
| More › Duplicate › Finished goods warehouse | field | can be filled in |
| More › Duplicate › Scrap warehouse | field | can be filled in |
| More › Duplicate › Cancel | button | works, and closes |
| More › Deactivate | menu item | says “Plant deactivated. Its history is kept” |
| Edit | button | opens a window |
| Edit › Plant name | field | can be filled in |
| Edit › Code | field | can be filled in |
| Edit › Industry | select | opens its options: Sachet and bottled water; Edible oil; Rice milling; Poultry farm; Bakery; Other |
| Edit › Plant head | select | opens its options: Ngozi E.; Ifeoma D.; Zainab U.; Kunle A. |
| Edit › Address | field | can be filled in |
| Edit › Time zone | select | opens its options: Africa/Lagos; Africa/Accra |
| Edit › Company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Edit › Plant floor | select | opens its options: Koyo 1; Main floor |
| Edit › Source warehouse | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Edit › Work in progress warehouse | select | opens its options: Koyo 1 WIP - KI; Koyo 1 Stores - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Edit › Finished goods warehouse | select | opens its options: Koyo 1 Finished Goods - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Scrap - KI |
| Edit › Scrap warehouse | select | opens its options: Koyo 1 Scrap - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI |
| Edit › Cancel | button | works, and closes |
| Edit › Save | button | says “Plant saved” |
| Open live page | link | goes to `/plants/koyo-1` |
| Details | button | changes what is shown |
| In ERPNext | button | changes what is shown |
| Layout | button | changes what is shown |
| Live page | button | changes what is shown |
| Where it runs | button | changes what is shown |
| Layout | tab | is the one shown |
| Devices | tab | changes what is shown |
| Kiosks | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Filling hall T-02Filling operator, Quality engin | row | goes to `/plants/koyo-1/kiosks/koyo-1-t02` |
| Filling hall T-03Filling operator, Quality engin | row | goes to `/plants/koyo-1/kiosks/koyo-1-t03` |
| Maintenance T-05Plant engineer26 devicesOnline | row | goes to `/plants/koyo-1/kiosks/koyo-1-t05` |
| Quality lab T-06Quality engineer6 devicesOnline | row | goes to `/plants/koyo-1/kiosks/koyo-1-t06` |

## Product lines: one plant with one, one with two

### Frappe Factory: Oil mill: its two product lines

`/plants/oil-mill/details`, board `LinesPlant`

| Control | Kind | What it does |
| --- | --- | --- |
| Oil mill | button | is the one shown |
| More | button | opens a menu |
| More › Plant settings | menu item | opens a window |
| More › Plant settings › Plant page | tab | is the one shown |
| More › Plant settings › Units | tab | changes what is shown |
| More › Plant settings › Reading units | tab | changes what is shown |
| More › Plant settings › Positions | tab | changes what is shown |
| More › Plant settings › Checks and records | tab | changes what is shown |
| More › Plant settings › People | tab | changes what is shown |
| More › Plant settings › Shifts | tab | changes what is shown |
| More › Plant settings › Downtime reasons | tab | changes what is shown |
| More › Plant settings › Alarm definitions | tab | changes what is shown |
| More › Plant settings › Notifications | tab | changes what is shown |
| More › Plant settings › WhatsApp | tab | changes what is shown |
| More › Plant settings › Connector | tab | changes what is shown |
| More › Plant settings › Data retention | tab | changes what is shown |
| More › Plant settings › Pinned tags, Show | switch | changes what is shown |
| More › Plant settings › Layout, Show | switch | changes what is shown |
| More › Plant settings › This shift, Show | switch | changes what is shown |
| More › Plant settings › Active alarms, Show | switch | changes what is shown |
| More › Plant settings › Power, Show | switch | changes what is shown |
| More › Plant settings › Time left, Show | switch | changes what is shown |
| More › Plant settings › Work orders, Show | switch | changes what is shown |
| More › Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| More › Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Seed feed, options | button | opens a menu |
| More › Plant settings › Seed feed, options › Move up | menu item | opens a window |
| More › Plant settings › Seed feed, options › Move down | menu item | works, and closes |
| More › Plant settings › Seed feed, options › Remove | menu item | says “Removed” |
| More › Plant settings › Oil yield, options | button | opens a menu |
| More › Plant settings › Oil yield, options › Move up | menu item | opens a window |
| More › Plant settings › Oil yield, options › Move down | menu item | works, and closes |
| More › Plant settings › Oil yield, options › Remove | menu item | says “Removed” |
| More › Plant settings › Cooker, options | button | opens a menu |
| More › Plant settings › Cooker, options › Move up | menu item | opens a window |
| More › Plant settings › Cooker, options › Move down | menu item | works, and closes |
| More › Plant settings › Cooker, options › Remove | menu item | says “Removed” |
| More › Plant settings › Deodorizer, options | button | opens a menu |
| More › Plant settings › Deodorizer, options › Move up | menu item | opens a window |
| More › Plant settings › Deodorizer, options › Move down | menu item | works, and closes |
| More › Plant settings › Deodorizer, options › Remove | menu item | says “Removed” |
| More › Plant settings › Refined FFA, options | button | opens a menu |
| More › Plant settings › Refined FFA, options › Move up | menu item | opens a window |
| More › Plant settings › Refined FFA, options › Move down | menu item | works, and closes |
| More › Plant settings › Refined FFA, options › Remove | menu item | says “Removed” |
| More › Plant settings › Refined oil tank, options | button | opens a menu |
| More › Plant settings › Refined oil tank, options › Move up | menu item | opens a window |
| More › Plant settings › Refined oil tank, options › Move down | menu item | works, and closes |
| More › Plant settings › Refined oil tank, options › Remove | menu item | says “Removed” |
| More › Process flow | menu item | goes to `/plants/oil-mill/flow` |
| More › Add a product line | menu item | opens a window |
| More › Add a product line › Name | field | can be filled in |
| More › Add a product line › What it makes | field | can be filled in |
| More › Add a product line › Press hall, In this line | switch | changes what is shown |
| More › Add a product line › Refinery, In this line | switch | changes what is shown |
| More › Add a product line › Bottling line, In this line | switch | changes what is shown |
| More › Add a product line › Spare bay, In this line | switch | changes what is shown |
| More › Add a product line › Cancel | button | works, and closes |
| More › Duplicate | menu item | opens a window |
| More › Duplicate › Plant name | field | can be filled in |
| More › Duplicate › Code | field | can be filled in |
| More › Duplicate › Industry | select | opens its options: Edible oil; Sachet and bottled water; Rice milling; Poultry farm; Bakery; Other |
| More › Duplicate › Plant head | select | opens its options: Zainab U.; Ngozi E.; Ifeoma D.; Kunle A. |
| More › Duplicate › Address | field | can be filled in |
| More › Duplicate › Time zone | select | opens its options: Africa/Lagos; Africa/Accra |
| More › Duplicate › Company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| More › Duplicate › Plant floor | field | can be filled in |
| More › Duplicate › Source warehouse | field | can be filled in |
| More › Duplicate › Work in progress warehouse | field | can be filled in |
| More › Duplicate › Finished goods warehouse | field | can be filled in |
| More › Duplicate › Scrap warehouse | field | can be filled in |
| More › Duplicate › Cancel | button | works, and closes |
| More › Deactivate | menu item | says “Plant deactivated. Its history is kept” |
| Edit (one of 3) | button | opens a window |
| Edit › Plant name | field | can be filled in |
| Edit › Code | field | can be filled in |
| Edit › Industry | select | opens its options: Edible oil; Sachet and bottled water; Rice milling; Poultry farm; Bakery; Other |
| Edit › Plant head | select | opens its options: Zainab U.; Ngozi E.; Ifeoma D.; Kunle A. |
| Edit › Address | field | can be filled in |
| Edit › Time zone | select | opens its options: Africa/Lagos; Africa/Accra |
| Edit › Company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Edit › Plant floor | select | opens its options: Oil mill; Main floor |
| Edit › Source warehouse | select | opens its options: Oil mill Stores - KI; Oil mill WIP - KI; Oil mill Finished Goods - KI; Oil mill Scrap - KI |
| Edit › Work in progress warehouse | select | opens its options: Oil mill WIP - KI; Oil mill Stores - KI; Oil mill Finished Goods - KI; Oil mill Scrap - KI |
| Edit › Finished goods warehouse | select | opens its options: Oil mill Finished Goods - KI; Oil mill Stores - KI; Oil mill WIP - KI; Oil mill Scrap - KI |
| Edit › Scrap warehouse | select | opens its options: Oil mill Scrap - KI; Oil mill Stores - KI; Oil mill WIP - KI; Oil mill Finished Goods - KI |
| Edit › Cancel | button | works, and closes |
| Edit › Save | button | says “Plant saved” |
| Open live page | link | goes to `/plants/oil-mill` |
| Details | button | changes what is shown |
| In ERPNext | button | changes what is shown |
| Layout | button | changes what is shown |
| Live page | button | changes what is shown |
| Where it runs | button | changes what is shown |
| Layout | tab | is the one shown |
| Devices | tab | changes what is shown |
| Kiosks | tab | changes what is shown |
| Product lines | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Add a product line | button | opens a window |
| Add a product line › Name | field | can be filled in |
| Add a product line › What it makes | field | can be filled in |
| Add a product line › Press hall, In this line | switch | changes what is shown |
| Add a product line › Refinery, In this line | switch | changes what is shown |
| Add a product line › Bottling line, In this line | switch | changes what is shown |
| Add a product line › Spare bay, In this line | switch | changes what is shown |
| Add a product line › Cancel | button | works, and closes |

### Frappe Factory: Oil mill live, the bottling line

`/plants/oil-mill`, board `LinesLive`

| Control | Kind | What it does |
| --- | --- | --- |
| Account menu | button | opens a menu |
| Account menu › Apps | menu item | opens a menu |
| Account menu › Apps › Desk | menu item | says “Desk opens in the app, not in this preview” |
| Account menu › Settings | menu item | opens a window |
| Account menu › Settings › General | tab | is the one shown |
| Account menu › Settings › Users | tab | changes what is shown |
| Account menu › Settings › Roles and levels | tab | changes what is shown |
| Account menu › Settings › Process templates | tab | changes what is shown |
| Account menu › Settings › Hold templates | tab | changes what is shown |
| Account menu › Settings › ERPNext | tab | changes what is shown |
| Account menu › Settings › API and webhooks | tab | changes what is shown |
| Account menu › Settings › WhatsApp | tab | changes what is shown |
| Account menu › Settings › ThingsBoard | tab | changes what is shown |
| Account menu › Settings › Company name | field | can be filled in |
| Account menu › Settings › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Account menu › Settings › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| Account menu › Settings › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| Account menu › Settings › Shift handover is required | switch | says “Saved” |
| Account menu › Settings › Show the machine unit next to packs | switch | says “Saved” |
| Account menu › Settings › Keep summaries | select | opens its options: 5 years; 2 years; 10 years |
| Account menu › Dark theme | menu item | works, and closes |
| Account menu › Log out | menu item | goes to `/login` |
| Account menu › Sign in as | menu item | opens a menu |
| Account menu › Sign in as › Production Manager | menu item | goes to `/dashboard` |
| Account menu › Sign in as › Production Manager, water plants only | menu item | goes to `/dashboard` |
| All plants | link | goes to `/plants/view` |
| Plant | select | opens its options: Koyo 1; Plant B; Plant D |
| Live page | link | goes to `/plants/oil-mill` |
| Plant details (one of 2) | link | goes to `/plants/oil-mill/details` |
| Kiosks | link | goes to `/plants/oil-mill/kiosks/view` |
| Alarms | link | goes to `/plants/oil-mill/alarms/view` |
| Interlock trips | link | goes to `/plants/oil-mill/trips/view` |
| Quality holds | link | goes to `/plants/oil-mill/holds/view` |
| Resources | link | goes to `/plants/oil-mill/resources` |
| Trends | link | goes to `/plants/oil-mill/trends` |
| Shift handover | link | goes to `/plants/oil-mill/handover` |
| Production | link | goes to `/plants/oil-mill/production/view` |
| Work orders | link | goes to `/plants/oil-mill/work-orders/view` |
| Job cards | link | goes to `/plants/oil-mill/job-cards/view` |
| Downtime | link | goes to `/plants/oil-mill/downtime/view` |
| Maintenance | link | goes to `/plants/oil-mill/maintenance/view` |
| Devices | link | goes to `/plants/oil-mill/devices/view` |
| Tags | link | goes to `/plants/oil-mill/tags/view` |
| Interlocks | link | goes to `/plants/oil-mill/interlocks/view` |
| Process flow | link | goes to `/plants/oil-mill/flow` |
| Symbol library | link | goes to `/plants/oil-mill/symbols/view` |
| Plant settings | link | opens a window |
| Plant settings › Plant page | tab | is the one shown |
| Plant settings › Units | tab | changes what is shown |
| Plant settings › Reading units | tab | changes what is shown |
| Plant settings › Positions | tab | changes what is shown |
| Plant settings › Checks and records | tab | changes what is shown |
| Plant settings › People | tab | changes what is shown |
| Plant settings › Shifts | tab | changes what is shown |
| Plant settings › Downtime reasons | tab | changes what is shown |
| Plant settings › Alarm definitions | tab | changes what is shown |
| Plant settings › Notifications | tab | changes what is shown |
| Plant settings › WhatsApp | tab | changes what is shown |
| Plant settings › Connector | tab | changes what is shown |
| Plant settings › Data retention | tab | changes what is shown |
| Plant settings › Pinned tags, Show | switch | changes what is shown |
| Plant settings › Layout, Show | switch | changes what is shown |
| Plant settings › This shift, Show | switch | changes what is shown |
| Plant settings › Active alarms, Show | switch | changes what is shown |
| Plant settings › Power, Show | switch | changes what is shown |
| Plant settings › Time left, Show | switch | changes what is shown |
| Plant settings › Work orders, Show | switch | changes what is shown |
| Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| Plant settings › Seed feed, options | button | opens a menu |
| Plant settings › Seed feed, options › Move up | menu item | opens a window |
| Plant settings › Seed feed, options › Move down | menu item | works, and closes |
| Plant settings › Seed feed, options › Remove | menu item | says “Removed” |
| Plant settings › Oil yield, options | button | opens a menu |
| Plant settings › Oil yield, options › Move up | menu item | opens a window |
| Plant settings › Oil yield, options › Move down | menu item | works, and closes |
| Plant settings › Oil yield, options › Remove | menu item | says “Removed” |
| Plant settings › Cooker, options | button | opens a menu |
| Plant settings › Cooker, options › Move up | menu item | opens a window |
| Plant settings › Cooker, options › Move down | menu item | works, and closes |
| Plant settings › Cooker, options › Remove | menu item | says “Removed” |
| Plant settings › Deodorizer, options | button | opens a menu |
| Plant settings › Deodorizer, options › Move up | menu item | opens a window |
| Plant settings › Deodorizer, options › Move down | menu item | works, and closes |
| Plant settings › Deodorizer, options › Remove | menu item | says “Removed” |
| Plant settings › Refined FFA, options | button | opens a menu |
| Plant settings › Refined FFA, options › Move up | menu item | opens a window |
| Plant settings › Refined FFA, options › Move down | menu item | works, and closes |
| Plant settings › Refined FFA, options › Remove | menu item | says “Removed” |
| Plant settings › Refined oil tank, options | button | opens a menu |
| Plant settings › Refined oil tank, options › Move up | menu item | opens a window |
| Plant settings › Refined oil tank, options › Move down | menu item | works, and closes |
| Plant settings › Refined oil tank, options › Remove | menu item | says “Removed” |
| Collapse | button | changes what is shown |
| Plants | link | goes to `/plants/view` |
| Oil mill | link | goes to `/plants/oil-mill` |
| Edit layout | link | goes to `/plants/oil-mill/layout/oil-mill-bottling` |
| Refined oil | choice | goes to `/plants/oil-mill?line=refined` |
| Bottled oil | choice | is the one shown |
| Edit | button | opens a window |
| Edit › Search tags | search | can be filled in |
| Edit › Move Bottles this shift down | button | changes what is shown |
| Edit › Unpin Bottles this shift | button | changes what is shown |
| Edit › Move Bottles up | button | changes what is shown |
| Edit › Move Bottles down | button | changes what is shown |
| Edit › Unpin Bottles | button | changes what is shown |
| Edit › Move Refined oil tank up | button | changes what is shown |
| Edit › Unpin Refined oil tank | button | changes what is shown |
| Edit › Save | button | says “Pinned tags saved” |
| View trends | link | goes to `/plants/oil-mill/trends` |
| View runs | link | goes to `/plants/oil-mill/production/view` |
| View all | link | goes to `/plants/oil-mill/alarms/view` |

## Kiosks: the list and the record

### Frappe Factory: Kiosks / List, every plant

`/kiosks`, board `CoKiosks`

| Control | Kind | What it does |
| --- | --- | --- |
| Kiosks | link | is the one shown |
| New kiosk | button | opens a window |
| New kiosk › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| New kiosk › Name | field | can be filled in |
| New kiosk › Place | field | can be filled in |
| New kiosk › Tablet | field | can be filled in |
| New kiosk › Position | select | opens its options: Filling operator; Quality engineer; Plant engineer; Shift supervisor |
| New kiosk › Screen | select | opens its options: Copy of Filling hall T-02; Copy of Filling hall T-03; Copy of Maintenance T-05; Copy of Quality lab T-06; Empty |
| New kiosk › Runs on | select | opens its options: OpsKiosk; Cloud site |
| New kiosk › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line |
| Kiosk | field | can be filled in |
| Positions | field | can be filled in |
| Status | select | opens its options: Any status; Online; Offline; Not registered |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Sort | button | opens a window |
| Sort › Sort by (one of 2) | select | opens its options: Kiosk |
| Sort › Sort by › Kiosk › Sort by (one of 2) | select | opens its options |
| Sort › Sort by › Kiosk › Ascending (one of 2) | button | changes what is shown |
| Sort › Sort by › Kiosk › Remove sort (one of 2) | button | changes what is shown |
| Sort › Sort by › Kiosk › Add sort | button | changes what is shown |
| Sort › Sort by › Kiosk › Clear sort | button | changes what is shown |
| Sort › Sort by › Status | option | gone after another change |
| Sort › Sort by › Plant | option | gone after another change |
| Sort › Sort by › Line | option | gone after another change |
| Sort › Ascending (one of 2) | button | changes what is shown |
| Sort › Remove sort (one of 2) | button | changes what is shown |
| Sort › Add sort | button | changes what is shown |
| Sort › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Status | tick box | changes what is shown |
| Columns › Plant | tick box | changes what is shown |
| Columns › Line | tick box | changes what is shown |
| Columns › Positions | tick box | changes what is shown |
| Columns › Manages | tick box | changes what is shown |
| Columns › People | tick box | changes what is shown |
| Columns › Place | tick box | changes what is shown |
| Columns › Runs on | tick box | changes what is shown |
| Columns › Last seen | tick box | changes what is shown |
| Columns › Tablet | tick box | changes what is shown |
| Columns › Blocks | tick box | changes what is shown |
| Columns › Version | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “kiosks.csv: the rows shown. The file downloads in the app.” |
| no name (one of 10) | tick box | changes what is shown |
| Kiosk | button | changes what is shown |
| Status | button | changes what is shown |
| Plant | button | changes what is shown |
| Positions | button | changes what is shown |
| Manages | button | changes what is shown |
| People | button | changes what is shown |
| Place | button | changes what is shown |
| Runs on | button | changes what is shown |
| Last seen | button | changes what is shown |
| Filling hall T-02OnlineKoyo 1Filling operator, Q | link | goes to `/plants/koyo-1/kiosks/koyo-1-t02` |
| Filling hall T-03OnlineKoyo 1Filling operator, Q | link | goes to `/plants/koyo-1/kiosks/koyo-1-t03` |
| Maintenance T-05OnlineKoyo 1Plant engineer26 dev | link | goes to `/plants/koyo-1/kiosks/koyo-1-t05` |
| Quality lab T-06OnlineKoyo 1Quality engineer6 de | link | goes to `/plants/koyo-1/kiosks/koyo-1-t06` |
| Bottling T-01OnlineOil millBottling operator5 de | link | goes to `/plants/oil-mill/kiosks/oil-mill-t01` |
| Engineers T-03OfflineOil millPlant engineer, Qua | link | goes to `/plants/oil-mill/kiosks/oil-mill-t03` |
| Filler T-01OnlinePlant BFiller operator4 devices | link | goes to `/plants/plant-b/kiosks/plant-b-t01` |
| Flock and egg lab T-02OnlinePoultry farmQuality  | link | goes to `/plants/poultry-farm/kiosks/poultry-farm-t02` |
| Houses T-01OnlinePoultry farmHouse attendant, Qu | link | goes to `/plants/poultry-farm/kiosks/poultry-farm-t01` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: Kiosk: the part of the plant a filling operator manages

`/plants/koyo-1/kiosks/koyo-1-t02`, board `KioskRecord`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 (one of 2) | link | goes to `/plants/koyo-1` |
| Kiosks | link | goes to `/plants/koyo-1/kiosks/view` |
| Filling hall T-02 | button | is the one shown |
| More | button | opens a menu |
| More › Add a person | menu item | opens a window |
| More › Add a person › Person | select | opens its options: Ade O.; Halima S.; Femi A.; Kemi E.; Bola N.; Grace O. |
| More › Add a person › Position | select | opens its options: Filling operator; Quality engineer; Plant engineer; Shift supervisor; Storekeeper |
| More › Add a person › Cancel | button | works, and closes |
| More › Add a person › Add | button | says “Added. They set a PIN the first time they sign in” |
| More › Duplicate | menu item | opens a window |
| More › Duplicate › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| More › Duplicate › Name | field | can be filled in |
| More › Duplicate › Place | field | can be filled in |
| More › Duplicate › Tablet | field | can be filled in |
| More › Duplicate › Runs on | select | opens its options: OpsKiosk; Cloud site |
| More › Duplicate › Frappe login again after | select | opens its options: 30 days; 7 days; Every shift |
| More › Duplicate › Sign out when idle for | select | opens its options: 5 min; 2 min; 10 min; 15 min |
| More › Duplicate › Cancel | button | works, and closes |
| More › Restart the tablet | menu item | says “The tablet restarts when nobody is typing on it” |
| More › Delete | menu item | opens a window |
| More › Delete › Delete | button | goes to `/plants/koyo-1/kiosks/view` |
| Edit | button | opens a window |
| Edit › Name | field | can be filled in |
| Edit › Place | field | can be filled in |
| Edit › Tablet | field | can be filled in |
| Edit › Runs on | select | opens its options: OpsKiosk; Cloud site |
| Edit › Frappe login again after | select | opens its options: 30 days; 7 days; Every shift |
| Edit › Sign out when idle for | select | opens its options: 5 min; 2 min; 10 min; 15 min |
| Edit › Cancel | button | works, and closes |
| Edit › Save | button | says “Kiosk saved” |
| Open the kiosk | link | goes to `/kiosk/koyo-1-t02` |
| Details | button | changes what is shown |
| Sign in | button | changes what is shown |
| Part of the plant | tab | is the one shown |
| Screen | tab | changes what is shown |
| People | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Drawing | choice | is the one shown |
| JSON | choice | changes what is shown |
| Filling operator | choice | is the one shown |
| Quality engineer | choice | changes what is shown |
| Shift supervisor | choice | changes what is shown |
| Change | button | changes what is shown |

## New plant, from a template

### Frappe Factory: New plant: details

`/plants/new`, board `AddPlantDetails`

| Control | Kind | What it does |
| --- | --- | --- |
| New plant | button | is the one shown |
| Finish later | button | goes to `/plants/view` |
| Plant name | field | can be filled in |
| Code | field | can be filled in |
| Address | field | can be filled in |
| Time zone | select | opens its options: Africa/Lagos; Africa/Accra; Africa/Nairobi |
| Plant head | select | opens its options: Sule M.; Ngozi E.; Ifeoma D. |
| Add a line | button | changes what is shown |
| line-1, Name | field | can be filled in |
| line-1, What it makes | field | can be filled in |
| line-1, options | button | opens a menu |
| line-1, options › Remove | menu item | says “Removed” |
| Company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Plant floor | select | opens its options: Abuja rice mill; Koyo 1 |
| Source warehouse | select | opens its options: Abuja Stores - KI; Koyo 1 Stores - KI |
| Work in progress warehouse | select | opens its options: Abuja WIP - KI; Koyo 1 WIP - KI |
| Finished goods warehouse | select | opens its options: Abuja Finished Goods - KI; Koyo 1 Finished Goods - KI |
| Scrap warehouse | select | opens its options: Abuja Scrap - KI; Koyo 1 Scrap - KI |
| Continue | button | goes to `/plants/new?step=industry` |

### Frappe Factory: New plant: what it makes

`/plants/new`, board `AddPlant`

| Control | Kind | What it does |
| --- | --- | --- |
| New plant | button | is the one shown |
| Finish later | button | goes to `/plants/view` |
| Sachet and bottled waterBorehole to RO, UV, qual | choice | changes what is shown |
| Rice millingPaddy intake to drying, husking, whi | choice | changes what is shown |
| Edible oilSeed cleaning, cooking, pressing, refi | choice | changes what is shown |
| Poultry farmFeed mill, layer or broiler houses,  | choice | changes what is shown |
| Set up a new type of factoryA bakery, a paint fa | choice | changes what is shown |
| Back | button | goes to `/plants/new?step=details` |
| Continue | button | goes to `/plants/new?type=blank&step=positions` |

### Frappe Factory: New plant: OpsEdge or ThingsBoard, and where it runs

`/plants/new`, board `AddPlantEdge`

| Control | Kind | What it does |
| --- | --- | --- |
| New plant | button | is the one shown |
| Finish later | button | goes to `/plants/view` |
| OpsEdgeIts own app on a box at the plant. It rea | choice | is the one shown |
| ThingsBoardA ThingsBoard server you already have | choice | changes what is shown |
| On the plant’s own boxRecommended. Screens and k | choice | is the one shown |
| On the plant’s own box, with ERPNextBoth run at  | choice | changes what is shown |
| On the ERPNext siteScreens need the internet. Wi | choice | changes what is shown |
| Back | button | goes to `/plants/new?step=industry` |
| Continue | button | goes to `/plants/new?step=devices` |

### Frappe Factory: New plant: its devices, from ERPNext’s assets

`/plants/new`, board `AddPlantDevices`

| Control | Kind | What it does |
| --- | --- | --- |
| New plant | button | is the one shown |
| Finish later | button | goes to `/plants/view` |
| ACC-ASS-2026-00211, Code | field | can be filled in |
| ACC-ASS-2026-00211, Icon | select | opens its options: Analyser; Bagger; Belt conveyor; Borehole pump |
| ACC-ASS-2026-00211, options | button | opens a menu |
| ACC-ASS-2026-00211, options › Remove | menu item | says “Removed” |
| ACC-ASS-2026-00212, Code | field | can be filled in |
| ACC-ASS-2026-00212, Icon | select | opens its options: Analyser; Bagger; Belt conveyor; Borehole pump |
| ACC-ASS-2026-00212, options | button | opens a menu |
| ACC-ASS-2026-00212, options › Remove | menu item | says “Removed” |
| ACC-ASS-2026-00213, Code | field | can be filled in |
| ACC-ASS-2026-00213, Icon | select | opens its options: Analyser; Bagger; Belt conveyor; Borehole pump |
| ACC-ASS-2026-00213, options | button | opens a menu |
| ACC-ASS-2026-00213, options › Remove | menu item | says “Removed” |
| ACC-ASS-2026-00214, Code | field | can be filled in |
| ACC-ASS-2026-00214, Icon | select | opens its options: Analyser; Bagger; Belt conveyor; Borehole pump |
| ACC-ASS-2026-00214, options | button | opens a menu |
| ACC-ASS-2026-00214, options › Remove | menu item | says “Removed” |
| ACC-ASS-2026-00215, Code | field | can be filled in |
| ACC-ASS-2026-00215, Icon | select | opens its options: Analyser; Bagger; Belt conveyor; Borehole pump |
| ACC-ASS-2026-00215, options | button | opens a menu |
| ACC-ASS-2026-00215, options › Remove | menu item | says “Removed” |
| ACC-ASS-2026-00216, Code | field | can be filled in |
| ACC-ASS-2026-00216, Icon | select | opens its options: Analyser; Bagger; Belt conveyor; Borehole pump |
| ACC-ASS-2026-00216, options | button | opens a menu |
| ACC-ASS-2026-00216, options › Remove | menu item | says “Removed” |
| ACC-ASS-2026-00217, Code | field | can be filled in |
| ACC-ASS-2026-00217, Icon | select | opens its options: Analyser; Bagger; Belt conveyor; Borehole pump |
| ACC-ASS-2026-00217, options | button | opens a menu |
| ACC-ASS-2026-00217, options › Remove | menu item | says “Removed” |
| ACC-ASS-2026-00218, Code | field | can be filled in |
| ACC-ASS-2026-00218, Icon | select | opens its options: Analyser; Bagger; Belt conveyor; Borehole pump |
| ACC-ASS-2026-00218, options | button | opens a menu |
| ACC-ASS-2026-00218, options › Remove | menu item | says “Removed” |
| ACC-ASS-2026-00219, Code | field | can be filled in |
| ACC-ASS-2026-00219, Icon | select | opens its options: Analyser; Bagger; Belt conveyor; Borehole pump |
| ACC-ASS-2026-00219, options | button | opens a menu |
| ACC-ASS-2026-00219, options › Remove | menu item | says “Removed” |
| ACC-ASS-2026-00220, Code | field | can be filled in |
| ACC-ASS-2026-00220, Icon | select | opens its options: Analyser; Bagger; Belt conveyor; Borehole pump |
| ACC-ASS-2026-00220, options | button | opens a menu |
| ACC-ASS-2026-00220, options › Remove | menu item | says “Removed” |
| ACC-ASS-2026-00221, Code | field | can be filled in |
| ACC-ASS-2026-00221, Icon | select | opens its options: Analyser; Bagger; Belt conveyor; Borehole pump |
| ACC-ASS-2026-00221, options | button | opens a menu |
| ACC-ASS-2026-00221, options › Remove | menu item | says “Removed” |
| Back | button | goes to `/plants/new?step=box` |
| Continue | button | goes to `/plants/new?step=layout` |

## Plant page, live, Koyo 1

### Frappe Factory: Koyo 1, stopped by a trip

`/plants/koyo-1`, board `Main`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | is the one shown |
| Plant details | link | goes to `/plants/koyo-1/details` |
| Edit layout | link | goes to `/plants/koyo-1/layout/koyo-1-sachet-line` |
| Open trip | button | goes to `/plants/koyo-1/trips/TRIP-0007` |
| Edit | button | opens a window |
| Edit › Search tags | search | can be filled in |
| Edit › Move AT-401 Lead down | button | changes what is shown |
| Edit › Unpin AT-401 Lead | button | changes what is shown |
| Edit › Move AT-301 pH up | button | changes what is shown |
| Edit › Move AT-301 pH down | button | changes what is shown |
| Edit › Unpin AT-301 pH | button | changes what is shown |
| Edit › Move AT-302 Conductivity up | button | changes what is shown |
| Edit › Move AT-302 Conductivity down | button | changes what is shown |
| Edit › Unpin AT-302 Conductivity | button | changes what is shown |
| Edit › Move AT-303 Turbidity up | button | changes what is shown |
| Edit › Move AT-303 Turbidity down | button | changes what is shown |
| Edit › Unpin AT-303 Turbidity | button | changes what is shown |
| Edit › Move UV-301 Intensity up | button | changes what is shown |
| Edit › Move UV-301 Intensity down | button | changes what is shown |
| Edit › Unpin UV-301 Intensity | button | changes what is shown |
| Edit › Move FT-201 Permeate up | button | changes what is shown |
| Edit › Unpin FT-201 Permeate | button | changes what is shown |
| Edit › Save | button | says “Pinned tags saved” |
| View trends | link | goes to `/plants/koyo-1/trends` |
| View runs | link | goes to `/plants/koyo-1/production/view` |
| View all | link | goes to `/plants/koyo-1/alarms/view` |
| Acknowledge | button | says “T4 failed verification acknowledged” |
| Details | link | goes to `/plants/koyo-1/resources` |

## A plant that uses ThingsBoard: the same pages, another edge tool

### Frappe Factory: Plant B settings: Connector, ThingsBoard

`/plants/plant-b/settings`, board `TbConnector`

| Control | Kind | What it does |
| --- | --- | --- |
| Test now | button | says “Testing” |
| Close | button | works, and closes |
| OpsEdgeIts own app on a box at the plant. It rea | choice | changes what is shown |
| ThingsBoardA ThingsBoard server you already have | choice | changes what is shown |
| Customer there | field | can be filled in |
| Reset | button | opens a window |
| Update open screens every | select | opens its options: 2 s |
| Update open screens every › 2 s › Plant page | tab | changes what is shown |
| Update open screens every › 2 s › Units | tab | changes what is shown |
| Update open screens every › 2 s › Reading units | tab | changes what is shown |
| Update open screens every › 2 s › Positions | tab | changes what is shown |
| Update open screens every › 2 s › Checks and records | tab | changes what is shown |
| Update open screens every › 2 s › People | tab | changes what is shown |
| Update open screens every › 2 s › Shifts | tab | changes what is shown |
| Update open screens every › 2 s › Downtime reasons | tab | changes what is shown |
| Update open screens every › 2 s › Alarm definitions | tab | changes what is shown |
| Update open screens every › 2 s › Notifications | tab | changes what is shown |
| Update open screens every › 2 s › WhatsApp | tab | changes what is shown |
| Update open screens every › 2 s › Connector | tab | changes what is shown |
| Update open screens every › 2 s › Data retention | tab | changes what is shown |
| Update open screens every › 2 s › OpsEdgeIts own app on a box at the plant. It rea | choice | changes what is shown |
| Update open screens every › 2 s › ThingsBoardA ThingsBoard server you already have | choice | changes what is shown |
| Update open screens every › 2 s › Customer there | field | can be filled in |
| Update open screens every › 2 s › Update open screens every | select | opens its options: 2 s; 1 s; 5 s; 10 s |
| Update open screens every › 2 s › On the plant’s own boxEvery screen, alarm and ki | choice | changes what is shown |
| Update open screens every › 2 s › On the plant’s own box, with ERPNextFor very poo | choice | changes what is shown |
| Update open screens every › 2 s › On the ERPNext siteEvery screen and kiosk needs  | choice | changes what is shown |
| Update open screens every › 2 s › Test now | button | gone after another change |
| Update open screens every › 2 s › Reset | button | opens a window |
| Update open screens every › 2 s › Reset › API key | field | can be filled in |
| Update open screens every › 2 s › Reset › API secret | field | can be filled in |
| Update open screens every › 2 s › Reset › Show password | button | opens a small window |
| Update open screens every › 2 s › Reset › Cancel | button | works, and closes |
| Update open screens every › 1 s | option | opens a window |
| Update open screens every › 1 s › Plant page | tab | changes what is shown |
| Update open screens every › 1 s › Units | tab | changes what is shown |
| Update open screens every › 1 s › Reading units | tab | changes what is shown |
| Update open screens every › 1 s › Positions | tab | changes what is shown |
| Update open screens every › 1 s › Checks and records | tab | changes what is shown |
| Update open screens every › 1 s › People | tab | changes what is shown |
| Update open screens every › 1 s › Shifts | tab | changes what is shown |
| Update open screens every › 1 s › Downtime reasons | tab | changes what is shown |
| Update open screens every › 1 s › Alarm definitions | tab | changes what is shown |
| Update open screens every › 1 s › Notifications | tab | changes what is shown |
| Update open screens every › 1 s › WhatsApp | tab | changes what is shown |
| Update open screens every › 1 s › Connector | tab | changes what is shown |
| Update open screens every › 1 s › Data retention | tab | changes what is shown |
| Update open screens every › 1 s › OpsEdgeIts own app on a box at the plant. It rea | choice | changes what is shown |
| Update open screens every › 1 s › ThingsBoardA ThingsBoard server you already have | choice | changes what is shown |
| Update open screens every › 1 s › Customer there | field | can be filled in |
| Update open screens every › 1 s › Update open screens every | select | opens its options: 2 s; 1 s; 5 s; 10 s |
| Update open screens every › 1 s › On the plant’s own boxEvery screen, alarm and ki | choice | changes what is shown |
| Update open screens every › 1 s › On the plant’s own box, with ERPNextFor very poo | choice | changes what is shown |
| Update open screens every › 1 s › On the ERPNext siteEvery screen and kiosk needs  | choice | changes what is shown |
| Update open screens every › 1 s › Discard | button | changes what is shown |
| Update open screens every › 1 s › Save | button | gone after another change |
| Update open screens every › 1 s › Reset | button | works, and closes |
| On the plant’s own boxEvery screen, alarm and ki | choice | changes what is shown |
| On the plant’s own box, with ERPNextFor very poo | choice | changes what is shown |
| On the ERPNext siteEvery screen and kiosk needs  | choice | changes what is shown |

## A company without ERPNext: the app keeps its own work orders and machines

### Frappe Factory: Without ERPNext: Work orders / List, with New work order

`/plants/rice-mill/work-orders/view/list`, board `AloneOrders`

| Control | Kind | What it does |
| --- | --- | --- |
| Rice mill | link | goes to `/plants/rice-mill` |
| Work orders | link | goes to `/plants/rice-mill/work-orders/view` |
| List | button | opens a menu |
| List › List | menu item | works, and closes |
| List › Kanban | menu item | goes to `/plants/rice-mill/work-orders/view/kanban` |
| List › Gantt | menu item | goes to `/plants/rice-mill/work-orders/view/gantt` |
| List › Save this view | menu item | opens a window |
| List › Save this view › Name | field | can be filled in |
| New work order | button | opens a window |
| New work order › Product | select | opens its options: Parboiled long grain, 50 kg; Parboiled long grain, 25 kg; Broken rice; Rice bran |
| New work order › Quantity | field | can be filled in |
| New work order › Planned start | select | opens a window |
| New work order › Planned start › Sunday, 1 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Monday, 2 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Tuesday, 3 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Wednesday, 4 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Thursday, 5 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Friday, 6 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Saturday, 7 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Sunday, 8 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Monday, 9 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Tuesday, 10 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Wednesday, 11 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Thursday, 12 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Friday, 13 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Saturday, 14 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Sunday, 15 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Monday, 16 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Tuesday, 17 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Wednesday, 18 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Thursday, 19 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Friday, 20 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Saturday, 21 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Sunday, 22 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Monday, 23 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Tuesday, 24 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Wednesday, 25 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Thursday, 26 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Friday, 27 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Saturday, 28 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Sunday, 29 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Monday, 30 November 2026 | gridcell | works, and closes |
| New work order › Planned start › Tuesday, 1 December 2026 | gridcell | works, and closes |
| New work order › Planned start › Wednesday, 2 December 2026 | gridcell | works, and closes |
| New work order › Planned start › Thursday, 3 December 2026 | gridcell | works, and closes |
| New work order › Planned start › Friday, 4 December 2026 | gridcell | works, and closes |
| New work order › Planned start › Saturday, 5 December 2026 | gridcell | works, and closes |
| New work order › Planned start › Sunday, 6 December 2026 | gridcell | works, and closes |
| New work order › Planned start › Monday, 7 December 2026 | gridcell | works, and closes |
| New work order › Planned start › Tuesday, 8 December 2026 | gridcell | works, and closes |
| New work order › Planned start › Wednesday, 9 December 2026 | gridcell | works, and closes |
| New work order › Planned start › Thursday, 10 December 2026 | gridcell | works, and closes |
| New work order › Planned start › Friday, 11 December 2026 | gridcell | works, and closes |
| New work order › Planned start › Saturday, 12 December 2026 | gridcell | works, and closes |
| New work order › Planned start › cycle-calendar-view | button | opens its options |
| New work order › Planned start › cycle-calendar-view › Jan | button | works, and closes |
| New work order › Planned start › cycle-calendar-view › Feb | button | works, and closes |
| New work order › Planned start › cycle-calendar-view › Mar | button | works, and closes |
| New work order › Planned start › cycle-calendar-view › Apr | button | works, and closes |
| New work order › Planned start › previous | button | changes what is shown |
| New work order › Planned start › Today | button | works, and closes |
| New work order › Planned start › next | button | changes what is shown |
| New work order › Planned end | select | opens a window |
| New work order › Planned end › Sunday, 1 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Monday, 2 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Tuesday, 3 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Wednesday, 4 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Thursday, 5 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Friday, 6 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Saturday, 7 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Sunday, 8 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Monday, 9 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Tuesday, 10 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Wednesday, 11 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Thursday, 12 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Friday, 13 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Saturday, 14 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Sunday, 15 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Monday, 16 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Tuesday, 17 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Wednesday, 18 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Thursday, 19 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Friday, 20 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Saturday, 21 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Sunday, 22 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Monday, 23 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Tuesday, 24 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Wednesday, 25 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Thursday, 26 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Friday, 27 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Saturday, 28 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Sunday, 29 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Monday, 30 November 2026 | gridcell | works, and closes |
| New work order › Planned end › Tuesday, 1 December 2026 | gridcell | works, and closes |
| New work order › Planned end › Wednesday, 2 December 2026 | gridcell | works, and closes |
| New work order › Planned end › Thursday, 3 December 2026 | gridcell | works, and closes |
| New work order › Planned end › Friday, 4 December 2026 | gridcell | works, and closes |
| New work order › Planned end › Saturday, 5 December 2026 | gridcell | works, and closes |
| New work order › Planned end › Sunday, 6 December 2026 | gridcell | works, and closes |
| New work order › Planned end › Monday, 7 December 2026 | gridcell | works, and closes |
| New work order › Planned end › Tuesday, 8 December 2026 | gridcell | works, and closes |
| New work order › Planned end › Wednesday, 9 December 2026 | gridcell | works, and closes |
| New work order › Planned end › Thursday, 10 December 2026 | gridcell | works, and closes |
| New work order › Planned end › Friday, 11 December 2026 | gridcell | works, and closes |
| New work order › Planned end › Saturday, 12 December 2026 | gridcell | works, and closes |
| New work order › Planned end › cycle-calendar-view | button | opens its options |
| New work order › Planned end › cycle-calendar-view › Jan | button | works, and closes |
| New work order › Planned end › cycle-calendar-view › Feb | button | works, and closes |
| New work order › Planned end › cycle-calendar-view › Mar | button | works, and closes |
| New work order › Planned end › cycle-calendar-view › Apr | button | works, and closes |
| New work order › Planned end › previous | button | changes what is shown |
| New work order › Planned end › Today | button | works, and closes |
| New work order › Planned end › next | button | changes what is shown |
| New work order › Ordered for | field | can be filled in |
| New work order › Notes | field | can be filled in |
| New work order › Cancel | button | works, and closes |
| Product | field | can be filled in |
| Work order | field | can be filled in |
| Status | select | opens its options: Any status; Draft; Submitted; Not Started |
| Clear filters | button | changes what is shown |
| Planned end (one of 2) | button | opens a window |
| Planned end › Sort by | select | opens its options: Product |
| no name (one of 3) | tick box | changes what is shown |
| Product | button | changes what is shown |
| Work order | button | changes what is shown |
| Produced | button | changes what is shown |
| To make | button | changes what is shown |
| Done | button | changes what is shown |
| Status | button | changes what is shown |
| Parboiled long grain, 50 kgWO-0233432 bags600 ba | link | goes to `/plants/rice-mill/work-orders/WO-0233` |
| Parboiled long grain, 25 kgWO-02340 bags800 bags | link | goes to `/plants/rice-mill/work-orders/WO-0234` |

### Frappe Factory: Without ERPNext: a work order

`/plants/rice-mill/work-orders/WO-0233`, board `AloneOrder`

| Control | Kind | What it does |
| --- | --- | --- |
| Work orders | link | goes to `/plants/rice-mill/work-orders/view` |
| WO-0233 | button | is the one shown |
| Close order | button | says “Work order closed” |
| Start run | button | opens a window |
| Start run › Work order | select | opens its options: WO-0233, Parboiled long grain, 50 kg; WO-0234, Parboiled long grain, 25 kg |
| Start run › Shift | select | opens its options: Morning; Afternoon; Night |
| Start run › Supervisor | select | opens its options: Ladi M. |
| Start run › Planned output | field | can be filled in |
| Start run › Cancel | button | works, and closes |
| Start run › Start run | button | goes to `/plants/rice-mill/production/RUN-0791` |
| Details | button | changes what is shown |
| Plant | button | changes what is shown |
| Rice mill | link | goes to `/plants/rice-mill` |
| Overview | tab | is the one shown |
| Runs | tab | changes what is shown |
| Activity | tab | changes what is shown |
| RUN-0233Morning432 bags1.1%88%Running3 h ago | row | goes to `/plants/rice-mill/production/RUN-0233` |

### Frappe Factory: Without ERPNext: start a run from it

`/plants/rice-mill/work-orders/WO-0234`, board `AloneRun`

| Control | Kind | What it does |
| --- | --- | --- |
| Work orders | link | goes to `/plants/rice-mill/work-orders/view` |
| WO-0234 | button | is the one shown |
| Close order | button | says “Work order closed” |
| Start run (one of 2) | button | opens a window |
| Start run › Work order | select | opens its options: WO-0234, Parboiled long grain, 25 kg; WO-0233, Parboiled long grain, 50 kg |
| Start run › Shift | select | opens its options: Morning; Afternoon; Night |
| Start run › Supervisor | select | opens its options: Ladi M. |
| Start run › Planned output | field | can be filled in |
| Start run › Cancel | button | works, and closes |
| Start run › Start run | button | goes to `/plants/rice-mill/production/RUN-0791` |
| Details | button | changes what is shown |
| Plant | button | changes what is shown |
| Rice mill | link | goes to `/plants/rice-mill` |
| Overview | tab | is the one shown |
| Runs | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Close | button | closes the window |
| Work order | select | opens its options: WO-0234, Parboiled long grain, 25 kg; WO-0233, Parboiled long grain, 50 kg |
| Shift | select | opens its options: Morning; Afternoon; Night |
| Supervisor | select | opens its options: Ladi M. |
| Planned output | field | can be filled in |
| Cancel | button | closes the window |

### Frappe Factory: Without ERPNext: the plant’s own products

`/plants/rice-mill/settings`, board `AloneProducts`

| Control | Kind | What it does |
| --- | --- | --- |
| Add unit | button | opens a window |
| Add product | button | opens a window |
| Close | button | works, and closes |
| Parboiled long grain, 50 kg, options (one of 7) | button | opens a menu |
| Parboiled long grain, 50 kg, options › Edit | menu item | opens a window |
| Show the machine unit next to packs | switch | says “Saved” |

### Frappe Factory: Without ERPNext: the ERPNext panel

`/settings`, board `AloneSettings`

| Control | Kind | What it does |
| --- | --- | --- |
| Close | button | works, and closes |

## Production: List, Kanban and Gantt

### Frappe Factory: Production / List, Koyo 1

`/plants/koyo-1/production`, board `Runs`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Production | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/plants/koyo-1/production/view/list` |
| List › Kanban | menu item | goes to `/plants/koyo-1/production/view/kanban` |
| Start run | button | opens a window |
| Start run › Work order | select | opens its options: WO-0413, Pure water, 50 cl sachet; WO-0412, Pure water, 50 cl sachet; WO-0414, Pure water, 50 cl sachet |
| Start run › Workstation | select | opens its options: Sachet line |
| Start run › Shift | select | opens its options: Morning; Afternoon; Night |
| Start run › Supervisor | select | opens its options: Musa A.; Bola N. |
| Start run › Planned output | field | can be filled in |
| Start run › Takes materials from | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › In progress | select | opens its options: Koyo 1 WIP - KI; Koyo 1 Stores - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › Posts finished goods to | select | opens its options: Koyo 1 Finished Goods - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Scrap - KI |
| Start run › Posts rejects to | select | opens its options: Koyo 1 Scrap - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI |
| Start run › Cancel | button | works, and closes |
| Start run › Start run | button | goes to `/plants/koyo-1/production/RUN-0791` |
| Product | field | can be filled in |
| Workstation | field | can be filled in |
| Shift | select | opens its options: Any shift; Morning; Afternoon; Night |
| Status | select | opens its options: Any status; Running; Stopped by trip; Not posted; Completed |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Started (one of 2) | button | opens a window |
| Started › Sort by | select | opens its options: Product |
| Columns | button | opens a window |
| Columns › Run | tick box | changes what is shown |
| Columns › Work order | tick box | changes what is shown |
| Columns › Workstation | tick box | changes what is shown |
| Columns › Shift | tick box | changes what is shown |
| Columns › Good output | tick box | changes what is shown |
| Columns › Of plan | tick box | changes what is shown |
| Columns › Rejects | tick box | changes what is shown |
| Columns › OEE | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Started | tick box | changes what is shown |
| Columns › Ended | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “production.csv: the rows shown. The file downloads in the app.” |
| no name (one of 21) | tick box | changes what is shown |
| Product | button | changes what is shown |
| Run | button | changes what is shown |
| Work order | button | changes what is shown |
| Good output | button | changes what is shown |
| Of plan | button | changes what is shown |
| Rejects | button | changes what is shown |
| OEE | button | changes what is shown |
| Status | button | changes what is shown |
| Pure water, 50 cl sachetRUN-0412WO-04121,743 bag | link | goes to `/plants/koyo-1/production/RUN-0412` |
| Pure water, 50 cl sachetRUN-0411WO-04114,780 bag | link | goes to `/plants/koyo-1/production/RUN-0411` |
| Pure water, 50 cl sachetRUN-0410WO-04116,935 bag | link | goes to `/plants/koyo-1/production/RUN-0410` |
| Pure water, 50 cl sachetRUN-0409WO-04115,746 bag | link | goes to `/plants/koyo-1/production/RUN-0409` |
| Pure water, 50 cl sachetRUN-0408WO-04107,090 bag | link | goes to `/plants/koyo-1/production/RUN-0408` |
| Pure water, 50 cl sachetRUN-0406WO-04105,184 bag | link | goes to `/plants/koyo-1/production/RUN-0406` |
| Pure water, 50 cl sachetRUN-0407WO-04106,770 bag | link | goes to `/plants/koyo-1/production/RUN-0407` |
| Pure water, 50 cl sachetRUN-0402WO-04106,120 bag | link | goes to `/plants/koyo-1/production/RUN-0402` |
| Pure water, 50 cl sachetRUN-0399WO-04096,336 bag | link | goes to `/plants/koyo-1/production/RUN-0399` |
| Pure water, 50 cl sachetRUN-0395WO-04095,328 bag | link | goes to `/plants/koyo-1/production/RUN-0395` |
| Pure water, 50 cl sachetRUN-0388WO-04086,480 bag | link | goes to `/plants/koyo-1/production/RUN-0388` |
| Pure water, 50 cl sachetRUN-0392WO-04085,544 bag | link | goes to `/plants/koyo-1/production/RUN-0392` |
| Pure water, 50 cl sachetRUN-0385WO-04076,696 bag | link | goes to `/plants/koyo-1/production/RUN-0385` |
| Pure water, 50 cl sachetRUN-0381WO-04075,688 bag | link | goes to `/plants/koyo-1/production/RUN-0381` |
| Pure water, 50 cl sachetRUN-0378WO-04075,904 bag | link | goes to `/plants/koyo-1/production/RUN-0378` |
| Pure water, 50 cl sachetRUN-0374WO-04076,840 bag | link | goes to `/plants/koyo-1/production/RUN-0374` |
| Pure water, 50 cl sachetRUN-0367WO-04076,048 bag | link | goes to `/plants/koyo-1/production/RUN-0367` |
| Pure water, 50 cl sachetRUN-0371WO-04077,056 bag | link | goes to `/plants/koyo-1/production/RUN-0371` |
| Pure water, 50 cl sachetRUN-0364WO-04076,264 bag | link | goes to `/plants/koyo-1/production/RUN-0364` |
| Pure water, 50 cl sachetRUN-0360WO-04075,256 bag | link | goes to `/plants/koyo-1/production/RUN-0360` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Production / Kanban, Koyo 1

`/plants/koyo-1/production/view/kanban`, board `RunsKanban`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Production | link | goes to `/plants/koyo-1/production/view` |
| Kanban | button | opens a menu |
| Kanban › List | menu item | goes to `/plants/koyo-1/production/view/list` |
| Kanban › Kanban | menu item | works, and closes |
| Kanban › Gantt | menu item | goes to `/plants/koyo-1/production/view/gantt` |
| Kanban › Save this view | menu item | opens a window |
| Kanban › Save this view › Name | field | can be filled in |
| Start run (one of 5) | button | opens a window |
| Start run › Work order | select | opens its options: WO-0413, Pure water, 50 cl sachet; WO-0412, Pure water, 50 cl sachet; WO-0414, Pure water, 50 cl sachet |
| Start run › Workstation | select | opens its options: Sachet line |
| Start run › Shift | select | opens its options: Morning; Afternoon; Night |
| Start run › Supervisor | select | opens its options: Musa A.; Bola N. |
| Start run › Planned output | field | can be filled in |
| Start run › Takes materials from | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › In progress | select | opens its options: Koyo 1 WIP - KI; Koyo 1 Stores - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › Posts finished goods to | select | opens its options: Koyo 1 Finished Goods - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Scrap - KI |
| Start run › Posts rejects to | select | opens its options: Koyo 1 Scrap - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI |
| Start run › Cancel | button | works, and closes |
| Start run › Start run | button | goes to `/plants/koyo-1/production/RUN-0791` |
| Product | field | can be filled in |
| Workstation | field | can be filled in |
| Shift | select | opens its options: Any shift; Morning; Afternoon; Night |
| Status | select | opens its options: Any status; Running; Stopped by trip; Not posted; Completed |
| Started | button | opens a window |
| Started › Sort by | select | opens its options: Product |
| Running, options | button | opens a menu |
| Running, options › Hide column | menu item | works, and closes |
| Stopped by trip, options | button | opens a menu |
| Stopped by trip, options › Hide column | menu item | works, and closes |
| Pure water, 50 cl sachet (one of 22) | link | goes to `/plants/koyo-1/production/RUN-0407` |
| Not posted, options | button | opens a menu |
| Not posted, options › Hide column | menu item | works, and closes |
| Completed, options | button | opens a menu |
| Completed, options › Hide column | menu item | works, and closes |

### Frappe Factory: Production / Gantt, Koyo 1

`/plants/koyo-1/production/view/gantt`, board `RunsGantt`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Production | link | goes to `/plants/koyo-1/production/view` |
| Gantt | button | opens a menu |
| Gantt › List | menu item | goes to `/plants/koyo-1/production/view/list` |
| Gantt › Kanban | menu item | goes to `/plants/koyo-1/production/view/kanban` |
| Gantt › Gantt | menu item | works, and closes |
| Gantt › Save this view | menu item | opens a window |
| Gantt › Save this view › Name | field | can be filled in |
| Start run | button | opens a window |
| Start run › Work order | select | opens its options: WO-0413, Pure water, 50 cl sachet |
| Start run › Workstation | select | opens its options: Sachet line |
| Start run › Shift | select | opens its options: Morning; Afternoon; Night |
| Start run › Supervisor | select | opens its options: Musa A.; Bola N. |
| Start run › Planned output | field | can be filled in |
| Start run › Takes materials from | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › In progress | select | opens its options: Koyo 1 WIP - KI; Koyo 1 Stores - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › Posts finished goods to | select | opens its options: Koyo 1 Finished Goods - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Scrap - KI |
| Start run › Posts rejects to | select | opens its options: Koyo 1 Scrap - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI |
| Start run › Cancel | button | works, and closes |
| Start run › Start run | button | goes to `/plants/koyo-1/production/RUN-0791` |
| Product | field | can be filled in |
| Workstation | field | can be filled in |
| Shift | select | opens its options: Any shift; Morning; Afternoon; Night |
| Status | select | opens its options: Any status; Running; Stopped by trip; Not posted; Completed |
| Started | button | opens a window |
| Started › Sort by | select | opens its options: Product |
| Close all groups | button | changes what is shown |
| Sachet line 8 | button | changes what is shown |
| RUN-0412, morning (one of 2) | button | goes to `/plants/koyo-1/production/RUN-0412` |
| RUN-0411, night (one of 3) | button | goes to `/plants/koyo-1/production/RUN-0411` |
| RUN-0410, afternoon (one of 3) | button | goes to `/plants/koyo-1/production/RUN-0410` |
| ‹ 21 Nov, 13:54 | button | changes what is shown |
| ‹ 21 Nov, 05:16 | button | changes what is shown |
| ‹ 21 Nov, 05:42 | button | changes what is shown |
| ‹ 20 Nov, 21:52 | button | changes what is shown |
| ‹ 20 Nov, 22:06 | button | changes what is shown |
| Hour | choice | is the one shown |
| Day | choice | changes what is shown |
| Week | choice | changes what is shown |
| Month | choice | changes what is shown |
| Today | button | scrolls to now, which was on screen |

## Work orders: List, Kanban and Gantt

### Frappe Factory: Work orders / List, all plants

`/work-orders`, board `WorkOrders`

| Control | Kind | What it does |
| --- | --- | --- |
| Work orders | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/work-orders/view/list` |
| List › Kanban | menu item | goes to `/work-orders/view/kanban` |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line |
| Product | field | can be filled in |
| Work order | field | can be filled in |
| Status | select | opens its options: Any status; Draft; Submitted; Not Started |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Field | select | opens its options: Product |
| Filter › Field › Product › Field | select | opens its options |
| Filter › Field › Product › Condition | select | opens its options |
| Filter › Field › Product › Value | field | can be filled in |
| Filter › Field › Product › Remove filter | button | changes what is shown |
| Filter › Field › Product › Add filter | button | changes what is shown |
| Filter › Field › Product › Clear all | button | changes what is shown |
| Filter › Field › Work order | option | gone after another change |
| Filter › Field › Item code | option | gone after another change |
| Filter › Field › Line | option | gone after another change |
| Filter › Condition | select | opens its options: is |
| Filter › Condition › is › Field | select | opens its options |
| Filter › Condition › is › Condition | select | opens its options |
| Filter › Condition › is › Value | select | opens its options |
| Filter › Condition › is › Remove filter | button | changes what is shown |
| Filter › Condition › is › Add filter | button | changes what is shown |
| Filter › Condition › is › Clear all | button | changes what is shown |
| Filter › Condition › is not | option | gone after another change |
| Filter › Condition › is set | option | gone after another change |
| Filter › Condition › is not set | option | gone after another change |
| Filter › Value | select | opens its options: Draft |
| Filter › Value › Draft › Field | select | opens its options |
| Filter › Value › Draft › Condition | select | opens its options |
| Filter › Value › Draft › Value | select | opens its options |
| Filter › Value › Draft › Remove filter | button | changes what is shown |
| Filter › Value › Draft › Add filter | button | changes what is shown |
| Filter › Value › Draft › Clear all | button | changes what is shown |
| Filter › Value › Submitted | option | gone after another change |
| Filter › Value › Not Started | option | gone after another change |
| Filter › Value › In Process | option | gone after another change |
| Filter › Remove filter | button | changes what is shown |
| Filter › Add filter | button | changes what is shown |
| Filter › Clear all | button | changes what is shown |
| Clear filters | button | changes what is shown |
| Planned end (one of 2) | button | opens a window |
| Planned end › Sort by | select | opens its options: Product; Work order; Item code; Plant |
| Planned end › Ascending | button | changes what is shown |
| Planned end › Remove sort | button | changes what is shown |
| Planned end › Add sort | button | changes what is shown |
| Planned end › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Work order | tick box | changes what is shown |
| Columns › Item code | tick box | changes what is shown |
| Columns › Plant | tick box | changes what is shown |
| Columns › Line | tick box | changes what is shown |
| Columns › Produced | tick box | changes what is shown |
| Columns › To make | tick box | changes what is shown |
| Columns › Done | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Finished goods warehouse | tick box | changes what is shown |
| Columns › Planned start | tick box | changes what is shown |
| Columns › Planned end | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “workOrders.csv: the rows shown. The file downloads in the app.” |
| no name (one of 17) | tick box | changes what is shown |
| Product | button | changes what is shown |
| Work order | button | changes what is shown |
| Plant | button | changes what is shown |
| Produced | button | changes what is shown |
| To make | button | changes what is shown |
| Done | button | changes what is shown |
| Status | button | changes what is shown |
| Pure water, 50 cl sachetWO-0309Plant D8,820 bags | link | goes to `/plants/plant-d/work-orders/WO-0309` |
| Pure water, 50 cl sachetWO-0412Koyo 11,743 bags7 | link | goes to `/plants/koyo-1/work-orders/WO-0412` |
| Refined soybean oil, bulkWO-0118Oil mill6.1 t8.4 | link | goes to `/plants/oil-mill/work-orders/WO-0118` |
| Bottled water, 75 clWO-0790Plant B14,200 bottles | link | goes to `/plants/plant-b/work-orders/WO-0790` |
| Table eggs, tray of 30WO-0051Poultry farm329 tra | link | goes to `/plants/poultry-farm/work-orders/WO-0051` |
| Pure water, 50 cl sachetWO-0413Koyo 10 bags7,200 | link | goes to `/plants/koyo-1/work-orders/WO-0413` |
| Layer mash, bulkWO-0052Poultry farm1.2 t2 t60%In | link | goes to `/plants/poultry-farm/work-orders/WO-0052` |
| Refined soybean oil, 1 LWO-0121Oil mill582 carto | link | goes to `/plants/oil-mill/work-orders/WO-0121` |
| Parboiled long grain, 50 kgWO-0233Rice mill432 b | link | goes to `/plants/rice-mill/work-orders/WO-0233` |
| Pure water, 50 cl sachetWO-0414Koyo 10 bags7,200 | link | goes to `/plants/koyo-1/work-orders/WO-0414` |
| Bottled water, 75 clWO-0791Plant B0 bottles18,00 | link | goes to `/plants/plant-b/work-orders/WO-0791` |
| Refined soybean oil, bulkWO-0119Oil mill0 t8.4 t | link | goes to `/plants/oil-mill/work-orders/WO-0119` |
| Table eggs, tray of 30WO-0053Poultry farm0 trays | link | goes to `/plants/poultry-farm/work-orders/WO-0053` |
| Refined soybean oil, 5 LWO-0122Oil mill0 cartons | link | goes to `/plants/oil-mill/work-orders/WO-0122` |
| Parboiled long grain, 25 kgWO-0234Rice mill0 bag | link | goes to `/plants/rice-mill/work-orders/WO-0234` |
| Pure water, 50 cl sachetWO-0310Plant D0 bags10,0 | link | goes to `/plants/plant-d/work-orders/WO-0310` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

## Job cards and a work order

### Frappe Factory: Job cards / List, Koyo 1

`/plants/koyo-1/job-cards`, board `JobCards`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Job cards | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/plants/koyo-1/job-cards/view/list` |
| List › Kanban | menu item | goes to `/plants/koyo-1/job-cards/view/kanban` |
| Operation | field | can be filled in |
| Workstation | field | can be filled in |
| Status | select | opens its options: Any status; Open; Work In Progress; Partially Transferred |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Field | select | opens its options: Operation |
| Filter › Field › Operation › Field | select | opens its options |
| Filter › Field › Operation › Condition | select | opens its options |
| Filter › Field › Operation › Value | field | can be filled in |
| Filter › Field › Operation › Remove filter | button | changes what is shown |
| Filter › Field › Operation › Add filter | button | changes what is shown |
| Filter › Field › Operation › Clear all | button | changes what is shown |
| Filter › Field › Job card | option | gone after another change |
| Filter › Field › Work order | option | gone after another change |
| Filter › Field › Product | option | gone after another change |
| Filter › Condition | select | opens its options: is |
| Filter › Condition › is › Field | select | opens its options |
| Filter › Condition › is › Condition | select | opens its options |
| Filter › Condition › is › Value | select | opens its options |
| Filter › Condition › is › Remove filter | button | changes what is shown |
| Filter › Condition › is › Add filter | button | changes what is shown |
| Filter › Condition › is › Clear all | button | changes what is shown |
| Filter › Condition › is not | option | gone after another change |
| Filter › Condition › is set | option | gone after another change |
| Filter › Condition › is not set | option | gone after another change |
| Filter › Value | select | opens its options: Open |
| Filter › Value › Open › Field | select | opens its options |
| Filter › Value › Open › Condition | select | opens its options |
| Filter › Value › Open › Value | select | opens its options |
| Filter › Value › Open › Remove filter | button | changes what is shown |
| Filter › Value › Open › Add filter | button | changes what is shown |
| Filter › Value › Open › Clear all | button | changes what is shown |
| Filter › Value › Work In Progress | option | gone after another change |
| Filter › Value › Partially Transferred | option | gone after another change |
| Filter › Value › Material Transferred | option | gone after another change |
| Filter › Remove filter | button | changes what is shown |
| Filter › Add filter | button | changes what is shown |
| Filter › Clear all | button | changes what is shown |
| Clear filters | button | changes what is shown |
| Expected start (one of 2) | button | opens a window |
| Expected start › Sort by | select | opens its options: Operation; Job card; Work order; Product |
| Expected start › Ascending | button | changes what is shown |
| Expected start › Remove sort | button | changes what is shown |
| Expected start › Add sort | button | changes what is shown |
| Expected start › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Job card | tick box | changes what is shown |
| Columns › Work order | tick box | changes what is shown |
| Columns › Product | tick box | changes what is shown |
| Columns › Workstation | tick box | changes what is shown |
| Columns › Completed | tick box | changes what is shown |
| Columns › Done | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Expected start | tick box | changes what is shown |
| Columns › Expected end | tick box | changes what is shown |
| Columns › Actual end | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “jobCards.csv: the rows shown. The file downloads in the app.” |
| no name (one of 7) | tick box | changes what is shown |
| Operation | button | changes what is shown |
| Job card | button | changes what is shown |
| Work order | button | changes what is shown |
| Product | button | changes what is shown |
| Workstation | button | changes what is shown |
| Completed | button | changes what is shown |
| Done | button | changes what is shown |
| Status | button | changes what is shown |
| Filling and sealingJC-0412WO-0412Pure water, 50  | link | goes to `/plants/koyo-1/work-orders/WO-0412` |
| Filling and sealingJC-0413WO-0413Pure water, 50  | link | goes to `/plants/koyo-1/work-orders/WO-0413` |
| BaggingJC-0412-2WO-0412Pure water, 50 cl sachetP | link | goes to `/plants/koyo-1/work-orders/WO-0412` |
| BaggingJC-0413-2WO-0413Pure water, 50 cl sachetP | link | goes to `/plants/koyo-1/work-orders/WO-0413` |
| Filling and sealingJC-0414WO-0414Pure water, 50  | link | goes to `/plants/koyo-1/work-orders/WO-0414` |
| BaggingJC-0414-2WO-0414Pure water, 50 cl sachetP | link | goes to `/plants/koyo-1/work-orders/WO-0414` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: Work order with its job cards and runs

`/plants/koyo-1/work-orders/WO-0412`, board `WorkOrder`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 (one of 2) | link | goes to `/plants/koyo-1` |
| Work orders | link | goes to `/plants/koyo-1/work-orders/view` |
| WO-0412 | button | is the one shown |
| Open in ERPNext | button | says “WO-0412 opens in the app, not in this preview” |
| Start run | button | opens a window |
| Start run › Work order | select | opens its options: WO-0412, Pure water, 50 cl sachet; WO-0413, Pure water, 50 cl sachet; WO-0414, Pure water, 50 cl sachet |
| Start run › Workstation | select | opens its options: Sachet line |
| Start run › Shift | select | opens its options: Morning; Afternoon; Night |
| Start run › Supervisor | select | opens its options: Musa A.; Bola N. |
| Start run › Planned output | field | can be filled in |
| Start run › Takes materials from | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › In progress | select | opens its options: Koyo 1 WIP - KI; Koyo 1 Stores - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › Posts finished goods to | select | opens its options: Koyo 1 Finished Goods - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Scrap - KI |
| Start run › Posts rejects to | select | opens its options: Koyo 1 Scrap - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI |
| Start run › Cancel | button | works, and closes |
| Start run › Start run | button | goes to `/plants/koyo-1/production/RUN-0791` |
| Details | button | changes what is shown |
| Plant | button | changes what is shown |
| Overview | tab | is the one shown |
| Job cards | tab | changes what is shown |
| Runs | tab | changes what is shown |
| Materials | tab | changes what is shown |
| Activity | tab | changes what is shown |
| RUN-0412MorningSachet line1,743 bags1.4%70%Stopp | row | goes to `/plants/koyo-1/production/RUN-0412` |

## A production run

### Frappe Factory: Run, overview

`/plants/koyo-1/production/RUN-0412`, board `RunDetail`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Production | link | goes to `/plants/koyo-1/production/view` |
| RUN-0412 | button | changes what is shown |
| End run | button | opens a window |
| End run › Good bags | field | can be filled in |
| End run › Rejected pieces | field | can be filled in |
| End run › Cancel | button | works, and closes |
| End run › End run | button | says “Run ended. Its counts are posted to ERPNext” |
| Details | button | changes what is shown |
| TRIP-0007 | link | goes to `/plants/koyo-1/trips/TRIP-0007` |
| In ERPNext | button | changes what is shown |
| WO-0412 | link | goes to `/plants/koyo-1/work-orders/WO-0412` |
| JC-0412, on hold | link | goes to `/plants/koyo-1/job-cards/view` |
| Crew | button | changes what is shown |
| Overview | tab | is the one shown |
| Fillers | tab | changes what is shown |
| Stops | tab | changes what is shown |
| Materials | tab | changes what is shown |
| Activity | tab | changes what is shown |

## Alarms: List, Kanban and Gantt

### Frappe Factory: Alarms / List, Koyo 1

`/plants/koyo-1/alarms`, board `Alarms`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Alarms | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/plants/koyo-1/alarms/view/list` |
| List › Kanban | menu item | goes to `/plants/koyo-1/alarms/view/kanban` |
| Alarm | field | can be filled in |
| Priority | select | opens its options: Any priority; P1; P2; P3 |
| State | select | opens its options: Any state; Unacknowledged; Acknowledged; Cleared, not acknowledged; Shelved; Closed |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Field | select | opens its options: Alarm |
| Filter › Field › Alarm › Field | select | opens its options |
| Filter › Field › Alarm › Condition | select | opens its options |
| Filter › Field › Alarm › Value | field | can be filled in |
| Filter › Field › Alarm › Remove filter | button | changes what is shown |
| Filter › Field › Alarm › Add filter | button | changes what is shown |
| Filter › Field › Alarm › Clear all | button | changes what is shown |
| Filter › Field › Priority | option | gone after another change |
| Filter › Field › Tag | option | gone after another change |
| Filter › Field › Area | option | gone after another change |
| Filter › Condition | select | opens its options: is |
| Filter › Condition › is › Field | select | opens its options |
| Filter › Condition › is › Condition | select | opens its options |
| Filter › Condition › is › Value | select | opens its options |
| Filter › Condition › is › Remove filter | button | changes what is shown |
| Filter › Condition › is › Add filter | button | changes what is shown |
| Filter › Condition › is › Clear all | button | changes what is shown |
| Filter › Condition › is not | option | gone after another change |
| Filter › Condition › is set | option | gone after another change |
| Filter › Condition › is not set | option | gone after another change |
| Filter › Value | select | opens its options: Unacknowledged |
| Filter › Value › Unacknowledged › Field | select | opens its options |
| Filter › Value › Unacknowledged › Condition | select | opens its options |
| Filter › Value › Unacknowledged › Value | select | opens its options |
| Filter › Value › Unacknowledged › Remove filter | button | changes what is shown |
| Filter › Value › Unacknowledged › Add filter | button | changes what is shown |
| Filter › Value › Unacknowledged › Clear all | button | changes what is shown |
| Filter › Value › Acknowledged | option | gone after another change |
| Filter › Value › Cleared, not acknowledged | option | gone after another change |
| Filter › Value › Shelved | option | gone after another change |
| Filter › Value › Closed | option | gone after another change |
| Filter › Remove filter | button | changes what is shown |
| Filter › Add filter | button | changes what is shown |
| Filter › Clear all | button | changes what is shown |
| Clear filters | button | changes what is shown |
| Sort | button | opens a window |
| Sort › Sort by (one of 2) | select | opens its options: Alarm |
| Sort › Sort by › Alarm › Sort by (one of 2) | select | opens its options |
| Sort › Sort by › Alarm › Ascending | button | changes what is shown |
| Sort › Sort by › Alarm › Remove sort (one of 2) | button | changes what is shown |
| Sort › Sort by › Alarm › Descending | button | changes what is shown |
| Sort › Sort by › Alarm › Add sort | button | changes what is shown |
| Sort › Sort by › Alarm › Clear sort | button | changes what is shown |
| Sort › Sort by › Priority | option | gone after another change |
| Sort › Sort by › Tag | option | gone after another change |
| Sort › Sort by › Area | option | gone after another change |
| Sort › Ascending | button | changes what is shown |
| Sort › Remove sort (one of 2) | button | changes what is shown |
| Sort › Descending | button | changes what is shown |
| Sort › Add sort | button | changes what is shown |
| Sort › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Priority | tick box | changes what is shown |
| Columns › Tag | tick box | changes what is shown |
| Columns › Area | tick box | changes what is shown |
| Columns › Value | tick box | changes what is shown |
| Columns › Limit | tick box | changes what is shown |
| Columns › State | tick box | changes what is shown |
| Columns › Acknowledged by | tick box | changes what is shown |
| Columns › Raised | tick box | changes what is shown |
| Columns › Cleared | tick box | changes what is shown |
| Columns › Shelved until | tick box | changes what is shown |
| Columns › Lasted | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “alarms.csv: the rows shown. The file downloads in the app.” |
| no name (one of 6) | tick box | changes what is shown |
| Alarm | button | changes what is shown |
| Priority | button | changes what is shown |
| Value | button | changes what is shown |
| Limit | button | changes what is shown |
| State | button | changes what is shown |
| Acknowledged by | button | changes what is shown |
| Raised | button | changes what is shown |
| AT-401 lead tripP19.4 µg/Ltrip at 8AcknowledgedM | link | goes to `/plants/koyo-1/alarms/ALM-2291` |
| T4 failed verificationP26.1 µg/Lalert at 5Unackn | link | goes to `/plants/koyo-1/alarms/ALM-2294` |
| DP-102 carbon filter ΔP highP31.3 baralert at 1. | link | goes to `/plants/koyo-1/alarms/ALM-2288` |
| Diesel runway under 48 hP341 halert under 48Ackn | link | goes to `/plants/koyo-1/alarms/ALM-2279` |
| F9 jaw temperature lowP396 °Calert under 130Shel | link | goes to `/plants/koyo-1/alarms/ALM-2270` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

## An alarm

### Frappe Factory: Alarm, not acknowledged

`/plants/koyo-1/alarms/ALM-2294`, board `AlarmDetail`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Alarms | link | goes to `/plants/koyo-1/alarms/view` |
| ALM-2294 | button | changes what is shown |
| Shelve | button | opens a window |
| Shelve › For | select | opens its options: 1 hour; 4 hours; Until the shift ends |
| Shelve › Reason | field | can be filled in |
| Shelve › Cancel | button | works, and closes |
| Acknowledge | button | says “Alarm acknowledged” |
| Details | button | changes what is shown |
| Linked records | button | changes what is shown |
| TRIP-0007 | link | goes to `/plants/koyo-1/trips/TRIP-0007` |
| QH-0031 | link | goes to `/plants/koyo-1/holds/QH-0031` |
| ALD-0014 | link | opens a window |
| ALD-0014 › Plant page | tab | changes what is shown |
| ALD-0014 › Units | tab | changes what is shown |
| ALD-0014 › Reading units | tab | changes what is shown |
| ALD-0014 › Positions | tab | changes what is shown |
| ALD-0014 › Checks and records | tab | changes what is shown |
| ALD-0014 › People | tab | changes what is shown |
| ALD-0014 › Shifts | tab | changes what is shown |
| ALD-0014 › Downtime reasons | tab | changes what is shown |
| ALD-0014 › Alarm definitions | tab | changes what is shown |
| ALD-0014 › Notifications | tab | changes what is shown |
| ALD-0014 › WhatsApp | tab | changes what is shown |
| ALD-0014 › Connector | tab | changes what is shown |
| ALD-0014 › Data retention | tab | changes what is shown |
| ALD-0014 › Search | search | can be filled in |
| ALD-0014 › New definition | button | opens a window |
| ALD-0014 › New definition › Name | field | can be filled in |
| ALD-0014 › New definition › Tag | select | opens its options: EM-1.KWGrid load; GEN-1.KWGenerator load; LT-901.LVLDiesel day tank; LT-101.LVLT1 raw level |
| ALD-0014 › New definition › When the reading is | select | opens its options: Above the limit; Under the limit |
| ALD-0014 › New definition › Limit | field | can be filled in |
| ALD-0014 › New definition › Clears after moving back by | field | can be filled in |
| ALD-0014 › New definition › For at least, seconds (one of 2) | field | can be filled in |
| ALD-0014 › New definition › P1Act now. Safety, product or a stopped line. | choice | changes what is shown |
| ALD-0014 › New definition › P2Act within 15 min, or the line may stop. | choice | changes what is shown |
| ALD-0014 › New definition › P3Act this shift. | choice | changes what is shown |
| ALD-0014 › New definition › Likely cause | field | can be filled in |
| ALD-0014 › New definition › What to do | field | can be filled in |
| ALD-0014 › New definition › First | select | opens its options: Shift supervisor; Filling operator; Quality engineer; Plant engineer; Storekeeper |
| ALD-0014 › New definition › If nobody answers | select | opens its options: Plant head, after 20 min; Shift supervisor, after 10 min; Nobody |
| ALD-0014 › New definition › May be shelved | select | opens its options: For up to 8 h, with a reason; Never |
| ALD-0014 › New definition › Show popup | button | opens its options: EM-1.KWGrid load; GEN-1.KWGenerator load; LT-901.LVLDiesel day tank; LT-101.LVLT1 raw level |
| ALD-0014 › New definition › Cancel | button | works, and closes |
| ALD-0014 › Filter | button | opens a window |
| ALD-0014 › Filter › Add filter | button | changes what is shown |
| ALD-0014 › Diesel day tank low-low, options (one of 24) | button | opens a menu |
| ALD-0014 › Diesel day tank low-low, options › Edit | menu item | opens a window |
| ALD-0014 › Diesel day tank low-low, options › Edit › Name | field | can be filled in |
| ALD-0014 › Diesel day tank low-low, options › Edit › When the reading is | select | opens its options |
| ALD-0014 › Diesel day tank low-low, options › Edit › Limit | field | can be filled in |
| ALD-0014 › Diesel day tank low-low, options › Edit › Clears after moving back by | field | can be filled in |
| ALD-0014 › Diesel day tank low-low, options › Edit › For at least, seconds (one of 2) | field | can be filled in |
| ALD-0014 › Diesel day tank low-low, options › Edit › P1Act now. Safety, product or a stopped line. | choice | is the one shown |
| ALD-0014 › Diesel day tank low-low, options › Edit › P2Act within 15 min, or the line may stop. | choice | changes what is shown |
| ALD-0014 › Diesel day tank low-low, options › Edit › P3Act this shift. | choice | changes what is shown |
| ALD-0014 › Diesel day tank low-low, options › Edit › Likely cause | field | can be filled in |
| ALD-0014 › Diesel day tank low-low, options › Edit › What to do | field | can be filled in |
| ALD-0014 › Diesel day tank low-low, options › Edit › First | select | opens its options |
| ALD-0014 › Diesel day tank low-low, options › Edit › If nobody answers | select | opens its options |
| ALD-0014 › Diesel day tank low-low, options › Edit › May be shelved | select | opens its options |
| ALD-0014 › Diesel day tank low-low, options › Edit › Cancel | button | works, and closes |
| ALD-0014 › Diesel day tank low-low, options › Edit › Save | button | says “Saved” |
| ALD-0014 › Diesel day tank low-low, options › Remove | menu item | says “Removed” |
| Reading | tab | is the one shown |
| Told | tab | changes what is shown |
| Activity | tab | changes what is shown |

## Interlock trips: List, Kanban and Gantt

### Frappe Factory: Interlock trips / List, Koyo 1

`/plants/koyo-1/trips`, board `TripList`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Interlock trips | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/plants/koyo-1/trips/view/list` |
| List › Kanban | menu item | goes to `/plants/koyo-1/trips/view/kanban` |
| Trip | field | can be filled in |
| Interlock | field | can be filled in |
| Status | select | opens its options: Any status; Draining; Sampling; Finding the cause |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Tripped (one of 2) | button | opens a window |
| Tripped › Sort by | select | opens its options: Trip |
| Columns | button | opens a window |
| Columns › Interlock | tick box | changes what is shown |
| Columns › Reading | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Detail | tick box | changes what is shown |
| Columns › Tripped | tick box | changes what is shown |
| Columns › Restarted | tick box | changes what is shown |
| Columns › Stopped for | tick box | changes what is shown |
| Columns › Quality hold | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “trips.csv: the rows shown. The file downloads in the app.” |
| no name (one of 8) | tick box | changes what is shown |
| Trip | button | changes what is shown |
| Interlock | button | changes what is shown |
| Reading | button | changes what is shown |
| Status | button | changes what is shown |
| Detail | button | changes what is shown |
| Stopped for | button | changes what is shown |
| TRIP-0007IL-01 Lead high-highAT-401 9.4 µg/LSamp | link | goes to `/plants/koyo-1/trips/TRIP-0007` |
| TRIP-0006IL-01 Lead high-highAT-401 8.6 µg/LClos | link | goes to `/plants/koyo-1/trips/TRIP-0006` |
| TRIP-0005IL-02 Turbidity highAT-303 4.3 NTUClose | link | goes to `/plants/koyo-1/trips/TRIP-0005` |
| TRIP-0004IL-03 UV intensity lowUV-301 64%ClosedL | link | goes to `/plants/koyo-1/trips/TRIP-0004` |
| TRIP-0003IL-01 Lead high-highAT-401 8.6 µg/LClos | link | goes to `/plants/koyo-1/trips/TRIP-0003` |
| TRIP-0002IL-03 UV intensity lowUV-301 64%ClosedL | link | goes to `/plants/koyo-1/trips/TRIP-0002` |
| TRIP-0001IL-02 Turbidity highAT-303 4.3 NTUClose | link | goes to `/plants/koyo-1/trips/TRIP-0001` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

## An interlock trip

### Frappe Factory: Trip, sampling

`/plants/koyo-1/trips/TRIP-0007`, board `Trip`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Interlock trips | link | goes to `/plants/koyo-1/trips/view` |
| TRIP-0007 | button | is the one shown |
| Report | button | says “The report of TRIP-0007 opens in the app, not in this preview” |
| Details | button | changes what is shown |
| T5 quarantine | button | changes what is shown |
| Linked records | button | changes what is shown |
| QH-0031 | link | goes to `/plants/koyo-1/holds/QH-0031` |
| STOP-1042 | link | goes to `/plants/koyo-1/downtime/STOP-1042` |
| RUN-0412 | link | goes to `/plants/koyo-1/production/RUN-0412` |
| Recovery | tab | is the one shown |
| Reading | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Sample 2 result, µg/L | field | can be filled in |
| Taken at | select | opens its options: 00:00; 00:15; 00:30; 00:45 |
| Sample point | select | opens its options: SP-1, after UV; SP-2, T4; SP-3, filler |
| Method | select | opens its options: Portable ASV meter; ICP-MS lab |
| Attach certificate or photo | button | opens the file picker of the device |

## Quality holds: List, Kanban and Gantt

### Frappe Factory: Quality holds / List, Koyo 1

`/plants/koyo-1/holds`, board `HoldList`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Quality holds | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/plants/koyo-1/holds/view/list` |
| List › Kanban | menu item | goes to `/plants/koyo-1/holds/view/kanban` |
| Hold product | button | opens a window |
| Hold product › Reason | field | can be filled in |
| Hold product › Run | select | opens its options: RUN-0412; RUN-0411; RUN-0410; RUN-0409 |
| Hold product › Quantity | field | can be filled in |
| Hold product › Made from | datetime-local | value  |
| Hold product › Made until | datetime-local | value  |
| Hold product › Inspector | select | opens its options: Grace O. |
| Hold product › Cancel | button | works, and closes |
| Hold | field | can be filled in |
| Raised by | select | opens its options: Any raised by; Interlock trip; Alarm rule; Routine check; By hand |
| Status | select | opens its options: Any status; On hold; Waiting for approval; Ready to close; Closed |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Sort | button | opens a window |
| Sort › Sort by (one of 2) | select | opens its options: Hold |
| Sort › Sort by › Hold › Sort by (one of 2) | select | opens its options |
| Sort › Sort by › Hold › Descending (one of 2) | button | changes what is shown |
| Sort › Sort by › Hold › Remove sort (one of 2) | button | changes what is shown |
| Sort › Sort by › Hold › Add sort | button | changes what is shown |
| Sort › Sort by › Hold › Clear sort | button | changes what is shown |
| Sort › Sort by › Reason | option | gone after another change |
| Sort › Sort by › Raised by | option | gone after another change |
| Sort › Sort by › Held | option | gone after another change |
| Sort › Descending (one of 2) | button | changes what is shown |
| Sort › Remove sort (one of 2) | button | changes what is shown |
| Sort › Add sort | button | changes what is shown |
| Sort › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Reason | tick box | changes what is shown |
| Columns › Raised by | tick box | changes what is shown |
| Columns › Held | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Outcome | tick box | changes what is shown |
| Columns › Opened | tick box | changes what is shown |
| Columns › Closed | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “holds.csv: the rows shown. The file downloads in the app.” |
| no name (one of 21) | tick box | changes what is shown |
| Hold | button | changes what is shown |
| Reason | button | changes what is shown |
| Raised by | button | changes what is shown |
| Held | button | changes what is shown |
| Status | button | changes what is shown |
| Outcome | button | changes what is shown |
| Opened | button | changes what is shown |
| QH-0031Lead trip, TRIP-0007Interlock trip256 bag | link | goes to `/plants/koyo-1/holds/QH-0031` |
| QH-0030Coliform plate failedRoutine check40 bags | link | goes to `/plants/koyo-1/holds/QH-0030` |
| QH-0029Lead trip, TRIP-0006Interlock trip430 bag | link | goes to `/plants/koyo-1/holds/QH-0029` |
| QH-0028Customer complaint, tasteBy hand120 bagsC | link | goes to `/plants/koyo-1/holds/QH-0028` |
| QH-0025Turbidity trip, TRIP-0005Interlock trip18 | link | goes to `/plants/koyo-1/holds/QH-0025` |
| QH-0023UV trip, TRIP-0004Interlock trip64 bagsCl | link | goes to `/plants/koyo-1/holds/QH-0023` |
| QH-0021Seal leakRoutine check35 bagsClosedRework | link | goes to `/plants/koyo-1/holds/QH-0021` |
| QH-0019Date code missingRoutine check210 bagsClo | link | goes to `/plants/koyo-1/holds/QH-0019` |
| QH-0018Coliform plate failedRoutine check40 bags | link | goes to `/plants/koyo-1/holds/QH-0018` |
| QH-0017Customer complaint, tasteBy hand120 bagsC | link | goes to `/plants/koyo-1/holds/QH-0017` |
| QH-0016Seal leakRoutine check35 bagsClosedRework | link | goes to `/plants/koyo-1/holds/QH-0016` |
| QH-0015Date code missingRoutine check210 bagsClo | link | goes to `/plants/koyo-1/holds/QH-0015` |
| QH-0014Customer complaint, tasteBy hand120 bagsC | link | goes to `/plants/koyo-1/holds/QH-0014` |
| QH-0013Seal leakRoutine check35 bagsClosedRework | link | goes to `/plants/koyo-1/holds/QH-0013` |
| QH-0012Date code missingRoutine check210 bagsClo | link | goes to `/plants/koyo-1/holds/QH-0012` |
| QH-0011Coliform plate failedRoutine check40 bags | link | goes to `/plants/koyo-1/holds/QH-0011` |
| QH-0010Seal leakRoutine check35 bagsClosedRework | link | goes to `/plants/koyo-1/holds/QH-0010` |
| QH-0009Date code missingRoutine check210 bagsClo | link | goes to `/plants/koyo-1/holds/QH-0009` |
| QH-0008Coliform plate failedRoutine check40 bags | link | goes to `/plants/koyo-1/holds/QH-0008` |
| QH-0007Customer complaint, tasteBy hand120 bagsC | link | goes to `/plants/koyo-1/holds/QH-0007` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

## A quality hold

### Frappe Factory: Hold, deciding lots

`/plants/koyo-1/holds/QH-0031`, board `QualityHold`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Quality holds | link | goes to `/plants/koyo-1/holds/view` |
| QH-0031 | button | is the one shown |
| Details | button | changes what is shown |
| TRIP-0007 | link | goes to `/plants/koyo-1/trips/TRIP-0007` |
| In ERPNext | button | changes what is shown |
| Lots | tab | is the one shown |
| Tests | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Decision for L1 | select | opens its options: Release; Release with deviation; Rework; Scrap |
| Decision for L2 | select | opens its options: Release with deviation; Rework; Scrap |
| Decision for L3 | select | opens its options: Release; Release with deviation; Rework; Scrap |

## Downtime: List and Gantt

### Frappe Factory: Downtime / List, Koyo 1

`/plants/koyo-1/downtime`, board `Downtime`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Downtime | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/plants/koyo-1/downtime/view/list` |
| List › Gantt | menu item | goes to `/plants/koyo-1/downtime/view/gantt` |
| Log downtime | button | opens a window |
| Log downtime › Machine | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| Log downtime › Reason | select | opens its options: Film change or splice; Jaw jam; Power dip; Cleaning |
| Log downtime › Stopped at | datetime-local | value  |
| Log downtime › Started again at | datetime-local | value  |
| Log downtime › Note | field | can be filled in |
| Log downtime › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| Log downtime › Cancel | button | works, and closes |
| Log downtime › Save | button | goes to `/plants/koyo-1/downtime/STOP-1043` |
| Machine | field | can be filled in |
| Status | select | opens its options: Any status; Stopped; Needs a reason; Over |
| Type | select | opens its options: Any type; Unplanned; Planned |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Started (one of 2) | button | opens a window |
| Started › Sort by | select | opens its options: Machine |
| Columns | button | opens a window |
| Columns › Reason | tick box | changes what is shown |
| Columns › Type | tick box | changes what is shown |
| Columns › Lost | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Logged by | tick box | changes what is shown |
| Columns › Started | tick box | changes what is shown |
| Columns › Ended | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “downtime.csv: the rows shown. The file downloads in the app.” |
| no name (one of 21) | tick box | changes what is shown |
| Machine | button | changes what is shown |
| Reason | button | changes what is shown |
| Type | button | changes what is shown |
| Lost | button | changes what is shown |
| Status | button | changes what is shown |
| Logged by | button | changes what is shown |
| All fillersQuality hold, interlock IL-01Unplanne | link | goes to `/plants/koyo-1/downtime/STOP-1042` |
| All fillersNot givenUnplanned3 minNeeds a reason | link | goes to `/plants/koyo-1/downtime/STOP-1040` |
| F4Film change or spliceUnplanned6 minOverKKemi E | link | goes to `/plants/koyo-1/downtime/STOP-1039` |
| F2Jaw jamUnplanned4 minOverSSani I.2 h ago | link | goes to `/plants/koyo-1/downtime/STOP-1036` |
| F9Maintenance, jaw heaterPlanned3 h 14 minStoppe | link | goes to `/plants/koyo-1/downtime/STOP-1034` |
| F7Not givenUnplanned2 minNeeds a reasonAAutomati | link | goes to `/plants/koyo-1/downtime/STOP-1033` |
| F9Seal temperature lowUnplanned14 minOverIIbrahi | link | goes to `/plants/koyo-1/downtime/STOP-1031` |
| F3Not givenUnplanned5 minNeeds a reasonAAutomati | link | goes to `/plants/koyo-1/downtime/STOP-1030` |
| F2Jaw jamUnplanned5 minOverSSani I.yesterday | link | goes to `/plants/koyo-1/downtime/STOP-1024` |
| F9Seal temperature lowUnplanned21 minOverIIbrahi | link | goes to `/plants/koyo-1/downtime/STOP-1028` |
| F4Film change or spliceUnplanned8 minOverKKemi E | link | goes to `/plants/koyo-1/downtime/STOP-1029` |
| F9Seal temperature lowUnplanned9 minOverIIbrahim | link | goes to `/plants/koyo-1/downtime/STOP-1020` |
| F4Film change or spliceUnplanned22 minOverKKemi  | link | goes to `/plants/koyo-1/downtime/STOP-1021` |
| F4Film change or spliceUnplanned17 minOverKKemi  | link | goes to `/plants/koyo-1/downtime/STOP-1022` |
| F2Jaw jamUnplanned19 minOverSSani I.2 days ago | link | goes to `/plants/koyo-1/downtime/STOP-1016` |
| F4Film change or spliceUnplanned10 minOverKKemi  | link | goes to `/plants/koyo-1/downtime/STOP-1013` |
| F4Film change or spliceUnplanned5 minOverKKemi E | link | goes to `/plants/koyo-1/downtime/STOP-1014` |
| F9Seal temperature lowUnplanned23 minOverIIbrahi | link | goes to `/plants/koyo-1/downtime/STOP-1012` |
| F4Film change or spliceUnplanned19 minOverKKemi  | link | goes to `/plants/koyo-1/downtime/STOP-1006` |
| F9Seal temperature lowUnplanned11 minOverIIbrahi | link | goes to `/plants/koyo-1/downtime/STOP-1004` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Machine stop, needs a reason

`/plants/koyo-1/downtime/STOP-1040`, board `StopReason`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Downtime | link | goes to `/plants/koyo-1/downtime/view` |
| STOP-1040 | button | is the one shown |
| Details | button | changes what is shown |
| Linked records | button | changes what is shown |
| RUN-0412 | link | goes to `/plants/koyo-1/production/RUN-0412` |
| Reason | tab | is the one shown |
| Activity | tab | changes what is shown |
| Film change or splice | choice | changes what is shown |
| Jaw jam | choice | changes what is shown |
| Power dip | choice | changes what is shown |
| Cleaning | choice | changes what is shown |
| Operator break | choice | changes what is shown |
| Seal temperature low | choice | changes what is shown |
| Waiting for film | choice | changes what is shown |
| No operator | choice | changes what is shown |
| Note | field | can be filled in |

## Maintenance: List, Kanban and Gantt

### Frappe Factory: Maintenance / List, all plants

`/maintenance`, board `CoMaint`

| Control | Kind | What it does |
| --- | --- | --- |
| Maintenance | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/maintenance/view/list` |
| List › Kanban | menu item | goes to `/maintenance/view/kanban` |
| New job | button | opens a window |
| New job › Job | field | can be filled in |
| New job › Device | select | opens its options: BH-1, Borehole pumpKoyo 1; T1, Raw water tankKoyo 1; P-101, Raw water pumpKoyo 1; MMF-101, Media filterKoyo 1 |
| New job › Kind | select | opens its options: Planned; Breakdown; Condition; Preventive |
| New job › Assigned to | select | opens its options: Ibrahim K.; Femi A.; Chidi O.; Sule M.; Sani D. |
| New job › Start | select | opens a window |
| New job › Start › Sunday, 1 November 2026 | gridcell | works, and closes |
| New job › Start › Monday, 2 November 2026 | gridcell | works, and closes |
| New job › Start › Tuesday, 3 November 2026 | gridcell | works, and closes |
| New job › Start › Wednesday, 4 November 2026 | gridcell | works, and closes |
| New job › Start › Thursday, 5 November 2026 | gridcell | works, and closes |
| New job › Start › Friday, 6 November 2026 | gridcell | works, and closes |
| New job › Start › Saturday, 7 November 2026 | gridcell | works, and closes |
| New job › Start › Sunday, 8 November 2026 | gridcell | works, and closes |
| New job › Start › Monday, 9 November 2026 | gridcell | works, and closes |
| New job › Start › Tuesday, 10 November 2026 | gridcell | works, and closes |
| New job › Start › Wednesday, 11 November 2026 | gridcell | works, and closes |
| New job › Start › Thursday, 12 November 2026 | gridcell | works, and closes |
| New job › Start › Friday, 13 November 2026 | gridcell | works, and closes |
| New job › Start › Saturday, 14 November 2026 | gridcell | works, and closes |
| New job › Start › Sunday, 15 November 2026 | gridcell | works, and closes |
| New job › Start › Monday, 16 November 2026 | gridcell | works, and closes |
| New job › Start › Tuesday, 17 November 2026 | gridcell | works, and closes |
| New job › Start › Wednesday, 18 November 2026 | gridcell | works, and closes |
| New job › Start › Thursday, 19 November 2026 | gridcell | works, and closes |
| New job › Start › Friday, 20 November 2026 | gridcell | works, and closes |
| New job › Start › Saturday, 21 November 2026 | gridcell | works, and closes |
| New job › Start › Sunday, 22 November 2026 | gridcell | works, and closes |
| New job › Start › Monday, 23 November 2026 | gridcell | works, and closes |
| New job › Start › Tuesday, 24 November 2026 | gridcell | works, and closes |
| New job › Start › Wednesday, 25 November 2026 | gridcell | works, and closes |
| New job › Start › Thursday, 26 November 2026 | gridcell | works, and closes |
| New job › Start › Friday, 27 November 2026 | gridcell | works, and closes |
| New job › Start › Saturday, 28 November 2026 | gridcell | works, and closes |
| New job › Start › Sunday, 29 November 2026 | gridcell | works, and closes |
| New job › Start › Monday, 30 November 2026 | gridcell | works, and closes |
| New job › Start › Tuesday, 1 December 2026 | gridcell | works, and closes |
| New job › Start › Wednesday, 2 December 2026 | gridcell | works, and closes |
| New job › Start › Thursday, 3 December 2026 | gridcell | works, and closes |
| New job › Start › Friday, 4 December 2026 | gridcell | works, and closes |
| New job › Start › Saturday, 5 December 2026 | gridcell | works, and closes |
| New job › Start › Sunday, 6 December 2026 | gridcell | works, and closes |
| New job › Start › Monday, 7 December 2026 | gridcell | works, and closes |
| New job › Start › Tuesday, 8 December 2026 | gridcell | works, and closes |
| New job › Start › Wednesday, 9 December 2026 | gridcell | works, and closes |
| New job › Start › Thursday, 10 December 2026 | gridcell | works, and closes |
| New job › Start › Friday, 11 December 2026 | gridcell | works, and closes |
| New job › Start › Saturday, 12 December 2026 | gridcell | works, and closes |
| New job › Start › cycle-calendar-view | button | opens its options |
| New job › Start › cycle-calendar-view › Jan | button | works, and closes |
| New job › Start › cycle-calendar-view › Feb | button | works, and closes |
| New job › Start › cycle-calendar-view › Mar | button | works, and closes |
| New job › Start › cycle-calendar-view › Apr | button | works, and closes |
| New job › Start › previous | button | changes what is shown |
| New job › Start › Today | button | works, and closes |
| New job › Start › next | button | changes what is shown |
| New job › Due | select | opens a window |
| New job › Due › Sunday, 1 November 2026 | gridcell | works, and closes |
| New job › Due › Monday, 2 November 2026 | gridcell | works, and closes |
| New job › Due › Tuesday, 3 November 2026 | gridcell | works, and closes |
| New job › Due › Wednesday, 4 November 2026 | gridcell | works, and closes |
| New job › Due › Thursday, 5 November 2026 | gridcell | works, and closes |
| New job › Due › Friday, 6 November 2026 | gridcell | works, and closes |
| New job › Due › Saturday, 7 November 2026 | gridcell | works, and closes |
| New job › Due › Sunday, 8 November 2026 | gridcell | works, and closes |
| New job › Due › Monday, 9 November 2026 | gridcell | works, and closes |
| New job › Due › Tuesday, 10 November 2026 | gridcell | works, and closes |
| New job › Due › Wednesday, 11 November 2026 | gridcell | works, and closes |
| New job › Due › Thursday, 12 November 2026 | gridcell | works, and closes |
| New job › Due › Friday, 13 November 2026 | gridcell | works, and closes |
| New job › Due › Saturday, 14 November 2026 | gridcell | works, and closes |
| New job › Due › Sunday, 15 November 2026 | gridcell | works, and closes |
| New job › Due › Monday, 16 November 2026 | gridcell | works, and closes |
| New job › Due › Tuesday, 17 November 2026 | gridcell | works, and closes |
| New job › Due › Wednesday, 18 November 2026 | gridcell | works, and closes |
| New job › Due › Thursday, 19 November 2026 | gridcell | works, and closes |
| New job › Due › Friday, 20 November 2026 | gridcell | works, and closes |
| New job › Due › Saturday, 21 November 2026 | gridcell | works, and closes |
| New job › Due › Sunday, 22 November 2026 | gridcell | works, and closes |
| New job › Due › Monday, 23 November 2026 | gridcell | works, and closes |
| New job › Due › Tuesday, 24 November 2026 | gridcell | works, and closes |
| New job › Due › Wednesday, 25 November 2026 | gridcell | works, and closes |
| New job › Due › Thursday, 26 November 2026 | gridcell | works, and closes |
| New job › Due › Friday, 27 November 2026 | gridcell | works, and closes |
| New job › Due › Saturday, 28 November 2026 | gridcell | works, and closes |
| New job › Due › Sunday, 29 November 2026 | gridcell | works, and closes |
| New job › Due › Monday, 30 November 2026 | gridcell | works, and closes |
| New job › Due › Tuesday, 1 December 2026 | gridcell | works, and closes |
| New job › Due › Wednesday, 2 December 2026 | gridcell | works, and closes |
| New job › Due › Thursday, 3 December 2026 | gridcell | works, and closes |
| New job › Due › Friday, 4 December 2026 | gridcell | works, and closes |
| New job › Due › Saturday, 5 December 2026 | gridcell | works, and closes |
| New job › Due › Sunday, 6 December 2026 | gridcell | works, and closes |
| New job › Due › Monday, 7 December 2026 | gridcell | works, and closes |
| New job › Due › Tuesday, 8 December 2026 | gridcell | works, and closes |
| New job › Due › Wednesday, 9 December 2026 | gridcell | works, and closes |
| New job › Due › Thursday, 10 December 2026 | gridcell | works, and closes |
| New job › Due › Friday, 11 December 2026 | gridcell | works, and closes |
| New job › Due › Saturday, 12 December 2026 | gridcell | works, and closes |
| New job › Due › cycle-calendar-view | button | opens its options |
| New job › Due › cycle-calendar-view › Jan | button | works, and closes |
| New job › Due › cycle-calendar-view › Feb | button | works, and closes |
| New job › Due › cycle-calendar-view › Mar | button | works, and closes |
| New job › Due › cycle-calendar-view › Apr | button | works, and closes |
| New job › Due › previous | button | changes what is shown |
| New job › Due › Today | button | works, and closes |
| New job › Due › next | button | changes what is shown |
| New job › Notes | field | can be filled in |
| New job › Show popup | button | opens its options: BH-1, Borehole pumpKoyo 1; T1, Raw water tankKoyo 1; P-101, Raw water pumpKoyo 1; MMF-101, Media filterKoyo 1 |
| New job › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line |
| Job | field | can be filled in |
| Kind | select | opens its options: Any kind; Breakdown; Condition; Planned; Preventive |
| Status | select | opens its options: Any status; Open; In progress; Waiting for parts; Overdue; Done |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Field | select | opens its options: Job |
| Filter › Field › Job › Field | select | opens its options |
| Filter › Field › Job › Condition | select | opens its options |
| Filter › Field › Job › Value | field | can be filled in |
| Filter › Field › Job › Remove filter | button | changes what is shown |
| Filter › Field › Job › Add filter | button | changes what is shown |
| Filter › Field › Job › Clear all | button | changes what is shown |
| Filter › Field › Machine | option | gone after another change |
| Filter › Field › Line | option | gone after another change |
| Filter › Field › Kind | option | gone after another change |
| Filter › Condition | select | opens its options: is |
| Filter › Condition › is › Field | select | opens its options |
| Filter › Condition › is › Condition | select | opens its options |
| Filter › Condition › is › Value | select | opens its options |
| Filter › Condition › is › Remove filter | button | changes what is shown |
| Filter › Condition › is › Add filter | button | changes what is shown |
| Filter › Condition › is › Clear all | button | changes what is shown |
| Filter › Condition › is not | option | gone after another change |
| Filter › Condition › is set | option | gone after another change |
| Filter › Condition › is not set | option | gone after another change |
| Filter › Value | select | opens its options: Open |
| Filter › Value › Open › Field | select | opens its options |
| Filter › Value › Open › Condition | select | opens its options |
| Filter › Value › Open › Value | select | opens its options |
| Filter › Value › Open › Remove filter | button | changes what is shown |
| Filter › Value › Open › Add filter | button | changes what is shown |
| Filter › Value › Open › Clear all | button | changes what is shown |
| Filter › Value › In progress | option | gone after another change |
| Filter › Value › Waiting for parts | option | gone after another change |
| Filter › Value › Overdue | option | gone after another change |
| Filter › Value › Done | option | gone after another change |
| Filter › Remove filter | button | changes what is shown |
| Filter › Add filter | button | changes what is shown |
| Filter › Clear all | button | changes what is shown |
| Clear filters | button | changes what is shown |
| Due (one of 2) | button | opens a window |
| Due › Sort by | select | opens its options: Job; Machine; Plant; Line |
| Due › Ascending | button | changes what is shown |
| Due › Remove sort | button | changes what is shown |
| Due › Add sort | button | changes what is shown |
| Due › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Machine | tick box | changes what is shown |
| Columns › Plant | tick box | changes what is shown |
| Columns › Line | tick box | changes what is shown |
| Columns › Kind | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Assigned to | tick box | changes what is shown |
| Columns › Planned start | tick box | changes what is shown |
| Columns › Due | tick box | changes what is shown |
| Columns › ID | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “maintenance.csv: the rows shown. The file downloads in the app.” |
| no name (one of 11) | tick box | changes what is shown |
| Job | button | changes what is shown |
| Machine | button | changes what is shown |
| Plant | button | changes what is shown |
| Kind | button | changes what is shown |
| Status | button | changes what is shown |
| Assigned to | button | changes what is shown |
| Clean the membranes in placeRO-1Plant BPreventiv | link | goes to `/plants/plant-b/jobs/MNT-0080` |
| Inspect motor and screw after the overloadEX-3Oi | link | goes to `/plants/oil-mill/jobs/MNT-0087` |
| Check the cooling pad pump and floatH3-PADPoultr | link | goes to `/plants/poultry-farm/jobs/MNT-0089` |
| Replace the jaw heater, test 40 sachetsF9Koyo 1P | link | goes to `/plants/koyo-1/jobs/MNT-0088` |
| Backwash the carbon filterCF-102Koyo 1ConditionO | link | goes to `/plants/koyo-1/jobs/MNT-0090` |
| Refill antiscalant from MR-0193DS-1Koyo 1Planned | link | goes to `/plants/koyo-1/jobs/MNT-0091` |
| Bearing check, every 500 hW-2Rice millPreventive | link | goes to `/plants/rice-mill/jobs/MNT-0085` |
| Grease the elevator bearingsE-1Rice millPreventi | link | goes to `/plants/rice-mill/jobs/MNT-0092` |
| Service the generator, every 250 hGEN-1Koyo 1Pre | link | goes to `/plants/koyo-1/jobs/MNT-0093` |
| Calibrate the lead analyserAT-401Koyo 1Preventiv | link | goes to `/plants/koyo-1/jobs/MNT-0094` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

## Resources: water, power and consumables

### Frappe Factory: Resources, on the generator

`/plants/koyo-1/resources`, board `Resources`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Resources | button | is the one shown |
| Request materials | button | opens a window |
| Request materials › Needed by | select | opens a window |
| Request materials › Needed by › Sunday, 1 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Monday, 2 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Tuesday, 3 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Wednesday, 4 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Thursday, 5 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Friday, 6 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Saturday, 7 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Sunday, 8 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Monday, 9 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Tuesday, 10 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Wednesday, 11 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Thursday, 12 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Friday, 13 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Saturday, 14 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Sunday, 15 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Monday, 16 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Tuesday, 17 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Wednesday, 18 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Thursday, 19 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Friday, 20 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Saturday, 21 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Sunday, 22 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Monday, 23 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Tuesday, 24 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Wednesday, 25 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Thursday, 26 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Friday, 27 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Saturday, 28 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Sunday, 29 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Monday, 30 November 2026 | gridcell | works, and closes |
| Request materials › Needed by › Tuesday, 1 December 2026 | gridcell | works, and closes |
| Request materials › Needed by › Wednesday, 2 December 2026 | gridcell | works, and closes |
| Request materials › Needed by › Thursday, 3 December 2026 | gridcell | works, and closes |
| Request materials › Needed by › Friday, 4 December 2026 | gridcell | works, and closes |
| Request materials › Needed by › Saturday, 5 December 2026 | gridcell | works, and closes |
| Request materials › Needed by › Sunday, 6 December 2026 | gridcell | works, and closes |
| Request materials › Needed by › Monday, 7 December 2026 | gridcell | works, and closes |
| Request materials › Needed by › Tuesday, 8 December 2026 | gridcell | works, and closes |
| Request materials › Needed by › Wednesday, 9 December 2026 | gridcell | works, and closes |
| Request materials › Needed by › Thursday, 10 December 2026 | gridcell | works, and closes |
| Request materials › Needed by › Friday, 11 December 2026 | gridcell | works, and closes |
| Request materials › Needed by › Saturday, 12 December 2026 | gridcell | works, and closes |
| Request materials › Needed by › cycle-calendar-view | button | opens its options |
| Request materials › Needed by › cycle-calendar-view › Jan | button | works, and closes |
| Request materials › Needed by › cycle-calendar-view › Feb | button | works, and closes |
| Request materials › Needed by › cycle-calendar-view › Mar | button | works, and closes |
| Request materials › Needed by › cycle-calendar-view › Apr | button | works, and closes |
| Request materials › Needed by › previous | button | changes what is shown |
| Request materials › Needed by › Today | button | works, and closes |
| Request materials › Needed by › next | button | changes what is shown |
| Request materials › For warehouse | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Request materials › ANTI-25L, Quantity | field | can be filled in |
| Request materials › CACL2-25L, Quantity | field | can be filled in |
| Request materials › NAHCO3-25, Quantity | field | can be filled in |
| Request materials › ANTI-25L, options | button | opens a menu |
| Request materials › ANTI-25L, options › Remove | menu item | opens a window |
| Request materials › ANTI-25L, options › Remove › Needed by | select | opens a window |
| Request materials › ANTI-25L, options › Remove › For warehouse | select | opens its options |
| Request materials › ANTI-25L, options › Remove › CACL2-25L, Quantity | field | can be filled in |
| Request materials › ANTI-25L, options › Remove › NAHCO3-25, Quantity | field | can be filled in |
| Request materials › ANTI-25L, options › Remove › CACL2-25L, options | button | opens a menu |
| Request materials › ANTI-25L, options › Remove › NAHCO3-25, options | button | opens a menu |
| Request materials › ANTI-25L, options › Remove › Cancel | button | works, and closes |
| Request materials › ANTI-25L, options › Remove › Request | button | says “Material Request sent to ERPNext” |
| Request materials › CACL2-25L, options | button | opens a menu |
| Request materials › CACL2-25L, options › Remove | menu item | opens a window |
| Request materials › CACL2-25L, options › Remove › Needed by | select | opens a window |
| Request materials › CACL2-25L, options › Remove › For warehouse | select | opens its options |
| Request materials › CACL2-25L, options › Remove › ANTI-25L, Quantity | field | can be filled in |
| Request materials › CACL2-25L, options › Remove › NAHCO3-25, Quantity | field | can be filled in |
| Request materials › CACL2-25L, options › Remove › ANTI-25L, options | button | opens a menu |
| Request materials › CACL2-25L, options › Remove › NAHCO3-25, options | button | opens a menu |
| Request materials › CACL2-25L, options › Remove › Cancel | button | works, and closes |
| Request materials › CACL2-25L, options › Remove › Request | button | says “Material Request sent to ERPNext” |
| Request materials › NAHCO3-25, options | button | opens a menu |
| Request materials › NAHCO3-25, options › Remove | menu item | opens a window |
| Request materials › NAHCO3-25, options › Remove › Needed by | select | opens a window |
| Request materials › NAHCO3-25, options › Remove › For warehouse | select | opens its options |
| Request materials › NAHCO3-25, options › Remove › ANTI-25L, Quantity | field | can be filled in |
| Request materials › NAHCO3-25, options › Remove › CACL2-25L, Quantity | field | can be filled in |
| Request materials › NAHCO3-25, options › Remove › ANTI-25L, options | button | opens a menu |
| Request materials › NAHCO3-25, options › Remove › CACL2-25L, options | button | opens a menu |
| Request materials › NAHCO3-25, options › Remove › Cancel | button | works, and closes |
| Request materials › NAHCO3-25, options › Remove › Request | button | says “Material Request sent to ERPNext” |
| Request materials › Cancel | button | works, and closes |
| Request materials › Request | button | says “Material Request sent to ERPNext” |
| Edit layout | link | goes to `/plants/koyo-1/layout/koyo-1-utilities` |
| AntiscalantDP-1, before RO38 L1.7 L/h22 h48 h2 d | row | goes to `/plants/koyo-1/resources/ANTI-25L` |
| Mineral A, CaCl₂DP-3A46 L1.2 L/h38 h48 h4 drums  | row | goes to `/plants/koyo-1/resources/CACL2-25L` |
| Mineral B, NaHCO₃DP-3B51 L1.2 L/h42 h48 h6 bags  | row | goes to `/plants/koyo-1/resources/NAHCO3-25` |
| Mineral C, MgSO₄DP-3C60 L0.8 L/h3.1 days48 h5 ba | row | goes to `/plants/koyo-1/resources/MGSO4-25` |
| Sachet film 320 mmFillers F1 to F1052 rolls34 a  | row | goes to `/plants/koyo-1/resources/FILM-320` |
| Cartridge filter 5 µmCF-2019 days oldΔP 0.6 of 1 | row | goes to `/plants/koyo-1/resources/CART-5U` |
| Cartridge filter 1 µmCF-3019 days oldΔP 0.3 of 1 | row | goes to `/plants/koyo-1/resources/CART-1U` |
| UV lampUV-3016,920 h24 h a day87 days30 days1 sp | row | goes to `/plants/koyo-1/resources/UV-LAMP` |
| DieselGen-1, tank DT-1560 L13.7 L/h41 h36 hNone | row | goes to `/plants/koyo-1/resources/DIESEL` |

### Frappe Factory: A consumable: antiscalant

`/plants/koyo-1/resources/ANTI-25L`, board `Resource`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Resources | link | goes to `/plants/koyo-1/resources` |
| ANTI-25L | button | changes what is shown |
| Open in ERPNext | button | says “Antiscalant opens in the app, not in this preview” |
| Request | button | opens a window |
| Request › Needed by | select | opens a window |
| Request › Needed by › Sunday, 1 November 2026 | gridcell | works, and closes |
| Request › Needed by › Monday, 2 November 2026 | gridcell | works, and closes |
| Request › Needed by › Tuesday, 3 November 2026 | gridcell | works, and closes |
| Request › Needed by › Wednesday, 4 November 2026 | gridcell | works, and closes |
| Request › Needed by › Thursday, 5 November 2026 | gridcell | works, and closes |
| Request › Needed by › Friday, 6 November 2026 | gridcell | works, and closes |
| Request › Needed by › Saturday, 7 November 2026 | gridcell | works, and closes |
| Request › Needed by › Sunday, 8 November 2026 | gridcell | works, and closes |
| Request › Needed by › Monday, 9 November 2026 | gridcell | works, and closes |
| Request › Needed by › Tuesday, 10 November 2026 | gridcell | works, and closes |
| Request › Needed by › Wednesday, 11 November 2026 | gridcell | works, and closes |
| Request › Needed by › Thursday, 12 November 2026 | gridcell | works, and closes |
| Request › Needed by › Friday, 13 November 2026 | gridcell | works, and closes |
| Request › Needed by › Saturday, 14 November 2026 | gridcell | works, and closes |
| Request › Needed by › Sunday, 15 November 2026 | gridcell | works, and closes |
| Request › Needed by › Monday, 16 November 2026 | gridcell | works, and closes |
| Request › Needed by › Tuesday, 17 November 2026 | gridcell | works, and closes |
| Request › Needed by › Wednesday, 18 November 2026 | gridcell | works, and closes |
| Request › Needed by › Thursday, 19 November 2026 | gridcell | works, and closes |
| Request › Needed by › Friday, 20 November 2026 | gridcell | works, and closes |
| Request › Needed by › Saturday, 21 November 2026 | gridcell | works, and closes |
| Request › Needed by › Sunday, 22 November 2026 | gridcell | works, and closes |
| Request › Needed by › Monday, 23 November 2026 | gridcell | works, and closes |
| Request › Needed by › Tuesday, 24 November 2026 | gridcell | works, and closes |
| Request › Needed by › Wednesday, 25 November 2026 | gridcell | works, and closes |
| Request › Needed by › Thursday, 26 November 2026 | gridcell | works, and closes |
| Request › Needed by › Friday, 27 November 2026 | gridcell | works, and closes |
| Request › Needed by › Saturday, 28 November 2026 | gridcell | works, and closes |
| Request › Needed by › Sunday, 29 November 2026 | gridcell | works, and closes |
| Request › Needed by › Monday, 30 November 2026 | gridcell | works, and closes |
| Request › Needed by › Tuesday, 1 December 2026 | gridcell | works, and closes |
| Request › Needed by › Wednesday, 2 December 2026 | gridcell | works, and closes |
| Request › Needed by › Thursday, 3 December 2026 | gridcell | works, and closes |
| Request › Needed by › Friday, 4 December 2026 | gridcell | works, and closes |
| Request › Needed by › Saturday, 5 December 2026 | gridcell | works, and closes |
| Request › Needed by › Sunday, 6 December 2026 | gridcell | works, and closes |
| Request › Needed by › Monday, 7 December 2026 | gridcell | works, and closes |
| Request › Needed by › Tuesday, 8 December 2026 | gridcell | works, and closes |
| Request › Needed by › Wednesday, 9 December 2026 | gridcell | works, and closes |
| Request › Needed by › Thursday, 10 December 2026 | gridcell | works, and closes |
| Request › Needed by › Friday, 11 December 2026 | gridcell | works, and closes |
| Request › Needed by › Saturday, 12 December 2026 | gridcell | works, and closes |
| Request › Needed by › cycle-calendar-view | button | opens its options |
| Request › Needed by › cycle-calendar-view › Jan | button | works, and closes |
| Request › Needed by › cycle-calendar-view › Feb | button | works, and closes |
| Request › Needed by › cycle-calendar-view › Mar | button | works, and closes |
| Request › Needed by › cycle-calendar-view › Apr | button | works, and closes |
| Request › Needed by › previous | button | changes what is shown |
| Request › Needed by › Today | button | works, and closes |
| Request › Needed by › next | button | changes what is shown |
| Request › For warehouse | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Request › ANTI-25L, Quantity | field | can be filled in |
| Request › ANTI-25L, options | button | opens a menu |
| Request › ANTI-25L, options › Remove | menu item | opens a window |
| Request › ANTI-25L, options › Remove › Needed by | select | opens a window |
| Request › ANTI-25L, options › Remove › For warehouse | select | opens its options |
| Request › ANTI-25L, options › Remove › Cancel | button | works, and closes |
| Request › ANTI-25L, options › Remove › Request | button | says “Material Request sent to ERPNext” |
| Request › Cancel | button | works, and closes |
| Request › Request | button | says “Material Request sent to ERPNext” |
| Log a refill | button | opens a window |
| Log a refill › Amount | field | can be filled in |
| Log a refill › Batch | field | can be filled in |
| Log a refill › Note | field | can be filled in |
| Log a refill › Cancel | button | works, and closes |
| Log a refill › Log refill | button | says “Refill logged. ERPNext has the stock entry” |
| Stock | button | changes what is shown |
| In ERPNext | button | changes what is shown |
| Stock | tab | is the one shown |
| Refills | tab | changes what is shown |
| Activity | tab | changes what is shown |

## Trends

### Frappe Factory: Trends, Koyo 1

`/plants/koyo-1/trends`, board `Trends`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Trends | button | changes what is shown |
| Export CSV | button | says “trends-koyo-1-8h.csv: the rows shown. The file downloads in the app.” |
| 1 h | choice | changes what is shown |
| 8 h | choice | changes what is shown |
| 24 h | choice | changes what is shown |
| 7 days | choice | changes what is shown |
| 30 days | choice | changes what is shown |
| Tags | button | opens its options |
| Tags › Select tags | select | searches the options, which are open |
| Tags › Grid loadEM-1.KW | option | changes what is shown |
| Tags › Generator loadGEN-1.KW | option | changes what is shown |
| Tags › Diesel day tankLT-901.LVL | option | changes what is shown |
| Lead and polishing | button | opens a menu |
| Lead and polishing › Lead and polishing | menu item | works, and closes |
| Lead and polishing › RO health | menu item | works, and closes |
| Show events | switch | changes what is shown |
| LeadAT-401.LEADµg/L2.11.41.849.1 | row | goes to `/plants/koyo-1/tags/AT-401.LEAD` |
| T4 verification levelLT-401.LVL%0061.969.2 | row | goes to `/plants/koyo-1/tags/LT-401.LVL` |
| T5 quarantine levelLT-501.LVL%465.77.646 | row | goes to `/plants/koyo-1/tags/LT-501.LVL` |

## Shift handover

### Frappe Factory: Shift handover, draft

`/plants/koyo-1/handover`, board `Handover`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Shift handovers | link | goes to `/plants/koyo-1/handovers/view` |
| Morning to afternoon | button | is the one shown |
| Submit handover | button | says “Handover submitted. Bola N. is told” |
| Details | button | changes what is shown |
| RUN-0412 | link | goes to `/plants/koyo-1/production/RUN-0412` |
| Crew | button | changes what is shown |
| Last handover | button | changes what is shown |
| Shift | tab | is the one shown |
| Handed over | tab | changes what is shown |
| Checks | tab | changes what is shown |
| Activity | tab | changes what is shown |
| TRIP-0007 is still openLead interlock at 08:14,  | row | goes to `/plants/koyo-1/trips/TRIP-0007` |
| 3 stops have no reasonAll fillers at 07:40, F7 a | row | goes to `/plants/koyo-1/downtime/view?state=Needs+a+reason` |
| Antiscalant 22 h, diesel 41 hMR-0193 is raised f | row | goes to `/plants/koyo-1/resources` |
| Safety and quality | field | can be filled in |
| Anything else | field | can be filled in |

### Frappe Factory: Shift handovers / List

`/plants/koyo-1/handovers`, board `HandoverHistory`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Shift handovers | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/plants/koyo-1/handovers/view/list` |
| List › Kanban | menu item | goes to `/plants/koyo-1/handovers/view/kanban` |
| Handover | field | can be filled in |
| From | field | can be filled in |
| Status | select | opens its options: Any status; Draft; Submitted; Signed; Signed late |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Shift change (one of 2) | button | opens a window |
| Shift change › Sort by | select | opens its options: Handover |
| Columns | button | opens a window |
| Columns › Shift change | tick box | changes what is shown |
| Columns › From | tick box | changes what is shown |
| Columns › To | tick box | changes what is shown |
| Columns › Open items | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Signed | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “handovers.csv: the rows shown. The file downloads in the app.” |
| no name (one of 21) | tick box | changes what is shown |
| Handover | button | changes what is shown |
| From | button | changes what is shown |
| To | button | changes what is shown |
| Open items | button | changes what is shown |
| Status | button | changes what is shown |
| Signed | button | changes what is shown |
| Morning to afternoonin 5 hMMusa A.BBola N.6Draft | link | goes to `/plants/koyo-1/handover/HO-412` |
| Night to morning3 h agoIIbrahim K.MMusa A.3Signe | link | goes to `/plants/koyo-1/handover/HO-411` |
| Afternoon to nightyesterdayBBola N.IIbrahim K.1S | link | goes to `/plants/koyo-1/handover/HO-410` |
| Morning to afternoonyesterdayMMusa A.BBola N.4Si | link | goes to `/plants/koyo-1/handover/HO-409` |
| Night to morningyesterdayIIbrahim K.MMusa A.2Sig | link | goes to `/plants/koyo-1/handover/HO-408` |
| Afternoon to night2 days agoBBola N.IIbrahim K.0 | link | goes to `/plants/koyo-1/handover/HO-407` |
| Morning to afternoon2 days agoMMusa A.BBola N.3S | link | goes to `/plants/koyo-1/handover/HO-406` |
| Night to morning2 days agoIIbrahim K.MMusa A.1Si | link | goes to `/plants/koyo-1/handover/HO-405` |
| Afternoon to night3 days agoBBola N.IIbrahim K.4 | link | goes to `/plants/koyo-1/handover/HO-404` |
| Morning to afternoon3 days agoMMusa A.BBola N.2S | link | goes to `/plants/koyo-1/handover/HO-403` |
| Night to morning3 days agoIIbrahim K.MMusa A.0Si | link | goes to `/plants/koyo-1/handover/HO-402` |
| Afternoon to night4 days agoBBola N.IIbrahim K.3 | link | goes to `/plants/koyo-1/handover/HO-401` |
| Morning to afternoon4 days agoMMusa A.BBola N.1S | link | goes to `/plants/koyo-1/handover/HO-400` |
| Night to morning4 days agoIIbrahim K.MMusa A.4Si | link | goes to `/plants/koyo-1/handover/HO-399` |
| Afternoon to night5 days agoBBola N.IIbrahim K.2 | link | goes to `/plants/koyo-1/handover/HO-398` |
| Morning to afternoon5 days agoMMusa A.BBola N.0S | link | goes to `/plants/koyo-1/handover/HO-397` |
| Night to morning5 days agoIIbrahim K.MMusa A.3Si | link | goes to `/plants/koyo-1/handover/HO-396` |
| Afternoon to night6 days agoBBola N.IIbrahim K.1 | link | goes to `/plants/koyo-1/handover/HO-395` |
| Morning to afternoon6 days agoMMusa A.BBola N.4S | link | goes to `/plants/koyo-1/handover/HO-394` |
| Night to morning6 days agoIIbrahim K.MMusa A.2Si | link | goes to `/plants/koyo-1/handover/HO-393` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

## Devices, tags, interlocks, positions, symbols

### Frappe Factory: Devices / List

`/plants/koyo-1/devices`, board `Devices`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Devices | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/plants/koyo-1/devices/view/list` |
| List › Kanban | menu item | goes to `/plants/koyo-1/devices/view/kanban` |
| Add device | button | opens a window |
| Add device › Asset | select | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Add device › Code | field | can be filled in |
| Add device › Part of | select | opens its options: Nothing; BH-1; T1; P-101 |
| Add device › Icon | select | opens its options: AnalyserGeneral; BaggerGeneral; Belt conveyorGeneral; Borehole pumpWater and beverage |
| Add device › Edge device | select | opens its options: Nothing, it has no signal; F11Filler 11; LT-902Second diesel tank level; AC-1Air compressor |
| Add device › Show popup (one of 3) | button | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Add device › Cancel | button | works, and closes |
| Asset | field | can be filled in |
| Code | field | can be filled in |
| Location | field | can be filled in |
| Status | select | opens its options: Any status; No data; Not linked; Reporting; Not read; Ignored |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Field | select | opens its options: Asset |
| Filter › Field › Asset › Field | select | opens its options |
| Filter › Field › Asset › Condition | select | opens its options |
| Filter › Field › Asset › Value | field | can be filled in |
| Filter › Field › Asset › Remove filter | button | changes what is shown |
| Filter › Field › Asset › Add filter | button | changes what is shown |
| Filter › Field › Asset › Clear all | button | changes what is shown |
| Filter › Field › Code | option | gone after another change |
| Filter › Field › Location | option | gone after another change |
| Filter › Field › Read from | option | gone after another change |
| Filter › Condition | select | opens its options: is |
| Filter › Condition › is › Field | select | opens its options |
| Filter › Condition › is › Condition | select | opens its options |
| Filter › Condition › is › Value | select | opens its options |
| Filter › Condition › is › Remove filter | button | changes what is shown |
| Filter › Condition › is › Add filter | button | changes what is shown |
| Filter › Condition › is › Clear all | button | changes what is shown |
| Filter › Condition › is not | option | gone after another change |
| Filter › Condition › is set | option | gone after another change |
| Filter › Condition › is not set | option | gone after another change |
| Filter › Value | select | opens its options: No data |
| Filter › Value › No data › Field | select | opens its options |
| Filter › Value › No data › Condition | select | opens its options |
| Filter › Value › No data › Value | select | opens its options |
| Filter › Value › No data › Remove filter | button | changes what is shown |
| Filter › Value › No data › Add filter | button | changes what is shown |
| Filter › Value › No data › Clear all | button | changes what is shown |
| Filter › Value › Not linked | option | gone after another change |
| Filter › Value › Reporting | option | gone after another change |
| Filter › Value › Not read | option | gone after another change |
| Filter › Value › Ignored | option | gone after another change |
| Filter › Remove filter | button | changes what is shown |
| Filter › Add filter | button | changes what is shown |
| Filter › Clear all | button | changes what is shown |
| Clear filters | button | changes what is shown |
| Status (one of 2) | button | opens a window |
| Status › Sort by | select | opens its options: Code; Location; Read from; Edge device |
| Status › Ascending | button | changes what is shown |
| Status › Remove sort | button | changes what is shown |
| Status › Add sort | button | changes what is shown |
| Status › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Code | tick box | changes what is shown |
| Columns › Location | tick box | changes what is shown |
| Columns › Read from | tick box | changes what is shown |
| Columns › Edge device | tick box | changes what is shown |
| Columns › Tags | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Last data | tick box | changes what is shown |
| Columns › Asset status | tick box | changes what is shown |
| Columns › Asset ID | tick box | changes what is shown |
| Columns › Item | tick box | changes what is shown |
| Columns › Part of | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “devices.csv: the rows shown. The file downloads in the app.” |
| More › Config versions | menu item | goes to `/plants/koyo-1/config-versions/view` |
| no name (one of 21) | tick box | changes what is shown |
| Asset | button | changes what is shown |
| Code | button | changes what is shown |
| Location | button | changes what is shown |
| Read from | button | changes what is shown |
| Edge device | button | changes what is shown |
| Tags | button | changes what is shown |
| Last data | button | changes what is shown |
| kWhGrid energy meterEM-1Power room - Koyo 1OpsEd | link | goes to `/plants/koyo-1/devices/EM-1` |
| Filler 11F11OpsEdge K1F114Not linked48 min ago | link | goes to `/plants/koyo-1/devices/F11` |
| LTSecond diesel tank levelLT-902OpsEdge K1LT-902 | link | goes to `/plants/koyo-1/devices/LT-902` |
| Air compressorAC-1OpsEdge K1AC-12Not linked3 day | link | goes to `/plants/koyo-1/devices/AC-1` |
| Cartridge filter, 5 µmCF-201Treatment room - Koy | link | goes to `/plants/koyo-1/devices/CF-201` |
| Reject drainRJ-1Treatment room - Koyo 1Nothing0N | link | goes to `/plants/koyo-1/devices/RJ-1` |
| Mineral B dosing pumpDP-BTreatment room - Koyo 1 | link | goes to `/plants/koyo-1/devices/DP-B` |
| Mineral C dosing pumpDP-CTreatment room - Koyo 1 | link | goes to `/plants/koyo-1/devices/DP-C` |
| Cartridge filter, 1 µmCF-301Treatment room - Koy | link | goes to `/plants/koyo-1/devices/CF-301` |
| Board, RO and pumpsDB-ROPower room - Koyo 1Nothi | link | goes to `/plants/koyo-1/devices/DB-RO` |
| Board, fillersDB-FILLPower room - Koyo 1Nothing0 | link | goes to `/plants/koyo-1/devices/DB-FILL` |
| Board, lights and officeDB-AUXPower room - Koyo  | link | goes to `/plants/koyo-1/devices/DB-AUX` |
| ASecond lead analyserAT-402Treatment room - Koyo | link | goes to `/plants/koyo-1/devices/AT-402` |
| Borehole pumpBH-1Borehole - Koyo 1OpsEdge K1BH-1 | link | goes to `/plants/koyo-1/devices/BH-1` |
| Raw water tankT1Treatment room - Koyo 1OpsEdge K | link | goes to `/plants/koyo-1/devices/T1` |
| Raw water pumpP-101Treatment room - Koyo 1OpsEdg | link | goes to `/plants/koyo-1/devices/P-101` |
| Media filterMMF-101Treatment room - Koyo 1OpsEdg | link | goes to `/plants/koyo-1/devices/MMF-101` |
| Carbon filterCF-102Treatment room - Koyo 1OpsEdg | link | goes to `/plants/koyo-1/devices/CF-102` |
| Antiscalant dosing pumpDS-1Treatment room - Koyo | link | goes to `/plants/koyo-1/devices/DS-1` |
| High pressure pumpP-201Treatment room - Koyo 1Op | link | goes to `/plants/koyo-1/devices/P-201` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Devices / Kanban

`/plants/koyo-1/devices/view/kanban`, board `DevicesKanban`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Devices | link | goes to `/plants/koyo-1/devices/view` |
| Kanban | button | opens a menu |
| Kanban › List | menu item | goes to `/plants/koyo-1/devices/view/list` |
| Kanban › Kanban | menu item | works, and closes |
| Kanban › Save this view | menu item | opens a window |
| Kanban › Save this view › Name | field | can be filled in |
| Add device (one of 5) | button | opens a window |
| Add device › Asset | select | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Add device › Code | field | can be filled in |
| Add device › Part of | select | opens its options: Nothing; BH-1; T1; P-101 |
| Add device › Icon | select | opens its options: AnalyserGeneral; BaggerGeneral; Belt conveyorGeneral; Borehole pumpWater and beverage |
| Add device › Edge device | select | opens its options: Nothing, it has no signal; F11Filler 11; LT-902Second diesel tank level; AC-1Air compressor |
| Add device › Show popup (one of 3) | button | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Add device › Cancel | button | works, and closes |
| Asset | field | can be filled in |
| Code | field | can be filled in |
| Location | field | can be filled in |
| Status | select | opens its options: Any status; No data; Not linked; Reporting; Not read; Ignored |
| Clear filters | button | changes what is shown |
| Status | button | opens a window |
| Status › Sort by | select | opens its options: Code |
| No data, options (one of 4) | button | opens a menu |
| No data, options › Hide column | menu item | works, and closes |
| Grid energy meter | link | goes to `/plants/koyo-1/devices/EM-1` |
| Filler 11 | link | goes to `/plants/koyo-1/devices/F11` |
| Second diesel tank level | link | goes to `/plants/koyo-1/devices/LT-902` |
| Air compressor | link | goes to `/plants/koyo-1/devices/AC-1` |
| Borehole pump | link | goes to `/plants/koyo-1/devices/BH-1` |
| Raw water tank | link | goes to `/plants/koyo-1/devices/T1` |
| Raw water pump | link | goes to `/plants/koyo-1/devices/P-101` |
| Media filter | link | goes to `/plants/koyo-1/devices/MMF-101` |
| Carbon filter | link | goes to `/plants/koyo-1/devices/CF-102` |
| Antiscalant dosing pump | link | goes to `/plants/koyo-1/devices/DS-1` |
| High pressure pump | link | goes to `/plants/koyo-1/devices/P-201` |
| Reverse osmosis | link | goes to `/plants/koyo-1/devices/RO-1` |
| Permeate tank | link | goes to `/plants/koyo-1/devices/T2` |
| Transfer pump | link | goes to `/plants/koyo-1/devices/P-301` |
| Mineral A dosing pump | link | goes to `/plants/koyo-1/devices/DP-A` |
| UV unit | link | goes to `/plants/koyo-1/devices/UV-301` |
| Lead analyser | link | goes to `/plants/koyo-1/devices/AT-401` |
| Diverter valve | link | goes to `/plants/koyo-1/devices/XV-301` |
| Verification tank | link | goes to `/plants/koyo-1/devices/T4` |
| Fill pump | link | goes to `/plants/koyo-1/devices/P-401` |
| Drain valve of T4 | link | goes to `/plants/koyo-1/devices/XV-402` |
| Quarantine tank | link | goes to `/plants/koyo-1/devices/T5` |
| Recycle pump | link | goes to `/plants/koyo-1/devices/P-501` |
| Resin column | link | goes to `/plants/koyo-1/devices/IX-501` |
| Cartridge filter, 5 µm | link | goes to `/plants/koyo-1/devices/CF-201` |
| Reject drain | link | goes to `/plants/koyo-1/devices/RJ-1` |
| Mineral B dosing pump | link | goes to `/plants/koyo-1/devices/DP-B` |
| Mineral C dosing pump | link | goes to `/plants/koyo-1/devices/DP-C` |
| Cartridge filter, 1 µm | link | goes to `/plants/koyo-1/devices/CF-301` |
| Board, RO and pumps | link | goes to `/plants/koyo-1/devices/DB-RO` |
| Board, fillers | link | goes to `/plants/koyo-1/devices/DB-FILL` |
| Board, lights and office | link | goes to `/plants/koyo-1/devices/DB-AUX` |
| Second lead analyser | link | goes to `/plants/koyo-1/devices/AT-402` |
| Add column | button | opens a menu |
| Add column › Ignored | menu item | works, and closes |

### Frappe Factory: Tags

`/plants/koyo-1/tags`, board `DevicesTags`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Tags | link | is the one shown |
| Add tag | button | opens a window |
| Add tag › Device | select | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| Add tag › Edge tag | select | opens its options: BH-1.HOURS; BH-1.FAULT; T1.HOURS; T1.FAULT |
| Add tag › Key | field | can be filled in |
| Add tag › Name | field | can be filled in |
| Add tag › Unit | field | can be filled in |
| Add tag › Decimals | select | opens its options: 0; 1; 2; 3 |
| Add tag › Show popup (one of 2) | button | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| Add tag › Cancel | button | works, and closes |
| Tag | field | can be filled in |
| Device | field | can be filled in |
| Quality | select | opens its options: Any quality; Bad; Good; Old; No value |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Sort | button | opens a window |
| Sort › Add sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Key | tick box | changes what is shown |
| Columns › Device | tick box | changes what is shown |
| Columns › Asset | tick box | changes what is shown |
| Columns › Value | tick box | changes what is shown |
| Columns › Quality | tick box | changes what is shown |
| Columns › Unit | tick box | changes what is shown |
| Columns › Edge tag | tick box | changes what is shown |
| Columns › Sent by | tick box | changes what is shown |
| Columns › Interlock | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “tags.csv: the rows shown. The file downloads in the app.” |
| no name (one of 21) | tick box | changes what is shown |
| Tag | button | changes what is shown |
| Key | button | changes what is shown |
| Device | button | changes what is shown |
| Asset | button | changes what is shown |
| Value | button | changes what is shown |
| Quality | button | changes what is shown |
| Unit | button | changes what is shown |
| Interlock | button | changes what is shown |
| Grid loadEM-1.KWEM-1Grid energy meter0 kWOldkWNo | link | goes to `/plants/koyo-1/tags/EM-1.KW` |
| Generator loadGEN-1.KWGEN-1Generator78 kWGoodkWN | link | goes to `/plants/koyo-1/tags/GEN-1.KW` |
| Diesel day tankLT-901.LVLDT-1Diesel day tank28%G | link | goes to `/plants/koyo-1/tags/LT-901.LVL` |
| Grid has voltageGRID.OKGRIDGrid incomerOffGoodNo | link | goes to `/plants/koyo-1/tags/GRID.OK` |
| Changeover on generatorATS-1.GENATS-1Changeover  | link | goes to `/plants/koyo-1/tags/ATS-1.GEN` |
| GEN-1 runningGEN-1.RUNGEN-1GeneratorOnGoodNone | link | goes to `/plants/koyo-1/tags/GEN-1.RUN` |
| T1 raw levelLT-101.LVLT1Raw water tank58%Good%No | link | goes to `/plants/koyo-1/tags/LT-101.LVL` |
| T2 permeate levelLT-201.LVLT2Permeate tank70%Goo | link | goes to `/plants/koyo-1/tags/LT-201.LVL` |
| T4 verification levelLT-401.LVLT4Verification ta | link | goes to `/plants/koyo-1/tags/LT-401.LVL` |
| T5 quarantine levelLT-501.LVLT5Quarantine tank46 | link | goes to `/plants/koyo-1/tags/LT-501.LVL` |
| Media filter pressure dropDP-101.DPMMF-101Media  | link | goes to `/plants/koyo-1/tags/DP-101.DP` |
| Carbon filter pressure dropDP-102.DPCF-102Carbon | link | goes to `/plants/koyo-1/tags/DP-102.DP` |
| HP pump pressurePT-201.PRESP-201High pressure pu | link | goes to `/plants/koyo-1/tags/PT-201.PRES` |
| Permeate flowFT-201.FLOWRO-1Reverse osmosis6.0 m | link | goes to `/plants/koyo-1/tags/FT-201.FLOW` |
| RO rejectRO-1.REJECTRO-1Reverse osmosis42%Good%N | link | goes to `/plants/koyo-1/tags/RO-1.REJECT` |
| UV intensityUV-301.INTUV-301UV unit96%Good%IL-03 | link | goes to `/plants/koyo-1/tags/UV-301.INT` |
| LeadAT-401.LEADAT-401Lead analyser9.4 µg/LGoodµg | link | goes to `/plants/koyo-1/tags/AT-401.LEAD` |
| Resin usedIX-501.USEDIX-501Resin column12%Good%N | link | goes to `/plants/koyo-1/tags/IX-501.USED` |
| BH-1 runningBH-1.RUNBH-1Borehole pumpOnGoodNone | link | goes to `/plants/koyo-1/tags/BH-1.RUN` |
| P-101 runningP-101.RUNP-101Raw water pumpOnGoodN | link | goes to `/plants/koyo-1/tags/P-101.RUN` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Interlocks

`/interlocks`, board `Interlocks`

| Control | Kind | What it does |
| --- | --- | --- |
| Interlocks | link | is the one shown |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line |
| Interlock | field | can be filled in |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Code (one of 2) | button | opens a window |
| Code › Sort by | select | opens its options: Interlock |
| Columns | button | opens a window |
| Columns › Code | tick box | changes what is shown |
| Columns › Plant | tick box | changes what is shown |
| Columns › Line | tick box | changes what is shown |
| Columns › Tag | tick box | changes what is shown |
| Columns › Trips at | tick box | changes what is shown |
| Columns › What it stops | tick box | changes what is shown |
| Columns › Trips this year | tick box | changes what is shown |
| Columns › Last tested | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “interlocks.csv: the rows shown. The file downloads in the app.” |
| no name (one of 9) | tick box | changes what is shown |
| Interlock | button | changes what is shown |
| Plant | button | changes what is shown |
| Tag | button | changes what is shown |
| Trips at | button | changes what is shown |
| What it stops | button | changes what is shown |
| Trips this year | button | changes what is shown |
| Last tested | button | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers | link | opens a window |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Plant page | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Units | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Reading units | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Positions | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Checks and records | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › People | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Shifts | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Downtime reasons | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Alarm definitions | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Notifications | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › WhatsApp | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Connector | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Data retention | tab | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Search | search | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition | button | opens a window |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › Name | field | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › Tag | select | opens its options: EM-1.KWGrid load; GEN-1.KWGenerator load; LT-901.LVLDiesel day tank; LT-101.LVLT1 raw level |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › When the reading is | select | opens its options: Above the limit; Under the limit |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › Limit | field | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › Clears after moving back by | field | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › For at least, seconds (one of 2) | field | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › P1Act now. Safety, product or a stopped line. | choice | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › P2Act within 15 min, or the line may stop. | choice | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › P3Act this shift. | choice | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › Likely cause | field | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › What to do | field | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › First | select | opens its options: Shift supervisor; Filling operator; Quality engineer; Plant engineer; Storekeeper |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › If nobody answers | select | opens its options: Plant head, after 20 min; Shift supervisor, after 10 min; Nobody |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › May be shelved | select | opens its options: For up to 8 h, with a reason; Never |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › Show popup | button | opens its options: EM-1.KWGrid load; GEN-1.KWGenerator load; LT-901.LVLDiesel day tank; LT-101.LVLT1 raw level |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › New definition › Cancel | button | works, and closes |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Filter | button | opens a window |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Filter › Add filter | button | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options (one of 24) | button | opens a menu |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit | menu item | opens a window |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › Name | field | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › When the reading is | select | opens its options |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › Limit | field | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › Clears after moving back by | field | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › For at least, seconds (one of 2) | field | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › P1Act now. Safety, product or a stopped line. | choice | is the one shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › P2Act within 15 min, or the line may stop. | choice | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › P3Act this shift. | choice | changes what is shown |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › Likely cause | field | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › What to do | field | can be filled in |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › First | select | opens its options |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › If nobody answers | select | opens its options |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › May be shelved | select | opens its options |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › Cancel | button | works, and closes |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Edit › Save | button | says “Saved” |
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers › Diesel day tank low-low, options › Remove | menu item | says “Removed” |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, | link | opens a window |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › Plant page | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › Units | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › Reading units | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › Positions | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › Checks and records | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › People | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › Shifts | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › Downtime reasons | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › Alarm definitions | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › Notifications | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › WhatsApp | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › Connector | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › Data retention | tab | changes what is shown |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › Search | search | can be filled in |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, › New definition | button | works, and closes |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi | link | opens a window |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Plant page | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Units | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Reading units | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Positions | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Checks and records | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › People | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Shifts | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Downtime reasons | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Alarm definitions | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Notifications | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › WhatsApp | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Connector | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Data retention | tab | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Search | search | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition | button | opens a window |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › Name | field | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › Tag | select | opens its options: EM-1.KWGrid load; GEN-1.KWGenerator load; LT-901.LVLDiesel day tank; LT-101.LVLT1 raw level |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › When the reading is | select | opens its options: Above the limit; Under the limit |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › Limit | field | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › Clears after moving back by | field | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › For at least, seconds (one of 2) | field | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › P1Act now. Safety, product or a stopped line. | choice | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › P2Act within 15 min, or the line may stop. | choice | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › P3Act this shift. | choice | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › Likely cause | field | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › What to do | field | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › First | select | opens its options: Shift supervisor; Filling operator; Quality engineer; Plant engineer; Storekeeper |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › If nobody answers | select | opens its options: Plant head, after 20 min; Shift supervisor, after 10 min; Nobody |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › May be shelved | select | opens its options: For up to 8 h, with a reason; Never |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › Show popup | button | opens its options: EM-1.KWGrid load; GEN-1.KWGenerator load; LT-901.LVLDiesel day tank; LT-101.LVLT1 raw level |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › New definition › Cancel | button | works, and closes |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Filter | button | opens a window |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Filter › Add filter | button | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options (one of 24) | button | opens a menu |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit | menu item | opens a window |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › Name | field | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › When the reading is | select | opens its options |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › Limit | field | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › Clears after moving back by | field | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › For at least, seconds (one of 2) | field | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › P1Act now. Safety, product or a stopped line. | choice | is the one shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › P2Act within 15 min, or the line may stop. | choice | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › P3Act this shift. | choice | changes what is shown |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › Likely cause | field | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › What to do | field | can be filled in |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › First | select | opens its options |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › If nobody answers | select | opens its options |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › May be shelved | select | opens its options |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › Cancel | button | works, and closes |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Edit › Save | button | says “Saved” |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi › Diesel day tank low-low, options › Remove | menu item | says “Removed” |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe | link | opens a window |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › Plant page | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › Units | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › Reading units | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › Positions | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › Checks and records | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › People | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › Shifts | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › Downtime reasons | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › Alarm definitions | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › Notifications | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › WhatsApp | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › Connector | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › Data retention | tab | changes what is shown |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › Search | search | can be filled in |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe › New definition | button | works, and closes |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l | link | opens a window |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Plant page | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Units | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Reading units | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Positions | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Checks and records | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › People | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Shifts | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Downtime reasons | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Alarm definitions | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Notifications | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › WhatsApp | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Connector | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Data retention | tab | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Search | search | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition | button | opens a window |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › Name | field | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › Tag | select | opens its options: LT-1T1 raw level; LT-2T2 permeate level; FT-1Raw water flow; DP-1Media filter pressure drop |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › When the reading is | select | opens its options: Above the limit; Under the limit |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › Limit | field | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › Clears after moving back by | field | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › For at least, seconds (one of 2) | field | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › P1Act now. Safety, product or a stopped line. | choice | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › P2Act within 15 min, or the line may stop. | choice | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › P3Act this shift. | choice | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › Likely cause | field | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › What to do | field | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › First | select | opens its options: Shift supervisor; Filler operator; Quality engineer; Plant engineer |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › If nobody answers | select | opens its options: Plant head, after 20 min; Shift supervisor, after 10 min; Nobody |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › May be shelved | select | opens its options: For up to 8 h, with a reason; Never |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › Show popup | button | opens its options: LT-1T1 raw level; LT-2T2 permeate level; FT-1Raw water flow; DP-1Media filter pressure drop |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › New definition › Cancel | button | works, and closes |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Filter | button | opens a window |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › Filter › Add filter | button | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options (one of 13) | button | opens a menu |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit | menu item | opens a window |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › Name | field | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › When the reading is | select | opens its options |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › Limit | field | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › Clears after moving back by | field | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › For at least, seconds (one of 2) | field | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › P1Act now. Safety, product or a stopped line. | choice | is the one shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › P2Act within 15 min, or the line may stop. | choice | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › P3Act this shift. | choice | changes what is shown |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › Likely cause | field | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › What to do | field | can be filled in |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › First | select | opens its options |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › If nobody answers | select | opens its options |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › May be shelved | select | opens its options |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › Cancel | button | works, and closes |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Edit › Save | button | says “Saved” |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l › UV intensity low-low, options › Remove | menu item | says “Removed” |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD | link | opens a window |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › Plant page | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › Units | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › Reading units | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › Positions | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › Checks and records | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › People | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › Shifts | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › Downtime reasons | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › Alarm definitions | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › Notifications | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › WhatsApp | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › Connector | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › Data retention | tab | changes what is shown |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › Search | search | can be filled in |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD › New definition | button | works, and closes |
| House temperature highIL-P1Poultry farmH1 to H43 | link | opens a window |
| House temperature highIL-P1Poultry farmH1 to H43 › Plant page | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Units | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Reading units | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Positions | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Checks and records | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › People | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Shifts | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Downtime reasons | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Alarm definitions | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Notifications | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › WhatsApp | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Connector | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Data retention | tab | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Search | search | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition | button | opens a window |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › Name | field | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › Tag | select | opens its options: H1.TEMPH1 temperature; H1.RHH1 humidity; H1.NH3H1 ammonia; H1.BIRDSH1 birds |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › When the reading is | select | opens its options: Above the limit; Under the limit |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › Limit | field | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › Clears after moving back by | field | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › For at least, seconds (one of 2) | field | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › P1Act now. Safety, product or a stopped line. | choice | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › P2Act within 15 min, or the line may stop. | choice | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › P3Act this shift. | choice | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › Likely cause | field | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › What to do | field | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › First | select | opens its options: Farm supervisor; House attendant; Quality engineer; Feed mill operator; Farm technician |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › If nobody answers | select | opens its options: Plant head, after 20 min; Shift supervisor, after 10 min; Nobody |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › May be shelved | select | opens its options: For up to 8 h, with a reason; Never |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › Show popup | button | opens its options: H1.TEMPH1 temperature; H1.RHH1 humidity; H1.NH3H1 ammonia; H1.BIRDSH1 birds |
| House temperature highIL-P1Poultry farmH1 to H43 › New definition › Cancel | button | works, and closes |
| House temperature highIL-P1Poultry farmH1 to H43 › Filter | button | opens a window |
| House temperature highIL-P1Poultry farmH1 to H43 › Filter › Add filter | button | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options (one of 9) | button | opens a menu |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit | menu item | opens a window |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › Name | field | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › When the reading is | select | opens its options |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › Limit | field | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › Clears after moving back by | field | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › For at least, seconds (one of 2) | field | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › P1Act now. Safety, product or a stopped line. | choice | is the one shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › P2Act within 15 min, or the line may stop. | choice | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › P3Act this shift. | choice | changes what is shown |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › Likely cause | field | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › What to do | field | can be filled in |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › First | select | opens its options |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › If nobody answers | select | opens its options |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › May be shelved | select | opens its options |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › Cancel | button | works, and closes |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Edit › Save | button | says “Saved” |
| House temperature highIL-P1Poultry farmH1 to H43 › Temperature high-high, options › Remove | menu item | says “Removed” |
| Metal detector rejectIL-R1Rice millMD-13 piecesB | link | opens a window |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › Plant page | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › Units | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › Reading units | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › Positions | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › Checks and records | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › People | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › Shifts | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › Downtime reasons | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › Alarm definitions | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › Notifications | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › WhatsApp | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › Connector | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › Data retention | tab | changes what is shown |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › Search | search | can be filled in |
| Metal detector rejectIL-R1Rice millMD-13 piecesB › New definition | button | works, and closes |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: Positions

`/positions`, board `CoPositions`

| Control | Kind | What it does |
| --- | --- | --- |
| Positions | link | is the one shown |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Position | field | can be filled in |
| Frappe role | select | opens its options: Any frappe role; Machine Operator; Quality Inspector; Maintenance Technician; Floor Supervisor; Storekeeper |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Position (one of 2) | button | opens a window |
| Position › Sort by | select | opens its options: Position |
| Position › Sort by › Position › Sort by | select | opens its options |
| Position › Sort by › Position › Ascending | button | changes what is shown |
| Position › Sort by › Position › Remove sort | button | changes what is shown |
| Position › Sort by › Position › Add sort | button | changes what is shown |
| Position › Sort by › Position › Clear sort | button | changes what is shown |
| Position › Sort by › Plant | option | gone after another change |
| Columns | button | opens a window |
| Columns › Plant | tick box | changes what is shown |
| Columns › Looks after | tick box | changes what is shown |
| Columns › Frappe role | tick box | changes what is shown |
| Columns › Checks | tick box | changes what is shown |
| Columns › Records | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “positions.csv: the rows shown. The file downloads in the app.” |
| no name (one of 21) | tick box | changes what is shown |
| Plant | button | changes what is shown |
| Looks after | button | changes what is shown |
| Frappe role | button | changes what is shown |
| Checks | button | changes what is shown |
| Records | button | changes what is shown |
| Bottling operatorOil millBottle filler and carto | link | goes to `/positions/oil-mill-bottling-operator` |
| Farm supervisorPoultry farmThe shift and the flo | link | goes to `/positions/poultry-farm-farm-supervisor` |
| Farm technicianPoultry farmFans, pads, grader an | link | goes to `/positions/poultry-farm-farm-technician` |
| Feed mill operatorPoultry farmHammer mill, mixer | link | goes to `/positions/poultry-farm-feed-mill-operator` |
| Filler operatorPlant BFiller, labeller and shrin | link | goes to `/positions/plant-b-filler-operator` |
| Filling operatorKoyo 1Fillers F1 to F10Machine O | link | goes to `/positions/koyo-1-filling-operator` |
| Filling operatorPlant DFillers F1 to F6Machine O | link | goes to `/positions/plant-d-filling-operator` |
| House attendantPoultry farmHouses H1 to H4Machin | link | goes to `/positions/poultry-farm-house-attendant` |
| Mill operatorRice millHusker to sorterMachine Op | link | goes to `/positions/rice-mill-mill-operator` |
| Plant engineerKoyo 1All equipmentMaintenance Tec | link | goes to `/positions/koyo-1-plant-engineer` |
| Plant engineerOil millAll equipmentMaintenance T | link | goes to `/positions/oil-mill-plant-engineer` |
| Plant engineerPlant BAll equipmentMaintenance Te | link | goes to `/positions/plant-b-plant-engineer` |
| Plant engineerPlant DAll equipmentMaintenance Te | link | goes to `/positions/plant-d-plant-engineer` |
| Plant engineerRice millAll equipmentMaintenance  | link | goes to `/positions/rice-mill-plant-engineer` |
| Press operatorOil millCooker and expellersMachin | link | goes to `/positions/oil-mill-press-operator` |
| Quality engineerKoyo 1Water from SP-1 to the sac | link | goes to `/positions/koyo-1-quality-engineer` |
| Quality engineerPoultry farmBird health, eggs, f | link | goes to `/positions/poultry-farm-quality-engineer` |
| Quality engineerOil millRefined oil, seed and ca | link | goes to `/positions/oil-mill-quality-engineer` |
| Quality engineerPlant BWater, bottles and held p | link | goes to `/positions/plant-b-quality-engineer` |
| Quality engineerPlant DWater, sachets and held p | link | goes to `/positions/plant-d-quality-engineer` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Symbol library

`/symbols`, board `Symbols`

| Control | Kind | What it does |
| --- | --- | --- |
| Symbol library | link | is the one shown |
| New symbol | button | opens a window |
| New symbol › Name | field | can be filled in |
| New symbol › Pack | select | opens its options: General; Water and beverage; Edible oil; Poultry farm; Rice milling |
| New symbol › SVG | field | can be filled in |
| New symbol › Cancel | button | works, and closes |
| Symbol | field | can be filled in |
| Pack | select | opens its options: Any pack; Connections; General; Water and beverage |
| From | select | opens its options: Any from; Built in; Your company |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Pack (one of 2) | button | opens a window |
| Pack › Sort by | select | opens its options: Code |
| Columns | button | opens a window |
| Columns › Code | tick box | changes what is shown |
| Columns › Pack | tick box | changes what is shown |
| Columns › Ports | tick box | changes what is shown |
| Columns › States it reads | tick box | changes what is shown |
| Columns › From | tick box | changes what is shown |
| Columns › Used by | tick box | changes what is shown |
| Columns › Version | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “symbols.csv: the rows shown. The file downloads in the app.” |
| no name (one of 21) | tick box | changes what is shown |
| Symbol | button | changes what is shown |
| Code | button | changes what is shown |
| Ports | button | changes what is shown |
| States it reads | button | changes what is shown |
| From | button | changes what is shown |
| Used by | button | changes what is shown |
| Version | button | changes what is shown |
| PipepipeConnectionsWhat it followsBuilt in6 layo | link | goes to `/symbols/pipe` |
| ChutechuteConnectionsWhat it followsBuilt in3 la | link | goes to `/symbols/chute` |
| BeltbeltConnectionsWhat it followsBuilt in5 layo | link | goes to `/symbols/belt` |
| Air ductductConnectionsWhat it followsBuilt in1  | link | goes to `/symbols/duct` |
| Power linepowerConnectionsWhat it followsBuilt i | link | goes to `/symbols/power` |
| Signal or dosing linesignalConnectionsWhat it fo | link | goes to `/symbols/signal` |
| Bottle fillerbottle-filler-v1Edible oil3running, | link | goes to `/symbols/bottle-filler-v1` |
| Cookercooker-v1Edible oil4running, temperature,  (one of 2) | link | goes to `/symbols/cooker-v1` |
| Deodorizerdeodorizer-v1Edible oil5running, tempe | link | goes to `/symbols/deodorizer-v1` |
| Filter pressfilter-press-v1Edible oil3running, f | link | goes to `/symbols/filter-press-v1` |
| Heat exchangerheat-exchanger-v1Edible oil4temper | link | goes to `/symbols/heat-exchanger-v1` |
| Neutralizer or bleacherreactor-v1Edible oil4runn | link | goes to `/symbols/reactor-v1` |
| AAnalyseranalyser-v1General4value, faultBuilt in | link | goes to `/symbols/analyser-v1` |
| Baggerbagger-v1General4running, fault, countBuil | link | goes to `/symbols/bagger-v1` |
| Breakerbreaker-v1General2closed, faultBuilt in0  | link | goes to `/symbols/breaker-v1` |
| Bucket elevatorbucket-elevator-v1General4running | link | goes to `/symbols/bucket-elevator-v1` |
| Changeover switchchangeover-switch-v1General3on  | link | goes to `/symbols/changeover-switch-v1` |
| Belt conveyorconveyor-belt-v1General3running, fa | link | goes to `/symbols/conveyor-belt-v1` |
| Screw conveyorconveyor-screw-v1General2running,  | link | goes to `/symbols/conveyor-screw-v1` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

## A job, a device and a tag

### Frappe Factory: Maintenance job, in progress

`/plants/koyo-1/jobs/MNT-0088`, board `Job`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Maintenance | link | goes to `/plants/koyo-1/maintenance/view` |
| MNT-0088 | button | is the one shown |
| Use a part | button | opens a window |
| Use a part › Part | select | opens its options: Jaw heater 320 mm; Thermocouple, type K; Bearing 6205; Grease and seals kit; Belt A-42 |
| Use a part › How many | field | can be filled in |
| Use a part › Take from stock | button | says “Taken from stock” |
| Details | button | changes what is shown |
| Why | button | changes what is shown |
| Steps | tab | is the one shown |
| Parts | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Lock out F9 and hang the tag | tick box | changes what is shown |
| Remove the old heater | tick box | changes what is shown |
| Fit the new heater and thermocouple | tick box | changes what is shown |
| Run to 140 °C and hold for 10 min | tick box | changes what is shown |
| Test 40 sachets for seal strength | tick box | changes what is shown |
| Take the lock off and tell the operator | tick box | changes what is shown |

### Frappe Factory: Device, what is read from it

`/plants/koyo-1/devices/AT-401`, board `Device`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Devices | link | goes to `/plants/koyo-1/devices/view` |
| AT-401 | button | is the one shown |
| Check readings | button | says “Asking OpsEdge K1” |
| Edit | button | opens a window |
| Edit › Asset | select | opens its options: Lead analyserACC-ASS-2025-00018, Treatment room - Koyo 1; Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Air compressorACC-ASS-2025-00050, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Edit › Part of | select | opens its options: Nothing; BH-1; T1; P-101 |
| Edit › Icon | select | opens its options: AnalyserGeneral; BaggerGeneral; Belt conveyorGeneral; Borehole pumpWater and beverage |
| Edit › Edge device | select | opens its options: Nothing, it has no signal; AT-401Lead analyser; F11Filler 11; LT-902Second diesel tank level; AC-1Air compressor |
| Edit › Show popup (one of 3) | button | opens its options: Lead analyserACC-ASS-2025-00018, Treatment room - Koyo 1; Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Air compressorACC-ASS-2025-00050, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Edit › Cancel | button | works, and closes |
| Edit › Save | button | says “Device saved” |
| Asset in ERPNext | button | changes what is shown |
| ACC-ASS-2025-00018 | button | says “ACC-ASS-2025-00018 opens in the app, not in this preview” |
| Readings | button | changes what is shown |
| Used | button | changes what is shown |
| Tags | tab | is the one shown |
| Icon and state | tab | changes what is shown |
| Layouts | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Add tag | button | opens a window |
| Add tag › Device | select | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| Add tag › Edge tag | select | opens its options: AT-401.HOURS; AT-401.FAULT |
| Add tag › Key | field | can be filled in |
| Add tag › Name | field | can be filled in |
| Add tag › Unit | field | can be filled in |
| Add tag › Decimals | select | opens its options: 0; 1; 2; 3 |
| Add tag › Show popup (one of 2) | button | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| Add tag › Cancel | button | works, and closes |
| LeadAT-401.LEAD9.4 µg/LGoodµg/L | row | goes to `/plants/koyo-1/tags/AT-401.LEAD` |

### Frappe Factory: Tag, with its trend and limits

`/plants/koyo-1/tags/AT-401.LEAD`, board `Tag`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Tags | link | goes to `/plants/koyo-1/tags/view` |
| AT-401.LEAD | button | changes what is shown |
| Open in Trends | link | goes to `/plants/koyo-1/trends` |
| Edit | button | opens a window |
| Edit › Device | select | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| Edit › Edge tag | select | opens its options: AT-401.HOURS; AT-401.FAULT; AT-401.LEAD |
| Edit › Name | field | can be filled in |
| Edit › Unit | field | can be filled in |
| Edit › Decimals | select | opens its options: 1; 0; 2; 3 |
| Edit › Show popup (one of 2) | button | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| Edit › Cancel | button | works, and closes |
| Edit › Save | button | says “Tag saved” |
| Where it comes from | button | changes what is shown |
| AT-401, Lead analyser | link | goes to `/plants/koyo-1/devices/AT-401` |
| How it shows | button | changes what is shown |
| Reading | tab | is the one shown |
| Used by | tab | changes what is shown |
| Activity | tab | changes what is shown |

## A symbol and a position

### Frappe Factory: Symbol, in every state

`/symbols/pump-centrifugal`, board `Symbol`

| Control | Kind | What it does |
| --- | --- | --- |
| Symbol library | link | goes to `/symbols/view` |
| Centrifugal pump | button | is the one shown |
| New version | button | goes to `/symbols/pump-centrifugal-v2` |
| Details | button | changes what is shown |
| Used | button | changes what is shown |
| States | tab | is the one shown |
| Ports | tab | changes what is shown |
| What moves | tab | changes what is shown |
| Used by | tab | changes what is shown |

### Frappe Factory: Position, water plant

`/positions/koyo-1-quality-engineer`, board `Position`

| Control | Kind | What it does |
| --- | --- | --- |
| Positions | link | goes to `/positions/view` |
| Quality engineer | button | is the one shown |
| Compare plants | link | goes to `/positions/compare/Quality%20engineer` |
| Edit | link | opens a window |
| Edit › Plant page | tab | changes what is shown |
| Edit › Units | tab | changes what is shown |
| Edit › Reading units | tab | changes what is shown |
| Edit › Positions | tab | changes what is shown |
| Edit › Checks and records | tab | changes what is shown |
| Edit › People | tab | changes what is shown |
| Edit › Shifts | tab | changes what is shown |
| Edit › Downtime reasons | tab | changes what is shown |
| Edit › Alarm definitions | tab | changes what is shown |
| Edit › Notifications | tab | changes what is shown |
| Edit › WhatsApp | tab | changes what is shown |
| Edit › Connector | tab | changes what is shown |
| Edit › Data retention | tab | changes what is shown |
| Edit › New position | button | opens a window |
| Edit › New position › Title | field | can be filled in |
| Edit › New position › Frappe role | select | opens its options: Machine Operator; Quality Inspector; Maintenance Technician; Floor Supervisor; Storekeeper |
| Edit › New position › Looks after | field | can be filled in |
| Edit › New position › Lead at SP-1, On (one of 10) | switch | changes what is shown |
| Edit › New position › Kiosk | select | opens its options: None; Filling hall T-02; Filling hall T-03; Maintenance T-05; Quality lab T-06 |
| Edit › New position › Jobs that reach them | select | opens its options: None; All maintenance jobs |
| Edit › New position › Add a check or record | button | changes what is shown |
| Edit › New position › Cancel | button | works, and closes |
| Edit › Filling operator, options (one of 5) | button | opens a menu |
| Edit › Filling operator, options › Edit | menu item | works, and closes |
| Details | button | changes what is shown |
| When a check fails | button | changes what is shown |
| Checks | tab | is the one shown |
| Records | tab | changes what is shown |
| People | tab | changes what is shown |
| Activity | tab | changes what is shown |

## Process flow

### Frappe Factory: Process flow, Koyo 1, with an asset picked

`/plants/koyo-1/flow`, board `AssetFlow`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Process flow | button | is the one shown |
| Open layout | link | goes to `/plants/koyo-1/layout/koyo-1-sachet-line` |
| Add link | button | opens a window |
| Add link › From | select | opens its options: BH-1; T1; P-101; MMF-101 |
| Add link › Feeds into | select | opens its options: BH-1; T1; P-101; MMF-101 |
| Add link › What moves | select | opens its options: Product; Water; Air; Feed |
| Add link › Return line | switch | changes what is shown |
| Add link › Show popup (one of 2) | button | opens its options: BH-1; T1; P-101; MMF-101 |
| More (one of 31) | button | opens a menu |
| More › Edit | menu item | opens a window |
| More › Edit › From | select | opens its options: BH-1; T1; P-101; MMF-101 |
| More › Edit › Feeds into | select | opens its options: BH-1; T1; P-101; MMF-101 |
| More › Edit › What moves | select | opens its options: Product; Water; Air; Feed |
| More › Edit › Return line | switch | changes what is shown |
| More › Edit › Show popup (one of 2) | button | opens its options: BH-1; T1; P-101; MMF-101 |
| More › Edit › Save | button | works, and closes |
| More › Remove | menu item | works, and closes |
| T4 | button | changes what is shown |
| When it stops | button | changes what is shown |

## Layout editor: assets, connections, publishing

### Frappe Factory: Layout editor, a pump and the device behind it

`/plants/koyo-1/layout/koyo-1-sachet-line`, board `LayoutEditor`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1/details` |
| Treatment and filling | button | is the one shown |
| More | button | opens a menu |
| More › Draw from the process flow | menu item | says “Drawn from the process flow. Undo brings your drawing back” |
| More › Open the process flow | menu item | goes to `/plants/koyo-1/flow` |
| More › View JSON | menu item | opens a window |
| More › View JSON › Layout JSON | field | can be filled in |
| More › View JSON › Copy | button | says “Layout JSON copied” |
| More › Import JSON | menu item | opens a window |
| More › Import JSON › Layout JSON | field | can be filled in |
| More › Discard draft | menu item | works, and closes |
| Preview | button | changes what is shown |
| Publish | button | opens a window |
| Publish › Publish | button | says “Version 5 is live on the plant page and its kiosks” |
| Search assets and connections | field | can be filled in |
| Pipe | button | changes what is shown |
| Chute | button | changes what is shown |
| Belt | button | changes what is shown |
| Air duct | button | changes what is shown |
| Power line | button | changes what is shown |
| Signal or dosing line | button | changes what is shown |
| GRID, Grid incomer | button | changes what is shown |
| EM-1, Grid energy meter | button | changes what is shown |
| ATS-1, Changeover switch | button | changes what is shown |
| DT-1, Diesel day tank | button | changes what is shown |
| GEN-1, Generator | button | changes what is shown |
| DB-RO, Board, RO and pumps | button | changes what is shown |
| DB-FILL, Board, fillers | button | changes what is shown |
| DB-AUX, Board, lights and office | button | changes what is shown |
| AT-301, pH analyser | button | changes what is shown |
| AT-302, Conductivity analyser | button | changes what is shown |
| AT-303, Turbidity analyser | button | changes what is shown |
| LCP-1, Filler panel and key switch | button | changes what is shown |
| BH-1, Borehole pump | button | changes what is shown |
| T1, Raw water tank | button | changes what is shown |
| P-101, Raw water pump | button | changes what is shown |
| MMF-101, Media filter | button | changes what is shown |
| CF-102, Carbon filter | button | changes what is shown |
| DS-1, Antiscalant dosing pump | button | changes what is shown |
| CF-201, Cartridge filter, 5 µm | button | changes what is shown |
| P-201, High pressure pump | button | changes what is shown |
| RO-1, Reverse osmosis | button | changes what is shown |
| RJ-1, Reject drain | button | changes what is shown |
| T2, Permeate tank | button | changes what is shown |
| P-301, Transfer pump | button | changes what is shown |
| DP-A, Mineral A dosing pump | button | changes what is shown |
| DP-B, Mineral B dosing pump | button | changes what is shown |
| DP-C, Mineral C dosing pump | button | changes what is shown |
| CF-301, Cartridge filter, 1 µm | button | changes what is shown |
| UV-301, UV unit | button | changes what is shown |
| AT-401, Lead analyser | button | changes what is shown |
| XV-301, Diverter valve | button | changes what is shown |
| T4, Verification tank | button | changes what is shown |
| P-401, Fill pump | button | changes what is shown |
| XV-402, Drain valve of T4 | button | changes what is shown |
| T5, Quarantine tank | button | changes what is shown |
| P-501, Recycle pump | button | changes what is shown |
| IX-501, Resin column | button | changes what is shown |
| F1, Filler 1 | button | changes what is shown |
| F2, Filler 2 | button | changes what is shown |
| F3, Filler 3 | button | changes what is shown |
| F4, Filler 4 | button | changes what is shown |
| F5, Filler 5 | button | changes what is shown |
| F6, Filler 6 | button | changes what is shown |
| F7, Filler 7 | button | changes what is shown |
| F8, Filler 8 | button | changes what is shown |
| F9, Filler 9 | button | changes what is shown |
| F10, Filler 10 | button | changes what is shown |
| AT-402, Second lead analyser | button | changes what is shown |
| Add device | button | opens a window |
| Add device › Asset | select | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Air compressorACC-ASS-2025-00050, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Add device › Code | field | can be filled in |
| Add device › Part of | select | opens its options: Nothing |
| Add device › Part of › Nothing › Asset | select | opens its options |
| Add device › Part of › Nothing › Code | field | can be filled in |
| Add device › Part of › Nothing › Part of | select | opens its options |
| Add device › Part of › Nothing › Icon | select | opens its options |
| Add device › Part of › Nothing › Edge device | select | opens its options |
| Add device › Part of › Nothing › Show popup (one of 3) | button | opens its options |
| Add device › Part of › Nothing › Cancel | button | works, and closes |
| Add device › Part of › BH-1 | option | opens a window |
| Add device › Part of › BH-1 › Asset | select | opens its options |
| Add device › Part of › BH-1 › Code | field | can be filled in |
| Add device › Part of › BH-1 › Part of | select | opens its options |
| Add device › Part of › BH-1 › Icon | select | opens its options |
| Add device › Part of › BH-1 › Edge device | select | opens its options |
| Add device › Part of › BH-1 › Show popup (one of 3) | button | opens its options |
| Add device › Part of › BH-1 › Cancel | button | works, and closes |
| Add device › Part of › T1 | option | opens a window |
| Add device › Part of › T1 › Asset | select | opens its options |
| Add device › Part of › T1 › Code | field | can be filled in |
| Add device › Part of › T1 › Part of | select | opens its options |
| Add device › Part of › T1 › Icon | select | opens its options |
| Add device › Part of › T1 › Edge device | select | opens its options |
| Add device › Part of › T1 › Show popup (one of 3) | button | opens its options |
| Add device › Part of › T1 › Cancel | button | works, and closes |
| Add device › Part of › P-101 | option | opens a window |
| Add device › Part of › P-101 › Asset | select | opens its options |
| Add device › Part of › P-101 › Code | field | can be filled in |
| Add device › Part of › P-101 › Part of | select | opens its options |
| Add device › Part of › P-101 › Icon | select | opens its options |
| Add device › Part of › P-101 › Edge device | select | opens its options |
| Add device › Part of › P-101 › Show popup (one of 3) | button | opens its options |
| Add device › Part of › P-101 › Cancel | button | works, and closes |
| Add device › Icon | select | opens its options: AnalyserGeneral; BaggerGeneral; Belt conveyorGeneral; Borehole pumpWater and beverage |
| Add device › Edge device | select | opens its options: Nothing, it has no signal; F11Filler 11; LT-902Second diesel tank level; AC-1Air compressor |
| Add device › Show popup (one of 3) | button | opens its options: AT-402Second lead analyser |
| Add device › Cancel | button | works, and closes |
| Zoom out | button | changes what is shown |
| Zoom in | button | changes what is shown |
| Fit | button | changes what is shown |
| Take off the drawing | button | changes what is shown |
| Device | select | opens its options: P-301Transfer pump; GRIDGrid incomer; EM-1Grid energy meter; ATS-1Changeover switch |
| Show popup | button | opens its options: P-301Transfer pump; GRIDGrid incomer; EM-1Grid energy meter; ATS-1Changeover switch |
| Open device | link | goes to `/plants/koyo-1/devices/ATS-1` |
| X | field | can be filled in |
| Y | field | can be filled in |
| Width | field | can be filled in |
| Height | field | can be filled in |
| Rotation | select | opens its options: 0°; 90°; 180°; 270° |
| Name | select | opens its options: Below; Above; Left; Right; Hidden |
| Mirror left to right | switch | changes what is shown |

## Company settings

### Frappe Factory: Settings, General

`/settings`, board `CompanyGeneral`

| Control | Kind | What it does |
| --- | --- | --- |
| Close | button | works, and closes |
| Company name | field | can be filled in |
| ERPNext company | select | opens its options: Koyo Industries Ltd |
| ERPNext company › Koyo Industries Ltd › General | tab | is the one shown |
| ERPNext company › Koyo Industries Ltd › Users | tab | changes what is shown |
| ERPNext company › Koyo Industries Ltd › Roles and levels | tab | changes what is shown |
| ERPNext company › Koyo Industries Ltd › Process templates | tab | changes what is shown |
| ERPNext company › Koyo Industries Ltd › Hold templates | tab | changes what is shown |
| ERPNext company › Koyo Industries Ltd › ERPNext | tab | changes what is shown |
| ERPNext company › Koyo Industries Ltd › API and webhooks | tab | changes what is shown |
| ERPNext company › Koyo Industries Ltd › WhatsApp | tab | changes what is shown |
| ERPNext company › Koyo Industries Ltd › ThingsBoard | tab | changes what is shown |
| ERPNext company › Koyo Industries Ltd › Company name | field | can be filled in |
| ERPNext company › Koyo Industries Ltd › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| ERPNext company › Koyo Industries Ltd › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| ERPNext company › Koyo Industries Ltd › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| ERPNext company › Koyo Industries Ltd › Shift handover is required | switch | changes what is shown |
| ERPNext company › Koyo Industries Ltd › Show the machine unit next to packs | switch | says “Saved” |
| ERPNext company › Koyo Industries Ltd › Keep summaries | select | opens its options: 5 years; 2 years; 10 years; Koyo Farms Ltd |
| ERPNext company › Koyo Farms Ltd › General | tab | is the one shown |
| ERPNext company › Koyo Farms Ltd › Users | tab | changes what is shown |
| ERPNext company › Koyo Farms Ltd › Roles and levels | tab | changes what is shown |
| ERPNext company › Koyo Farms Ltd › Process templates | tab | changes what is shown |
| ERPNext company › Koyo Farms Ltd › Hold templates | tab | changes what is shown |
| ERPNext company › Koyo Farms Ltd › ERPNext | tab | changes what is shown |
| ERPNext company › Koyo Farms Ltd › API and webhooks | tab | changes what is shown |
| ERPNext company › Koyo Farms Ltd › WhatsApp | tab | changes what is shown |
| ERPNext company › Koyo Farms Ltd › ThingsBoard | tab | changes what is shown |
| ERPNext company › Koyo Farms Ltd › Company name | field | can be filled in |
| ERPNext company › Koyo Farms Ltd › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| ERPNext company › Koyo Farms Ltd › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| ERPNext company › Koyo Farms Ltd › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| ERPNext company › Koyo Farms Ltd › Shift handover is required | switch | changes what is shown |
| ERPNext company › Koyo Farms Ltd › Show the machine unit next to packs | switch | says “Saved” |
| ERPNext company › Koyo Farms Ltd › Keep summaries | select | opens its options: 5 years; 2 years; 10 years |
| Default time zone | select | opens its options: Africa/Lagos |
| Default time zone › Africa/Lagos › General | tab | is the one shown |
| Default time zone › Africa/Lagos › Users | tab | changes what is shown |
| Default time zone › Africa/Lagos › Roles and levels | tab | changes what is shown |
| Default time zone › Africa/Lagos › Process templates | tab | changes what is shown |
| Default time zone › Africa/Lagos › Hold templates | tab | changes what is shown |
| Default time zone › Africa/Lagos › ERPNext | tab | changes what is shown |
| Default time zone › Africa/Lagos › API and webhooks | tab | changes what is shown |
| Default time zone › Africa/Lagos › WhatsApp | tab | changes what is shown |
| Default time zone › Africa/Lagos › ThingsBoard | tab | changes what is shown |
| Default time zone › Africa/Lagos › Company name | field | can be filled in |
| Default time zone › Africa/Lagos › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Default time zone › Africa/Lagos › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| Default time zone › Africa/Lagos › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| Default time zone › Africa/Lagos › Shift handover is required | switch | changes what is shown |
| Default time zone › Africa/Lagos › Show the machine unit next to packs | switch | says “Saved” |
| Default time zone › Africa/Lagos › Keep summaries | select | opens its options: 5 years; 2 years; 10 years; Africa/Accra |
| Default time zone › Africa/Accra › General | tab | is the one shown |
| Default time zone › Africa/Accra › Users | tab | changes what is shown |
| Default time zone › Africa/Accra › Roles and levels | tab | changes what is shown |
| Default time zone › Africa/Accra › Process templates | tab | changes what is shown |
| Default time zone › Africa/Accra › Hold templates | tab | changes what is shown |
| Default time zone › Africa/Accra › ERPNext | tab | changes what is shown |
| Default time zone › Africa/Accra › API and webhooks | tab | changes what is shown |
| Default time zone › Africa/Accra › WhatsApp | tab | changes what is shown |
| Default time zone › Africa/Accra › ThingsBoard | tab | changes what is shown |
| Default time zone › Africa/Accra › Company name | field | can be filled in |
| Default time zone › Africa/Accra › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Default time zone › Africa/Accra › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| Default time zone › Africa/Accra › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| Default time zone › Africa/Accra › Shift handover is required | switch | changes what is shown |
| Default time zone › Africa/Accra › Show the machine unit next to packs | switch | says “Saved” |
| Default time zone › Africa/Accra › Keep summaries | select | opens its options: 5 years; 2 years; 10 years; Europe/London |
| Default time zone › Europe/London › General | tab | is the one shown |
| Default time zone › Europe/London › Users | tab | changes what is shown |
| Default time zone › Europe/London › Roles and levels | tab | changes what is shown |
| Default time zone › Europe/London › Process templates | tab | changes what is shown |
| Default time zone › Europe/London › Hold templates | tab | changes what is shown |
| Default time zone › Europe/London › ERPNext | tab | changes what is shown |
| Default time zone › Europe/London › API and webhooks | tab | changes what is shown |
| Default time zone › Europe/London › WhatsApp | tab | changes what is shown |
| Default time zone › Europe/London › ThingsBoard | tab | changes what is shown |
| Default time zone › Europe/London › Company name | field | can be filled in |
| Default time zone › Europe/London › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Default time zone › Europe/London › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| Default time zone › Europe/London › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| Default time zone › Europe/London › Shift handover is required | switch | changes what is shown |
| Default time zone › Europe/London › Show the machine unit next to packs | switch | says “Saved” |
| Default time zone › Europe/London › Keep summaries | select | opens its options: 5 years; 2 years; 10 years |
| Default shift pattern | select | opens its options: 3 shifts of 8 h |
| Default shift pattern › 3 shifts of 8 h › General | tab | is the one shown |
| Default shift pattern › 3 shifts of 8 h › Users | tab | changes what is shown |
| Default shift pattern › 3 shifts of 8 h › Roles and levels | tab | changes what is shown |
| Default shift pattern › 3 shifts of 8 h › Process templates | tab | changes what is shown |
| Default shift pattern › 3 shifts of 8 h › Hold templates | tab | changes what is shown |
| Default shift pattern › 3 shifts of 8 h › ERPNext | tab | changes what is shown |
| Default shift pattern › 3 shifts of 8 h › API and webhooks | tab | changes what is shown |
| Default shift pattern › 3 shifts of 8 h › WhatsApp | tab | changes what is shown |
| Default shift pattern › 3 shifts of 8 h › ThingsBoard | tab | changes what is shown |
| Default shift pattern › 3 shifts of 8 h › Company name | field | can be filled in |
| Default shift pattern › 3 shifts of 8 h › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Default shift pattern › 3 shifts of 8 h › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| Default shift pattern › 3 shifts of 8 h › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| Default shift pattern › 3 shifts of 8 h › Shift handover is required | switch | says “Saved” |
| Default shift pattern › 3 shifts of 8 h › Show the machine unit next to packs | switch | says “Saved” |
| Default shift pattern › 3 shifts of 8 h › Keep summaries | select | opens its options: 5 years; 2 years; 10 years; 2 shifts of 12 h |
| Default shift pattern › 2 shifts of 12 h › General | tab | is the one shown |
| Default shift pattern › 2 shifts of 12 h › Users | tab | changes what is shown |
| Default shift pattern › 2 shifts of 12 h › Roles and levels | tab | changes what is shown |
| Default shift pattern › 2 shifts of 12 h › Process templates | tab | changes what is shown |
| Default shift pattern › 2 shifts of 12 h › Hold templates | tab | changes what is shown |
| Default shift pattern › 2 shifts of 12 h › ERPNext | tab | changes what is shown |
| Default shift pattern › 2 shifts of 12 h › API and webhooks | tab | changes what is shown |
| Default shift pattern › 2 shifts of 12 h › WhatsApp | tab | changes what is shown |
| Default shift pattern › 2 shifts of 12 h › ThingsBoard | tab | changes what is shown |
| Default shift pattern › 2 shifts of 12 h › Company name | field | can be filled in |
| Default shift pattern › 2 shifts of 12 h › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Default shift pattern › 2 shifts of 12 h › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| Default shift pattern › 2 shifts of 12 h › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| Default shift pattern › 2 shifts of 12 h › Shift handover is required | switch | says “Saved” |
| Default shift pattern › 2 shifts of 12 h › Show the machine unit next to packs | switch | says “Saved” |
| Default shift pattern › 2 shifts of 12 h › Keep summaries | select | opens its options: 5 years; 2 years; 10 years |
| Shift handover is required | switch | says “Saved” |
| Show the machine unit next to packs | switch | says “Saved” |
| Keep summaries | select | opens its options: 5 years |
| Keep summaries › 5 years › General | tab | is the one shown |
| Keep summaries › 5 years › Users | tab | changes what is shown |
| Keep summaries › 5 years › Roles and levels | tab | changes what is shown |
| Keep summaries › 5 years › Process templates | tab | changes what is shown |
| Keep summaries › 5 years › Hold templates | tab | changes what is shown |
| Keep summaries › 5 years › ERPNext | tab | changes what is shown |
| Keep summaries › 5 years › API and webhooks | tab | changes what is shown |
| Keep summaries › 5 years › WhatsApp | tab | changes what is shown |
| Keep summaries › 5 years › ThingsBoard | tab | changes what is shown |
| Keep summaries › 5 years › Company name | field | can be filled in |
| Keep summaries › 5 years › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Keep summaries › 5 years › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| Keep summaries › 5 years › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| Keep summaries › 5 years › Shift handover is required | switch | changes what is shown |
| Keep summaries › 5 years › Show the machine unit next to packs | switch | says “Saved” |
| Keep summaries › 5 years › Keep summaries | select | opens its options: 5 years; 2 years; 10 years; 2 years |
| Keep summaries › 2 years › General | tab | is the one shown |
| Keep summaries › 2 years › Users | tab | changes what is shown |
| Keep summaries › 2 years › Roles and levels | tab | changes what is shown |
| Keep summaries › 2 years › Process templates | tab | changes what is shown |
| Keep summaries › 2 years › Hold templates | tab | changes what is shown |
| Keep summaries › 2 years › ERPNext | tab | changes what is shown |
| Keep summaries › 2 years › API and webhooks | tab | changes what is shown |
| Keep summaries › 2 years › WhatsApp | tab | changes what is shown |
| Keep summaries › 2 years › ThingsBoard | tab | changes what is shown |
| Keep summaries › 2 years › Company name | field | can be filled in |
| Keep summaries › 2 years › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Keep summaries › 2 years › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| Keep summaries › 2 years › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| Keep summaries › 2 years › Shift handover is required | switch | changes what is shown |
| Keep summaries › 2 years › Show the machine unit next to packs | switch | says “Saved” |
| Keep summaries › 2 years › Keep summaries | select | opens its options: 5 years; 2 years; 10 years; 10 years |
| Keep summaries › 10 years › General | tab | is the one shown |
| Keep summaries › 10 years › Users | tab | changes what is shown |
| Keep summaries › 10 years › Roles and levels | tab | changes what is shown |
| Keep summaries › 10 years › Process templates | tab | changes what is shown |
| Keep summaries › 10 years › Hold templates | tab | changes what is shown |
| Keep summaries › 10 years › ERPNext | tab | changes what is shown |
| Keep summaries › 10 years › API and webhooks | tab | changes what is shown |
| Keep summaries › 10 years › WhatsApp | tab | changes what is shown |
| Keep summaries › 10 years › ThingsBoard | tab | changes what is shown |
| Keep summaries › 10 years › Company name | field | can be filled in |
| Keep summaries › 10 years › ERPNext company | select | opens its options: Koyo Industries Ltd; Koyo Farms Ltd |
| Keep summaries › 10 years › Default time zone | select | opens its options: Africa/Lagos; Africa/Accra; Europe/London |
| Keep summaries › 10 years › Default shift pattern | select | opens its options: 3 shifts of 8 h; 2 shifts of 12 h |
| Keep summaries › 10 years › Shift handover is required | switch | changes what is shown |
| Keep summaries › 10 years › Show the machine unit next to packs | switch | says “Saved” |
| Keep summaries › 10 years › Keep summaries | select | opens its options: 5 years; 2 years; 10 years |

### Frappe Factory: Settings, Users

`/settings`, board `CompanyUsers`

| Control | Kind | What it does |
| --- | --- | --- |
| Invite user | button | opens a window |
| Close | button | works, and closes |
| Search | search | can be filled in |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Tunde B., options (one of 10) | button | opens a menu |
| Tunde B., options › Edit | menu item | opens a window |

### Frappe Factory: Settings, Roles and levels

`/settings`, board `CompanyRoles`

| Control | Kind | What it does |
| --- | --- | --- |
| Close | button | works, and closes |
| Role Permissions Manager | button | says “Role Permissions Manager opens in the app, not in this preview” |
| User Permission | button | says “User Permission opens in the app, not in this preview” |

### Frappe Factory: Settings, Process templates

`/settings`, board `CompanyTemplates`

| Control | Kind | What it does |
| --- | --- | --- |
| New template | button | opens a window |
| Close | button | works, and closes |

### Frappe Factory: Settings, Hold templates

`/settings`, board `CompanyHolds`

| Control | Kind | What it does |
| --- | --- | --- |
| New template | button | opens a window |
| Close | button | works, and closes |
| Lead trip, sachet water, options (one of 5) | button | opens a menu |
| Lead trip, sachet water, options › Edit | menu item | opens a window |

### Frappe Factory: Settings, ERPNext

`/settings`, board `CompanyERPNext`

| Control | Kind | What it does |
| --- | --- | --- |
| Sync log | button | says “Sync log opens in the app, not in this preview” |
| Close | button | works, and closes |
| Link ERPNext | switch | says “Saved” |
| On this siteThe two apps share their records, so | choice | is the one shown |
| On another siteLinked by its address and an API  | choice | says “Saved” |
| A run starts from a work order | switch | says “Saved” |
| Post stock when a run ends | switch | says “Saved” |
| Send stops as Downtime Entry | switch | says “Saved” |
| Set the Workstation status | switch | says “Saved” |
| Default cost center | select | opens its options: Main, KI |
| Default cost center › Main, KI › General | tab | changes what is shown |
| Default cost center › Main, KI › Users | tab | changes what is shown |
| Default cost center › Main, KI › Roles and levels | tab | changes what is shown |
| Default cost center › Main, KI › Process templates | tab | changes what is shown |
| Default cost center › Main, KI › Hold templates | tab | changes what is shown |
| Default cost center › Main, KI › ERPNext | tab | changes what is shown |
| Default cost center › Main, KI › API and webhooks | tab | changes what is shown |
| Default cost center › Main, KI › WhatsApp | tab | changes what is shown |
| Default cost center › Main, KI › ThingsBoard | tab | changes what is shown |
| Default cost center › Main, KI › Link ERPNext | switch | says “Saved” |
| Default cost center › Main, KI › On this siteThe two apps share their records, so | choice | says “Saved” |
| Default cost center › Main, KI › On another siteLinked by its address and an API  | choice | says “Saved” |
| Default cost center › Main, KI › Address | field | can be filled in |
| Default cost center › Main, KI › A run starts from a work order | switch | changes what is shown |
| Default cost center › Main, KI › Post stock when a run ends | switch | says “Saved” |
| Default cost center › Main, KI › Send stops as Downtime Entry | switch | changes what is shown |
| Default cost center › Main, KI › Set the Workstation status | switch | changes what is shown |
| Default cost center › Main, KI › Default cost center | select | opens its options: Main, KI |
| Default cost center › Main, KI › Sync log | button | says “Sync log opens in the app, not in this preview” |
| Default cost center › Main, KI › Set key | button | opens a window |
| Default cost center › Main, KI › Set key › API key | field | can be filled in |
| Default cost center › Main, KI › Set key › API secret | field | can be filled in |
| Default cost center › Main, KI › Set key › Show password | button | opens a small window |
| Default cost center › Main, KI › Set key › Cancel | button | works, and closes |

### Frappe Factory: Settings, API and webhooks

`/settings`, board `CompanyAPI`

| Control | Kind | What it does |
| --- | --- | --- |
| Add webhook | button | opens a window |
| Close | button | works, and closes |
| Open users | button | says “Open users opens in the app, not in this preview” |
| Open reference | button | says “Open reference opens in the app, not in this preview” |
| Shift Summary, options (one of 4) | button | opens a menu |
| Shift Summary, options › Edit | menu item | opens a window |

### Frappe Factory: Settings, WhatsApp

`/settings`, board `CompanyWhatsApp`

| Control | Kind | What it does |
| --- | --- | --- |
| Send a test | button | says “A test went to your own number” |
| Close | button | works, and closes |
| Quiet hours | select | opens its options: 22:00 to 06:00 |
| Quiet hours › 22:00 to 06:00 › General | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › Users | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › Roles and levels | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › Process templates | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › Hold templates | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › ERPNext | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › API and webhooks | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › WhatsApp | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › ThingsBoard | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › Quiet hours | select | opens its options: 22:00 to 06:00; None |
| Quiet hours › 22:00 to 06:00 › Acknowledge by reply | switch | changes what is shown |
| Quiet hours › 22:00 to 06:00 › P1 alarm or interlock trip, on (one of 6) | switch | changes what is shown |
| Quiet hours › 22:00 to 06:00 › Send a test | button | says “A test went to your own number” |
| Quiet hours › None | option | opens a window |
| Quiet hours › None › General | tab | changes what is shown |
| Quiet hours › None › Users | tab | changes what is shown |
| Quiet hours › None › Roles and levels | tab | changes what is shown |
| Quiet hours › None › Process templates | tab | changes what is shown |
| Quiet hours › None › Hold templates | tab | changes what is shown |
| Quiet hours › None › ERPNext | tab | changes what is shown |
| Quiet hours › None › API and webhooks | tab | changes what is shown |
| Quiet hours › None › WhatsApp | tab | changes what is shown |
| Quiet hours › None › ThingsBoard | tab | changes what is shown |
| Quiet hours › None › Quiet hours | select | opens its options: 22:00 to 06:00; None |
| Quiet hours › None › Acknowledge by reply | switch | changes what is shown |
| Quiet hours › None › P1 alarm or interlock trip, on (one of 6) | switch | changes what is shown |
| Quiet hours › None › Send a test | button | says “A test went to your own number” |
| Acknowledge by reply | switch | says “Saved” |
| P1 alarm or interlock trip, on (one of 6) | switch | changes what is shown |

### Frappe Factory: Settings, ThingsBoard

`/settings`, board `CompanyTB`

| Control | Kind | What it does |
| --- | --- | --- |
| Test connection | button | says “Testing” |
| Close | button | works, and closes |
| Server | field | can be filled in |
| Replace key | button | opens a window |

## Plant settings: the live page and its units

### Frappe Factory: Plant settings, Plant page, water

`/plants/koyo-1/settings`, board `SettingsPlantPage`

| Control | Kind | What it does |
| --- | --- | --- |
| Close | button | works, and closes |
| AT-401 Lead, options (one of 6) | button | opens a menu |
| AT-401 Lead, options › Move up | menu item | changes what is shown |
| AT-401 Lead, options › Move down | menu item | changes what is shown |
| AT-401 Lead, options › Remove | menu item | says “Removed” |
| Pinned tags, Show (one of 6) | switch | changes what is shown |
| Number 1 (one of 4) | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |

### Frappe Factory: Plant settings, Units, water

`/plants/koyo-1/settings`, board `SettingsUnits`

| Control | Kind | What it does |
| --- | --- | --- |
| Add unit | button | opens a window |
| Close | button | works, and closes |
| Sachet, options (one of 6) | button | opens a menu |
| Sachet, options › Edit | menu item | opens a window |
| Show the machine unit next to packs | switch | says “Saved” |

## Plant settings: people and checks

### Frappe Factory: Plant settings, Positions, water

`/plants/koyo-1/settings`, board `SettingsPositions`

| Control | Kind | What it does |
| --- | --- | --- |
| New position | button | opens a window |
| Close | button | works, and closes |
| Filling operator, options (one of 5) | button | opens a menu |
| Filling operator, options › Edit | menu item | opens a window |

### Frappe Factory: A position, water

`/plants/koyo-1/settings`, board `PositionEdit`

| Control | Kind | What it does |
| --- | --- | --- |
| Plant page | tab | changes what is shown |
| Units | tab | changes what is shown |
| Reading units | tab | changes what is shown |
| Positions | tab | is the one shown |
| Checks and records | tab | changes what is shown |
| People | tab | changes what is shown |
| Shifts | tab | changes what is shown |
| Downtime reasons | tab | changes what is shown |
| Alarm definitions | tab | changes what is shown |
| Notifications | tab | changes what is shown |
| WhatsApp | tab | changes what is shown |
| Connector | tab | changes what is shown |
| Data retention | tab | changes what is shown |
| New position | button | works, and closes |
| Close | button | works, and closes |
| Filling operator, options (one of 5) | button | opens a menu |
| Filling operator, options › Edit | menu item | works, and closes |

### Frappe Factory: Plant settings, Checks and records, water

`/plants/koyo-1/settings`, board `SettingsChecks`

| Control | Kind | What it does |
| --- | --- | --- |
| New | button | opens a window |
| Close | button | works, and closes |
| Search | search | can be filled in |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Lead at SP-1, options (one of 10) | button | opens a menu |
| Lead at SP-1, options › Edit | menu item | opens a window |

### Frappe Factory: Plant settings, People

`/plants/koyo-1/settings`, board `SettingsPeople`

| Control | Kind | What it does |
| --- | --- | --- |
| Add person | button | opens a window |
| Close | button | works, and closes |
| Ngozi E., options (one of 8) | button | opens a menu |
| Ngozi E., options › Edit | menu item | opens a window |

## Plant settings: the floor, alerts and system

### Frappe Factory: Plant settings, Shifts

`/plants/koyo-1/settings`, board `SettingsShifts`

| Control | Kind | What it does |
| --- | --- | --- |
| Add shift | button | opens a window |
| Close | button | works, and closes |
| Morning, options (one of 3) | button | opens a menu |
| Morning, options › Edit | menu item | opens a window |
| Handover is required | switch | says “Saved” |
| Overlap | select | opens its options: 15 min |
| Overlap › 15 min › Plant page | tab | changes what is shown |
| Overlap › 15 min › Units | tab | changes what is shown |
| Overlap › 15 min › Reading units | tab | changes what is shown |
| Overlap › 15 min › Positions | tab | changes what is shown |
| Overlap › 15 min › Checks and records | tab | changes what is shown |
| Overlap › 15 min › People | tab | changes what is shown |
| Overlap › 15 min › Shifts | tab | changes what is shown |
| Overlap › 15 min › Downtime reasons | tab | changes what is shown |
| Overlap › 15 min › Alarm definitions | tab | changes what is shown |
| Overlap › 15 min › Notifications | tab | changes what is shown |
| Overlap › 15 min › WhatsApp | tab | changes what is shown |
| Overlap › 15 min › Connector | tab | changes what is shown |
| Overlap › 15 min › Data retention | tab | changes what is shown |
| Overlap › 15 min › Handover is required | switch | says “Saved” |
| Overlap › 15 min › Overlap | select | opens its options: 15 min; 0 min; 30 min |
| Overlap › 15 min › Weekly rota | switch | says “Saved” |
| Overlap › 15 min › Add shift | button | opens a window |
| Overlap › 15 min › Add shift › Name | field | can be filled in |
| Overlap › 15 min › Add shift › Starts | select | opens its options |
| Overlap › 15 min › Add shift › Ends | select | opens its options |
| Overlap › 15 min › Add shift › Supervisor this week | select | opens its options |
| Overlap › 15 min › Add shift › Cancel | button | works, and closes |
| Overlap › 15 min › Morning, options (one of 3) | button | opens a menu |
| Overlap › 15 min › Morning, options › Edit | menu item | works, and closes |
| Weekly rota | switch | says “Saved” |

### Frappe Factory: Plant settings, Downtime reasons

`/plants/koyo-1/settings`, board `SettingsReasons`

| Control | Kind | What it does |
| --- | --- | --- |
| Add reason | button | opens a window |
| Close | button | works, and closes |
| Trip, interlock, options (one of 10) | button | opens a menu |
| Trip, interlock, options › Edit | menu item | opens a window |
| Ask for a reason after | select | opens its options: 2 min |
| Ask for a reason after › 2 min › Plant page | tab | changes what is shown |
| Ask for a reason after › 2 min › Units | tab | changes what is shown |
| Ask for a reason after › 2 min › Reading units | tab | changes what is shown |
| Ask for a reason after › 2 min › Positions | tab | changes what is shown |
| Ask for a reason after › 2 min › Checks and records | tab | changes what is shown |
| Ask for a reason after › 2 min › People | tab | changes what is shown |
| Ask for a reason after › 2 min › Shifts | tab | changes what is shown |
| Ask for a reason after › 2 min › Downtime reasons | tab | changes what is shown |
| Ask for a reason after › 2 min › Alarm definitions | tab | changes what is shown |
| Ask for a reason after › 2 min › Notifications | tab | changes what is shown |
| Ask for a reason after › 2 min › WhatsApp | tab | changes what is shown |
| Ask for a reason after › 2 min › Connector | tab | changes what is shown |
| Ask for a reason after › 2 min › Data retention | tab | changes what is shown |
| Ask for a reason after › 2 min › Ask for a reason after | select | opens its options: 2 min; 1 min; 5 min |
| Ask for a reason after › 2 min › Reasons that set themselves win | switch | says “Saved” |
| Ask for a reason after › 2 min › Add reason | button | opens a window |
| Ask for a reason after › 2 min › Add reason › Reason | field | can be filled in |
| Ask for a reason after › 2 min › Add reason › Type | select | opens its options |
| Ask for a reason after › 2 min › Add reason › ERPNext stop reason | select | opens its options |
| Ask for a reason after › 2 min › Add reason › Cancel | button | works, and closes |
| Ask for a reason after › 2 min › Trip, interlock, options (one of 10) | button | opens a menu |
| Ask for a reason after › 2 min › Trip, interlock, options › Edit | menu item | works, and closes |
| Reasons that set themselves win | switch | says “Saved” |

### Frappe Factory: Plant settings, Alarm definitions

`/plants/koyo-1/settings`, board `AlarmDefs`

| Control | Kind | What it does |
| --- | --- | --- |
| New definition | button | opens a window |
| Close | button | works, and closes |
| Search | search | can be filled in |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Diesel day tank low-low, options (one of 24) | button | opens a menu |
| Diesel day tank low-low, options › Edit | menu item | opens a window |

### Frappe Factory: Plant settings, Notifications

`/plants/koyo-1/settings`, board `SettingsNotify`

| Control | Kind | What it does |
| --- | --- | --- |
| Close | button | works, and closes |
| P1 alarms, In app (one of 6) | switch | changes what is shown |
| P1 alarms, WhatsApp (one of 6) | switch | changes what is shown |
| P1 alarms, Email (one of 6) | switch | changes what is shown |
| Escalate when nobody answers | switch | says “Saved” |
| Quiet hours | switch | says “Saved” |

### Frappe Factory: Plant settings, WhatsApp

`/plants/koyo-1/settings`, board `SettingsWhatsApp`

| Control | Kind | What it does |
| --- | --- | --- |
| Close | button | works, and closes |
| Koyo 1 floor group | switch | says “Saved” |
| Maintenance group | switch | says “Saved” |
| Supervisor on shift | switch | says “Saved” |
| Acknowledge by reply | switch | says “Saved” |

### Frappe Factory: Plant settings, Data retention

`/plants/koyo-1/settings`, board `SettingsRetention`

| Control | Kind | What it does |
| --- | --- | --- |
| Close | button | works, and closes |
| Alarms and trips | select | opens its options: Always |
| Alarms and trips › Always › Plant page | tab | changes what is shown |
| Alarms and trips › Always › Units | tab | changes what is shown |
| Alarms and trips › Always › Reading units | tab | changes what is shown |
| Alarms and trips › Always › Positions | tab | changes what is shown |
| Alarms and trips › Always › Checks and records | tab | changes what is shown |
| Alarms and trips › Always › People | tab | changes what is shown |
| Alarms and trips › Always › Shifts | tab | changes what is shown |
| Alarms and trips › Always › Downtime reasons | tab | changes what is shown |
| Alarms and trips › Always › Alarm definitions | tab | changes what is shown |
| Alarms and trips › Always › Notifications | tab | changes what is shown |
| Alarms and trips › Always › WhatsApp | tab | changes what is shown |
| Alarms and trips › Always › Connector | tab | changes what is shown |
| Alarms and trips › Always › Data retention | tab | changes what is shown |
| Alarms and trips › Always › Alarms and trips | select | opens its options: Always; 10 years |
| Alarms and trips › Always › Kiosk sessions | select | opens its options: 2 years; 1 year; 5 years; 10 years |
| Alarms and trips › 10 years › Plant page | tab | changes what is shown |
| Alarms and trips › 10 years › Units | tab | changes what is shown |
| Alarms and trips › 10 years › Reading units | tab | changes what is shown |
| Alarms and trips › 10 years › Positions | tab | changes what is shown |
| Alarms and trips › 10 years › Checks and records | tab | changes what is shown |
| Alarms and trips › 10 years › People | tab | changes what is shown |
| Alarms and trips › 10 years › Shifts | tab | changes what is shown |
| Alarms and trips › 10 years › Downtime reasons | tab | changes what is shown |
| Alarms and trips › 10 years › Alarm definitions | tab | changes what is shown |
| Alarms and trips › 10 years › Notifications | tab | changes what is shown |
| Alarms and trips › 10 years › WhatsApp | tab | changes what is shown |
| Alarms and trips › 10 years › Connector | tab | changes what is shown |
| Alarms and trips › 10 years › Data retention | tab | changes what is shown |
| Alarms and trips › 10 years › Alarms and trips | select | opens its options: Always; 10 years |
| Alarms and trips › 10 years › Kiosk sessions | select | opens its options: 2 years; 1 year; 5 years |
| Kiosk sessions | select | opens its options: 2 years |
| Kiosk sessions › 2 years › Plant page | tab | changes what is shown |
| Kiosk sessions › 2 years › Units | tab | changes what is shown |
| Kiosk sessions › 2 years › Reading units | tab | changes what is shown |
| Kiosk sessions › 2 years › Positions | tab | changes what is shown |
| Kiosk sessions › 2 years › Checks and records | tab | changes what is shown |
| Kiosk sessions › 2 years › People | tab | changes what is shown |
| Kiosk sessions › 2 years › Shifts | tab | changes what is shown |
| Kiosk sessions › 2 years › Downtime reasons | tab | changes what is shown |
| Kiosk sessions › 2 years › Alarm definitions | tab | changes what is shown |
| Kiosk sessions › 2 years › Notifications | tab | changes what is shown |
| Kiosk sessions › 2 years › WhatsApp | tab | changes what is shown |
| Kiosk sessions › 2 years › Connector | tab | changes what is shown |
| Kiosk sessions › 2 years › Data retention | tab | changes what is shown |
| Kiosk sessions › 2 years › Alarms and trips | select | opens its options: Always; 10 years |
| Kiosk sessions › 2 years › Kiosk sessions | select | opens its options: 2 years; 1 year; 5 years; 1 year |
| Kiosk sessions › 1 year › Plant page | tab | changes what is shown |
| Kiosk sessions › 1 year › Units | tab | changes what is shown |
| Kiosk sessions › 1 year › Reading units | tab | changes what is shown |
| Kiosk sessions › 1 year › Positions | tab | changes what is shown |
| Kiosk sessions › 1 year › Checks and records | tab | changes what is shown |
| Kiosk sessions › 1 year › People | tab | changes what is shown |
| Kiosk sessions › 1 year › Shifts | tab | changes what is shown |
| Kiosk sessions › 1 year › Downtime reasons | tab | changes what is shown |
| Kiosk sessions › 1 year › Alarm definitions | tab | changes what is shown |
| Kiosk sessions › 1 year › Notifications | tab | changes what is shown |
| Kiosk sessions › 1 year › WhatsApp | tab | changes what is shown |
| Kiosk sessions › 1 year › Connector | tab | changes what is shown |
| Kiosk sessions › 1 year › Data retention | tab | changes what is shown |
| Kiosk sessions › 1 year › Alarms and trips | select | opens its options: Always; 10 years |
| Kiosk sessions › 1 year › Kiosk sessions | select | opens its options: 2 years; 1 year; 5 years; 5 years |
| Kiosk sessions › 5 years › Plant page | tab | changes what is shown |
| Kiosk sessions › 5 years › Units | tab | changes what is shown |
| Kiosk sessions › 5 years › Reading units | tab | changes what is shown |
| Kiosk sessions › 5 years › Positions | tab | changes what is shown |
| Kiosk sessions › 5 years › Checks and records | tab | changes what is shown |
| Kiosk sessions › 5 years › People | tab | changes what is shown |
| Kiosk sessions › 5 years › Shifts | tab | changes what is shown |
| Kiosk sessions › 5 years › Downtime reasons | tab | changes what is shown |
| Kiosk sessions › 5 years › Alarm definitions | tab | changes what is shown |
| Kiosk sessions › 5 years › Notifications | tab | changes what is shown |
| Kiosk sessions › 5 years › WhatsApp | tab | changes what is shown |
| Kiosk sessions › 5 years › Connector | tab | changes what is shown |
| Kiosk sessions › 5 years › Data retention | tab | changes what is shown |
| Kiosk sessions › 5 years › Alarms and trips | select | opens its options: Always; 10 years |
| Kiosk sessions › 5 years › Kiosk sessions | select | opens its options: 2 years; 1 year; 5 years |

## Plant settings: the connector and its states

### Frappe Factory: Connector, own box, connected

`/plants/koyo-1/settings`, board `Settings`

| Control | Kind | What it does |
| --- | --- | --- |
| Test now | button | says “Testing” |
| Close | button | works, and closes |
| OpsEdgeIts own app on a box at the plant. It rea | choice | is the one shown |
| ThingsBoardA ThingsBoard server you already have | choice | changes what is shown |
| Open | button | says “Open opens in the app, not in this preview” |
| Update open screens every | select | opens its options: 2 s |
| Update open screens every › 2 s › Plant page | tab | changes what is shown |
| Update open screens every › 2 s › Units | tab | changes what is shown |
| Update open screens every › 2 s › Reading units | tab | changes what is shown |
| Update open screens every › 2 s › Positions | tab | changes what is shown |
| Update open screens every › 2 s › Checks and records | tab | changes what is shown |
| Update open screens every › 2 s › People | tab | changes what is shown |
| Update open screens every › 2 s › Shifts | tab | changes what is shown |
| Update open screens every › 2 s › Downtime reasons | tab | changes what is shown |
| Update open screens every › 2 s › Alarm definitions | tab | changes what is shown |
| Update open screens every › 2 s › Notifications | tab | changes what is shown |
| Update open screens every › 2 s › WhatsApp | tab | changes what is shown |
| Update open screens every › 2 s › Connector | tab | changes what is shown |
| Update open screens every › 2 s › Data retention | tab | changes what is shown |
| Update open screens every › 2 s › OpsEdgeIts own app on a box at the plant. It rea | choice | is the one shown |
| Update open screens every › 2 s › ThingsBoardA ThingsBoard server you already have | choice | changes what is shown |
| Update open screens every › 2 s › Update open screens every | select | opens its options: 2 s; 1 s; 5 s; 10 s |
| Update open screens every › 2 s › On the plant’s own boxEvery screen, alarm and ki | choice | is the one shown |
| Update open screens every › 2 s › On the plant’s own box, with ERPNextFor very poo | choice | changes what is shown |
| Update open screens every › 2 s › On the ERPNext siteThe OpsEdge box reads the mac | choice | gone after another change |
| Update open screens every › 2 s › Open from outside the plant | switch | gone after another change |
| Update open screens every › 2 s › Site | field | can be filled in |
| Update open screens every › 2 s › Show this plant on the all-plants pages | switch | gone after another change |
| Update open screens every › 2 s › Test now | button | gone after another change |
| Update open screens every › 2 s › Open | button | gone after another change |
| Update open screens every › 2 s › Replace key | button | opens a window |
| Update open screens every › 2 s › Replace key › API key | field | can be filled in |
| Update open screens every › 2 s › Replace key › API secret | field | can be filled in |
| Update open screens every › 2 s › Replace key › Show password | button | opens a small window |
| Update open screens every › 2 s › Replace key › Cancel | button | works, and closes |
| Update open screens every › 1 s | option | opens a window |
| Update open screens every › 1 s › Plant page | tab | changes what is shown |
| Update open screens every › 1 s › Units | tab | changes what is shown |
| Update open screens every › 1 s › Reading units | tab | changes what is shown |
| Update open screens every › 1 s › Positions | tab | changes what is shown |
| Update open screens every › 1 s › Checks and records | tab | changes what is shown |
| Update open screens every › 1 s › People | tab | changes what is shown |
| Update open screens every › 1 s › Shifts | tab | changes what is shown |
| Update open screens every › 1 s › Downtime reasons | tab | changes what is shown |
| Update open screens every › 1 s › Alarm definitions | tab | changes what is shown |
| Update open screens every › 1 s › Notifications | tab | changes what is shown |
| Update open screens every › 1 s › WhatsApp | tab | changes what is shown |
| Update open screens every › 1 s › Connector | tab | changes what is shown |
| Update open screens every › 1 s › Data retention | tab | changes what is shown |
| Update open screens every › 1 s › OpsEdgeIts own app on a box at the plant. It rea | choice | changes what is shown |
| Update open screens every › 1 s › ThingsBoardA ThingsBoard server you already have | choice | changes what is shown |
| Update open screens every › 1 s › Customer there | field | can be filled in |
| Update open screens every › 1 s › Update open screens every | select | opens its options: 2 s; 1 s; 5 s; 10 s |
| Update open screens every › 1 s › On the plant’s own boxEvery screen, alarm and ki | choice | changes what is shown |
| Update open screens every › 1 s › On the plant’s own box, with ERPNextFor very poo | choice | changes what is shown |
| Update open screens every › 1 s › On the ERPNext siteEvery screen and kiosk needs  | choice | changes what is shown |
| Update open screens every › 1 s › Copy records to head office | switch | gone after another change |
| Update open screens every › 1 s › Site | field | gone after another change |
| Update open screens every › 1 s › Discard | button | changes what is shown |
| Update open screens every › 1 s › Save | button | gone after another change |
| Update open screens every › 1 s › Reset | button | gone after another change |
| Update open screens every › 1 s › Replace key | button | works, and closes |
| On the plant’s own boxEvery screen, alarm and ki | choice | is the one shown |
| On the plant’s own box, with ERPNextFor very poo | choice | changes what is shown |
| On the ERPNext siteThe OpsEdge box reads the mac | choice | changes what is shown |
| Open from outside the plant | switch | says “Saved” |
| Site | field | can be filled in |
| Replace key | button | opens a window |
| Show this plant on the all-plants pages | switch | says “Saved” |

## Kiosk builder

### Frappe Factory: Kiosk builder: filling hall, water

`/plants/koyo-1/kiosks/koyo-1-t02/screen`, board `KioskEdit`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Kiosks | link | goes to `/plants/koyo-1/kiosks/view` |
| Filling hall T-02 | link | goes to `/plants/koyo-1/kiosks/koyo-1-t02` |
| Screen | button | is the one shown |
| More | button | opens a menu |
| More › View JSON | menu item | opens a window |
| More › View JSON › Kiosk JSON | field | can be filled in |
| Preview | button | changes what is shown |
| Open the kiosk | button | goes to `/kiosk/koyo-1-t02` |
| Add a block | button | opens a menu |
| Add a block › MessageAlarms and trips people must see | menu item | works, and closes |
| Add a block › Machines and areasState and two numbers for each | menu item | works, and closes |
| Add a block › ReadingsAny tag, with its limits | menu item | works, and closes |
| Add a block › CountA number a machine or a person adds up | menu item | works, and closes |
| Add a block › CheckTests against limits, and when they are due | menu item | works, and closes |
| Add a block › RecordSomething that happened, written down | menu item | works, and closes |
| Add a block › RoundA list to tick off on a walk | menu item | works, and closes |
| Add a block › JobsMaintenance and planned work | menu item | works, and closes |
| Add a block › Stop reasonsAsks why a machine stopped, with the | menu item | works, and closes |
| Add a block › Held productLots waiting for a decision | menu item | works, and closes |
| Add a block › LayoutThe live drawing of the plant | menu item | works, and closes |
| Add a block › CallCalls a person or sounds the siren | menu item | works, and closes |
| Plant message | button | changes what is shown |
| Fillers | button | changes what is shown |
| Why it stopped | button | changes what is shown |
| Log rejects | button | changes what is shown |
| Record a sample | button | changes what is shown |
| Report a fault | button | changes what is shown |
| Call supervisor | button | changes what is shown |
| Remove | button | changes what is shown |
| Name on the kiosk | field | can be filled in |
| Devices | button | opens its options |
| Devices › Pick devices | select | searches the options, which are open |
| Devices › BH-1Borehole pump | option | changes what is shown |
| Devices › T1Raw water tank | option | changes what is shown |
| Devices › P-101Raw water pump | option | changes what is shown |
| State from | field | can be filled in |
| Main number | field | can be filled in |
| From (one of 2) | field | can be filled in |
| Second number | field | can be filled in |
| Width | select | opens its options: A quarter; Half; The full width |
| Filling operator | tick box | changes what is shown |
| Quality engineer | tick box | changes what is shown |
| Shift supervisor | tick box | changes what is shown |

## OpsKiosk, the app on the tablets: signing in

### OpsKiosk: nobody taps

`/kiosk/koyo-1-t02`, board `KioskIdle`

| Control | Kind | What it does |
| --- | --- | --- |
| Kemi E., Filling operator | button | opens a menu |
| Kemi E., Filling operator › Close this kiosk | menu item | opens a window |
| Kemi E., Filling operator › Close this kiosk › Close kiosk | button | goes to `/kiosk` |
| Film change or splice | button | changes what is shown |
| Jaw jam | button | changes what is shown |
| Power dip | button | changes what is shown |
| Cleaning | button | changes what is shown |
| Operator break | button | changes what is shown |
| Seal temperature low | button | changes what is shown |
| Waiting for film | button | changes what is shown |
| No operator | button | changes what is shown |
| Skip for now | button | changes what is shown |
| Log rejects | button | opens a window |
| Log rejects › How many | field | can be filled in |
| Log rejects › F1 | button | is the one picked |
| Log rejects › F2 | button | changes what is shown |
| Log rejects › F3 | button | changes what is shown |
| Log rejects › F4 | button | changes what is shown |
| Log rejects › F5 | button | changes what is shown |
| Log rejects › UV-301 | button | changes what is shown |
| Log rejects › P-401 | button | changes what is shown |
| Log rejects › Seal leak | button | changes what is shown |
| Log rejects › Under-fill | button | changes what is shown |
| Log rejects › Over-fill | button | changes what is shown |
| Log rejects › Film misprint | button | changes what is shown |
| Log rejects › No date code | button | changes what is shown |
| Log rejects › Other | button | changes what is shown |
| Log rejects › Cancel | button | works, and closes |
| Report a fault | button | opens a window |
| Report a fault › Note | field | can be filled in |
| Report a fault › F1 | button | changes what is shown |
| Report a fault › F2 | button | changes what is shown |
| Report a fault › F3 | button | changes what is shown |
| Report a fault › F4 | button | changes what is shown |
| Report a fault › F5 | button | changes what is shown |
| Report a fault › UV-301 | button | changes what is shown |
| Report a fault › P-401 | button | changes what is shown |
| Report a fault › Leak | button | changes what is shown |
| Report a fault › Noise or vibration | button | changes what is shown |
| Report a fault › Overheating | button | changes what is shown |
| Report a fault › Pressure out of range | button | changes what is shown |
| Report a fault › Won’t start | button | changes what is shown |
| Report a fault › Other | button | changes what is shown |
| Report a fault › Still running | button | changes what is shown |
| Report a fault › Stopped | button | changes what is shown |
| Report a fault › Cancel | button | works, and closes |
| Call supervisor | button | says “Shift supervisor called to this kiosk” |
| Close | button | closes the window |
| I’m here | button | is the one picked |
| Log out now | button | changes what is shown |

## OpsKiosk, the app on the tablets: operator and maintenance

### OpsKiosk: filling operator, water

`/kiosk/koyo-1-t02`, board `KioskLine`

| Control | Kind | What it does |
| --- | --- | --- |
| Kemi E., Filling operator | button | opens a menu |
| Kemi E., Filling operator › Close this kiosk | menu item | opens a window |
| Kemi E., Filling operator › Close this kiosk › Close kiosk | button | goes to `/kiosk` |
| Film change or splice | button | changes what is shown |
| Jaw jam | button | changes what is shown |
| Power dip | button | changes what is shown |
| Cleaning | button | changes what is shown |
| Operator break | button | changes what is shown |
| Seal temperature low | button | changes what is shown |
| Waiting for film | button | changes what is shown |
| No operator | button | changes what is shown |
| Skip for now | button | changes what is shown |
| Log rejects | button | opens a window |
| Log rejects › How many | field | can be filled in |
| Log rejects › F1 | button | is the one picked |
| Log rejects › F2 | button | changes what is shown |
| Log rejects › F3 | button | changes what is shown |
| Log rejects › F4 | button | changes what is shown |
| Log rejects › F5 | button | changes what is shown |
| Log rejects › UV-301 | button | changes what is shown |
| Log rejects › P-401 | button | changes what is shown |
| Log rejects › Seal leak | button | changes what is shown |
| Log rejects › Under-fill | button | changes what is shown |
| Log rejects › Over-fill | button | changes what is shown |
| Log rejects › Film misprint | button | changes what is shown |
| Log rejects › No date code | button | changes what is shown |
| Log rejects › Other | button | changes what is shown |
| Log rejects › Cancel | button | works, and closes |
| Report a fault | button | opens a window |
| Report a fault › Note | field | can be filled in |
| Report a fault › F1 | button | changes what is shown |
| Report a fault › F2 | button | changes what is shown |
| Report a fault › F3 | button | changes what is shown |
| Report a fault › F4 | button | changes what is shown |
| Report a fault › F5 | button | changes what is shown |
| Report a fault › UV-301 | button | changes what is shown |
| Report a fault › P-401 | button | changes what is shown |
| Report a fault › Leak | button | changes what is shown |
| Report a fault › Noise or vibration | button | changes what is shown |
| Report a fault › Overheating | button | changes what is shown |
| Report a fault › Pressure out of range | button | changes what is shown |
| Report a fault › Won’t start | button | changes what is shown |
| Report a fault › Other | button | changes what is shown |
| Report a fault › Still running | button | changes what is shown |
| Report a fault › Stopped | button | changes what is shown |
| Report a fault › Cancel | button | works, and closes |
| Call supervisor | button | says “Shift supervisor called to this kiosk” |

### OpsKiosk: maintenance, water

`/kiosk/koyo-1-t05`, board `KioskMaint`

| Control | Kind | What it does |
| --- | --- | --- |
| Ibrahim K., Plant engineer | button | opens a menu |
| Ibrahim K., Plant engineer › Close this kiosk | menu item | opens a window |
| Ibrahim K., Plant engineer › Close this kiosk › Close kiosk | button | goes to `/kiosk` |
| Finish job | button | opens a window |
| Finish job › What was done | field | can be filled in |
| Finish job › Parts used | select | opens its options: As planned |
| Finish job › Parts used › As planned › What was done | field | can be filled in |
| Finish job › Parts used › As planned › Parts used | select | opens its options |
| Finish job › Parts used › As planned › Cancel | button | works, and closes |
| Finish job › Parts used › None | option | opens a window |
| Finish job › Parts used › None › What was done | field | can be filled in |
| Finish job › Parts used › None › Parts used | select | opens its options |
| Finish job › Parts used › None › Cancel | button | works, and closes |
| Finish job › Parts used › Others | option | opens a window |
| Finish job › Parts used › Others › What was done | field | can be filled in |
| Finish job › Parts used › Others › Parts used | select | opens its options |
| Finish job › Parts used › Others › Cancel | button | works, and closes |
| Finish job › Cancel | button | works, and closes |
| Start job (one of 2) | button | says “Job started” |
| Acknowledge | button | says “Alarm acknowledged” |
| Report a fault | button | opens a window |
| Report a fault › Note | field | can be filled in |
| Report a fault › BH-1 | button | changes what is shown |
| Report a fault › P-101 | button | changes what is shown |
| Report a fault › MMF-101 | button | changes what is shown |
| Report a fault › CF-102 | button | changes what is shown |
| Report a fault › DS-1 | button | changes what is shown |
| Report a fault › CF-201 | button | changes what is shown |
| Report a fault › P-201 | button | changes what is shown |
| Report a fault › RO-1 | button | changes what is shown |
| Report a fault › P-301 | button | changes what is shown |
| Report a fault › DP-A | button | changes what is shown |
| Report a fault › DP-B | button | changes what is shown |
| Report a fault › DP-C | button | changes what is shown |
| Report a fault › CF-301 | button | changes what is shown |
| Report a fault › UV-301 | button | changes what is shown |
| Report a fault › P-401 | button | changes what is shown |
| Report a fault › P-501 | button | changes what is shown |
| Report a fault › IX-501 | button | changes what is shown |
| Report a fault › GRID | button | changes what is shown |
| Report a fault › EM-1 | button | changes what is shown |
| Report a fault › DT-1 | button | changes what is shown |
| Report a fault › GEN-1 | button | changes what is shown |
| Report a fault › DB-RO | button | changes what is shown |
| Report a fault › DB-FILL | button | changes what is shown |
| Report a fault › DB-AUX | button | changes what is shown |
| Report a fault › Leak | button | changes what is shown |
| Report a fault › Noise or vibration | button | changes what is shown |
| Report a fault › Overheating | button | changes what is shown |
| Report a fault › Pressure out of range | button | changes what is shown |
| Report a fault › Won’t start | button | changes what is shown |
| Report a fault › Other | button | changes what is shown |
| Report a fault › Still running | button | changes what is shown |
| Report a fault › Stopped | button | changes what is shown |
| Report a fault › Cancel | button | works, and closes |
| Request a spare part | button | opens a window |
| Request a spare part › For job | select | opens its options: MNT-0088, F9 |
| Request a spare part › For job › MNT-0088, F9 › For job | select | opens its options |
| Request a spare part › For job › MNT-0088, F9 › Jaw heater 220 V 400 W, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0088, F9 › PTFE tape 40 mm, roll, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0088, F9 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0088, F9 › Request | button | says “Request sent. The storekeeper is told” |
| Request a spare part › For job › MNT-0090, CF-102 | option | opens a window |
| Request a spare part › For job › MNT-0090, CF-102 › For job | select | opens its options |
| Request a spare part › For job › MNT-0090, CF-102 › Jaw heater 220 V 400 W, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0090, CF-102 › PTFE tape 40 mm, roll, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0090, CF-102 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0090, CF-102 › Request | button | says “Request sent. The storekeeper is told” |
| Request a spare part › For job › MNT-0091, DP-1 | option | opens a window |
| Request a spare part › For job › MNT-0091, DP-1 › For job | select | opens its options |
| Request a spare part › For job › MNT-0091, DP-1 › Jaw heater 220 V 400 W, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0091, DP-1 › PTFE tape 40 mm, roll, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0091, DP-1 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0091, DP-1 › Request | button | says “Request sent. The storekeeper is told” |
| Request a spare part › For job › No job | option | opens a window |
| Request a spare part › For job › No job › For job | select | opens its options |
| Request a spare part › For job › No job › Jaw heater 220 V 400 W, Quantity | field | can be filled in |
| Request a spare part › For job › No job › PTFE tape 40 mm, roll, Quantity | field | can be filled in |
| Request a spare part › For job › No job › Now | button | changes what is shown |
| Request a spare part › For job › No job › Today | button | changes what is shown |
| Request a spare part › For job › No job › Tomorrow | button | changes what is shown |
| Request a spare part › For job › No job › Add part | button | changes what is shown |
| Request a spare part › For job › No job › Cancel | button | works, and closes |
| Request a spare part › For job › No job › Request | button | says “Request sent. The storekeeper is told” |
| Request a spare part › Jaw heater 220 V 400 W, Quantity | field | can be filled in |
| Request a spare part › PTFE tape 40 mm, roll, Quantity | field | can be filled in |
| Request a spare part › Now | button | changes what is shown |
| Request a spare part › Today | button | changes what is shown |
| Request a spare part › Tomorrow | button | changes what is shown |
| Request a spare part › Add part | button | changes what is shown |
| Request a spare part › Cancel | button | works, and closes |
| Request a spare part › Request | button | works, and closes |
| Call supervisor | button | says “Shift supervisor called to this kiosk” |

### OpsKiosk: request a spare part

`/kiosk/koyo-1-t05`, board `KioskSpare`

| Control | Kind | What it does |
| --- | --- | --- |
| Ibrahim K., Plant engineer | button | opens a menu |
| Ibrahim K., Plant engineer › Close this kiosk | menu item | opens a window |
| Ibrahim K., Plant engineer › Close this kiosk › Close kiosk | button | goes to `/kiosk` |
| Finish job | button | opens a window |
| Finish job › What was done | field | can be filled in |
| Finish job › Parts used | select | opens its options: As planned |
| Finish job › Parts used › As planned › What was done | field | can be filled in |
| Finish job › Parts used › As planned › Parts used | select | opens its options |
| Finish job › Parts used › As planned › Cancel | button | works, and closes |
| Finish job › Parts used › None | option | opens a window |
| Finish job › Parts used › None › What was done | field | can be filled in |
| Finish job › Parts used › None › Parts used | select | opens its options |
| Finish job › Parts used › None › Cancel | button | works, and closes |
| Finish job › Parts used › Others | option | opens a window |
| Finish job › Parts used › Others › What was done | field | can be filled in |
| Finish job › Parts used › Others › Parts used | select | opens its options |
| Finish job › Parts used › Others › Cancel | button | works, and closes |
| Finish job › Cancel | button | works, and closes |
| Start job (one of 2) | button | says “Job started” |
| Acknowledge | button | says “Alarm acknowledged” |
| Report a fault | button | opens a window |
| Report a fault › Note | field | can be filled in |
| Report a fault › BH-1 | button | changes what is shown |
| Report a fault › P-101 | button | changes what is shown |
| Report a fault › MMF-101 | button | changes what is shown |
| Report a fault › CF-102 | button | changes what is shown |
| Report a fault › DS-1 | button | changes what is shown |
| Report a fault › CF-201 | button | changes what is shown |
| Report a fault › P-201 | button | changes what is shown |
| Report a fault › RO-1 | button | changes what is shown |
| Report a fault › P-301 | button | changes what is shown |
| Report a fault › DP-A | button | changes what is shown |
| Report a fault › DP-B | button | changes what is shown |
| Report a fault › DP-C | button | changes what is shown |
| Report a fault › CF-301 | button | changes what is shown |
| Report a fault › UV-301 | button | changes what is shown |
| Report a fault › P-401 | button | changes what is shown |
| Report a fault › P-501 | button | changes what is shown |
| Report a fault › IX-501 | button | changes what is shown |
| Report a fault › GRID | button | changes what is shown |
| Report a fault › EM-1 | button | changes what is shown |
| Report a fault › DT-1 | button | changes what is shown |
| Report a fault › GEN-1 | button | changes what is shown |
| Report a fault › DB-RO | button | changes what is shown |
| Report a fault › DB-FILL | button | changes what is shown |
| Report a fault › DB-AUX | button | changes what is shown |
| Report a fault › Leak | button | changes what is shown |
| Report a fault › Noise or vibration | button | changes what is shown |
| Report a fault › Overheating | button | changes what is shown |
| Report a fault › Pressure out of range | button | changes what is shown |
| Report a fault › Won’t start | button | changes what is shown |
| Report a fault › Other | button | changes what is shown |
| Report a fault › Still running | button | changes what is shown |
| Report a fault › Stopped | button | changes what is shown |
| Report a fault › Cancel | button | works, and closes |
| Request a spare part | button | opens a window |
| Request a spare part › For job | select | opens its options: MNT-0088, F9 |
| Request a spare part › For job › MNT-0088, F9 › For job | select | opens its options |
| Request a spare part › For job › MNT-0088, F9 › Jaw heater 220 V 400 W, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0088, F9 › PTFE tape 40 mm, roll, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0088, F9 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0088, F9 › Request | button | says “Request sent. The storekeeper is told” |
| Request a spare part › For job › MNT-0090, CF-102 | option | opens a window |
| Request a spare part › For job › MNT-0090, CF-102 › For job | select | opens its options |
| Request a spare part › For job › MNT-0090, CF-102 › Jaw heater 220 V 400 W, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0090, CF-102 › PTFE tape 40 mm, roll, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0090, CF-102 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0090, CF-102 › Request | button | says “Request sent. The storekeeper is told” |
| Request a spare part › For job › MNT-0091, DP-1 | option | opens a window |
| Request a spare part › For job › MNT-0091, DP-1 › For job | select | opens its options |
| Request a spare part › For job › MNT-0091, DP-1 › Jaw heater 220 V 400 W, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0091, DP-1 › PTFE tape 40 mm, roll, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0091, DP-1 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0091, DP-1 › Request | button | says “Request sent. The storekeeper is told” |
| Request a spare part › For job › No job | option | opens a window |
| Request a spare part › For job › No job › For job | select | opens its options |
| Request a spare part › For job › No job › Jaw heater 220 V 400 W, Quantity | field | can be filled in |
| Request a spare part › For job › No job › PTFE tape 40 mm, roll, Quantity | field | can be filled in |
| Request a spare part › For job › No job › Now | button | changes what is shown |
| Request a spare part › For job › No job › Today | button | changes what is shown |
| Request a spare part › For job › No job › Tomorrow | button | changes what is shown |
| Request a spare part › For job › No job › Add part | button | changes what is shown |
| Request a spare part › For job › No job › Cancel | button | works, and closes |
| Request a spare part › For job › No job › Request | button | says “Request sent. The storekeeper is told” |
| Request a spare part › Jaw heater 220 V 400 W, Quantity | field | can be filled in |
| Request a spare part › PTFE tape 40 mm, roll, Quantity | field | can be filled in |
| Request a spare part › Now | button | changes what is shown |
| Request a spare part › Today | button | changes what is shown |
| Request a spare part › Tomorrow | button | changes what is shown |
| Request a spare part › Add part | button | changes what is shown |
| Request a spare part › Cancel | button | works, and closes |
| Request a spare part › Request | button | works, and closes |
| Call supervisor | button | says “Shift supervisor called to this kiosk” |

### OpsKiosk: plant engineer, oil mill

`/kiosk/oil-mill-t03`, board `KioskEngineer`

| Control | Kind | What it does |
| --- | --- | --- |
| Zubair B., Plant engineer | button | opens a menu |
| Zubair B., Plant engineer › Close this kiosk | menu item | opens a window |
| Zubair B., Plant engineer › Close this kiosk › Close kiosk | button | goes to `/kiosk` |
| Finish job | button | opens a window |
| Finish job › What was done | field | can be filled in |
| Finish job › Parts used | select | opens its options: As planned |
| Finish job › Parts used › As planned › What was done | field | can be filled in |
| Finish job › Parts used › As planned › Parts used | select | opens its options |
| Finish job › Parts used › As planned › Cancel | button | works, and closes |
| Finish job › Parts used › None | option | opens a window |
| Finish job › Parts used › None › What was done | field | can be filled in |
| Finish job › Parts used › None › Parts used | select | opens its options |
| Finish job › Parts used › None › Cancel | button | works, and closes |
| Finish job › Parts used › Others | option | opens a window |
| Finish job › Parts used › Others › What was done | field | can be filled in |
| Finish job › Parts used › Others › Parts used | select | opens its options |
| Finish job › Parts used › Others › Cancel | button | works, and closes |
| Finish job › Cancel | button | works, and closes |
| Start job | button | says “Job started” |
| Acknowledge (one of 2) | button | says “Alarm acknowledged” |
| Report a fault | button | opens a window |
| Report a fault › Note | field | can be filled in |
| Report a fault › E-1 | button | changes what is shown |
| Report a fault › CL-1 | button | changes what is shown |
| Report a fault › CK-1 | button | changes what is shown |
| Report a fault › EX-1 | button | changes what is shown |
| Report a fault › EX-2 | button | changes what is shown |
| Report a fault › EX-3 | button | changes what is shown |
| Report a fault › SC-1 | button | changes what is shown |
| Report a fault › FP-1 | button | changes what is shown |
| Report a fault › NT-1 | button | changes what is shown |
| Report a fault › BL-1 | button | changes what is shown |
| Report a fault › HX-1 | button | changes what is shown |
| Report a fault › DO-1 | button | changes what is shown |
| Report a fault › BF-1 | button | changes what is shown |
| Report a fault › Leak | button | changes what is shown |
| Report a fault › Noise or vibration | button | changes what is shown |
| Report a fault › Overheating | button | changes what is shown |
| Report a fault › Pressure out of range | button | changes what is shown |
| Report a fault › Won’t start | button | changes what is shown |
| Report a fault › Other | button | changes what is shown |
| Report a fault › Still running | button | changes what is shown |
| Report a fault › Stopped | button | changes what is shown |
| Report a fault › Cancel | button | works, and closes |
| Request a spare part | button | opens a window |
| Request a spare part › For job | select | opens its options: MNT-0087, EX-3 |
| Request a spare part › For job › MNT-0087, EX-3 › For job | select | opens its options |
| Request a spare part › For job › MNT-0087, EX-3 › V-belt B-52, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0087, EX-3 › Grease EP2, 400 g, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0087, EX-3 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0087, EX-3 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0087, EX-3 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0087, EX-3 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0087, EX-3 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0087, EX-3 › Request | button | says “Request sent. The storekeeper is told” |
| Request a spare part › For job › MNT-0095, Deodorizer | option | opens a window |
| Request a spare part › For job › MNT-0095, Deodorizer › For job | select | opens its options |
| Request a spare part › For job › MNT-0095, Deodorizer › V-belt B-52, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0095, Deodorizer › Grease EP2, 400 g, Quantity | field | can be filled in |
| Request a spare part › For job › MNT-0095, Deodorizer › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0095, Deodorizer › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0095, Deodorizer › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0095, Deodorizer › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0095, Deodorizer › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0095, Deodorizer › Request | button | says “Request sent. The storekeeper is told” |
| Request a spare part › For job › No job | option | opens a window |
| Request a spare part › For job › No job › For job | select | opens its options |
| Request a spare part › For job › No job › V-belt B-52, Quantity | field | can be filled in |
| Request a spare part › For job › No job › Grease EP2, 400 g, Quantity | field | can be filled in |
| Request a spare part › For job › No job › Now | button | changes what is shown |
| Request a spare part › For job › No job › Today | button | changes what is shown |
| Request a spare part › For job › No job › Tomorrow | button | changes what is shown |
| Request a spare part › For job › No job › Add part | button | changes what is shown |
| Request a spare part › For job › No job › Cancel | button | works, and closes |
| Request a spare part › For job › No job › Request | button | says “Request sent. The storekeeper is told” |
| Request a spare part › V-belt B-52, Quantity | field | can be filled in |
| Request a spare part › Grease EP2, 400 g, Quantity | field | can be filled in |
| Request a spare part › Now | button | changes what is shown |
| Request a spare part › Today | button | changes what is shown |
| Request a spare part › Tomorrow | button | changes what is shown |
| Request a spare part › Add part | button | changes what is shown |
| Request a spare part › Cancel | button | works, and closes |
| Request a spare part › Request | button | works, and closes |
| Start a round | button | opens a window |
| Start a round › Leaks at the presses, Fine | switch | changes what is shown |
| Start a round › Gearbox oil level, Fine | switch | changes what is shown |
| Start a round › Belt guards on, Fine | switch | changes what is shown |
| Start a round › Steam traps, Fine | switch | changes what is shown |
| Start a round › Cancel | button | works, and closes |
| Start a round › Finish round | button | says “Round saved. 4 points to look at” |
| Call supervisor | button | says “Shift supervisor called to this kiosk” |

## OpsKiosk, the app on the tablets: quality and poultry

### OpsKiosk: quality engineer, water

`/kiosk/koyo-1-t06`, board `KioskQA`

| Control | Kind | What it does |
| --- | --- | --- |
| Grace O., Quality engineer | button | opens a menu |
| Grace O., Quality engineer › Close this kiosk | menu item | opens a window |
| Grace O., Quality engineer › Close this kiosk › Close kiosk | button | goes to `/kiosk` |
| Record sample 2 | button | opens a window |
| Record sample 2 › Test and method | select | opens its options: Lead, ASV meter |
| Record sample 2 › Test and method › Lead, ASV meter › Test and method | select | opens its options |
| Record sample 2 › Test and method › Lead, ASV meter › Taken at | field | can be filled in |
| Record sample 2 › Test and method › Lead, ASV meter › Result, µg/L | field | can be filled in |
| Record sample 2 › Test and method › Lead, ASV meter › TRIP-0007, sample 2 | button | is the one picked |
| Record sample 2 › Test and method › Lead, ASV meter › QH-0031, lot L1 | button | changes what is shown |
| Record sample 2 › Test and method › Lead, ASV meter › Routine check | button | changes what is shown |
| Record sample 2 › Test and method › Lead, ASV meter › SP-1, after UV | button | is the one picked |
| Record sample 2 › Test and method › Lead, ASV meter › SP-2, T4 outlet | button | changes what is shown |
| Record sample 2 › Test and method › Lead, ASV meter › A filler | button | changes what is shown |
| Record sample 2 › Test and method › Lead, ASV meter › Cancel | button | works, and closes |
| Record sample 2 › Test and method › Lead, ICP-MS lab | option | opens a window |
| Record sample 2 › Test and method › Lead, ICP-MS lab › Test and method | select | opens its options |
| Record sample 2 › Test and method › Lead, ICP-MS lab › Taken at | field | can be filled in |
| Record sample 2 › Test and method › Lead, ICP-MS lab › Result, µg/L | field | can be filled in |
| Record sample 2 › Test and method › Lead, ICP-MS lab › TRIP-0007, sample 2 | button | is the one picked |
| Record sample 2 › Test and method › Lead, ICP-MS lab › QH-0031, lot L1 | button | changes what is shown |
| Record sample 2 › Test and method › Lead, ICP-MS lab › Routine check | button | changes what is shown |
| Record sample 2 › Test and method › Lead, ICP-MS lab › SP-1, after UV | button | is the one picked |
| Record sample 2 › Test and method › Lead, ICP-MS lab › SP-2, T4 outlet | button | changes what is shown |
| Record sample 2 › Test and method › Lead, ICP-MS lab › A filler | button | changes what is shown |
| Record sample 2 › Test and method › Lead, ICP-MS lab › Cancel | button | works, and closes |
| Record sample 2 › Test and method › Conductivity | option | opens a window |
| Record sample 2 › Test and method › Conductivity › Test and method | select | opens its options |
| Record sample 2 › Test and method › Conductivity › Taken at | field | can be filled in |
| Record sample 2 › Test and method › Conductivity › Result, µg/L | field | can be filled in |
| Record sample 2 › Test and method › Conductivity › TRIP-0007, sample 2 | button | is the one picked |
| Record sample 2 › Test and method › Conductivity › QH-0031, lot L1 | button | changes what is shown |
| Record sample 2 › Test and method › Conductivity › Routine check | button | changes what is shown |
| Record sample 2 › Test and method › Conductivity › SP-1, after UV | button | is the one picked |
| Record sample 2 › Test and method › Conductivity › SP-2, T4 outlet | button | changes what is shown |
| Record sample 2 › Test and method › Conductivity › A filler | button | changes what is shown |
| Record sample 2 › Test and method › Conductivity › Cancel | button | works, and closes |
| Record sample 2 › Taken at | field | can be filled in |
| Record sample 2 › Result, µg/L | field | can be filled in |
| Record sample 2 › TRIP-0007, sample 2 | button | is the one picked |
| Record sample 2 › QH-0031, lot L1 | button | changes what is shown |
| Record sample 2 › Routine check | button | changes what is shown |
| Record sample 2 › SP-1, after UV | button | is the one picked |
| Record sample 2 › SP-2, T4 outlet | button | changes what is shown |
| Record sample 2 › A filler | button | changes what is shown |
| Record sample 2 › Cancel | button | works, and closes |
| Decide (one of 3) | button | opens a window |
| Decide › Reason | field | can be filled in |
| Decide › Release with a deviation | button | changes what is shown |
| Decide › Scrap | button | changes what is shown |
| Decide › Cancel | button | works, and closes |
| Start (one of 3) | button | opens a window |
| Start › Lightest of 10, ml | field | can be filled in |
| Start › Heaviest of 10, ml | field | can be filled in |
| Start › Note | field | can be filled in |
| Start › Cancel | button | works, and closes |
| Record a sample | button | opens a window |
| Record a sample › Test and method | select | opens its options: Lead, ASV meter |
| Record a sample › Test and method › Lead, ASV meter › Test and method | select | opens its options |
| Record a sample › Test and method › Lead, ASV meter › Taken at | field | can be filled in |
| Record a sample › Test and method › Lead, ASV meter › Result, µg/L | field | can be filled in |
| Record a sample › Test and method › Lead, ASV meter › TRIP-0007, sample 2 | button | is the one picked |
| Record a sample › Test and method › Lead, ASV meter › QH-0031, lot L1 | button | changes what is shown |
| Record a sample › Test and method › Lead, ASV meter › Routine check | button | changes what is shown |
| Record a sample › Test and method › Lead, ASV meter › SP-1, after UV | button | is the one picked |
| Record a sample › Test and method › Lead, ASV meter › SP-2, T4 outlet | button | changes what is shown |
| Record a sample › Test and method › Lead, ASV meter › A filler | button | changes what is shown |
| Record a sample › Test and method › Lead, ASV meter › Cancel | button | works, and closes |
| Record a sample › Test and method › Lead, ICP-MS lab | option | opens a window |
| Record a sample › Test and method › Lead, ICP-MS lab › Test and method | select | opens its options |
| Record a sample › Test and method › Lead, ICP-MS lab › Taken at | field | can be filled in |
| Record a sample › Test and method › Lead, ICP-MS lab › Result, µg/L | field | can be filled in |
| Record a sample › Test and method › Lead, ICP-MS lab › TRIP-0007, sample 2 | button | is the one picked |
| Record a sample › Test and method › Lead, ICP-MS lab › QH-0031, lot L1 | button | changes what is shown |
| Record a sample › Test and method › Lead, ICP-MS lab › Routine check | button | changes what is shown |
| Record a sample › Test and method › Lead, ICP-MS lab › SP-1, after UV | button | is the one picked |
| Record a sample › Test and method › Lead, ICP-MS lab › SP-2, T4 outlet | button | changes what is shown |
| Record a sample › Test and method › Lead, ICP-MS lab › A filler | button | changes what is shown |
| Record a sample › Test and method › Lead, ICP-MS lab › Cancel | button | works, and closes |
| Record a sample › Test and method › Conductivity | option | opens a window |
| Record a sample › Test and method › Conductivity › Test and method | select | opens its options |
| Record a sample › Test and method › Conductivity › Taken at | field | can be filled in |
| Record a sample › Test and method › Conductivity › Result, µg/L | field | can be filled in |
| Record a sample › Test and method › Conductivity › TRIP-0007, sample 2 | button | is the one picked |
| Record a sample › Test and method › Conductivity › QH-0031, lot L1 | button | changes what is shown |
| Record a sample › Test and method › Conductivity › Routine check | button | changes what is shown |
| Record a sample › Test and method › Conductivity › SP-1, after UV | button | is the one picked |
| Record a sample › Test and method › Conductivity › SP-2, T4 outlet | button | changes what is shown |
| Record a sample › Test and method › Conductivity › A filler | button | changes what is shown |
| Record a sample › Test and method › Conductivity › Cancel | button | works, and closes |
| Record a sample › Taken at | field | can be filled in |
| Record a sample › Result, µg/L | field | can be filled in |
| Record a sample › TRIP-0007, sample 2 | button | is the one picked |
| Record a sample › QH-0031, lot L1 | button | changes what is shown |
| Record a sample › Routine check | button | changes what is shown |
| Record a sample › SP-1, after UV | button | is the one picked |
| Record a sample › SP-2, T4 outlet | button | changes what is shown |
| Record a sample › A filler | button | changes what is shown |
| Record a sample › Cancel | button | works, and closes |
| Log a complaint | button | opens a window |
| Log a complaint › Customer | field | can be filled in |
| Log a complaint › Batch or date code | field | can be filled in |
| Log a complaint › What they said | field | can be filled in |
| Log a complaint › Taste or smell | button | changes what is shown |
| Log a complaint › Leaking | button | changes what is shown |
| Log a complaint › Short fill | button | changes what is shown |
| Log a complaint › Something inside | button | changes what is shown |
| Log a complaint › Other | button | changes what is shown |
| Log a complaint › Cancel | button | works, and closes |
| Report a fault | button | opens a window |
| Report a fault › Note | field | can be filled in |
| Report a fault › UV-301 | button | changes what is shown |
| Report a fault › IX-501 | button | changes what is shown |
| Report a fault › Leak | button | changes what is shown |
| Report a fault › Noise or vibration | button | changes what is shown |
| Report a fault › Overheating | button | changes what is shown |
| Report a fault › Pressure out of range | button | changes what is shown |
| Report a fault › Won’t start | button | changes what is shown |
| Report a fault › Other | button | changes what is shown |
| Report a fault › Still running | button | changes what is shown |
| Report a fault › Stopped | button | changes what is shown |
| Report a fault › Cancel | button | works, and closes |
| Call supervisor | button | says “Shift supervisor called to this kiosk” |

### OpsKiosk: house attendant, poultry

`/kiosk/poultry-farm-t01`, board `KioskPoultry`

| Control | Kind | What it does |
| --- | --- | --- |
| Bisi A., House attendant | button | opens a menu |
| Bisi A., House attendant › Close this kiosk | menu item | opens a window |
| Bisi A., House attendant › Close this kiosk › Close kiosk | button | goes to `/kiosk` |
| Checked | button | changes what is shown |
| H1, one less | button | changes what is shown |
| H1, trays of 30 | field | can be filled in |
| H1, one more | button | changes what is shown |
| H2, one less | button | changes what is shown |
| H2, trays of 30 | field | can be filled in |
| H2, one more | button | changes what is shown |
| H3, one less | button | changes what is shown |
| H3, trays of 30 | field | can be filled in |
| H3, one more | button | changes what is shown |
| Save round | button | says “Round saved” |
| Drinkers flowing in every house | tick box | changes what is shown |
| Feed lines full | tick box | changes what is shown |
| Litter dry | tick box | changes what is shown |
| Dead birds removed | tick box | changes what is shown |
| Log dead birds | button | opens a window |
| Log dead birds › How many | field | can be filled in |
| Log dead birds › H1 | button | changes what is shown |
| Log dead birds › H2 | button | changes what is shown |
| Log dead birds › H3 | button | changes what is shown |
| Log dead birds › Heat | button | changes what is shown |
| Log dead birds › Sick | button | changes what is shown |
| Log dead birds › Injured | button | changes what is shown |
| Log dead birds › Not clear | button | changes what is shown |
| Log dead birds › Cancel | button | works, and closes |
| Weigh birds | button | opens a window |
| Weigh birds › Birds weighed | field | can be filled in |
| Weigh birds › Total weight, kg | field | can be filled in |
| Weigh birds › H1 | button | changes what is shown |
| Weigh birds › H2 | button | changes what is shown |
| Weigh birds › H3 | button | changes what is shown |
| Weigh birds › Cancel | button | works, and closes |
| Report a fault | button | opens a window |
| Report a fault › Note | field | can be filled in |
| Report a fault › H1 | button | changes what is shown |
| Report a fault › H1-FEED | button | changes what is shown |
| Report a fault › H1-WATER | button | changes what is shown |
| Report a fault › H2 | button | changes what is shown |
| Report a fault › H2-FEED | button | changes what is shown |
| Report a fault › H2-WATER | button | changes what is shown |
| Report a fault › H3 | button | changes what is shown |
| Report a fault › H3-FEED | button | changes what is shown |
| Report a fault › H3-WATER | button | changes what is shown |
| Report a fault › H4 | button | changes what is shown |
| Report a fault › H4-FEED | button | changes what is shown |
| Report a fault › H4-WATER | button | changes what is shown |
| Report a fault › H1-PAD | button | changes what is shown |
| Report a fault › H1-FAN1 | button | changes what is shown |
| Report a fault › H1-FAN2 | button | changes what is shown |
| Report a fault › H2-PAD | button | changes what is shown |
| Report a fault › H2-FAN1 | button | changes what is shown |
| Report a fault › H2-FAN2 | button | changes what is shown |
| Report a fault › H3-PAD | button | changes what is shown |
| Report a fault › H3-FAN1 | button | changes what is shown |
| Report a fault › H3-FAN2 | button | changes what is shown |
| Report a fault › H4-PAD | button | changes what is shown |
| Report a fault › H4-FAN1 | button | changes what is shown |
| Report a fault › H4-FAN2 | button | changes what is shown |
| Report a fault › EG-1 | button | changes what is shown |
| Report a fault › PK-1 | button | changes what is shown |
| Report a fault › Leak | button | changes what is shown |
| Report a fault › Noise or vibration | button | changes what is shown |
| Report a fault › Overheating | button | changes what is shown |
| Report a fault › Pressure out of range | button | changes what is shown |
| Report a fault › Won’t start | button | changes what is shown |
| Report a fault › Other | button | changes what is shown |
| Report a fault › Still running | button | changes what is shown |
| Report a fault › Stopped | button | changes what is shown |
| Report a fault › Cancel | button | works, and closes |
| Call supervisor | button | says “Shift supervisor called to this kiosk” |

## OpsEdge, the app on the edge box: log in, pairing and status

### OpsEdge: pairing and network

`/edge/pairing`, board `EdgePair`

| Control | Kind | What it does |
| --- | --- | --- |
| Pairing and network | button | is the one shown |
| Unpair | button | opens a window |
| Unpair › Unpair | button | goes to `/edge/pairing?state=unpaired` |

### OpsEdge: status

`/edge`, board `EdgeStatus`

| Control | Kind | What it does |
| --- | --- | --- |
| Status | button | is the one shown |
| Open Frappe Factory | link | goes to `/plants/koyo-1` |

## OpsEdge, the app on the edge box: devices, tags, readings, scan and logs

### OpsEdge: devices, with protocol, address and PLC

`/edge/devices`, board `EdgeDevices`

| Control | Kind | What it does |
| --- | --- | --- |
| Devices | button | is the one shown |
| Test all | button | says “Asking every device” |
| Scan | link | goes to `/edge/scan` |
| Add device | button | opens a window |
| Add device › Code | field | can be filled in |
| Add device › Name | field | can be filled in |
| Add device › Read through | select | opens its options: PLC-1; Analyser hub; Filler PLC F1; Filler PLC F2 |
| Add device › Protocol | select | opens its options: Modbus TCP; Modbus RTU; OPC UA; MQTT |
| Add device › Address | field | can be filled in |
| Add device › Cancel | button | works, and closes |
| Search | search | can be filled in |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| BH-1, options (one of 42) | button | opens a menu |
| BH-1, options › Edit | menu item | opens a window |
| BH-1, options › Edit › Name | field | can be filled in |
| BH-1, options › Edit › Read through | select | opens its options: PLC-1; Analyser hub; Filler PLC F1; Filler PLC F2 |
| BH-1, options › Edit › Protocol | select | opens its options: Modbus TCP; Modbus RTU; OPC UA; MQTT |
| BH-1, options › Edit › Address | field | can be filled in |
| BH-1, options › Edit › Cancel | button | works, and closes |
| BH-1, options › Edit › Save | button | says “Saved. The box reads it this way now” |
| BH-1, options › Remove | menu item | says “Removed” |

### OpsEdge: live tags, with register, read rate and scaling

`/edge/tags`, board `EdgeTags`

| Control | Kind | What it does |
| --- | --- | --- |
| Live tags | button | is the one shown |
| Add tag | button | opens a window |
| Add tag › Device | select | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| Add tag › Tag | field | can be filled in |
| Add tag › Register or topic | field | can be filled in |
| Add tag › Read every | select | opens its options: 5 s; 500 ms; 1 s; 2 s; 10 s; 1 min |
| Add tag › Scaling | field | can be filled in |
| Add tag › Deadband | field | can be filled in |
| Add tag › Show popup | button | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| Add tag › Cancel | button | works, and closes |
| Search | search | can be filled in |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| EM-1.KW, options (one of 85) | button | opens a menu |
| EM-1.KW, options › Edit | menu item | opens a window |
| EM-1.KW, options › Edit › Device | select | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| EM-1.KW, options › Edit › Register or topic | field | can be filled in |
| EM-1.KW, options › Edit › Read every | select | opens its options: 5 s; 500 ms; 1 s; 2 s; 10 s; 1 min |
| EM-1.KW, options › Edit › Scaling | field | can be filled in |
| EM-1.KW, options › Edit › Deadband | field | can be filled in |
| EM-1.KW, options › Edit › Show popup | button | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| EM-1.KW, options › Edit › Cancel | button | works, and closes |
| EM-1.KW, options › Edit › Save | button | says “Saved. The next reading uses it” |
| EM-1.KW, options › Remove | menu item | says “Removed” |

### OpsEdge: scan

`/edge/scan`, board `EdgeScan`

| Control | Kind | What it does |
| --- | --- | --- |
| Scan | button | is the one shown |
| Scan again | button | says “Scanning 192.168.10.0/24” |
| Network | select | opens its options: 192.168.10.0/24; 10.0.1.0/24; 10.0.2.0/24 |
| Protocols | select | opens its options: Modbus TCP and MQTT; OPC UA; All of them |
| Serial port | select | opens its options: COM2, 9600 8N1; COM1, 9600 8N1; None |
| Add (one of 2) | button | opens a window |
| Add › Code | field | can be filled in |
| Add › Name | field | can be filled in |
| Add › Read through | select | opens its options: Its own port; PLC-1; Analyser hub; Filler PLC F1 |
| Add › Protocol | select | opens its options: Modbus TCP; Modbus RTU; OPC UA; MQTT |
| Add › Address | field | can be filled in |
| Add › Cancel | button | works, and closes |

### OpsEdge: logs and update

`/edge/logs`, board `EdgeLogs`

| Control | Kind | What it does |
| --- | --- | --- |
| Logs and update | button | is the one shown |
| Download logs | button | says “opsedge-k1-logs.csv: the rows shown. The file downloads in the app.” |
| Restart | button | opens a menu |
| Restart › Restart the agent | menu item | opens a window |
| Restart › Restart the agent › Restart the agent | button | says “Restarted” |
| Restart › Restart TimescaleDB | menu item | opens a window |
| Restart › Restart TimescaleDB › Restart TimescaleDB | button | says “Restarted” |
| Restart › Reboot the box | menu item | opens a window |
| Restart › Reboot the box › Reboot the box | button | says “Restarted” |
| Install 0.4.3 | button | changes what is shown |
| Search | search | can be filled in |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |

## OpsEdge, the app on the edge box: turning machines on and off

### OpsEdge: machines, Koyo 1 at 08:46

`/edge/machines`, board `EdgeMachines`

| Control | Kind | What it does |
| --- | --- | --- |
| Account menu | button | opens a menu |
| Account menu › Log out | menu item | goes to `/edge/login` |
| Account menu › Log in as | menu item | opens a menu |
| Account menu › Log in as › Ngozi E., plant head | menu item | goes to `/edge/machines?box=koyo-1&as=ngozi.e` |
| Machines | link | is the one shown |
| Commands | link | goes to `/edge/commands` |
| Status | link | goes to `/edge` |
| Devices | link | goes to `/edge/devices` |
| Live tags | link | goes to `/edge/tags` |
| Scan | link | goes to `/edge/scan` |
| Readings | link | goes to `/edge/readings` |
| Pairing and network | link | goes to `/edge/pairing` |
| Logs and update | link | goes to `/edge/logs` |
| Control settings | link | goes to `/edge/control` |
| Collapse | button | changes what is shown |
| Machines | button | is the one shown |
| Turn all off | button | opens a window |
| Turn all off › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn all on | button | opens a window |
| Turn off BH-1 | button | opens a window |
| Turn off BH-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off P-101 | button | opens a window |
| Turn off P-101 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off DS-1 | button | opens a window |
| Turn off DS-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off P-201 | button | opens a window |
| Turn off P-201 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off UV-301 | button | opens a window |
| Turn off UV-301 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off P-301 | button | opens a window |
| Turn off P-301 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off DP-A | button | opens a window |
| Turn off DP-A › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off P-501 | button | opens a window |
| Turn off P-501 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |

### OpsEdge: machines of two product lines, Oil mill

`/edge/machines`, board `EdgeLines`

| Control | Kind | What it does |
| --- | --- | --- |
| Machines | button | is the one shown |
| Turn all off | button | opens a window |
| Turn all off › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn all on | button | opens a window |
| Turn Refined oil off | button | opens a window |
| Turn Refined oil off › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn Refined oil on | button | opens a window |
| Turn off DO-1 | button | opens a window |
| Turn off DO-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off BL-1 | button | opens a window |
| Turn off BL-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off NT-1 | button | opens a window |
| Turn off NT-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off EX-1 | button | opens a window |
| Turn off EX-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off EX-2 | button | opens a window |
| Turn off EX-2 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off CK-1 | button | opens a window |
| Turn off CK-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off SC-1 | button | opens a window |
| Turn off SC-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off CL-1 | button | opens a window |
| Turn off CL-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off E-1 | button | opens a window |
| Turn off E-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn Bottled oil off | button | opens a window |
| Turn Bottled oil off › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn Bottled oil on | button | opens a window |
| Turn off CT-1 | button | opens a window |
| Turn off CT-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off LB-1 | button | opens a window |
| Turn off LB-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off CP-1 | button | opens a window |
| Turn off CP-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |
| Turn off BF-1 | button | opens a window |
| Turn off BF-1 › Reason | select | opens its options: Start of shift; End of shift; Cleaning; Maintenance |

### OpsEdge: every command, with who, why and the result

`/edge/commands`, board `EdgeCommands`

| Control | Kind | What it does |
| --- | --- | --- |
| Commands | button | is the one shown |
| Export | button | says “opsedge-k1-commands.csv: the rows shown. The file downloads in the app.” |
| Search | search | can be filled in |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |

### OpsEdge: control settings: rights, start order and approval

`/edge/control`, board `EdgeControl`

| Control | Kind | What it does |
| --- | --- | --- |
| Control settings | button | is the one shown |
| Machines can be switched from this box | switch | says “Saved” |
| A second person approves | select | opens its options: Not needed; For a line or all machines; For every command |
| Give up when nothing confirms | select | opens its options: 5 seconds; 10 seconds; 20 seconds; 30 seconds |
| All off goes the other way round | switch | says “Saved” |
| Ngozi E. may switch machines | switch | changes what is shown |
| Musa A. may switch machines | switch | says “Saved” |
| Ibrahim K. may switch machines | switch | changes what is shown |
| Wait after BH-1 | field | can be filled in |
| BH-1 may be switched | switch | changes what is shown |
| BH-1, options (one of 18) | button | opens a menu |
| BH-1, options › Move up | menu item | works, and closes |
| BH-1, options › Move down | menu item | says “Saved” |
| BH-1, options › Take out of all on and off | menu item | says “Saved” |
| Wait after P-101 | field | can be filled in |
| P-101 may be switched | switch | says “Saved” |
| Wait after DS-1 | field | can be filled in |
| DS-1 may be switched | switch | changes what is shown |
| Wait after P-201 | field | can be filled in |
| P-201 may be switched | switch | changes what is shown |
| Wait after UV-301 | field | can be filled in |
| UV-301 may be switched | switch | changes what is shown |
| Wait after P-301 | field | can be filled in |
| P-301 may be switched | switch | changes what is shown |
| Wait after DP-A | field | can be filled in |
| DP-A may be switched | switch | changes what is shown |
| Wait after P-401 | field | can be filled in |
| P-401 may be switched | switch | changes what is shown |
| Wait after F1 | field | can be filled in |
| F1 may be switched | switch | changes what is shown |
| Wait after F2 | field | can be filled in |
| F2 may be switched | switch | changes what is shown |
| Wait after F3 | field | can be filled in |
| F3 may be switched | switch | changes what is shown |
| Wait after F4 | field | can be filled in |
| F4 may be switched | switch | changes what is shown |
| Wait after F5 | field | can be filled in |
| F5 may be switched | switch | changes what is shown |
| Wait after F6 | field | can be filled in |
| F6 may be switched | switch | changes what is shown |
| Wait after F7 | field | can be filled in |
| F7 may be switched | switch | changes what is shown |
| Wait after F8 | field | can be filled in |
| F8 may be switched | switch | changes what is shown |
| Wait after F9 | field | can be filled in |
| F9 may be switched | switch | changes what is shown |
| Wait after F10 | field | can be filled in |
| F10 may be switched | switch | changes what is shown |
| Put it back in (one of 2) | button | changes what is shown |
