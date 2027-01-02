# Every control, and what it does

8360 controls on 125 pages, pressed one by one on 2 January 2027.

How it was done: each page was opened from its board at 1440 pixels, in a simulated page (jsdom with a layout engine), not in a real browser. Every control a page shows was pressed or filled in once, and so was everything in each menu, window and list of options it opened, up to four deep; long lists of options stop at the fourth. Every menu and window was also closed with Escape. Things that only make sense by hand were tried apart, on 30 December 2026: a kiosk from PIN to a saved check, a stop reason and a release, turning machines on and off with refusals, no answer, Halt and approval, and making a plant, a work order and a run from start to end.

- What changes, changes on sample data and stays until the page is loaded again.
- The sidebar and the account menu are listed once for the company and once for a plant. The buttons every list has (Refresh, Filter, Sort, Columns, the page sizes) are listed under Production.
- "Goes to" is the route in the app. "Says" is the message shown.
- A link out of the app, such as Desk or a record in ERPNext, says where it goes, because there is no site behind the design.
- A few options of a filter or a sort could not be reached again after an earlier choice changed the window. They are left out here; the same filter and sort work on the other lists.
- What a chart hides and what the file picker sends could not be seen in the simulated page.
- **Not tried:** dragging a Kanban card, or an asset in the layout editor. A Gantt bar was moved once by made-up mouse events, on maintenance, and its popup was opened on each Gantt the same way. Try all dragging in a real browser.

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
| Account menu › Settings › Shift types | tab | changes what is shown |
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
| Account menu › Settings › Show the machine unit next to packs | switch | says “Saved” |
| Account menu › Settings › Keep summaries | select | opens its options: 5 years; 2 years; 10 years |
| Account menu › Dark theme | menu item | works, and closes |
| Account menu › Log out | menu item | goes to `/login` |
| Account menu › Sign in as | menu item | opens a menu |
| Account menu › Sign in as › Production Manager | menu item | works, and closes |
| Account menu › Sign in as › Production Manager, water plants only | menu item | works, and closes |
| Dashboard | link | is the one shown |
| Plants | link | goes to `/plants/view` |
| Work orders | link | goes to `/work-orders/view` |
| Job cards | link | goes to `/job-cards/view` |
| Production runs | link | goes to `/production/view` |
| Rejects | link | goes to `/rejects/view` |
| Quality holds | link | goes to `/holds/view` |
| Shift assignments | link | goes to `/shift-assignments/view` |
| Alarms | link | goes to `/alarms/view` |
| Interlock trips | link | goes to `/trips/view` |
| Faults | link | goes to `/faults/view` |
| Downtime | link | goes to `/downtime/view` |
| Maintenance | link | goes to `/maintenance/view` |
| Devices | link | goes to `/devices/view` |
| Tags | link | goes to `/tags/view` |
| Kiosks | link | goes to `/kiosks/view` |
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
| Open trip | button | goes to `/trips/TRIP-0007` |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Koyo 1, production (one of 6) | link | goes to `/production/view?plant=koyo-1` |
| Koyo 1, alarms (one of 6) | link | goes to `/alarms/view?plant=koyo-1` |
| Koyo 1, trips (one of 6) | link | goes to `/trips/view?plant=koyo-1` |
| Koyo 1, holds (one of 6) | link | goes to `/holds/view?plant=koyo-1` |
| Koyo 1, downtime (one of 6) | link | goes to `/downtime/view?plant=koyo-1` |
| Koyo 1, maintenance (one of 6) | link | goes to `/maintenance/view?plant=koyo-1` |
| Koyo 1, work orders (one of 6) | link | goes to `/work-orders/view?plant=koyo-1` |
| Oil mill | link | goes to `/plants/oil-mill` |
| Plant B | link | goes to `/plants/plant-b` |
| Rice mill | link | goes to `/plants/rice-mill` |
| Poultry farm | link | goes to `/plants/poultry-farm` |
| Plant D | link | goes to `/plants/plant-d` |
| View plants | link | goes to `/plants/view` |
| Hide Koyo 1 | button | changes what is shown |
| Hide Oil mill | button | changes what is shown |
| Hide Plant B | button | changes what is shown |
| Hide Rice mill | button | changes what is shown |
| Hide Poultry farm | button | hides or shows it in the chart |
| View all | link | goes to `/work-orders/view` |
| Open list (one of 6) | link | goes to `/work-orders/view?plant=koyo-1` |
| Pure water, 50 cl sachetWO-04070 bags6,700 bags0 | row | goes to `/work-orders/WO-0407` |
| Pure water, 50 cl sachetWO-04121,743 bags7,200 b | row | goes to `/work-orders/WO-0412` |
| Pure water, 50 cl sachetWO-04130 bags7,200 bags0 | row | goes to `/work-orders/WO-0413` |
| Pure water, 50 cl sachetWO-04140 bags7,200 bags0 | row | goes to `/work-orders/WO-0414` |
| Refined soybean oil, bulkWO-01186.1 t8.4 t73%In  | row | goes to `/work-orders/WO-0118` |
| Refined soybean oil, 1 LWO-0121582 cartons1,800  | row | goes to `/work-orders/WO-0121` |
| Refined soybean oil, bulkWO-01190 t8.4 t0%Not St | row | goes to `/work-orders/WO-0119` |
| Refined soybean oil, 5 LWO-01220 cartons900 cart | row | goes to `/work-orders/WO-0122` |
| Bottled water, 75 clWO-079014,200 bottles18,000  | row | goes to `/work-orders/WO-0790` |
| Bottled water, 75 clWO-07910 bottles18,000 bottl | row | goes to `/work-orders/WO-0791` |
| Parboiled long grain, 50 kgWO-0233432 bags600 ba | row | goes to `/work-orders/WO-0233` |
| Parboiled long grain, 25 kgWO-02340 bags800 bags | row | goes to `/work-orders/WO-0234` |
| Table eggs, tray of 30WO-0051329 trays440 trays7 | row | goes to `/work-orders/WO-0051` |
| Layer mash, bulkWO-00521.2 t2 t60%In Processtoda | row | goes to `/work-orders/WO-0052` |
| Table eggs, tray of 30WO-00530 trays440 trays0%N | row | goes to `/work-orders/WO-0053` |
| Pure water, 50 cl sachetWO-03098,820 bags10,000  | row | goes to `/work-orders/WO-0309` |
| Pure water, 50 cl sachetWO-03100 bags10,000 bags | row | goes to `/work-orders/WO-0310` |

## Plants: the list, and the plant’s record

### Frappe Factory: Plants / List

`/plants/view/list`, board `PlantsList`

| Control | Kind | What it does |
| --- | --- | --- |
| List | button | opens a menu |
| List › List | menu item | works, and closes |
| List › Cards | menu item | goes to `/plants/view/cards` |
| List › Save this view | menu item | opens a window |
| List › Save this view › Name | field | can be filled in |
| Add plant | button | goes to `/plants/new` |
| Open trip | button | goes to `/trips/TRIP-0007` |
| Plant | field | can be filled in |
| Status | select | opens its options: Any status; Tripped; Offline; Alert; Running; Connecting |
| Industry | field | can be filled in |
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
| Koyo 1TrippedK1Sachet and bottled waterNNgozi E. | link | goes to `/plants/koyo-1` |
| Plant DOfflinePDSachet and bottled waterKKunle A | link | goes to `/plants/plant-d` |
| Oil millAlertOMEdible oilZZainab U.26.1 t61%22 s | link | goes to `/plants/oil-mill` |
| Plant BAlertPBSachet and bottled waterTTunde B.1 | link | goes to `/plants/plant-b` |
| Poultry farmAlertPFPoultry farmIIfeoma D.29,870  | link | goes to `/plants/poultry-farm` |
| Rice millRunningRMRice millingIIbrahim S.021.6 t | link | goes to `/plants/rice-mill` |

### Frappe Factory: Plants / Cards

`/plants/view/cards`, board `Plants`

| Control | Kind | What it does |
| --- | --- | --- |
| Cards | button | opens a menu |
| Cards › List | menu item | goes to `/plants/view/list` |
| Cards › Cards | menu item | works, and closes |
| Cards › Save this view | menu item | opens a window |
| Cards › Save this view › Name | field | can be filled in |
| Add plant | button | goes to `/plants/new` |
| Open trip | button | goes to `/trips/TRIP-0007` |
| Plant | field | can be filled in |
| Status | select | opens its options: Any status; Tripped; Offline; Alert; Running; Connecting |
| Industry | field | can be filled in |
| Koyo 1TrippedSachet water, KoyoLast data 2 s ago | link | goes to `/plants/koyo-1` |
| Alarms4 | link | goes to `/alarms/view?plant=koyo-1` |
| Trips1 | link | goes to `/trips/view?plant=koyo-1` |
| Holds1 (one of 2) | link | goes to `/holds/view?plant=koyo-1` |
| Stops8 | link | goes to `/downtime/view?plant=koyo-1` |
| Plant DOfflineSachet water, KoyoLast data 3 h ag | link | goes to `/plants/plant-d` |
| Alarms— | link | goes to `/alarms/view?plant=plant-d` |
| Trips0 (one of 5) | link | goes to `/trips/view?plant=plant-d` |
| Holds0 (one of 4) | link | goes to `/holds/view?plant=plant-d` |
| Stops— | link | goes to `/downtime/view?plant=plant-d` |
| Oil millAlertEdible oil, IbadanLast data 2 s ago | link | goes to `/plants/oil-mill` |
| Alarms2 (one of 3) | link | goes to `/alarms/view?plant=oil-mill` |
| Stops1 (one of 3) | link | goes to `/downtime/view?plant=oil-mill` |
| Plant BAlertBottled water, KoyoLast data 5 s ago | link | goes to `/plants/plant-b` |
| Alarms1 | link | goes to `/alarms/view?plant=plant-b` |
| Poultry farmAlertEggs, OgunLast data 10 s agoOut | link | goes to `/plants/poultry-farm` |
| Rice millRunningMilled rice, KanoLast data 2 s a | link | goes to `/plants/rice-mill` |
| Stops2 | link | goes to `/downtime/view?plant=rice-mill` |

### Frappe Factory: Plant: its connections, each opens a list with the plant in the filter

`/plants/koyo-1`, board `PlantConnections`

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
| More › Plant settings › Reject reasons | tab | changes what is shown |
| More › Plant settings › Downtime reasons | tab | changes what is shown |
| More › Plant settings › Alarm definitions | tab | changes what is shown |
| More › Plant settings › Notifications | tab | changes what is shown |
| More › Plant settings › WhatsApp | tab | changes what is shown |
| More › Plant settings › Connector | tab | changes what is shown |
| More › Plant settings › Data retention | tab | changes what is shown |
| More › Plant settings › This shift, Show (one of 2) | switch | changes what is shown |
| More › Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| More › Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Lead, options (one of 6) | button | opens a menu |
| More › Plant settings › Lead, options › Move up | menu item | opens a window |
| More › Plant settings › Lead, options › Move down | menu item | works, and closes |
| More › Plant settings › Lead, options › Remove | menu item | says “Removed” |
| More › Process flow | menu item | goes to `/plants/koyo-1/flow` |
| More › Add area | menu item | opens a window |
| More › Add area › Area name | field | can be filled in |
| More › Add area › Assigned to | select | opens its options: Filling operator; Quality engineer; Electrical engineer; Plant engineer; Shift supervisor |
| More › Add area › Also works here | button | opens its options |
| More › Add area › Also works here › Nobody else | select | searches the options, which are open |
| More › Add area › Also works here › Filling operator | option | changes what is shown |
| More › Add area › Also works here › Quality engineer | option | changes what is shown |
| More › Add area › Also works here › Electrical engineer | option | changes what is shown |
| More › Add area › Devices | button | opens its options |
| More › Add area › Devices › None yet | select | searches the options, which are open |
| More › Add area › Devices › AT-402Second lead analyser | option | changes what is shown |
| More › Add area › Devices › LCP-1Filler panel and key switch | option | changes what is shown |
| More › Add area › Cancel | button | works, and closes |
| More › Add a product line | menu item | opens a window |
| More › Add a product line › Name | field | can be filled in |
| More › Add a product line › What it makes | field | can be filled in |
| More › Add a product line › Sachet line, In this line (one of 3) | switch | changes what is shown |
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
| More › Deactivate | menu item | says “Plant is not active” |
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
| Open trip | button | goes to `/trips/TRIP-0007` |
| Tags | tab | goes to `/plants/koyo-1?tab=tags` |
| Plant | tab | goes to `/plants/koyo-1?tab=plant` |
| Alarms | tab | goes to `/plants/koyo-1?tab=alarms` |
| Trends | tab | goes to `/plants/koyo-1?tab=trends` |
| Areas | tab | goes to `/plants/koyo-1?tab=areas` |
| Connections | tab | is the one shown |
| Details | tab | goes to `/plants/koyo-1?tab=details` |
| Work orders | link | goes to `/work-orders/view` |
| Job cards | link | goes to `/job-cards/view` |
| Production runs | link | goes to `/production/view` |
| New: Production runs | button | opens a window |
| New: Production runs › Work order | select | opens its options: WO-0413, Pure water, 50 cl sachet |
| New: Production runs › Workstation | select | opens its options: Sachet line |
| New: Production runs › Planned output | field | can be filled in |
| New: Production runs › Takes materials from | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| New: Production runs › In progress | select | opens its options: Koyo 1 WIP - KI; Koyo 1 Stores - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| New: Production runs › Posts finished goods to | select | opens its options: Koyo 1 Finished Goods - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Scrap - KI |
| New: Production runs › Posts rejects to | select | opens its options: Koyo 1 Scrap - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI |
| New: Production runs › Cancel | button | works, and closes |
| New: Production runs › Start run | button | goes to `/production/RUN-0791` |
| Rejects | link | goes to `/rejects/view` |
| New: Rejects | button | opens a window |
| New: Rejects › Production run | select | opens its options: RUN-0412; RUN-0411; RUN-0410; RUN-0409 |
| New: Rejects › Device | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Rejects › Reason | select | opens its options: Seal leak; Under-fill; Over-fill; Film misprint; No date code; Other |
| New: Rejects › Quantity | field | can be filled in |
| New: Rejects › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Rejects › Cancel | button | works, and closes |
| Quality holds | link | goes to `/holds/view` |
| New: Quality holds | button | opens a window |
| New: Quality holds › Reason | field | can be filled in |
| New: Quality holds › Run | select | opens its options: RUN-0791; RUN-0412; RUN-0411; RUN-0410 |
| New: Quality holds › Quantity | field | can be filled in |
| New: Quality holds › Made from | datetime-local | value  |
| New: Quality holds › Made until | datetime-local | value  |
| New: Quality holds › Inspector | select | opens its options: Grace O. |
| New: Quality holds › Cancel | button | works, and closes |
| Alarms | link | goes to `/alarms/view` |
| Interlock trips | link | goes to `/trips/view` |
| Faults | link | goes to `/faults/view` |
| New: Faults | button | opens a window |
| New: Faults › Device | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Faults › Is it still running? | select | opens its options: Still running; Stopped |
| New: Faults › What is wrong | field | can be filled in |
| New: Faults › Note | field | can be filled in |
| New: Faults › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Faults › Cancel | button | works, and closes |
| Downtime | link | goes to `/downtime/view` |
| New: Downtime | button | opens a window |
| New: Downtime › Device | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Downtime › Reason | select | opens its options: Film change or splice; Jaw jam; Power dip; Cleaning |
| New: Downtime › Stopped at | datetime-local | value  |
| New: Downtime › Started again at | datetime-local | value  |
| New: Downtime › Note | field | can be filled in |
| New: Downtime › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Downtime › Cancel | button | works, and closes |
| Maintenance | link | goes to `/maintenance/view` |
| New: Maintenance | button | opens a window |
| New: Maintenance › Job | field | can be filled in |
| New: Maintenance › Device | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Maintenance › Kind | select | opens its options: Planned; Breakdown; Condition; Preventive |
| New: Maintenance › Assigned to | select | opens its options: Ibrahim K.; Dele O. |
| New: Maintenance › Start | select | opens a window |
| New: Maintenance › Start › Sunday, 1 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Monday, 2 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Tuesday, 3 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Wednesday, 4 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Thursday, 5 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Friday, 6 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Saturday, 7 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Sunday, 8 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Monday, 9 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Tuesday, 10 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Wednesday, 11 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Thursday, 12 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Friday, 13 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Saturday, 14 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Sunday, 15 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Monday, 16 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Tuesday, 17 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Wednesday, 18 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Thursday, 19 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Friday, 20 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Saturday, 21 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Sunday, 22 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Monday, 23 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Tuesday, 24 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Wednesday, 25 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Thursday, 26 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Friday, 27 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Saturday, 28 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Sunday, 29 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Monday, 30 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Tuesday, 1 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Wednesday, 2 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Thursday, 3 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Friday, 4 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Saturday, 5 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Sunday, 6 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Monday, 7 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Tuesday, 8 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Wednesday, 9 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Thursday, 10 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Friday, 11 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Saturday, 12 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › cycle-calendar-view | button | opens its options |
| New: Maintenance › Start › cycle-calendar-view › Jan | button | works, and closes |
| New: Maintenance › Start › cycle-calendar-view › Feb | button | works, and closes |
| New: Maintenance › Start › cycle-calendar-view › Mar | button | works, and closes |
| New: Maintenance › Start › cycle-calendar-view › Apr | button | works, and closes |
| New: Maintenance › Start › previous | button | changes what is shown |
| New: Maintenance › Start › Today | button | works, and closes |
| New: Maintenance › Start › next | button | changes what is shown |
| New: Maintenance › Due | select | opens a window |
| New: Maintenance › Due › Sunday, 1 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Monday, 2 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Tuesday, 3 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Wednesday, 4 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Thursday, 5 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Friday, 6 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Saturday, 7 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Sunday, 8 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Monday, 9 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Tuesday, 10 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Wednesday, 11 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Thursday, 12 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Friday, 13 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Saturday, 14 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Sunday, 15 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Monday, 16 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Tuesday, 17 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Wednesday, 18 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Thursday, 19 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Friday, 20 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Saturday, 21 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Sunday, 22 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Monday, 23 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Tuesday, 24 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Wednesday, 25 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Thursday, 26 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Friday, 27 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Saturday, 28 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Sunday, 29 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Monday, 30 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Tuesday, 1 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Wednesday, 2 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Thursday, 3 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Friday, 4 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Saturday, 5 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Sunday, 6 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Monday, 7 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Tuesday, 8 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Wednesday, 9 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Thursday, 10 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Friday, 11 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Saturday, 12 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › cycle-calendar-view | button | opens its options |
| New: Maintenance › Due › cycle-calendar-view › Jan | button | works, and closes |
| New: Maintenance › Due › cycle-calendar-view › Feb | button | works, and closes |
| New: Maintenance › Due › cycle-calendar-view › Mar | button | works, and closes |
| New: Maintenance › Due › cycle-calendar-view › Apr | button | works, and closes |
| New: Maintenance › Due › previous | button | changes what is shown |
| New: Maintenance › Due › Today | button | works, and closes |
| New: Maintenance › Due › next | button | changes what is shown |
| New: Maintenance › Notes | field | can be filled in |
| New: Maintenance › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Maintenance › Cancel | button | works, and closes |
| Devices | link | goes to `/devices/view` |
| New: Devices | button | opens a window |
| New: Devices › Asset | select | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| New: Devices › Code | field | can be filled in |
| New: Devices › Part of | select | opens its options: Nothing; BH-1; T1; P-101 |
| New: Devices › Icon | select | opens its options: AnalyserGeneral; BaggerGeneral; Belt conveyorGeneral; Borehole pumpWater and beverage |
| New: Devices › Edge device | select | opens its options: Nothing, it has no signal; F11Filler 11; LT-902Second diesel tank level; AC-1Air compressor |
| New: Devices › Show popup (one of 3) | button | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| New: Devices › Cancel | button | works, and closes |
| Tags | link | goes to `/tags/view` |
| New: Tags | button | opens a window |
| New: Tags › Device | select | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| New: Tags › Edge tag | select | opens its options: BH-1.HOURS; BH-1.FAULT; T1.HOURS; T1.FAULT |
| New: Tags › Key | field | can be filled in |
| New: Tags › Name | field | can be filled in |
| New: Tags › Unit | field | can be filled in |
| New: Tags › Decimals | select | opens its options: 0; 1; 2; 3 |
| New: Tags › Show popup (one of 2) | button | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| New: Tags › Cancel | button | works, and closes |
| Interlocks | link | goes to `/interlocks/view` |
| Config versions | link | goes to `/config-versions/view?plant=koyo-1` |
| Shift assignments | link | goes to `/shift-assignments/view` |
| Kiosks | link | goes to `/kiosks/view` |
| New: Kiosks | button | opens a window |
| New: Kiosks › Name | field | can be filled in |
| New: Kiosks › Place | field | can be filled in |
| New: Kiosks › Tablet | field | can be filled in |
| New: Kiosks › Position | select | opens its options: Filling operator; Quality engineer; Electrical engineer; Plant engineer |
| New: Kiosks › Screen | select | opens its options: Copy of Filling hall T-02; Copy of Filling hall T-03; Copy of Maintenance T-05; Copy of Quality lab T-06; Empty |
| New: Kiosks › Runs on | select | opens its options: OpsKiosk; Cloud site |
| New: Kiosks › Areas | button | opens its options |
| New: Kiosks › Areas › Every area of the position | select | searches the options, which are open |
| New: Kiosks › Areas › ProcessQuality engineer | option | changes what is shown |
| New: Kiosks › Areas › PackingFilling operator | option | changes what is shown |
| New: Kiosks › Areas › PowerElectrical engineer | option | changes what is shown |
| New: Kiosks › Cancel | button | works, and closes |
| Positions | link | goes to `/positions/view` |

### Frappe Factory: Plant: its own fields

`/plants/koyo-1`, board `PlantRecord`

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
| More › Plant settings › Reject reasons | tab | changes what is shown |
| More › Plant settings › Downtime reasons | tab | changes what is shown |
| More › Plant settings › Alarm definitions | tab | changes what is shown |
| More › Plant settings › Notifications | tab | changes what is shown |
| More › Plant settings › WhatsApp | tab | changes what is shown |
| More › Plant settings › Connector | tab | changes what is shown |
| More › Plant settings › Data retention | tab | changes what is shown |
| More › Plant settings › This shift, Show (one of 2) | switch | changes what is shown |
| More › Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| More › Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Lead, options (one of 6) | button | opens a menu |
| More › Plant settings › Lead, options › Move up | menu item | opens a window |
| More › Plant settings › Lead, options › Move down | menu item | works, and closes |
| More › Plant settings › Lead, options › Remove | menu item | says “Removed” |
| More › Process flow | menu item | goes to `/plants/koyo-1/flow` |
| More › Add area | menu item | opens a window |
| More › Add area › Area name | field | can be filled in |
| More › Add area › Assigned to | select | opens its options: Filling operator; Quality engineer; Electrical engineer; Plant engineer; Shift supervisor |
| More › Add area › Also works here | button | opens its options |
| More › Add area › Also works here › Nobody else | select | searches the options, which are open |
| More › Add area › Also works here › Filling operator | option | changes what is shown |
| More › Add area › Also works here › Quality engineer | option | changes what is shown |
| More › Add area › Also works here › Electrical engineer | option | changes what is shown |
| More › Add area › Devices | button | opens its options |
| More › Add area › Devices › None yet | select | searches the options, which are open |
| More › Add area › Devices › AT-402Second lead analyser | option | changes what is shown |
| More › Add area › Devices › LCP-1Filler panel and key switch | option | changes what is shown |
| More › Add area › Cancel | button | works, and closes |
| More › Add a product line | menu item | opens a window |
| More › Add a product line › Name | field | can be filled in |
| More › Add a product line › What it makes | field | can be filled in |
| More › Add a product line › Sachet line, In this line (one of 3) | switch | changes what is shown |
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
| More › Deactivate | menu item | says “Plant is not active” |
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
| Open trip | button | goes to `/trips/TRIP-0007` |
| Tags | tab | goes to `/plants/koyo-1?tab=tags` |
| Plant | tab | goes to `/plants/koyo-1?tab=plant` |
| Alarms | tab | goes to `/plants/koyo-1?tab=alarms` |
| Trends | tab | goes to `/plants/koyo-1?tab=trends` |
| Areas | tab | goes to `/plants/koyo-1?tab=areas` |
| Connections | tab | goes to `/plants/koyo-1?tab=connections` |
| Details | tab | is the one shown |
| Details | button | changes what is shown |
| In ERPNext | button | changes what is shown |
| Shifts | button | changes what is shown |
| Layout | button | changes what is shown |
| Live page | button | changes what is shown |
| Where it runs | button | changes what is shown |
| Note | field | can be filled in |

### Frappe Factory: Plant: its areas, and who looks after each

`/plants/koyo-1`, board `PlantRecordAreas`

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
| More › Plant settings › Reject reasons | tab | changes what is shown |
| More › Plant settings › Downtime reasons | tab | changes what is shown |
| More › Plant settings › Alarm definitions | tab | changes what is shown |
| More › Plant settings › Notifications | tab | changes what is shown |
| More › Plant settings › WhatsApp | tab | changes what is shown |
| More › Plant settings › Connector | tab | changes what is shown |
| More › Plant settings › Data retention | tab | changes what is shown |
| More › Plant settings › This shift, Show (one of 2) | switch | changes what is shown |
| More › Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| More › Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Lead, options (one of 6) | button | opens a menu |
| More › Plant settings › Lead, options › Move up | menu item | opens a window |
| More › Plant settings › Lead, options › Move down | menu item | works, and closes |
| More › Plant settings › Lead, options › Remove | menu item | says “Removed” |
| More › Process flow | menu item | goes to `/plants/koyo-1/flow` |
| More › Add area | menu item | opens a window |
| More › Add area › Area name | field | can be filled in |
| More › Add area › Assigned to | select | opens its options: Filling operator; Quality engineer; Electrical engineer; Plant engineer; Shift supervisor |
| More › Add area › Also works here | button | opens its options |
| More › Add area › Also works here › Nobody else | select | searches the options, which are open |
| More › Add area › Also works here › Filling operator | option | changes what is shown |
| More › Add area › Also works here › Quality engineer | option | changes what is shown |
| More › Add area › Also works here › Electrical engineer | option | changes what is shown |
| More › Add area › Devices | button | opens its options |
| More › Add area › Devices › None yet | select | searches the options, which are open |
| More › Add area › Devices › AT-402Second lead analyser | option | changes what is shown |
| More › Add area › Devices › LCP-1Filler panel and key switch | option | changes what is shown |
| More › Add area › Cancel | button | works, and closes |
| More › Add a product line | menu item | opens a window |
| More › Add a product line › Name | field | can be filled in |
| More › Add a product line › What it makes | field | can be filled in |
| More › Add a product line › Sachet line, In this line (one of 3) | switch | changes what is shown |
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
| More › Deactivate | menu item | says “Plant is not active” |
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
| Open trip | button | goes to `/trips/TRIP-0007` |
| Tags | tab | goes to `/plants/koyo-1?tab=tags` |
| Plant | tab | goes to `/plants/koyo-1?tab=plant` |
| Alarms | tab | goes to `/plants/koyo-1?tab=alarms` |
| Trends | tab | goes to `/plants/koyo-1?tab=trends` |
| Areas | tab | is the one shown |
| Connections | tab | goes to `/plants/koyo-1?tab=connections` |
| Details | tab | goes to `/plants/koyo-1?tab=details` |
| Add area | button | opens a window |
| Add area › Area name | field | can be filled in |
| Add area › Assigned to | select | opens its options: Filling operator; Quality engineer; Electrical engineer; Plant engineer; Shift supervisor |
| Add area › Also works here | button | opens its options |
| Add area › Also works here › Nobody else | select | searches the options, which are open |
| Add area › Also works here › Filling operator | option | changes what is shown |
| Add area › Also works here › Quality engineer | option | changes what is shown |
| Add area › Also works here › Electrical engineer | option | changes what is shown |
| Add area › Devices | button | opens its options |
| Add area › Devices › None yet | select | searches the options, which are open |
| Add area › Devices › AT-402Second lead analyser | option | changes what is shown |
| Add area › Devices › LCP-1Filler panel and key switch | option | changes what is shown |
| Add area › Cancel | button | works, and closes |
| ProcessQuality engineerPlant engineer, Shift sup | row | goes to `/plants/koyo-1?tab=plant&drawing=process` |
| Process, more (one of 3) | button | goes to `/plants/koyo-1?tab=plant&drawing=process` |
| PackingFilling operatorQuality engineer, Plant e | row | goes to `/plants/koyo-1?tab=plant&drawing=packing` |
| PowerElectrical engineerPlant engineer, Shift su | row | goes to `/plants/koyo-1?tab=plant&drawing=power` |

## Product lines: one plant with one, one with two

### Frappe Factory: Oil mill: its two product lines

`/plants/oil-mill`, board `LinesPlant`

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
| More › Plant settings › Reject reasons | tab | changes what is shown |
| More › Plant settings › Downtime reasons | tab | changes what is shown |
| More › Plant settings › Alarm definitions | tab | changes what is shown |
| More › Plant settings › Notifications | tab | changes what is shown |
| More › Plant settings › WhatsApp | tab | changes what is shown |
| More › Plant settings › Connector | tab | changes what is shown |
| More › Plant settings › Data retention | tab | changes what is shown |
| More › Plant settings › This shift, Show (one of 2) | switch | changes what is shown |
| More › Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| More › Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Cake flow, options (one of 6) | button | opens a menu |
| More › Plant settings › Cake flow, options › Move up | menu item | opens a window |
| More › Plant settings › Cake flow, options › Move down | menu item | works, and closes |
| More › Plant settings › Cake flow, options › Remove | menu item | says “Removed” |
| More › Process flow | menu item | goes to `/plants/oil-mill/flow` |
| More › Add area | menu item | opens a window |
| More › Add area › Area name | field | can be filled in |
| More › Add area › Assigned to | select | opens its options: Bottling operator; Press operator; Quality engineer; Plant engineer; Shift supervisor |
| More › Add area › Also works here | button | opens its options |
| More › Add area › Also works here › Nobody else | select | searches the options, which are open |
| More › Add area › Also works here › Bottling operator | option | changes what is shown |
| More › Add area › Also works here › Press operator | option | changes what is shown |
| More › Add area › Also works here › Quality engineer | option | changes what is shown |
| More › Add area › Product lines | button | opens its options |
| More › Add area › Product lines › All lines | select | searches the options, which are open |
| More › Add area › Product lines › Refined oil | option | changes what is shown |
| More › Add area › Product lines › Bottled oil | option | changes what is shown |
| More › Add area › Devices | button | opens its options |
| More › Add area › Devices › None yet | select | searches the options, which are open |
| More › Add area › Devices › Select All | button | nothing, when every device is in an area |
| More › Add area › Cancel | button | works, and closes |
| More › Add a product line | menu item | opens a window |
| More › Add a product line › Name | field | can be filled in |
| More › Add a product line › What it makes | field | can be filled in |
| More › Add a product line › Press hall, In this line (one of 4) | switch | changes what is shown |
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
| More › Deactivate | menu item | says “Plant is not active” |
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
| Open alarm | button | goes to `/plants/oil-mill?tab=alarms` |
| Tags | tab | goes to `/plants/oil-mill?tab=tags` |
| Plant | tab | goes to `/plants/oil-mill?tab=plant` |
| Alarms | tab | goes to `/plants/oil-mill?tab=alarms` |
| Trends | tab | goes to `/plants/oil-mill?tab=trends` |
| Areas and lines | tab | is the one shown |
| Connections | tab | goes to `/plants/oil-mill?tab=connections` |
| Details | tab | goes to `/plants/oil-mill?tab=details` |
| Add area | button | opens a window |
| Add area › Area name | field | can be filled in |
| Add area › Assigned to | select | opens its options: Bottling operator; Press operator; Quality engineer; Plant engineer; Shift supervisor |
| Add area › Also works here | button | opens its options |
| Add area › Also works here › Nobody else | select | searches the options, which are open |
| Add area › Also works here › Bottling operator | option | changes what is shown |
| Add area › Also works here › Press operator | option | changes what is shown |
| Add area › Also works here › Quality engineer | option | changes what is shown |
| Add area › Product lines | button | opens its options |
| Add area › Product lines › All lines | select | searches the options, which are open |
| Add area › Product lines › Refined oil | option | changes what is shown |
| Add area › Product lines › Bottled oil | option | changes what is shown |
| Add area › Devices | button | opens its options |
| Add area › Devices › None yet | select | searches the options, which are open |
| Add area › Devices › Select All | button | nothing, when every device is in an area |
| Add area › Cancel | button | works, and closes |
| PressingPress operatorQuality engineer, Plant en | row | goes to `/plants/oil-mill?tab=plant&drawing=pressing` |
| Pressing, more (one of 3) | button | goes to `/plants/oil-mill?tab=plant&drawing=pressing` |
| RefiningRefinery operatorQuality engineer, Plant (one of 2) | row | goes to `/plants/oil-mill?tab=plant&drawing=refining` |
| Add a product line | button | opens a window |
| Add a product line › Name | field | can be filled in |
| Add a product line › What it makes | field | can be filled in |
| Add a product line › Press hall, In this line (one of 4) | switch | changes what is shown |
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
| Account menu › Settings › Shift types | tab | changes what is shown |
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
| Account menu › Settings › Show the machine unit next to packs | switch | says “Saved” |
| Account menu › Settings › Keep summaries | select | opens its options: 5 years; 2 years; 10 years |
| Account menu › Dark theme | menu item | works, and closes |
| Account menu › Log out | menu item | goes to `/login` |
| Account menu › Sign in as | menu item | opens a menu |
| Account menu › Sign in as › Production Manager | menu item | goes to `/dashboard` |
| Account menu › Sign in as › Production Manager, water plants only | menu item | goes to `/dashboard` |
| Dashboard | link | goes to `/dashboard` |
| Plants (one of 2) | link | goes to `/plants/view` |
| Work orders | link | goes to `/work-orders/view` |
| Job cards | link | goes to `/job-cards/view` |
| Production runs | link | goes to `/production/view` |
| Rejects | link | goes to `/rejects/view` |
| Quality holds | link | goes to `/holds/view` |
| Shift assignments | link | goes to `/shift-assignments/view` |
| Alarms | link | goes to `/alarms/view` |
| Interlock trips | link | goes to `/trips/view` |
| Faults | link | goes to `/faults/view` |
| Downtime | link | goes to `/downtime/view` |
| Maintenance | link | goes to `/maintenance/view` |
| Devices | link | goes to `/devices/view` |
| Tags | link | goes to `/tags/view` |
| Kiosks | link | goes to `/kiosks/view` |
| Positions | link | goes to `/positions/view` |
| Interlocks | link | goes to `/interlocks/view` |
| Symbol library | link | goes to `/symbols/view` |
| Collapse | button | changes what is shown |
| Oil mill | button | is the one shown |
| More (one of 2) | button | opens a menu |
| More › Plant settings | menu item | opens a window |
| More › Plant settings › Plant page | tab | is the one shown |
| More › Plant settings › Units | tab | changes what is shown |
| More › Plant settings › Reading units | tab | changes what is shown |
| More › Plant settings › Positions | tab | changes what is shown |
| More › Plant settings › Checks and records | tab | changes what is shown |
| More › Plant settings › People | tab | changes what is shown |
| More › Plant settings › Shifts | tab | changes what is shown |
| More › Plant settings › Reject reasons | tab | changes what is shown |
| More › Plant settings › Downtime reasons | tab | changes what is shown |
| More › Plant settings › Alarm definitions | tab | changes what is shown |
| More › Plant settings › Notifications | tab | changes what is shown |
| More › Plant settings › WhatsApp | tab | changes what is shown |
| More › Plant settings › Connector | tab | changes what is shown |
| More › Plant settings › Data retention | tab | changes what is shown |
| More › Plant settings › This shift, Show (one of 2) | switch | changes what is shown |
| More › Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| More › Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Cake flow, options (one of 6) | button | opens a menu |
| More › Plant settings › Cake flow, options › Move up | menu item | opens a window |
| More › Plant settings › Cake flow, options › Move down | menu item | works, and closes |
| More › Plant settings › Cake flow, options › Remove | menu item | says “Removed” |
| More › Process flow | menu item | goes to `/plants/oil-mill/flow` |
| More › Add area | menu item | opens a window |
| More › Add area › Area name | field | can be filled in |
| More › Add area › Assigned to | select | opens its options: Bottling operator; Press operator; Quality engineer; Plant engineer; Shift supervisor |
| More › Add area › Also works here | button | opens its options |
| More › Add area › Also works here › Nobody else | select | searches the options, which are open |
| More › Add area › Also works here › Bottling operator | option | changes what is shown |
| More › Add area › Also works here › Press operator | option | changes what is shown |
| More › Add area › Also works here › Quality engineer | option | changes what is shown |
| More › Add area › Product lines | button | opens its options |
| More › Add area › Product lines › All lines | select | searches the options, which are open |
| More › Add area › Product lines › Refined oil | option | changes what is shown |
| More › Add area › Product lines › Bottled oil | option | changes what is shown |
| More › Add area › Devices | button | opens its options |
| More › Add area › Devices › None yet | select | searches the options, which are open |
| More › Add area › Devices › Select All | button | nothing, when every device is in an area |
| More › Add area › Cancel | button | works, and closes |
| More › Add a product line | menu item | opens a window |
| More › Add a product line › Name | field | can be filled in |
| More › Add a product line › What it makes | field | can be filled in |
| More › Add a product line › Press hall, In this line (one of 4) | switch | changes what is shown |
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
| More › Deactivate | menu item | says “Plant is not active” |
| Edit | button | opens a window |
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
| Open alarm | button | goes to `/plants/oil-mill?line=bottled&tab=alarms` |
| Tags | tab | goes to `/plants/oil-mill?line=bottled&tab=tags` |
| Plant | tab | goes to `/plants/oil-mill?line=bottled&tab=plant` |
| Alarms | tab | goes to `/plants/oil-mill?line=bottled&tab=alarms` |
| Trends | tab | goes to `/plants/oil-mill?line=bottled&tab=trends` |
| Areas and lines | tab | goes to `/plants/oil-mill?line=bottled&tab=areas` |
| Connections | tab | goes to `/plants/oil-mill?line=bottled&tab=connections` |
| Details | tab | goes to `/plants/oil-mill?line=bottled&tab=details` |
| Tag | field | can be filled in |
| Area | select | opens its options: Any area; Pressing; Refining; Bottling |
| Limits | select | opens its options: Any limits; Trip; Alert; In limits |
| Quality | select | opens its options: Any quality; Bad; Good; Old; No value |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Sort | button | opens a window |
| Sort › Add sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Value | tick box | changes what is shown |
| Columns › Limits | tick box | changes what is shown |
| Columns › Quality | tick box | changes what is shown |
| Columns › Key | tick box | changes what is shown |
| Columns › Device | tick box | changes what is shown |
| Columns › Area | tick box | changes what is shown |
| Columns › Line | tick box | changes what is shown |
| Columns › Last reading | tick box | changes what is shown |
| Columns › Asset | tick box | changes what is shown |
| Columns › Edge device | tick box | changes what is shown |
| Columns › Sent by | tick box | changes what is shown |
| Columns › Pinned | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| no name (one of 21) | tick box | changes what is shown |
| Tag | button | changes what is shown |
| Value | button | changes what is shown |
| Limits | button | changes what is shown |
| Quality | button | changes what is shown |
| Key | button | changes what is shown |
| Device | button | changes what is shown |
| Area | button | changes what is shown |
| Line | button | changes what is shown |
| Last reading | button | changes what is shown |
| Pinned | button | changes what is shown |
| E-1 runningOnGoodE-1.RUNE-1Pressing2 s ago | link | goes to `/tags/oil-mill-E-1.RUN` |
| Cleaner runningOnGoodCL-1.RUNCL-1Pressing1 s ago | link | goes to `/tags/oil-mill-CL-1.RUN` |
| Cooker runningOnGoodCK-1.RUNCK-1Pressing4 s ago | link | goes to `/tags/oil-mill-CK-1.RUN` |
| EX-1 runningOnGoodEX-1.RUNEX-1Pressing3 s ago | link | goes to `/tags/oil-mill-EX-1.RUN` |
| EX-1 overload tripOffGoodEX-1.TRIPEX-1Pressing2  | link | goes to `/tags/oil-mill-EX-1.TRIP` |
| EX-1 current31 AIn limitsGoodEX-1.AMPSEX-1Pressi | link | goes to `/tags/oil-mill-EX-1.AMPS` |
| Pin EX-1 current | button | says “6 tags are pinned alreadyTake one off under Trends first.” |
| EX-2 runningOnGoodEX-2.RUNEX-2Pressing1 s ago | link | goes to `/tags/oil-mill-EX-2.RUN` |
| EX-2 overload tripOffGoodEX-2.TRIPEX-2Pressing3  | link | goes to `/tags/oil-mill-EX-2.TRIP` |
| EX-2 current30 AIn limitsGoodEX-2.AMPSEX-2Pressi | link | goes to `/tags/oil-mill-EX-2.AMPS` |
| Pin EX-2 current | button | says “6 tags are pinned alreadyTake one off under Trends first.” |
| EX-3 runningOffGoodEX-3.RUNEX-3Pressing1 s ago | link | goes to `/tags/oil-mill-EX-3.RUN` |
| EX-3 overload tripOnGoodEX-3.TRIPEX-3Pressing4 s | link | goes to `/tags/oil-mill-EX-3.TRIP` |
| EX-3 current0 AIn limitsGoodEX-3.AMPSEX-3Pressin | link | goes to `/tags/oil-mill-EX-3.AMPS` |
| Pin EX-3 current | button | says “6 tags are pinned alreadyTake one off under Trends first.” |
| Screw conveyor runningOnGoodSC-1.RUNSC-1Pressing | link | goes to `/tags/oil-mill-SC-1.RUN` |
| Filter press runningOnGoodFP-1.RUNFP-1Refining5  | link | goes to `/tags/oil-mill-FP-1.RUN` |
| Neutralizer runningOnGoodNT-1.RUNNT-1Refining1 s | link | goes to `/tags/oil-mill-NT-1.RUN` |
| Bleacher runningOnGoodBL-1.RUNBL-1Refining3 s ag | link | goes to `/tags/oil-mill-BL-1.RUN` |
| Deodorizer runningOnGoodDO-1.RUNDO-1Refining2 s  | link | goes to `/tags/oil-mill-DO-1.RUN` |
| Bottling runningOnGoodBF-1.RUNBF-1Bottling1 s ag | link | goes to `/tags/oil-mill-BF-1.RUN` |
| Silo 1 level70%In limitsGoodLT-SEEDSS-1Pressing4 | link | goes to `/tags/oil-mill-LT-SEED` |
| Pin Silo 1 level | button | says “6 tags are pinned alreadyTake one off under Trends first.” |
| Cooker105 °CIn limitsGoodTT-CKCK-1Pressing3 s ag | link | goes to `/tags/oil-mill-TT-CK` |
| Unpin Cooker | button | says “Cooker is no longer pinned” |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

## Kiosks: the list and the record

### Frappe Factory: Kiosks / List

`/kiosks`, board `CoKiosks`

| Control | Kind | What it does |
| --- | --- | --- |
| Kiosks | link | is the one shown |
| New kiosk | button | opens a window |
| New kiosk › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| New kiosk › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line; Refined oil; Bottled oil |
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
| Sort › Ascending (one of 2) | button | changes what is shown |
| Sort › Remove sort (one of 2) | button | changes what is shown |
| Sort › Add sort | button | changes what is shown |
| Sort › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Status | tick box | changes what is shown |
| Columns › Plant | tick box | changes what is shown |
| Columns › Line | tick box | changes what is shown |
| Columns › Positions | tick box | changes what is shown |
| Columns › Areas | tick box | changes what is shown |
| Columns › Devices | tick box | changes what is shown |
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
| Areas | button | changes what is shown |
| People | button | changes what is shown |
| Place | button | changes what is shown |
| Runs on | button | changes what is shown |
| Last seen | button | changes what is shown |
| Filling hall T-02OnlineKoyo 1Filling operator, Q (one of 2) | link | goes to `/kiosks/koyo-1-t02` |
| Maintenance T-05OnlineKoyo 1Plant engineer, Elec | link | goes to `/kiosks/koyo-1-t05` |
| Quality lab T-06OnlineKoyo 1Quality engineerProc | link | goes to `/kiosks/koyo-1-t06` |
| Bottling T-01OnlineOil millBottling operatorBott | link | goes to `/kiosks/oil-mill-t01` |
| Engineers T-03OfflineOil millPlant engineer, Qua | link | goes to `/kiosks/oil-mill-t03` |
| Filler T-01OnlinePlant BFiller operatorBottling1 | link | goes to `/kiosks/plant-b-t01` |
| Flock and egg lab T-02OnlinePoultry farmQuality  | link | goes to `/kiosks/poultry-farm-t02` |
| Houses T-01OnlinePoultry farmHouse attendant, Qu | link | goes to `/kiosks/poultry-farm-t01` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: Kiosk: the areas of the plant it covers

`/kiosks/koyo-1-t02`, board `KioskRecord`

| Control | Kind | What it does |
| --- | --- | --- |
| Kiosks | link | goes to `/kiosks/view` |
| Filling hall T-02 | button | is the one shown |
| More | button | opens a menu |
| More › Add a person | menu item | opens a window |
| More › Add a person › Person | select | opens its options: Ade O.; Halima S.; Femi A.; Kemi E.; Bola N.; Grace O. |
| More › Add a person › Position | select | opens its options: Filling operator; Quality engineer; Electrical engineer; Plant engineer; Shift supervisor |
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
| More › Delete › Delete | button | goes to `/kiosks/view` |
| Edit | button | opens a window |
| Edit › Name | field | can be filled in |
| Edit › Place | field | can be filled in |
| Edit › Tablet | field | can be filled in |
| Edit › Runs on | select | opens its options: OpsKiosk; Cloud site |
| Edit › Frappe login again after | select | opens its options: 30 days; 7 days; Every shift |
| Edit › Sign out when idle for | select | opens its options: 5 min; 2 min; 10 min; 15 min |
| Edit › Areas | button | opens its options |
| Edit › Areas › Every area of the position | select | is the one picked |
| Edit › Areas › ProcessQuality engineer | option | changes what is shown |
| Edit › Areas › PackingFilling operator | option | changes what is shown |
| Edit › Areas › PowerElectrical engineer | option | changes what is shown |
| Edit › Areas › Clear All | button | changes what is shown |
| Edit › Areas › Select All | button | changes what is shown |
| Edit › Positions | button | opens its options |
| Edit › Positions › Select option | select | is the one picked |
| Edit › Positions › Filling operator | option | changes what is shown |
| Edit › Positions › Quality engineer | option | changes what is shown |
| Edit › Positions › Electrical engineer | option | changes what is shown |
| Edit › Cancel | button | works, and closes |
| Edit › Save | button | says “Kiosk saved” |
| Open the kiosk | link | goes to `/kiosk/koyo-1-t02` |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Sign in | button | changes what is shown |
| Areas | tab | is the one shown |
| Screen | tab | changes what is shown |
| People | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Drawing | choice | is the one shown |
| JSON | choice | changes what is shown |
| Process | choice | is the one shown |
| Packing | choice | changes what is shown |
| Change areas | button | opens a window |
| Change areas › Name | field | can be filled in |
| Change areas › Place | field | can be filled in |
| Change areas › Tablet | field | can be filled in |
| Change areas › Runs on | select | opens its options: OpsKiosk; Cloud site |
| Change areas › Frappe login again after | select | opens its options: 30 days; 7 days; Every shift |
| Change areas › Sign out when idle for | select | opens its options: 5 min; 2 min; 10 min; 15 min |
| Change areas › Areas | button | opens its options |
| Change areas › Areas › Every area of the position | select | is the one picked |
| Change areas › Areas › ProcessQuality engineer | option | changes what is shown |
| Change areas › Areas › PackingFilling operator | option | changes what is shown |
| Change areas › Areas › PowerElectrical engineer | option | changes what is shown |
| Change areas › Areas › Clear All | button | changes what is shown |
| Change areas › Areas › Select All | button | changes what is shown |
| Change areas › Positions | button | opens its options |
| Change areas › Positions › Select option | select | is the one picked |
| Change areas › Positions › Filling operator | option | changes what is shown |
| Change areas › Positions › Quality engineer | option | changes what is shown |
| Change areas › Positions › Electrical engineer | option | changes what is shown |
| Change areas › Cancel | button | works, and closes |
| Change areas › Save | button | says “Kiosk saved” |
| PackingFilling operator, Quality engineer, Shift | row | goes to `/plants/koyo-1?tab=plant&drawing=packing` |
| ProcessQuality engineer, Shift supervisor30 | row | goes to `/plants/koyo-1?tab=plant&drawing=process` |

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

### Frappe Factory: New plant: its devices, from ERPNext’s assets

`/plants/new`, board `AddPlantDevices`

| Control | Kind | What it does |
| --- | --- | --- |
| New plant | button | is the one shown |
| Finish later | button | goes to `/plants/view` |
| ACC-ASS-2026-00211, Code (one of 11) | field | can be filled in |
| ACC-ASS-2026-00211, Area (one of 11) | field | can be filled in |
| ACC-ASS-2026-00211, Icon (one of 11) | select | opens its options: Analyser; Bagger; Belt conveyor; Borehole pump |
| ACC-ASS-2026-00211, options (one of 11) | button | opens a menu |
| ACC-ASS-2026-00211, options › Remove | menu item | says “Removed” |
| Back | button | goes to `/plants/new?step=box` |
| Continue | button | goes to `/plants/new?step=layout` |

## Plant page, live, Koyo 1

### Frappe Factory: Koyo 1 / Tags, every reading the edge box sends

`/plants/koyo-1`, board `Main`

| Control | Kind | What it does |
| --- | --- | --- |
| More (one of 2) | button | opens a menu |
| More › Plant settings | menu item | opens a window |
| More › Plant settings › Plant page | tab | is the one shown |
| More › Plant settings › Units | tab | changes what is shown |
| More › Plant settings › Reading units | tab | changes what is shown |
| More › Plant settings › Positions | tab | changes what is shown |
| More › Plant settings › Checks and records | tab | changes what is shown |
| More › Plant settings › People | tab | changes what is shown |
| More › Plant settings › Shifts | tab | changes what is shown |
| More › Plant settings › Reject reasons | tab | changes what is shown |
| More › Plant settings › Downtime reasons | tab | changes what is shown |
| More › Plant settings › Alarm definitions | tab | changes what is shown |
| More › Plant settings › Notifications | tab | changes what is shown |
| More › Plant settings › WhatsApp | tab | changes what is shown |
| More › Plant settings › Connector | tab | changes what is shown |
| More › Plant settings › Data retention | tab | changes what is shown |
| More › Plant settings › This shift, Show (one of 2) | switch | changes what is shown |
| More › Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| More › Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Lead, options (one of 6) | button | opens a menu |
| More › Plant settings › Lead, options › Move up | menu item | opens a window |
| More › Plant settings › Lead, options › Move down | menu item | works, and closes |
| More › Plant settings › Lead, options › Remove | menu item | says “Removed” |
| More › Process flow | menu item | goes to `/plants/koyo-1/flow` |
| More › Add area | menu item | opens a window |
| More › Add area › Area name | field | can be filled in |
| More › Add area › Assigned to | select | opens its options: Filling operator; Quality engineer; Electrical engineer; Plant engineer; Shift supervisor |
| More › Add area › Also works here | button | opens its options |
| More › Add area › Also works here › Nobody else | select | searches the options, which are open |
| More › Add area › Also works here › Filling operator | option | changes what is shown |
| More › Add area › Also works here › Quality engineer | option | changes what is shown |
| More › Add area › Also works here › Electrical engineer | option | changes what is shown |
| More › Add area › Devices | button | opens its options |
| More › Add area › Devices › None yet | select | searches the options, which are open |
| More › Add area › Devices › AT-402Second lead analyser | option | changes what is shown |
| More › Add area › Devices › LCP-1Filler panel and key switch | option | changes what is shown |
| More › Add area › Cancel | button | works, and closes |
| More › Add a product line | menu item | opens a window |
| More › Add a product line › Name | field | can be filled in |
| More › Add a product line › What it makes | field | can be filled in |
| More › Add a product line › Sachet line, In this line (one of 3) | switch | changes what is shown |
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
| More › Deactivate | menu item | says “Plant is not active” |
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
| Open trip | button | goes to `/trips/TRIP-0007` |
| Tags | tab | goes to `/plants/koyo-1?tab=tags` |
| Plant | tab | goes to `/plants/koyo-1?tab=plant` |
| Alarms | tab | goes to `/plants/koyo-1?tab=alarms` |
| Trends | tab | goes to `/plants/koyo-1?tab=trends` |
| Areas | tab | goes to `/plants/koyo-1?tab=areas` |
| Connections | tab | goes to `/plants/koyo-1?tab=connections` |
| Details | tab | goes to `/plants/koyo-1?tab=details` |
| Tag | field | can be filled in |
| Area | select | opens its options: Any area; Process; Packing; Power |
| Limits | select | opens its options: Any limits; Trip; Alert; In limits |
| Quality | select | opens its options: Any quality; Bad; Good; Old; No value |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Sort | button | opens a window |
| Sort › Add sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Value | tick box | changes what is shown |
| Columns › Limits | tick box | changes what is shown |
| Columns › Quality | tick box | changes what is shown |
| Columns › Key | tick box | changes what is shown |
| Columns › Device | tick box | changes what is shown |
| Columns › Area | tick box | changes what is shown |
| Columns › Last reading | tick box | changes what is shown |
| Columns › Asset | tick box | changes what is shown |
| Columns › Edge device | tick box | changes what is shown |
| Columns › Sent by | tick box | changes what is shown |
| Columns › Pinned | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| no name (one of 21) | tick box | changes what is shown |
| Tag | button | changes what is shown |
| Value | button | changes what is shown |
| Limits | button | changes what is shown |
| Quality | button | changes what is shown |
| Key | button | changes what is shown |
| Device | button | changes what is shown |
| Area | button | changes what is shown |
| Last reading | button | changes what is shown |
| Pinned | button | changes what is shown |
| Grid load0 kWOldEM-1.KWEM-1Power2 h ago | link | goes to `/tags/koyo-1-EM-1.KW` |
| Pin Grid load | button | says “6 tags are pinned alreadyTake one off under Trends first.” |
| Generator load78 kWIn limitsGoodGEN-1.KWGEN-1Pow | link | goes to `/tags/koyo-1-GEN-1.KW` |
| Pin Generator load | button | changes what is shown |
| Diesel day tank28%AlertGoodLT-901.LVLDT-1Power4  | link | goes to `/tags/koyo-1-LT-901.LVL` |
| Pin Diesel day tank | button | says “6 tags are pinned alreadyTake one off under Trends first.” |
| Grid has voltageOffGoodGRID.OKGRIDPower3 s ago | link | goes to `/tags/koyo-1-GRID.OK` |
| Changeover on generatorOnGoodATS-1.GENATS-1Power | link | goes to `/tags/koyo-1-ATS-1.GEN` |
| GEN-1 runningOnGoodGEN-1.RUNGEN-1Power5 s ago | link | goes to `/tags/koyo-1-GEN-1.RUN` |
| T1 raw level58%In limitsGoodLT-101.LVLT1Process1 | link | goes to `/tags/koyo-1-LT-101.LVL` |
| Pin T1 raw level | button | says “6 tags are pinned alreadyTake one off under Trends first.” |
| T2 permeate level70%In limitsGoodLT-201.LVLT2Pro | link | goes to `/tags/koyo-1-LT-201.LVL` |
| Pin T2 permeate level | button | says “6 tags are pinned alreadyTake one off under Trends first.” |
| T4 verification level0%GoodLT-401.LVLT4Process2  | link | goes to `/tags/koyo-1-LT-401.LVL` |
| Pin T4 verification level | button | says “6 tags are pinned alreadyTake one off under Trends first.” |
| T5 quarantine level46%In limitsGoodLT-501.LVLT5P | link | goes to `/tags/koyo-1-LT-501.LVL` |
| Pin T5 quarantine level | button | says “6 tags are pinned alreadyTake one off under Trends first.” |
| Media filter pressure drop0.4 barIn limitsGoodDP | link | goes to `/tags/koyo-1-DP-101.DP` |
| Pin Media filter pressure drop | button | says “6 tags are pinned alreadyTake one off under Trends first.” |
| Carbon filter pressure drop1.3 barAlertGoodDP-10 | link | goes to `/tags/koyo-1-DP-102.DP` |
| Pin Carbon filter pressure drop | button | changes what is shown |
| HP pump pressure12.6 barIn limitsGoodPT-201.PRES | link | goes to `/tags/koyo-1-PT-201.PRES` |
| Pin HP pump pressure | button | says “6 tags are pinned alreadyTake one off under Trends first.” |
| Permeate flow6.0 m³/hIn limitsGoodFT-201.FLOWRO- | link | goes to `/tags/koyo-1-FT-201.FLOW` |
| Unpin Permeate flow | button | says “Permeate flow is no longer pinned” |
| RO reject42%GoodRO-1.REJECTRO-1Process1 s ago | link | goes to `/tags/koyo-1-RO-1.REJECT` |
| Pin RO reject | button | says “RO reject is pinned under Trends” |
| UV intensity96%In limitsGoodUV-301.INTUV-301Proc | link | goes to `/tags/koyo-1-UV-301.INT` |
| Unpin UV intensity | button | says “UV intensity is no longer pinned” |
| Lead9.4 µg/LTripGoodAT-401.LEADAT-401Process2 s  | link | goes to `/tags/koyo-1-AT-401.LEAD` |
| Unpin Lead | button | says “Lead is no longer pinned” |
| Resin used12%In limitsGoodIX-501.USEDIX-501Proce | link | goes to `/tags/koyo-1-IX-501.USED` |
| Pin Resin used | button | says “Resin used is pinned under Trends” |
| BH-1 runningOnGoodBH-1.RUNBH-1Process4 s ago | link | goes to `/tags/koyo-1-BH-1.RUN` |
| P-101 runningOnGoodP-101.RUNP-101Process3 s ago | link | goes to `/tags/koyo-1-P-101.RUN` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Koyo 1 / Plant, the Process area

`/plants/koyo-1`, board `MainProcess`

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
| More › Plant settings › Reject reasons | tab | changes what is shown |
| More › Plant settings › Downtime reasons | tab | changes what is shown |
| More › Plant settings › Alarm definitions | tab | changes what is shown |
| More › Plant settings › Notifications | tab | changes what is shown |
| More › Plant settings › WhatsApp | tab | changes what is shown |
| More › Plant settings › Connector | tab | changes what is shown |
| More › Plant settings › Data retention | tab | changes what is shown |
| More › Plant settings › This shift, Show (one of 2) | switch | changes what is shown |
| More › Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| More › Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Lead, options (one of 6) | button | opens a menu |
| More › Plant settings › Lead, options › Move up | menu item | opens a window |
| More › Plant settings › Lead, options › Move down | menu item | works, and closes |
| More › Plant settings › Lead, options › Remove | menu item | says “Removed” |
| More › Process flow | menu item | goes to `/plants/koyo-1/flow` |
| More › Add area | menu item | opens a window |
| More › Add area › Area name | field | can be filled in |
| More › Add area › Assigned to | select | opens its options: Filling operator; Quality engineer; Electrical engineer; Plant engineer; Shift supervisor |
| More › Add area › Also works here | button | opens its options |
| More › Add area › Also works here › Nobody else | select | searches the options, which are open |
| More › Add area › Also works here › Filling operator | option | changes what is shown |
| More › Add area › Also works here › Quality engineer | option | changes what is shown |
| More › Add area › Also works here › Electrical engineer | option | changes what is shown |
| More › Add area › Devices | button | opens its options |
| More › Add area › Devices › None yet | select | searches the options, which are open |
| More › Add area › Devices › AT-402Second lead analyser | option | changes what is shown |
| More › Add area › Devices › LCP-1Filler panel and key switch | option | changes what is shown |
| More › Add area › Cancel | button | works, and closes |
| More › Add a product line | menu item | opens a window |
| More › Add a product line › Name | field | can be filled in |
| More › Add a product line › What it makes | field | can be filled in |
| More › Add a product line › Sachet line, In this line (one of 3) | switch | changes what is shown |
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
| More › Deactivate | menu item | says “Plant is not active” |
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
| Open trip | button | goes to `/trips/TRIP-0007` |
| Tags | tab | goes to `/plants/koyo-1?tab=tags&drawing=process` |
| Plant | tab | changes what is shown |
| Alarms | tab | goes to `/plants/koyo-1?tab=alarms&drawing=process` |
| Trends | tab | goes to `/plants/koyo-1?tab=trends&drawing=process` |
| Areas | tab | goes to `/plants/koyo-1?tab=areas&drawing=process` |
| Connections | tab | goes to `/plants/koyo-1?tab=connections&drawing=process` |
| Details | tab | goes to `/plants/koyo-1?tab=details&drawing=process` |
| Whole plant | choice | goes to `/plants/koyo-1?tab=plant&drawing=plant` |
| Process | choice | is the one shown |
| Packing | choice | goes to `/plants/koyo-1?tab=plant&drawing=packing` |
| Power | choice | goes to `/plants/koyo-1?tab=plant&drawing=power` |
| Drawing | choice | is the one shown |
| JSON | choice | changes what is shown |
| Add drawing | button | opens a window |
| Add drawing › Area name | field | can be filled in |
| Add drawing › Assigned to | select | opens its options: Filling operator; Quality engineer; Electrical engineer; Plant engineer; Shift supervisor |
| Add drawing › Also works here | button | opens its options |
| Add drawing › Also works here › Nobody else | select | searches the options, which are open |
| Add drawing › Also works here › Filling operator | option | changes what is shown |
| Add drawing › Also works here › Quality engineer | option | changes what is shown |
| Add drawing › Also works here › Electrical engineer | option | changes what is shown |
| Add drawing › Devices | button | opens its options |
| Add drawing › Devices › None yet | select | searches the options, which are open |
| Add drawing › Devices › AT-402Second lead analyser | option | changes what is shown |
| Add drawing › Devices › LCP-1Filler panel and key switch | option | changes what is shown |
| Add drawing › Cancel | button | works, and closes |
| Open draft | link | goes to `/plants/koyo-1/layout/process` |
| View runs | link | goes to `/production/view?plant=koyo-1` |

### Frappe Factory: Koyo 1 / Trends, the pinned tags and their charts

`/plants/koyo-1`, board `Trends`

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
| More › Plant settings › Reject reasons | tab | changes what is shown |
| More › Plant settings › Downtime reasons | tab | changes what is shown |
| More › Plant settings › Alarm definitions | tab | changes what is shown |
| More › Plant settings › Notifications | tab | changes what is shown |
| More › Plant settings › WhatsApp | tab | changes what is shown |
| More › Plant settings › Connector | tab | changes what is shown |
| More › Plant settings › Data retention | tab | changes what is shown |
| More › Plant settings › This shift, Show (one of 2) | switch | changes what is shown |
| More › Plant settings › Number 1 | select | opens its options: Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 2 | select | opens its options: Downtime; Good output; OEE; Rejects; Energy |
| More › Plant settings › Number 3 | select | opens its options: Open run; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Number 4 | select | opens its options: Supervisor; Good output; Downtime; OEE; Rejects; Energy |
| More › Plant settings › Lead, options (one of 6) | button | opens a menu |
| More › Plant settings › Lead, options › Move up | menu item | opens a window |
| More › Plant settings › Lead, options › Move down | menu item | works, and closes |
| More › Plant settings › Lead, options › Remove | menu item | says “Removed” |
| More › Process flow | menu item | goes to `/plants/koyo-1/flow` |
| More › Add area | menu item | opens a window |
| More › Add area › Area name | field | can be filled in |
| More › Add area › Assigned to | select | opens its options: Filling operator; Quality engineer; Electrical engineer; Plant engineer; Shift supervisor |
| More › Add area › Also works here | button | opens its options |
| More › Add area › Also works here › Nobody else | select | searches the options, which are open |
| More › Add area › Also works here › Filling operator | option | changes what is shown |
| More › Add area › Also works here › Quality engineer | option | changes what is shown |
| More › Add area › Also works here › Electrical engineer | option | changes what is shown |
| More › Add area › Devices | button | opens its options |
| More › Add area › Devices › None yet | select | searches the options, which are open |
| More › Add area › Devices › AT-402Second lead analyser | option | changes what is shown |
| More › Add area › Devices › LCP-1Filler panel and key switch | option | changes what is shown |
| More › Add area › Cancel | button | works, and closes |
| More › Add a product line | menu item | opens a window |
| More › Add a product line › Name | field | can be filled in |
| More › Add a product line › What it makes | field | can be filled in |
| More › Add a product line › Sachet line, In this line (one of 3) | switch | changes what is shown |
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
| More › Deactivate | menu item | says “Plant is not active” |
| Edit (one of 2) | button | opens a window |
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
| Open trip | button | goes to `/trips/TRIP-0007` |
| Tags | tab | goes to `/plants/koyo-1?tab=tags` |
| Plant | tab | goes to `/plants/koyo-1?tab=plant` |
| Alarms | tab | goes to `/plants/koyo-1?tab=alarms` |
| Trends | tab | is the one shown |
| Areas | tab | goes to `/plants/koyo-1?tab=areas` |
| Connections | tab | goes to `/plants/koyo-1?tab=connections` |
| Details | tab | goes to `/plants/koyo-1?tab=details` |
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
| Pinned tags | button | opens a menu |
| Pinned tags › Pinned tags | menu item | works, and closes |
| Pinned tags › Lead and polishing | menu item | works, and closes |
| Show events | switch | changes what is shown |
| Export CSV | button | says “trends-koyo-1-8h.csv: the rows shown. The file downloads in the app.” |
| LeadAT-401.LEADµg/L2.11.41.849.1 | row | goes to `/tags/koyo-1-AT-401.LEAD` |
| ConductivityAT-302.CONDµS/cm183.7175.9184.4194.1 | row | goes to `/tags/koyo-1-AT-302.COND` |
| TurbidityAT-303.TURBNTU0.7070.6650.6970.734 | row | goes to `/tags/koyo-1-AT-303.TURB` |
| UV intensityUV-301.INT%97.991.395.8100.7 | row | goes to `/tags/koyo-1-UV-301.INT` |
| Permeate flowFT-201.FLOWm³/h5.935.716.026.29 | row | goes to `/tags/koyo-1-FT-201.FLOW` |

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
| Update open screens every › 2 s › Reject reasons | tab | changes what is shown |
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
| Update open screens every › 1 s › Reject reasons | tab | changes what is shown |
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
| Update open screens every › 1 s › Reset | button | works, and closes |
| On the plant’s own boxEvery screen, alarm and ki | choice | changes what is shown |
| On the plant’s own box, with ERPNextFor very poo | choice | changes what is shown |
| On the ERPNext siteEvery screen and kiosk needs  | choice | changes what is shown |

## A company without ERPNext: the app keeps its own work orders and machines

### Frappe Factory: Without ERPNext: Work orders / List, with New work order

`/work-orders/view/list`, board `AloneOrders`

| Control | Kind | What it does |
| --- | --- | --- |
| Work orders | link | goes to `/work-orders/view` |
| List | button | opens a menu |
| List › List | menu item | goes to `/work-orders/view/list` |
| List › Kanban | menu item | goes to `/work-orders/view/kanban` |
| List › Gantt | menu item | goes to `/work-orders/view/gantt` |
| List › Save this view | menu item | opens a window |
| List › Save this view › Name | field | can be filled in |
| New work order | button | opens a window |
| New work order › Product | select | opens its options: Parboiled long grain, 50 kg; Parboiled long grain, 25 kg |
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
| Parboiled long grain, 50 kgWO-0233432 bags600 ba | link | goes to `/work-orders/WO-0233` |
| Parboiled long grain, 25 kgWO-02340 bags800 bags | link | goes to `/work-orders/WO-0234` |

### Frappe Factory: Without ERPNext: a work order

`/work-orders/WO-0233`, board `AloneOrder`

| Control | Kind | What it does |
| --- | --- | --- |
| Work orders | link | goes to `/work-orders/view` |
| WO-0233 | button | is the one shown |
| Close order | button | says “Work order closed” |
| Start run | button | opens a window |
| Start run › Work order | select | opens its options: WO-0233, Parboiled long grain, 50 kg; WO-0234, Parboiled long grain, 25 kg |
| Start run › Planned output | field | can be filled in |
| Start run › Cancel | button | works, and closes |
| Start run › Start run | button | goes to `/production/RUN-0791` |
| Details | button | changes what is shown |
| BOM-PLG-50-001 | link | goes to `/boms/BOM-PLG-50-001` |
| Plant | button | changes what is shown |
| Rice mill | link | goes to `/plants/rice-mill` |
| Runs | tab | is the one shown |
| Materials | tab | changes what is shown |
| Activity | tab | changes what is shown |
| RUN-0233Morning432 bags32.3%88%Running3 h ago | row | goes to `/production/RUN-0233` |

### Frappe Factory: Without ERPNext: Items / List

`/items`, board `AloneItems`

| Control | Kind | What it does |
| --- | --- | --- |
| Items | link | is the one shown |
| New item | button | opens a window |
| New item › Name | field | can be filled in |
| New item › Item code | field | can be filled in |
| New item › Used as | select | opens its options: Raw material; Product |
| New item › Unit | field | can be filled in |
| New item › Cancel | button | works, and closes |
| Item | field | can be filled in |
| Item code | field | can be filled in |
| Used as | select | opens its options: Any used as; Product; Raw material |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Used as (one of 2) | button | opens a window |
| Used as › Sort by | select | opens its options: Item |
| Columns | button | opens a window |
| Columns › Item code | tick box | changes what is shown |
| Columns › Used as | tick box | changes what is shown |
| Columns › Unit | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “items.csv: the rows shown. The file downloads in the app.” |
| no name (one of 7) | tick box | changes what is shown |
| Item | button | changes what is shown |
| Item code | button | changes what is shown |
| Unit | button | changes what is shown |
| Parboiled long grain, 50 kgPLG-50ProductBag | link | goes to `/items/PLG-50` |
| Parboiled long grain, 25 kgPLG-25ProductBag | link | goes to `/items/PLG-25` |
| Paddy, long grainPADDY-LGRaw materialt | link | goes to `/items/PADDY-LG` |
| Woven bag, 50 kgWB-50Raw materialeach | link | goes to `/items/WB-50` |
| Sewing threadTHR-1Raw materialkg | link | goes to `/items/THR-1` |
| Woven bag, 25 kgWB-25Raw materialeach | link | goes to `/items/WB-25` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: Without ERPNext: BOMs / List

`/boms`, board `AloneBoms`

| Control | Kind | What it does |
| --- | --- | --- |
| BOMs | link | is the one shown |
| New BOM | button | opens a window |
| New BOM › Product | select | opens its options: Parboiled long grain, 50 kg; Parboiled long grain, 25 kg |
| New BOM › PADDY-LG, Quantity (one of 4) | field | can be filled in |
| New BOM › PADDY-LG, options (one of 4) | button | opens a menu |
| New BOM › PADDY-LG, options › Remove | menu item | opens a window |
| New BOM › PADDY-LG, options › Remove › Product | select | opens its options |
| New BOM › PADDY-LG, options › Remove › WB-50, Quantity (one of 3) | field | can be filled in |
| New BOM › PADDY-LG, options › Remove › WB-50, options (one of 3) | button | opens a menu |
| New BOM › PADDY-LG, options › Remove › Cancel | button | works, and closes |
| New BOM › PADDY-LG, options › Remove › Create | button | goes to `/boms/BOM-PLG-50-002` |
| New BOM › Cancel | button | works, and closes |
| New BOM › Create | button | goes to `/boms/BOM-PLG-50-003` |
| Product | field | can be filled in |
| BOM | field | can be filled in |
| Status | select | opens its options: Any status; Active; Replaced |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Product (one of 2) | button | opens a window |
| Product › Sort by | select | opens its options: Product |
| Product › Sort by › Product › Sort by | select | opens its options |
| Product › Sort by › Product › Ascending | button | changes what is shown |
| Product › Sort by › Product › Remove sort | button | changes what is shown |
| Product › Sort by › Product › Add sort | button | changes what is shown |
| Product › Sort by › Product › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › BOM | tick box | changes what is shown |
| Columns › Materials | tick box | changes what is shown |
| Columns › For one | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “boms.csv: the rows shown. The file downloads in the app.” |
| no name (one of 3) | tick box | changes what is shown |
| BOM | button | changes what is shown |
| Materials | button | changes what is shown |
| For one | button | changes what is shown |
| Status | button | changes what is shown |
| Parboiled long grain, 25 kgBOM-PLG-25-0013BagAct | link | goes to `/boms/BOM-PLG-25-001` |
| Parboiled long grain, 50 kgBOM-PLG-50-0013BagAct | link | goes to `/boms/BOM-PLG-50-001` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: Without ERPNext: an item, with the BOMs that use it

`/items/THR-1`, board `AloneItem`

| Control | Kind | What it does |
| --- | --- | --- |
| Items | link | goes to `/items/view` |
| THR-1 | button | is the one shown |
| Details | button | changes what is shown |
| BOMs | tab | is the one shown |
| Work orders | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Parboiled long grain, 50 kgBOM-PLG-50-0010.0012  | row | goes to `/boms/BOM-PLG-50-001` |
| Parboiled long grain, 25 kgBOM-PLG-25-0010.0009  | row | goes to `/boms/BOM-PLG-25-001` |

### Frappe Factory: Without ERPNext: a BOM

`/boms/BOM-PLG-50-001`, board `AloneBom`

| Control | Kind | What it does |
| --- | --- | --- |
| BOMs | link | goes to `/boms/view` |
| BOM-PLG-50-001 | button | is the one shown |
| Details | button | changes what is shown |
| Parboiled long grain, 50 kg | link | goes to `/items/PLG-50` |
| Materials | tab | is the one shown |
| Work orders | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Paddy, long grainPADDY-LG0.0769 t | row | goes to `/items/PADDY-LG` |
| Woven bag, 50 kgWB-501 each | row | goes to `/items/WB-50` |
| Sewing threadTHR-10.0012 kg | row | goes to `/items/THR-1` |

### Frappe Factory: Without ERPNext: start a run from it

`/work-orders/WO-0234`, board `AloneRun`

| Control | Kind | What it does |
| --- | --- | --- |
| Work orders | link | goes to `/work-orders/view` |
| WO-0234 | button | is the one shown |
| Close order | button | says “Work order closed” |
| Start run (one of 2) | button | opens a window |
| Start run › Work order | select | opens its options: WO-0234, Parboiled long grain, 25 kg; WO-0233, Parboiled long grain, 50 kg |
| Start run › Planned output | field | can be filled in |
| Start run › Cancel | button | works, and closes |
| Start run › Start run | button | goes to `/production/RUN-0791` |
| Details | button | changes what is shown |
| BOM-PLG-25-001 | link | goes to `/boms/BOM-PLG-25-001` |
| Plant | button | changes what is shown |
| Rice mill | link | goes to `/plants/rice-mill` |
| Runs | tab | is the one shown |
| Materials | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Close | button | closes the window |
| Work order | select | opens its options: WO-0234, Parboiled long grain, 25 kg; WO-0233, Parboiled long grain, 50 kg |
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

### Frappe Factory: Production / List, Koyo 1 in the filter

`/production`, board `Runs`

| Control | Kind | What it does |
| --- | --- | --- |
| Production runs | link | goes to `/production/view` |
| List | button | opens a menu |
| List › List | menu item | goes to `/production/view/list` |
| List › Kanban | menu item | goes to `/production/view/kanban` |
| Start run | button | opens a window |
| Start run › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Start run › Work order | select | opens its options: WO-0413, Pure water, 50 cl sachet |
| Start run › Workstation | select | opens its options: Sachet line |
| Start run › Planned output | field | can be filled in |
| Start run › Takes materials from | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › In progress | select | opens its options: Koyo 1 WIP - KI; Koyo 1 Stores - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › Posts finished goods to | select | opens its options: Koyo 1 Finished Goods - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Scrap - KI |
| Start run › Posts rejects to | select | opens its options: Koyo 1 Scrap - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI |
| Start run › Cancel | button | works, and closes |
| Start run › Start run | button | goes to `/production/RUN-0791` |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Product | field | can be filled in |
| Workstation | field | can be filled in |
| Shift | select | opens its options: Any shift; Morning; Afternoon; Night |
| Status | select | opens its options: Any status; Running; Stopped by trip; Not posted; Completed |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Started (one of 2) | button | opens a window |
| Started › Sort by | select | opens its options: Product |
| Columns | button | opens a window |
| Columns › Running | tick box | changes what is shown |
| Columns › Stopped by trip | tick box | changes what is shown |
| Columns › Not posted | tick box | changes what is shown |
| Columns › Completed | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “production.csv: the rows shown. The file downloads in the app.” |
| no name (one of 21) | tick box | changes what is shown |
| Product | button | changes what is shown |
| Run | button | changes what is shown |
| Plant | button | changes what is shown |
| Work order | button | changes what is shown |
| Good output | button | changes what is shown |
| Of plan | button | changes what is shown |
| Rejects | button | changes what is shown |
| OEE | button | changes what is shown |
| Status | button | changes what is shown |
| Pure water, 50 cl sachetRUN-0412Koyo 1WO-04121,7 | link | goes to `/production/RUN-0412` |
| Pure water, 50 cl sachetRUN-0411Koyo 1WO-04114,7 | link | goes to `/production/RUN-0411` |
| Pure water, 50 cl sachetRUN-0410Koyo 1WO-04106,9 | link | goes to `/production/RUN-0410` |
| Pure water, 50 cl sachetRUN-0409Koyo 1WO-04095,7 | link | goes to `/production/RUN-0409` |
| Pure water, 50 cl sachetRUN-0408Koyo 1WO-04087,0 | link | goes to `/production/RUN-0408` |
| Pure water, 50 cl sachetRUN-0407Koyo 1WO-04076,7 | link | goes to `/production/RUN-0407` |
| Pure water, 50 cl sachetRUN-0406Koyo 1WO-04065,1 | link | goes to `/production/RUN-0406` |
| Pure water, 50 cl sachetRUN-0402Koyo 1WO-04056,1 | link | goes to `/production/RUN-0402` |
| Pure water, 50 cl sachetRUN-0399Koyo 1WO-04046,3 | link | goes to `/production/RUN-0399` |
| Pure water, 50 cl sachetRUN-0395Koyo 1WO-04035,3 | link | goes to `/production/RUN-0395` |
| Pure water, 50 cl sachetRUN-0388Koyo 1WO-04026,4 | link | goes to `/production/RUN-0388` |
| Pure water, 50 cl sachetRUN-0392Koyo 1WO-04015,5 | link | goes to `/production/RUN-0392` |
| Pure water, 50 cl sachetRUN-0385Koyo 1WO-04006,6 | link | goes to `/production/RUN-0385` |
| Pure water, 50 cl sachetRUN-0381Koyo 1WO-03995,6 | link | goes to `/production/RUN-0381` |
| Pure water, 50 cl sachetRUN-0378Koyo 1WO-03985,9 | link | goes to `/production/RUN-0378` |
| Pure water, 50 cl sachetRUN-0374Koyo 1WO-03976,8 | link | goes to `/production/RUN-0374` |
| Pure water, 50 cl sachetRUN-0367Koyo 1WO-03966,0 | link | goes to `/production/RUN-0367` |
| Pure water, 50 cl sachetRUN-0371Koyo 1WO-03957,0 | link | goes to `/production/RUN-0371` |
| Pure water, 50 cl sachetRUN-0364Koyo 1WO-03946,2 | link | goes to `/production/RUN-0364` |
| Pure water, 50 cl sachetRUN-0360Koyo 1WO-03935,2 | link | goes to `/production/RUN-0360` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Production / Kanban, Koyo 1 in the filter

`/production/view/kanban`, board `RunsKanban`

| Control | Kind | What it does |
| --- | --- | --- |
| Production runs | link | goes to `/production/view` |
| Kanban | button | opens a menu |
| Kanban › List | menu item | goes to `/production/view/list` |
| Kanban › Kanban | menu item | goes to `/production/view/kanban` |
| Kanban › Gantt | menu item | goes to `/production/view/gantt` |
| Kanban › Save this view | menu item | opens a window |
| Kanban › Save this view › Name | field | can be filled in |
| Start run (one of 2) | button | opens a window |
| Start run › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Start run › Work order | select | opens its options: WO-0413, Pure water, 50 cl sachet |
| Start run › Workstation | select | opens its options: Sachet line |
| Start run › Planned output | field | can be filled in |
| Start run › Takes materials from | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › In progress | select | opens its options: Koyo 1 WIP - KI; Koyo 1 Stores - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › Posts finished goods to | select | opens its options: Koyo 1 Finished Goods - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Scrap - KI |
| Start run › Posts rejects to | select | opens its options: Koyo 1 Scrap - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI |
| Start run › Cancel | button | works, and closes |
| Start run › Start run | button | goes to `/production/RUN-0791` |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Product | field | can be filled in |
| Workstation | field | can be filled in |
| Shift | select | opens its options: Any shift; Morning; Afternoon; Night |
| Status | select | opens its options: Any status; Running; Stopped by trip; Not posted; Completed |
| Started | button | opens a window |
| Started › Sort by | select | opens its options: Product |
| Running, options (one of 4) | button | opens a menu |
| Running, options › Hide column | menu item | works, and closes |
| RUN-0412 | link | goes to `/production/RUN-0412` |
| WO-0412 | link | goes to `/work-orders/WO-0412` |
| RUN-0407 | link | goes to `/production/RUN-0407` |
| WO-0407 | link | goes to `/work-orders/WO-0407` |
| RUN-0411 | link | goes to `/production/RUN-0411` |
| WO-0411 | link | goes to `/work-orders/WO-0411` |
| RUN-0410 | link | goes to `/production/RUN-0410` |
| WO-0410 | link | goes to `/work-orders/WO-0410` |
| RUN-0409 | link | goes to `/production/RUN-0409` |
| WO-0409 | link | goes to `/work-orders/WO-0409` |
| RUN-0408 | link | goes to `/production/RUN-0408` |
| WO-0408 | link | goes to `/work-orders/WO-0408` |
| RUN-0406 | link | goes to `/production/RUN-0406` |
| WO-0406 | link | goes to `/work-orders/WO-0406` |
| RUN-0402 | link | goes to `/production/RUN-0402` |
| WO-0405 | link | goes to `/work-orders/WO-0405` |
| RUN-0399 | link | goes to `/production/RUN-0399` |
| WO-0404 | link | goes to `/work-orders/WO-0404` |
| RUN-0395 | link | goes to `/production/RUN-0395` |
| WO-0403 | link | goes to `/work-orders/WO-0403` |
| RUN-0388 | link | goes to `/production/RUN-0388` |
| WO-0402 | link | goes to `/work-orders/WO-0402` |
| RUN-0392 | link | goes to `/production/RUN-0392` |
| WO-0401 | link | goes to `/work-orders/WO-0401` |
| RUN-0385 | link | goes to `/production/RUN-0385` |
| WO-0400 | link | goes to `/work-orders/WO-0400` |
| RUN-0381 | link | goes to `/production/RUN-0381` |
| WO-0399 | link | goes to `/work-orders/WO-0399` |
| RUN-0378 | link | goes to `/production/RUN-0378` |
| WO-0398 | link | goes to `/work-orders/WO-0398` |
| RUN-0374 | link | goes to `/production/RUN-0374` |
| WO-0397 | link | goes to `/work-orders/WO-0397` |
| RUN-0367 | link | goes to `/production/RUN-0367` |
| WO-0396 | link | goes to `/work-orders/WO-0396` |
| RUN-0371 | link | goes to `/production/RUN-0371` |
| WO-0395 | link | goes to `/work-orders/WO-0395` |
| RUN-0364 | link | goes to `/production/RUN-0364` |
| WO-0394 | link | goes to `/work-orders/WO-0394` |
| RUN-0360 | link | goes to `/production/RUN-0360` |
| WO-0393 | link | goes to `/work-orders/WO-0393` |
| RUN-0357 | link | goes to `/production/RUN-0357` |
| WO-0392 | link | goes to `/work-orders/WO-0392` |
| RUN-0353 | link | goes to `/production/RUN-0353` |
| WO-0391 | link | goes to `/work-orders/WO-0391` |

### Frappe Factory: Production / Gantt, Koyo 1 in the filter

`/production/view/gantt`, board `RunsGantt`

| Control | Kind | What it does |
| --- | --- | --- |
| Production runs | link | goes to `/production/view` |
| Gantt | button | opens a menu |
| Gantt › List | menu item | goes to `/production/view/list` |
| Gantt › Kanban | menu item | goes to `/production/view/kanban` |
| Gantt › Gantt | menu item | goes to `/production/view/gantt` |
| Gantt › Save this view | menu item | opens a window |
| Gantt › Save this view › Name | field | can be filled in |
| Start run | button | opens a window |
| Start run › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Start run › Work order | select | opens its options: WO-0413, Pure water, 50 cl sachet |
| Start run › Workstation | select | opens its options: Sachet line |
| Start run › Planned output | field | can be filled in |
| Start run › Takes materials from | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › In progress | select | opens its options: Koyo 1 WIP - KI; Koyo 1 Stores - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › Posts finished goods to | select | opens its options: Koyo 1 Finished Goods - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Scrap - KI |
| Start run › Posts rejects to | select | opens its options: Koyo 1 Scrap - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI |
| Start run › Cancel | button | works, and closes |
| Start run › Start run | button | goes to `/production/RUN-0791` |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Product | field | can be filled in |
| Workstation | field | can be filled in |
| Shift | select | opens its options: Any shift; Morning; Afternoon; Night |
| Status | select | opens its options: Any status; Running; Stopped by trip; Not posted; Completed |
| Started | button | opens a window |
| Started › Sort by | select | opens its options: Product |
| Today | button | changes what is shown |
| Scale | select | changes the scale of the time line |

## Work orders: List, Kanban and Gantt

### Frappe Factory: Work orders / List

`/work-orders`, board `WorkOrders`

| Control | Kind | What it does |
| --- | --- | --- |
| Work orders | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/work-orders/view/list` |
| List › Kanban | menu item | goes to `/work-orders/view/kanban` |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line; Refined oil; Bottled oil |
| Product | field | can be filled in |
| Work order | field | can be filled in |
| Status | select | opens its options: Any status; Draft; Submitted; Not Started |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Field | select | opens its options: Product |
| Filter › Field › Product › Field | select | opens its options |
| Filter › Field › Product › Condition | select | opens its options |
| Filter › Field › Product › Value | field | can be filled in |
| Filter › Field › Product › Remove filter | button | changes what is shown |
| Filter › Field › Product › Add filter | button | changes what is shown |
| Filter › Field › Product › Clear all | button | changes what is shown |
| Filter › Condition | select | opens its options: is |
| Filter › Condition › is › Field | select | opens its options |
| Filter › Condition › is › Condition | select | opens its options |
| Filter › Condition › is › Value | select | opens its options |
| Filter › Condition › is › Remove filter | button | changes what is shown |
| Filter › Condition › is › Add filter | button | changes what is shown |
| Filter › Condition › is › Clear all | button | changes what is shown |
| Filter › Value | select | opens its options: Draft |
| Filter › Value › Draft › Field | select | opens its options |
| Filter › Value › Draft › Condition | select | opens its options |
| Filter › Value › Draft › Value | select | opens its options |
| Filter › Value › Draft › Remove filter | button | changes what is shown |
| Filter › Value › Draft › Add filter | button | changes what is shown |
| Filter › Value › Draft › Clear all | button | changes what is shown |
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
| no name (one of 18) | tick box | changes what is shown |
| Product | button | changes what is shown |
| Work order | button | changes what is shown |
| Plant | button | changes what is shown |
| Produced | button | changes what is shown |
| To make | button | changes what is shown |
| Done | button | changes what is shown |
| Status | button | changes what is shown |
| Pure water, 50 cl sachetWO-0407Koyo 10 bags6,700 | link | goes to `/work-orders/WO-0407` |
| Pure water, 50 cl sachetWO-0309Plant D8,820 bags | link | goes to `/work-orders/WO-0309` |
| Pure water, 50 cl sachetWO-0412Koyo 11,743 bags7 | link | goes to `/work-orders/WO-0412` |
| Refined soybean oil, bulkWO-0118Oil mill6.1 t8.4 | link | goes to `/work-orders/WO-0118` |
| Bottled water, 75 clWO-0790Plant B14,200 bottles | link | goes to `/work-orders/WO-0790` |
| Table eggs, tray of 30WO-0051Poultry farm329 tra | link | goes to `/work-orders/WO-0051` |
| Pure water, 50 cl sachetWO-0413Koyo 10 bags7,200 | link | goes to `/work-orders/WO-0413` |
| Layer mash, bulkWO-0052Poultry farm1.2 t2 t60%In | link | goes to `/work-orders/WO-0052` |
| Refined soybean oil, 1 LWO-0121Oil mill582 carto | link | goes to `/work-orders/WO-0121` |
| Parboiled long grain, 50 kgWO-0233Rice mill432 b | link | goes to `/work-orders/WO-0233` |
| Pure water, 50 cl sachetWO-0414Koyo 10 bags7,200 | link | goes to `/work-orders/WO-0414` |
| Bottled water, 75 clWO-0791Plant B0 bottles18,00 | link | goes to `/work-orders/WO-0791` |
| Refined soybean oil, bulkWO-0119Oil mill0 t8.4 t | link | goes to `/work-orders/WO-0119` |
| Table eggs, tray of 30WO-0053Poultry farm0 trays | link | goes to `/work-orders/WO-0053` |
| Refined soybean oil, 5 LWO-0122Oil mill0 cartons | link | goes to `/work-orders/WO-0122` |
| Parboiled long grain, 25 kgWO-0234Rice mill0 bag | link | goes to `/work-orders/WO-0234` |
| Pure water, 50 cl sachetWO-0310Plant D0 bags10,0 | link | goes to `/work-orders/WO-0310` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: Work orders / Kanban, Koyo 1 selected

`/work-orders/view/kanban`, board `WorkOrdersKanban`

| Control | Kind | What it does |
| --- | --- | --- |
| Work orders | link | goes to `/work-orders/view` |
| Kanban | button | opens a menu |
| Kanban › List | menu item | goes to `/work-orders/view/list` |
| Kanban › Kanban | menu item | goes to `/work-orders/view/kanban` |
| Kanban › Gantt | menu item | goes to `/work-orders/view/gantt` |
| Kanban › Save this view | menu item | opens a window |
| Kanban › Save this view › Name | field | can be filled in |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Product | field | can be filled in |
| Work order | field | can be filled in |
| Status | select | opens its options: Any status; Draft; Submitted; Not Started |
| Planned end | button | opens a window |
| Planned end › Sort by | select | opens its options: Product |
| Not Started, options (one of 4) | button | opens a menu |
| Not Started, options › Hide column | menu item | works, and closes |
| WO-0414 | link | goes to `/work-orders/WO-0414` |
| WO-0413 | link | goes to `/work-orders/WO-0413` |
| WO-0412 | link | goes to `/work-orders/WO-0412` |
| WO-0407 | link | goes to `/work-orders/WO-0407` |
| WO-0411 | link | goes to `/work-orders/WO-0411` |
| WO-0410 | link | goes to `/work-orders/WO-0410` |
| WO-0409 | link | goes to `/work-orders/WO-0409` |
| WO-0408 | link | goes to `/work-orders/WO-0408` |
| WO-0406 | link | goes to `/work-orders/WO-0406` |
| WO-0405 | link | goes to `/work-orders/WO-0405` |
| WO-0404 | link | goes to `/work-orders/WO-0404` |
| WO-0403 | link | goes to `/work-orders/WO-0403` |
| WO-0402 | link | goes to `/work-orders/WO-0402` |
| WO-0401 | link | goes to `/work-orders/WO-0401` |
| WO-0400 | link | goes to `/work-orders/WO-0400` |
| WO-0399 | link | goes to `/work-orders/WO-0399` |
| WO-0398 | link | goes to `/work-orders/WO-0398` |
| WO-0397 | link | goes to `/work-orders/WO-0397` |
| WO-0396 | link | goes to `/work-orders/WO-0396` |
| WO-0395 | link | goes to `/work-orders/WO-0395` |
| WO-0394 | link | goes to `/work-orders/WO-0394` |
| WO-0393 | link | goes to `/work-orders/WO-0393` |
| WO-0392 | link | goes to `/work-orders/WO-0392` |
| WO-0391 | link | goes to `/work-orders/WO-0391` |

### Frappe Factory: Work orders / Gantt

`/work-orders/view/gantt`, board `WorkOrdersGantt`

| Control | Kind | What it does |
| --- | --- | --- |
| Work orders | link | goes to `/work-orders/view` |
| Gantt | button | opens a menu |
| Gantt › List | menu item | goes to `/work-orders/view/list` |
| Gantt › Kanban | menu item | goes to `/work-orders/view/kanban` |
| Gantt › Gantt | menu item | works, and closes |
| Gantt › Save this view | menu item | opens a window |
| Gantt › Save this view › Name | field | can be filled in |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line; Refined oil; Bottled oil |
| Product | field | can be filled in |
| Work order | field | can be filled in |
| Status | select | opens its options: Any status; Draft; Submitted; Not Started |
| Clear filters | button | changes what is shown |
| Planned end | button | opens a window |
| Planned end › Sort by | select | opens its options: Product |
| Today | button | scrolls to now, which was on screen |
| Scale | select | changes the scale of the time line |

## Job cards and a work order

### Frappe Factory: Job cards / List, Koyo 1 in the filter

`/job-cards`, board `JobCards`

| Control | Kind | What it does |
| --- | --- | --- |
| Job cards | link | goes to `/job-cards/view` |
| List | button | opens a menu |
| List › List | menu item | goes to `/job-cards/view/list` |
| List › Kanban | menu item | goes to `/job-cards/view/kanban` |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Operation | field | can be filled in |
| Workstation | field | can be filled in |
| Status | select | opens its options: Any status; Open; Work In Progress; Partially Transferred |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Expected start (one of 2) | button | opens a window |
| Expected start › Sort by | select | opens its options: Operation |
| Columns | button | opens a window |
| Columns › Open | tick box | changes what is shown |
| Columns › Work In Progress | tick box | changes what is shown |
| Columns › Partially Transferred | tick box | changes what is shown |
| Columns › Material Transferred | tick box | changes what is shown |
| Columns › On Hold | tick box | changes what is shown |
| Columns › Submitted | tick box | changes what is shown |
| Columns › Completed | tick box | changes what is shown |
| Columns › Cancelled | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “jobCards.csv: the rows shown. The file downloads in the app.” |
| no name (one of 21) | tick box | changes what is shown |
| Operation | button | changes what is shown |
| Plant | button | changes what is shown |
| Job card | button | changes what is shown |
| Work order | button | changes what is shown |
| Product | button | changes what is shown |
| Workstation | button | changes what is shown |
| Completed | button | changes what is shown |
| Done | button | changes what is shown |
| Status | button | changes what is shown |
| BaggingKoyo 1JC-0414-2WO-0414Pure water, 50 cl s (one of 10) | link | goes to `/job-cards/JC-0414-2` |
| Filling and sealingKoyo 1JC-0414WO-0414Pure wate (one of 10) | link | goes to `/job-cards/JC-0414` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Job cards / Kanban, Koyo 1 in the filter

`/job-cards/view/kanban`, board `JobCardsKanban`

| Control | Kind | What it does |
| --- | --- | --- |
| Job cards | link | goes to `/job-cards/view` |
| Kanban | button | opens a menu |
| Kanban › List | menu item | goes to `/job-cards/view/list` |
| Kanban › Kanban | menu item | goes to `/job-cards/view/kanban` |
| Kanban › Gantt | menu item | goes to `/job-cards/view/gantt` |
| Kanban › Save this view | menu item | opens a window |
| Kanban › Save this view › Name | field | can be filled in |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Operation | field | can be filled in |
| Workstation | field | can be filled in |
| Status | select | opens its options: Any status; Open; Work In Progress; Partially Transferred |
| Expected start | button | opens a window |
| Expected start › Sort by | select | opens its options: Operation |
| Open, options (one of 4) | button | opens a menu |
| Open, options › Hide column | menu item | works, and closes |
| Bagging (one of 14) | link | goes to `/job-cards/JC-0407-2` |
| WO-0414 (one of 2) | link | goes to `/work-orders/WO-0414` |
| Filling and sealing (one of 14) | link | goes to `/job-cards/JC-0414` |
| WO-0413 (one of 2) | link | goes to `/work-orders/WO-0413` |
| WO-0407 (one of 2) | link | goes to `/work-orders/WO-0407` |
| WO-0412 (one of 2) | link | goes to `/work-orders/WO-0412` |
| WO-0411 (one of 2) | link | goes to `/work-orders/WO-0411` |
| WO-0410 (one of 2) | link | goes to `/work-orders/WO-0410` |
| WO-0409 (one of 2) | link | goes to `/work-orders/WO-0409` |
| WO-0408 (one of 2) | link | goes to `/work-orders/WO-0408` |
| WO-0406 (one of 2) | link | goes to `/work-orders/WO-0406` |
| WO-0405 (one of 2) | link | goes to `/work-orders/WO-0405` |
| WO-0404 (one of 2) | link | goes to `/work-orders/WO-0404` |
| WO-0403 (one of 2) | link | goes to `/work-orders/WO-0403` |
| WO-0402 (one of 2) | link | goes to `/work-orders/WO-0402` |
| WO-0401 (one of 2) | link | goes to `/work-orders/WO-0401` |

### Frappe Factory: Job cards / Gantt by workstation, Koyo 1 in the filter

`/job-cards/view/gantt`, board `JobCardsGantt`

| Control | Kind | What it does |
| --- | --- | --- |
| Job cards | link | goes to `/job-cards/view` |
| Gantt | button | opens a menu |
| Gantt › List | menu item | goes to `/job-cards/view/list` |
| Gantt › Kanban | menu item | goes to `/job-cards/view/kanban` |
| Gantt › Gantt | menu item | goes to `/job-cards/view/gantt` |
| Gantt › Save this view | menu item | opens a window |
| Gantt › Save this view › Name | field | can be filled in |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Operation | field | can be filled in |
| Workstation | field | can be filled in |
| Status | select | opens its options: Any status; Open; Work In Progress; Partially Transferred |
| Expected start | button | opens a window |
| Expected start › Sort by | select | opens its options: Operation |
| Today | button | changes what is shown |
| Scale | select | changes the scale of the time line |

### Frappe Factory: Job card

`/job-cards/JC-0412`, board `JobCard`

| Control | Kind | What it does |
| --- | --- | --- |
| Job cards | link | goes to `/job-cards/view` |
| JC-0412 | button | is the one shown |
| Open in ERPNext | button | says “JC-0412 opens in the app, not in this preview” |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| WO-0412 | link | goes to `/work-orders/WO-0412` |
| Dates | button | changes what is shown |
| Linked records | button | changes what is shown |
| BOM-PW-50CL-001 | button | says “BOM-PW-50CL-001 opens in the app, not in this preview” |
| Time logs | tab | is the one shown |
| Production runs | tab | changes what is shown |
| Materials | tab | changes what is shown |
| Scrap | tab | changes what is shown |
| Activity | tab | changes what is shown |

### Frappe Factory: Work order with its job cards and runs

`/work-orders/WO-0412`, board `WorkOrder`

| Control | Kind | What it does |
| --- | --- | --- |
| Work orders | link | goes to `/work-orders/view` |
| WO-0412 | button | is the one shown |
| Open in ERPNext | button | says “WO-0412 opens in the app, not in this preview” |
| Start run | button | opens a window |
| Start run › Work order | select | opens its options: WO-0412, Pure water, 50 cl sachet |
| Start run › Workstation | select | opens its options: Sachet line |
| Start run › Planned output | field | can be filled in |
| Start run › Takes materials from | select | opens its options: Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › In progress | select | opens its options: Koyo 1 WIP - KI; Koyo 1 Stores - KI; Koyo 1 Finished Goods - KI; Koyo 1 Scrap - KI |
| Start run › Posts finished goods to | select | opens its options: Koyo 1 Finished Goods - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Scrap - KI |
| Start run › Posts rejects to | select | opens its options: Koyo 1 Scrap - KI; Koyo 1 Stores - KI; Koyo 1 WIP - KI; Koyo 1 Finished Goods - KI |
| Start run › Cancel | button | works, and closes |
| Start run › Start run | button | goes to `/production/RUN-0791` |
| Details | button | changes what is shown |
| BOM-PW-50CL-001 | button | says “BOM-PW-50CL-001 opens in the app, not in this preview” |
| Plant | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Job cards | tab | is the one shown |
| Runs | tab | changes what is shown |
| Materials | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Filling and sealingJC-0412Sachet line1,743 bags2 | row | goes to `/job-cards/JC-0412` |
| BaggingJC-0412-2Packing table1,673 bags23%On Hol | row | goes to `/job-cards/JC-0412-2` |

## A production run

### Frappe Factory: Run, overview

`/production/RUN-0412`, board `RunDetail`

| Control | Kind | What it does |
| --- | --- | --- |
| Production runs | link | goes to `/production/view` |
| RUN-0412 | button | changes what is shown |
| End run | button | opens a window |
| End run › Good bags | field | can be filled in |
| End run › Cancel | button | works, and closes |
| End run › End run | button | says “Run ended. Its counts are posted to ERPNext” |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| TRIP-0007 | link | goes to `/trips/TRIP-0007` |
| In ERPNext | button | changes what is shown |
| WO-0412 | link | goes to `/work-orders/WO-0412` |
| JC-0412, on hold | link | goes to `/job-cards/JC-0412` |
| On shift | button | changes what is shown |
| Musa A. | link | goes to `/shift-assignments/HR-SHA-26-11-00456` |
| Kemi E. | link | goes to `/shift-assignments/HR-SHA-26-11-00455` |
| Sani I. | link | goes to `/shift-assignments/HR-SHA-26-11-00454` |
| Grace O. | link | goes to `/shift-assignments/HR-SHA-26-11-00453` |
| Ibrahim K. | link | goes to `/shift-assignments/HR-SHA-26-11-00452` |
| Overview | tab | changes what is shown |
| Fillers | tab | changes what is shown |
| Stops | tab | changes what is shown |
| Rejects | tab | changes what is shown |
| Holds | tab | changes what is shown |
| Materials | tab | changes what is shown |
| Activity | tab | changes what is shown |

## Alarms: List, Kanban and Gantt

### Frappe Factory: Alarms / Kanban, Koyo 1 selected

`/alarms/view/kanban`, board `CoAlarmsKanban`

| Control | Kind | What it does |
| --- | --- | --- |
| Alarms | link | goes to `/alarms/view` |
| Kanban | button | opens a menu |
| Kanban › List | menu item | goes to `/alarms/view/list` |
| Kanban › Kanban | menu item | goes to `/alarms/view/kanban` |
| Kanban › Gantt | menu item | goes to `/alarms/view/gantt` |
| Kanban › Save this view | menu item | opens a window |
| Kanban › Save this view › Name | field | can be filled in |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Device | select | opens its options: Any device; BF-1; RO-1 |
| Area | select | opens its options: Any area; Treatment; Bottling |
| Priority | select | opens its options: Any priority; P1; P2; P3 |
| State | select | opens its options: Any state; Unacknowledged; Acknowledged; Cleared, not acknowledged; Shelved; Closed |
| Unacknowledged, options (one of 5) | button | opens a menu |
| Unacknowledged, options › Hide column | menu item | works, and closes |
| T4 failed verification (one of 10) | link | goes to `/alarms/ALM-2260` |
| T4 (one of 10) | link | goes to `/devices/koyo-1-T4` |
| Move T4 failed verification | button | opens a menu |
| Move T4 failed verification › Acknowledged | menu item | says “T4 failed verification is now Acknowledged” |
| AT-401 lead trip (one of 2) | link | goes to `/alarms/ALM-2291` |
| AT-401 (one of 2) | link | goes to `/devices/koyo-1-AT-401` |
| DP-102 carbon filter ΔP high (one of 11) | link | goes to `/alarms/ALM-2288` |
| CF-102 (one of 11) | link | goes to `/devices/koyo-1-CF-102` |
| Diesel runway under 48 h | link | goes to `/alarms/ALM-2279` |
| DT-1 | link | goes to `/devices/koyo-1-DT-1` |
| F9 jaw temperature low | link | goes to `/alarms/ALM-2270` |
| F9 | link | goes to `/devices/koyo-1-F9` |

### Frappe Factory: Alarms / Gantt

`/alarms/view/gantt`, board `CoAlarmsGantt`

| Control | Kind | What it does |
| --- | --- | --- |
| Alarms | link | goes to `/alarms/view` |
| Gantt | button | opens a menu |
| Gantt › List | menu item | goes to `/alarms/view/list` |
| Gantt › Kanban | menu item | goes to `/alarms/view/kanban` |
| Gantt › Gantt | menu item | works, and closes |
| Gantt › Save this view | menu item | opens a window |
| Gantt › Save this view › Name | field | can be filled in |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Device | select | opens its options: Any device; BF-1; RO-1 |
| Area | select | opens its options: Any area; Treatment; Bottling |
| Priority | select | opens its options: Any priority; P1; P2; P3 |
| State | select | opens its options: Any state; Unacknowledged; Acknowledged; Cleared, not acknowledged; Shelved; Closed |
| Clear filters | button | changes what is shown |
| Today | button | scrolls to now, which was on screen |
| Scale | select | changes the scale of the time line |

### Frappe Factory: Alarms / List, Koyo 1 in the filter

`/alarms`, board `Alarms`

| Control | Kind | What it does |
| --- | --- | --- |
| Alarms | link | goes to `/alarms/view` |
| List | button | opens a menu |
| List › List | menu item | goes to `/alarms/view/list` |
| List › Kanban | menu item | goes to `/alarms/view/kanban` |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Device | select | opens its options: Any device; BF-1; RO-1 |
| Area | select | opens its options: Any area; Treatment; Bottling |
| Priority | select | opens its options: Any priority; P1; P2; P3 |
| State | select | opens its options: Any state; Unacknowledged; Acknowledged; Cleared, not acknowledged; Shelved; Closed |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Sort | button | opens a window |
| Sort › Sort by (one of 2) | select | opens its options: Alarm |
| Sort › Sort by › Alarm › Sort by (one of 2) | select | opens its options |
| Sort › Sort by › Alarm › Ascending | button | changes what is shown |
| Sort › Sort by › Alarm › Remove sort (one of 2) | button | changes what is shown |
| Sort › Sort by › Alarm › Descending | button | changes what is shown |
| Sort › Sort by › Alarm › Add sort | button | changes what is shown |
| Sort › Sort by › Alarm › Clear sort | button | changes what is shown |
| Sort › Ascending | button | changes what is shown |
| Sort › Remove sort (one of 2) | button | changes what is shown |
| Sort › Descending | button | changes what is shown |
| Sort › Add sort | button | changes what is shown |
| Sort › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Priority | tick box | changes what is shown |
| Columns › Plant | tick box | changes what is shown |
| Columns › Device | tick box | changes what is shown |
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
| no name (one of 21) | tick box | changes what is shown |
| Alarm | button | changes what is shown |
| Priority | button | changes what is shown |
| Plant | button | changes what is shown |
| Device | button | changes what is shown |
| Value | button | changes what is shown |
| Limit | button | changes what is shown |
| State | button | changes what is shown |
| Acknowledged by | button | changes what is shown |
| Raised | button | changes what is shown |
| AT-401 lead tripP1Koyo 1AT-4019.4 µg/Ltrip at 8A | link | goes to `/alarms/ALM-2291` |
| AT-401 lead tripP1Koyo 1AT-4018.6 µg/Ltrip at 8C | link | goes to `/alarms/ALM-2198` |
| T4 failed verificationP2Koyo 1T46.1 µg/Lalert at | link | goes to `/alarms/ALM-2294` |
| T4 failed verificationP2Koyo 1T45.4 µg/Lalert at (one of 9) | link | goes to `/alarms/ALM-2260` |
| DP-102 carbon filter ΔP highP2Koyo 1CF-1021.4 ba (one of 8) | link | goes to `/alarms/ALM-2254` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

## An alarm

### Frappe Factory: Alarm, not acknowledged

`/alarms/ALM-2294`, board `AlarmDetail`

| Control | Kind | What it does |
| --- | --- | --- |
| Alarms | link | goes to `/alarms/view` |
| ALM-2294 | button | changes what is shown |
| Shelve | button | opens a window |
| Shelve › For | select | opens its options: 1 hour; 4 hours; Until the shift ends |
| Shelve › Reason | field | can be filled in |
| Shelve › Cancel | button | works, and closes |
| Acknowledge | button | says “Alarm acknowledged” |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| T4, Verification tank | link | goes to `/devices/koyo-1-T4` |
| Linked records | button | changes what is shown |
| TRIP-0007 | link | goes to `/trips/TRIP-0007` |
| QH-0031 | link | goes to `/holds/QH-0031` |
| ALD-0014 | link | opens a window |
| ALD-0014 › Plant page | tab | changes what is shown |
| ALD-0014 › Units | tab | changes what is shown |
| ALD-0014 › Reading units | tab | changes what is shown |
| ALD-0014 › Positions | tab | changes what is shown |
| ALD-0014 › Checks and records | tab | changes what is shown |
| ALD-0014 › People | tab | changes what is shown |
| ALD-0014 › Shifts | tab | changes what is shown |
| ALD-0014 › Reject reasons | tab | changes what is shown |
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
| ALD-0014 › New definition › First | select | opens its options: Shift supervisor; Filling operator; Quality engineer; Electrical engineer; Plant engineer |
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

### Frappe Factory: Interlock trips / Kanban, Koyo 1 selected

`/trips/view/kanban`, board `CoTripsKanban`

| Control | Kind | What it does |
| --- | --- | --- |
| Interlock trips | link | goes to `/trips/view` |
| Kanban | button | opens a menu |
| Kanban › List | menu item | goes to `/trips/view/list` |
| Kanban › Kanban | menu item | goes to `/trips/view/kanban` |
| Kanban › Gantt | menu item | goes to `/trips/view/gantt` |
| Kanban › Save this view | menu item | opens a window |
| Kanban › Save this view › Name | field | can be filled in |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Device | select | opens its options: Any device; AT-11; AT-12 |
| Interlock | field | can be filled in |
| Status | select | opens its options: Any status; Draining; Sampling; Finding the cause |
| Tripped | button | opens a window |
| Tripped › Sort by | select | opens its options: Trip |
| Draining, options (one of 7) | button | opens a menu |
| Draining, options › Hide column | menu item | works, and closes |
| TRIP-0007 | link | goes to `/trips/TRIP-0007` |
| RUN-0412 | link | goes to `/production/RUN-0412` |
| TRIP-0006 | link | goes to `/trips/TRIP-0006` |
| RUN-0371 | link | goes to `/production/RUN-0371` |
| TRIP-0005 | link | goes to `/trips/TRIP-0005` |
| RUN-0294 | link | goes to `/production/RUN-0294` |
| TRIP-0004 | link | goes to `/trips/TRIP-0004` |
| RUN-0245 | link | goes to `/production/RUN-0245` |
| TRIP-0003 | link | goes to `/trips/TRIP-0003` |
| RUN-0136 | link | goes to `/production/RUN-0136` |
| TRIP-0002 | link | goes to `/trips/TRIP-0002` |
| TRIP-0001 | link | goes to `/trips/TRIP-0001` |

### Frappe Factory: Interlock trips / List, Koyo 1 in the filter

`/trips`, board `TripList`

| Control | Kind | What it does |
| --- | --- | --- |
| Interlock trips | link | goes to `/trips/view` |
| List | button | opens a menu |
| List › List | menu item | goes to `/trips/view/list` |
| List › Kanban | menu item | goes to `/trips/view/kanban` |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Device | select | opens its options: Any device; AT-11; AT-12 |
| Interlock | field | can be filled in |
| Status | select | opens its options: Any status; Draining; Sampling; Finding the cause |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Tripped (one of 2) | button | opens a window |
| Tripped › Sort by | select | opens its options: Trip |
| Columns | button | opens a window |
| Columns › Draining | tick box | changes what is shown |
| Columns › Sampling | tick box | changes what is shown |
| Columns › Finding the cause | tick box | changes what is shown |
| Columns › Waiting for QA | tick box | changes what is shown |
| Columns › Waiting for the key | tick box | changes what is shown |
| Columns › Restarted | tick box | changes what is shown |
| Columns › Closed | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “trips.csv: the rows shown. The file downloads in the app.” |
| no name (one of 8) | tick box | changes what is shown |
| Trip | button | changes what is shown |
| Interlock | button | changes what is shown |
| Device | button | changes what is shown |
| Plant | button | changes what is shown |
| Status | button | changes what is shown |
| Detail | button | changes what is shown |
| Stopped for | button | changes what is shown |
| TRIP-0007IL-01 Lead high-highAT-401Koyo 1Samplin | link | goes to `/trips/TRIP-0007` |
| TRIP-0006IL-01 Lead high-highAT-401Koyo 1ClosedB | link | goes to `/trips/TRIP-0006` |
| TRIP-0005IL-02 Turbidity highAT-303Koyo 1ClosedM | link | goes to `/trips/TRIP-0005` |
| TRIP-0004IL-03 UV intensity lowUV-301Koyo 1Close | link | goes to `/trips/TRIP-0004` |
| TRIP-0003IL-01 Lead high-highAT-401Koyo 1ClosedB | link | goes to `/trips/TRIP-0003` |
| TRIP-0002IL-03 UV intensity lowUV-301Koyo 1Close | link | goes to `/trips/TRIP-0002` |
| TRIP-0001IL-02 Turbidity highAT-303Koyo 1ClosedM | link | goes to `/trips/TRIP-0001` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

## An interlock trip

### Frappe Factory: Trip, sampling

`/trips/TRIP-0007`, board `Trip`

| Control | Kind | What it does |
| --- | --- | --- |
| Interlock trips | link | goes to `/trips/view` |
| TRIP-0007 | button | is the one shown |
| Report | button | says “The report of TRIP-0007 opens in the app, not in this preview” |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| AT-401, Lead analyser | link | goes to `/devices/koyo-1-AT-401` |
| IL-01 Lead high-high | link | goes to `/interlocks/IL-01` |
| T5 quarantine | button | changes what is shown |
| Linked records | button | changes what is shown |
| QH-0031 | link | goes to `/holds/QH-0031` |
| STOP-1042 | link | goes to `/downtime/STOP-1042` |
| RUN-0412 | link | goes to `/production/RUN-0412` |
| Recovery | tab | is the one shown |
| Reading | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Sample 2 result, µg/L | field | can be filled in |
| Taken at | select | opens its options: 00:00; 00:15; 00:30; 00:45 |
| Sample point | select | opens its options: SP-1, after UV; SP-2, T4; SP-3, filler |
| Method | select | opens its options: Portable ASV meter; ICP-MS lab |
| Attach certificate or photo | button | opens the file picker of the device |

## Quality holds: List, Kanban and Gantt

### Frappe Factory: Quality holds / Kanban, Koyo 1 selected

`/holds/view/kanban`, board `CoHoldsKanban`

| Control | Kind | What it does |
| --- | --- | --- |
| Quality holds | link | goes to `/holds/view` |
| Kanban | button | opens a menu |
| Kanban › List | menu item | goes to `/holds/view/list` |
| Kanban › Kanban | menu item | goes to `/holds/view/kanban` |
| Kanban › Gantt | menu item | goes to `/holds/view/gantt` |
| Kanban › Save this view | menu item | opens a window |
| Kanban › Save this view › Name | field | can be filled in |
| Hold product (one of 2) | button | opens a window |
| Hold product › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Hold product › Reason | field | can be filled in |
| Hold product › Run | select | opens its options: RUN-0412; RUN-0411; RUN-0410; RUN-0409 |
| Hold product › Quantity | field | can be filled in |
| Hold product › Made from | datetime-local | value  |
| Hold product › Made until | datetime-local | value  |
| Hold product › Inspector | select | opens its options: Grace O. |
| Hold product › Cancel | button | works, and closes |
| Production run | field | can be filled in |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Raised by | select | opens its options: Any raised by; Interlock trip; Alarm rule; Routine check; By hand |
| Status | select | opens its options: Any status; On hold; Waiting for approval; Ready to close; Closed |
| On hold, options (one of 4) | button | opens a menu |
| On hold, options › Hide column | menu item | works, and closes |
| QH-0031 | link | goes to `/holds/QH-0031` |
| RUN-0412 | link | goes to `/production/RUN-0412` |
| QH-0030 | link | goes to `/holds/QH-0030` |
| RUN-0395 | link | goes to `/production/RUN-0395` |
| QH-0029 | link | goes to `/holds/QH-0029` |
| RUN-0371 | link | goes to `/production/RUN-0371` |
| QH-0028 | link | goes to `/holds/QH-0028` |
| RUN-0315 | link | goes to `/production/RUN-0315` |
| QH-0025 | link | goes to `/holds/QH-0025` |
| RUN-0294 | link | goes to `/production/RUN-0294` |
| QH-0023 | link | goes to `/holds/QH-0023` |
| RUN-0245 | link | goes to `/production/RUN-0245` |
| QH-0021 | link | goes to `/holds/QH-0021` |
| RUN-0185 | link | goes to `/production/RUN-0185` |
| QH-0019 | link | goes to `/holds/QH-0019` |
| RUN-0126 | link | goes to `/production/RUN-0126` |

### Frappe Factory: Quality holds / List, Koyo 1 in the filter

`/holds`, board `HoldList`

| Control | Kind | What it does |
| --- | --- | --- |
| Quality holds | link | goes to `/holds/view` |
| List | button | opens a menu |
| List › List | menu item | goes to `/holds/view/list` |
| List › Kanban | menu item | goes to `/holds/view/kanban` |
| Hold product | button | opens a window |
| Hold product › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Hold product › Reason | field | can be filled in |
| Hold product › Run | select | opens its options: RUN-0412; RUN-0411; RUN-0410; RUN-0409 |
| Hold product › Quantity | field | can be filled in |
| Hold product › Made from | datetime-local | value  |
| Hold product › Made until | datetime-local | value  |
| Hold product › Inspector | select | opens its options: Grace O. |
| Hold product › Cancel | button | works, and closes |
| Production run | field | can be filled in |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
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
| Sort › Descending (one of 2) | button | changes what is shown |
| Sort › Remove sort (one of 2) | button | changes what is shown |
| Sort › Add sort | button | changes what is shown |
| Sort › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Production run | tick box | changes what is shown |
| Columns › Product | tick box | changes what is shown |
| Columns › Reason | tick box | changes what is shown |
| Columns › Raised by | tick box | changes what is shown |
| Columns › Plant | tick box | changes what is shown |
| Columns › Held | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Outcome | tick box | changes what is shown |
| Columns › Opened | tick box | changes what is shown |
| Columns › Closed | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “holds.csv: the rows shown. The file downloads in the app.” |
| no name (one of 9) | tick box | changes what is shown |
| Hold | button | changes what is shown |
| Production run | button | changes what is shown |
| Product | button | changes what is shown |
| Reason | button | changes what is shown |
| Plant | button | changes what is shown |
| Held | button | changes what is shown |
| Status | button | changes what is shown |
| Opened | button | changes what is shown |
| QH-0031RUN-0412Pure water, 50 cl sachetLead trip | link | goes to `/holds/QH-0031` |
| QH-0030RUN-0395Pure water, 50 cl sachetColiform  | link | goes to `/holds/QH-0030` |
| QH-0029RUN-0371Pure water, 50 cl sachetLead trip | link | goes to `/holds/QH-0029` |
| QH-0028RUN-0315Pure water, 50 cl sachetCustomer  | link | goes to `/holds/QH-0028` |
| QH-0025RUN-0294Pure water, 50 cl sachetTurbidity | link | goes to `/holds/QH-0025` |
| QH-0023RUN-0245Pure water, 50 cl sachetUV trip,  | link | goes to `/holds/QH-0023` |
| QH-0021RUN-0185Pure water, 50 cl sachetSeal leak | link | goes to `/holds/QH-0021` |
| QH-0019RUN-0126Pure water, 50 cl sachetDate code | link | goes to `/holds/QH-0019` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

## Rejects: every one belongs to a production run

### Frappe Factory: Rejects / List

`/rejects`, board `Rejects`

| Control | Kind | What it does |
| --- | --- | --- |
| Rejects | link | is the one shown |
| Log rejects | button | opens a window |
| Log rejects › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Log rejects › Cancel | button | works, and closes |
| Production run | field | can be filled in |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line; Refined oil; Bottled oil |
| Device | select | opens its options: Any device; B-1; BF-1; DO-1 |
| Reason | field | can be filled in |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Logged (one of 2) | button | opens a window |
| Logged › Sort by | select | opens its options: Reject |
| Columns | button | opens a window |
| Columns › Production run | tick box | changes what is shown |
| Columns › Product | tick box | changes what is shown |
| Columns › Plant | tick box | changes what is shown |
| Columns › Line | tick box | changes what is shown |
| Columns › Device | tick box | changes what is shown |
| Columns › Reason | tick box | changes what is shown |
| Columns › Quantity | tick box | changes what is shown |
| Columns › Logged by | tick box | changes what is shown |
| Columns › Logged | tick box | changes what is shown |
| Columns › Shift | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “rejects.csv: the rows shown. The file downloads in the app.” |
| no name (one of 21) | tick box | changes what is shown |
| Reject | button | changes what is shown |
| Production run | button | changes what is shown |
| Product | button | changes what is shown |
| Plant | button | changes what is shown |
| Device | button | changes what is shown |
| Reason | button | changes what is shown |
| Quantity | button | changes what is shown |
| Logged by | button | changes what is shown |
| REJ-00932RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00932` |
| REJ-00931RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00931` |
| REJ-00942RUN-0121Refined soybean oil, 1 LOil mil | link | goes to `/rejects/REJ-00942` |
| REJ-00939RUN-0233Parboiled long grain, 50 kgRice | link | goes to `/rejects/REJ-00939` |
| REJ-00935RUN-0790Bottled water, 75 clPlant BBF-1 | link | goes to `/rejects/REJ-00935` |
| REJ-00923RUN-0051Table eggs, tray of 30Poultry f | link | goes to `/rejects/REJ-00923` |
| REJ-00930RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00930` |
| REJ-00929RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00929` |
| REJ-00941RUN-0121Refined soybean oil, 1 LOil mil | link | goes to `/rejects/REJ-00941` |
| REJ-00938RUN-0233Parboiled long grain, 50 kgRice | link | goes to `/rejects/REJ-00938` |
| REJ-00936RUN-0118Refined soybean oil, bulkOil mi | link | goes to `/rejects/REJ-00936` |
| REJ-00934RUN-0790Bottled water, 75 clPlant BLB-1 | link | goes to `/rejects/REJ-00934` |
| REJ-00928RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00928` |
| REJ-00922RUN-0051Table eggs, tray of 30Poultry f | link | goes to `/rejects/REJ-00922` |
| REJ-00927RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00927` |
| REJ-00926RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00926` |
| REJ-00940RUN-0121Refined soybean oil, 1 LOil mil | link | goes to `/rejects/REJ-00940` |
| REJ-00937RUN-0233Parboiled long grain, 50 kgRice | link | goes to `/rejects/REJ-00937` |
| REJ-00933RUN-0790Bottled water, 75 clPlant BBF-1 | link | goes to `/rejects/REJ-00933` |
| REJ-00925RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00925` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Rejects / List, one run in the filter

`/rejects`, board `RejectsRun`

| Control | Kind | What it does |
| --- | --- | --- |
| Rejects | link | goes to `/rejects/view` |
| Log rejects | button | opens a window |
| Log rejects › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Log rejects › Cancel | button | works, and closes |
| Production run | field | can be filled in |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line; Refined oil; Bottled oil |
| Device | select | opens its options: Any device; B-1; BF-1; DO-1 |
| Reason | field | can be filled in |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Logged (one of 2) | button | opens a window |
| Logged › Sort by | select | opens its options: Reject |
| Columns | button | opens a window |
| Columns › Production run | tick box | changes what is shown |
| Columns › Product | tick box | changes what is shown |
| Columns › Plant | tick box | changes what is shown |
| Columns › Line | tick box | changes what is shown |
| Columns › Device | tick box | changes what is shown |
| Columns › Reason | tick box | changes what is shown |
| Columns › Quantity | tick box | changes what is shown |
| Columns › Logged by | tick box | changes what is shown |
| Columns › Logged | tick box | changes what is shown |
| Columns › Shift | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “rejects.csv: the rows shown. The file downloads in the app.” |
| no name (one of 10) | tick box | changes what is shown |
| Reject | button | changes what is shown |
| Production run | button | changes what is shown |
| Product | button | changes what is shown |
| Plant | button | changes what is shown |
| Device | button | changes what is shown |
| Reason | button | changes what is shown |
| Quantity | button | changes what is shown |
| Logged by | button | changes what is shown |
| REJ-00932RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00932` |
| REJ-00931RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00931` |
| REJ-00930RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00930` |
| REJ-00929RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00929` |
| REJ-00928RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00928` |
| REJ-00927RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00927` |
| REJ-00926RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00926` |
| REJ-00925RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00925` |
| REJ-00924RUN-0412Pure water, 50 cl sachetKoyo 1F | link | goes to `/rejects/REJ-00924` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: A reject: its run, device and shift

`/rejects/REJ-00931`, board `Reject`

| Control | Kind | What it does |
| --- | --- | --- |
| Rejects | link | goes to `/rejects/view` |
| REJ-00931 | button | is the one shown |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| RUN-0412 | link | goes to `/production/RUN-0412` |
| F8, Filler 8 | link | goes to `/devices/koyo-1-F8` |
| In ERPNext | button | changes what is shown |
| WO-0412 | link | goes to `/work-orders/WO-0412` |
| Other rejects of this run | tab | is the one shown |
| Activity | tab | changes what is shown |
| REJ-00932F10Over-fill67 sachetsKKemi E.17 min ag | row | goes to `/rejects/REJ-00932` |
| REJ-00930F7Under-fill49 sachetsKKemi E.50 min ag | row | goes to `/rejects/REJ-00930` |
| REJ-00929F6Film misprint61 sachetsSSani I.1 h ag | row | goes to `/rejects/REJ-00929` |
| REJ-00928F5Seal leak73 sachetsKKemi E.1 h ago | row | goes to `/rejects/REJ-00928` |
| REJ-00927F4Over-fill43 sachetsSSani I.2 h ago | row | goes to `/rejects/REJ-00927` |
| REJ-00926F3No date code55 sachetsKKemi E.2 h ago | row | goes to `/rejects/REJ-00926` |
| REJ-00925F2Under-fill67 sachetsSSani I.2 h ago | row | goes to `/rejects/REJ-00925` |
| REJ-00924F1Film misprint37 sachetsKKemi E.2 h ag | row | goes to `/rejects/REJ-00924` |

### Frappe Factory: Run, its rejects

`/production/RUN-0412`, board `RunRejects`

| Control | Kind | What it does |
| --- | --- | --- |
| Production runs | link | goes to `/production/view` |
| RUN-0412 | button | changes what is shown |
| End run | button | opens a window |
| End run › Good bags | field | can be filled in |
| End run › Cancel | button | works, and closes |
| End run › End run | button | says “Run ended. Its counts are posted to ERPNext” |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| TRIP-0007 | link | goes to `/trips/TRIP-0007` |
| In ERPNext | button | changes what is shown |
| WO-0412 | link | goes to `/work-orders/WO-0412` |
| JC-0412, on hold | link | goes to `/job-cards/JC-0412` |
| On shift | button | changes what is shown |
| Musa A. | link | goes to `/shift-assignments/HR-SHA-26-11-00456` |
| Kemi E. | link | goes to `/shift-assignments/HR-SHA-26-11-00455` |
| Sani I. | link | goes to `/shift-assignments/HR-SHA-26-11-00454` |
| Grace O. | link | goes to `/shift-assignments/HR-SHA-26-11-00453` |
| Ibrahim K. | link | goes to `/shift-assignments/HR-SHA-26-11-00452` |
| Overview | tab | changes what is shown |
| Fillers | tab | changes what is shown |
| Stops | tab | changes what is shown |
| Rejects | tab | changes what is shown |
| Holds | tab | changes what is shown |
| Materials | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Log rejects | button | opens a window |
| Log rejects › Production run | select | opens its options: RUN-0412; RUN-0411; RUN-0410; RUN-0409 |
| Log rejects › Device | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| Log rejects › Reason | select | opens its options: Seal leak; Under-fill; Over-fill; Film misprint; No date code; Other |
| Log rejects › Quantity | field | can be filled in |
| Log rejects › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| Log rejects › Cancel | button | works, and closes |
| REJ-00932F10Over-fill67 sachetsKKemi E.17 min ag | row | goes to `/rejects/REJ-00932` |
| REJ-00931F8No date code37 sachetsSSani I.33 min  | row | goes to `/rejects/REJ-00931` |
| REJ-00930F7Under-fill49 sachetsKKemi E.50 min ag | row | goes to `/rejects/REJ-00930` |
| REJ-00929F6Film misprint61 sachetsSSani I.1 h ag | row | goes to `/rejects/REJ-00929` |
| REJ-00928F5Seal leak73 sachetsKKemi E.1 h ago | row | goes to `/rejects/REJ-00928` |
| REJ-00927F4Over-fill43 sachetsSSani I.2 h ago | row | goes to `/rejects/REJ-00927` |
| REJ-00926F3No date code55 sachetsKKemi E.2 h ago | row | goes to `/rejects/REJ-00926` |
| REJ-00925F2Under-fill67 sachetsSSani I.2 h ago | row | goes to `/rejects/REJ-00925` |
| REJ-00924F1Film misprint37 sachetsKKemi E.2 h ag | row | goes to `/rejects/REJ-00924` |

### Frappe Factory: Run, its quality holds

`/production/RUN-0412`, board `RunHolds`

| Control | Kind | What it does |
| --- | --- | --- |
| Production runs | link | goes to `/production/view` |
| RUN-0412 | button | changes what is shown |
| End run | button | opens a window |
| End run › Good bags | field | can be filled in |
| End run › Cancel | button | works, and closes |
| End run › End run | button | says “Run ended. Its counts are posted to ERPNext” |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| TRIP-0007 | link | goes to `/trips/TRIP-0007` |
| In ERPNext | button | changes what is shown |
| WO-0412 | link | goes to `/work-orders/WO-0412` |
| JC-0412, on hold | link | goes to `/job-cards/JC-0412` |
| On shift | button | changes what is shown |
| Musa A. | link | goes to `/shift-assignments/HR-SHA-26-11-00456` |
| Kemi E. | link | goes to `/shift-assignments/HR-SHA-26-11-00455` |
| Sani I. | link | goes to `/shift-assignments/HR-SHA-26-11-00454` |
| Grace O. | link | goes to `/shift-assignments/HR-SHA-26-11-00453` |
| Ibrahim K. | link | goes to `/shift-assignments/HR-SHA-26-11-00452` |
| Overview | tab | changes what is shown |
| Fillers | tab | changes what is shown |
| Stops | tab | changes what is shown |
| Rejects | tab | changes what is shown |
| Holds | tab | changes what is shown |
| Materials | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Hold product | button | opens a window |
| Hold product › Reason | field | can be filled in |
| Hold product › Run | select | opens its options: RUN-0412; RUN-0411; RUN-0410; RUN-0409 |
| Hold product › Quantity | field | can be filled in |
| Hold product › Made from | datetime-local | value  |
| Hold product › Made until | datetime-local | value  |
| Hold product › Inspector | select | opens its options: Grace O. |
| Hold product › Cancel | button | works, and closes |
| QH-0031Lead trip, TRIP-0007256 bagsOn hold32 min | row | goes to `/holds/QH-0031` |

### Frappe Factory: Koyo 1 settings: reject reasons

`/plants/koyo-1/settings`, board `RejectReasons`

| Control | Kind | What it does |
| --- | --- | --- |
| Plant page | tab | changes what is shown |
| Units | tab | changes what is shown |
| Reading units | tab | changes what is shown |
| Positions | tab | changes what is shown |
| Checks and records | tab | changes what is shown |
| People | tab | changes what is shown |
| Shifts | tab | changes what is shown |
| Reject reasons | tab | is the one shown |
| Downtime reasons | tab | changes what is shown |
| Alarm definitions | tab | changes what is shown |
| Notifications | tab | changes what is shown |
| WhatsApp | tab | changes what is shown |
| Connector | tab | changes what is shown |
| Data retention | tab | changes what is shown |
| Add reason | button | opens a window |
| Close | button | works, and closes |
| Seal leak, options (one of 6) | button | opens a menu |
| Seal leak, options › Edit | menu item | opens a window |

## A quality hold

### Frappe Factory: Hold, deciding lots

`/holds/QH-0031`, board `QualityHold`

| Control | Kind | What it does |
| --- | --- | --- |
| Quality holds | link | goes to `/holds/view` |
| QH-0031 | button | is the one shown |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| RUN-0412 | link | goes to `/production/RUN-0412` |
| TRIP-0007 | link | goes to `/trips/TRIP-0007` |
| In ERPNext | button | changes what is shown |
| Lots | tab | is the one shown |
| Tests | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Decision for L1 | select | opens its options: Release; Release with deviation; Rework; Scrap |
| Decision for L2 | select | opens its options: Release with deviation; Rework; Scrap |
| Decision for L3 | select | opens its options: Release; Release with deviation; Rework; Scrap |

## Faults: reported on a device, repaired by a maintenance job

### Frappe Factory: Faults / List

`/faults`, board `Faults`

| Control | Kind | What it does |
| --- | --- | --- |
| Faults | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/faults/view/list` |
| List › Kanban | menu item | goes to `/faults/view/kanban` |
| Report a fault | button | opens a window |
| Report a fault › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Report a fault › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line; Refined oil; Bottled oil |
| Device | select | opens its options: Any device; EX-3; F3; F9 |
| Area | select | opens its options: Any area; Process; Packing; Power |
| Status | select | opens its options: Any status; Open; In repair; Fixed |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Field | select | opens its options: Fault |
| Filter › Field › Fault › Field | select | opens its options |
| Filter › Field › Fault › Condition | select | opens its options |
| Filter › Field › Fault › Value | field | can be filled in |
| Filter › Field › Fault › Remove filter | button | changes what is shown |
| Filter › Field › Fault › Add filter | button | changes what is shown |
| Filter › Field › Fault › Clear all | button | changes what is shown |
| Filter › Condition | select | opens its options: is |
| Filter › Condition › is › Field | select | opens its options |
| Filter › Condition › is › Condition | select | opens its options |
| Filter › Condition › is › Value | select | opens its options |
| Filter › Condition › is › Remove filter | button | changes what is shown |
| Filter › Condition › is › Add filter | button | changes what is shown |
| Filter › Condition › is › Clear all | button | changes what is shown |
| Filter › Value | select | opens its options: Open |
| Filter › Value › Open › Field | select | opens its options |
| Filter › Value › Open › Condition | select | opens its options |
| Filter › Value › Open › Value | select | opens its options |
| Filter › Value › Open › Remove filter | button | changes what is shown |
| Filter › Value › Open › Add filter | button | changes what is shown |
| Filter › Value › Open › Clear all | button | changes what is shown |
| Filter › Remove filter | button | changes what is shown |
| Filter › Add filter | button | changes what is shown |
| Filter › Clear all | button | changes what is shown |
| Clear filters | button | changes what is shown |
| Reported (one of 2) | button | opens a window |
| Reported › Sort by | select | opens its options: Fault; Device; Plant; Line |
| Reported › Descending | button | changes what is shown |
| Reported › Remove sort | button | changes what is shown |
| Reported › Add sort | button | changes what is shown |
| Reported › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Device | tick box | changes what is shown |
| Columns › Plant | tick box | changes what is shown |
| Columns › Line | tick box | changes what is shown |
| Columns › Area | tick box | changes what is shown |
| Columns › Device is | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Maintenance job | tick box | changes what is shown |
| Columns › Reported by | tick box | changes what is shown |
| Columns › Reported | tick box | changes what is shown |
| Columns › Fixed | tick box | changes what is shown |
| Columns › Shift | tick box | changes what is shown |
| Columns › ID | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “faults.csv: the rows shown. The file downloads in the app.” |
| no name (one of 4) | tick box | changes what is shown |
| Fault | button | changes what is shown |
| Device | button | changes what is shown |
| Plant | button | changes what is shown |
| Device is | button | changes what is shown |
| Status | button | changes what is shown |
| Maintenance job | button | changes what is shown |
| Reported by | button | changes what is shown |
| The cooling pad is dry on one sideH3-PADPoultry  | link | goes to `/faults/FLT-0027` |
| Tripped on overload, smells hotEX-3Oil millStopp | link | goes to `/faults/FLT-0026` |
| The jaw stays cold and the seals openF9Koyo 1Sto | link | goes to `/faults/FLT-0025` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: Faults / Kanban, Koyo 1 selected

`/faults/view/kanban`, board `FaultsKanban`

| Control | Kind | What it does |
| --- | --- | --- |
| Faults | link | goes to `/faults/view` |
| Kanban | button | opens a menu |
| Kanban › List | menu item | goes to `/faults/view/list` |
| Kanban › Kanban | menu item | goes to `/faults/view/kanban` |
| Kanban › Gantt | menu item | goes to `/faults/view/gantt` |
| Kanban › Save this view | menu item | opens a window |
| Kanban › Save this view › Name | field | can be filled in |
| Report a fault (one of 2) | button | opens a window |
| Report a fault › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Report a fault › Device | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| Report a fault › Is it still running? | select | opens its options: Still running; Stopped |
| Report a fault › What is wrong | field | can be filled in |
| Report a fault › Note | field | can be filled in |
| Report a fault › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| Report a fault › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Device | select | opens its options: Any device |
| Area | select | opens its options: Any area; Treatment; Bottling |
| Status | select | opens its options: Any status; Open; In repair; Fixed |
| Reported | button | opens a window |
| Reported › Sort by | select | opens its options: Fault |
| Open, options (one of 3) | button | opens a menu |
| Open, options › Hide column | menu item | works, and closes |
| The jaw stays cold and the seals open | link | goes to `/faults/FLT-0025` |
| MNT-0088 | link | goes to `/maintenance/MNT-0088` |
| Seals open, the jaw is not hot (one of 8) | link | goes to `/faults/FLT-0024` |
| MNT-0079 | link | goes to `/maintenance/MNT-0079` |
| MNT-0073 | link | goes to `/maintenance/MNT-0073` |
| MNT-0067 | link | goes to `/maintenance/MNT-0067` |
| MNT-0061 | link | goes to `/maintenance/MNT-0061` |
| MNT-0055 | link | goes to `/maintenance/MNT-0055` |
| MNT-0049 | link | goes to `/maintenance/MNT-0049` |
| MNT-0043 | link | goes to `/maintenance/MNT-0043` |
| MNT-0037 | link | goes to `/maintenance/MNT-0037` |

### Frappe Factory: A fault: its device, job and stop

`/faults/FLT-0025`, board `Fault`

| Control | Kind | What it does |
| --- | --- | --- |
| Faults | link | goes to `/faults/view` |
| FLT-0025 | button | is the one shown |
| Open job | link | goes to `/maintenance/MNT-0088` |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| F9, Filler 9 | link | goes to `/devices/koyo-1-F9` |
| Maintenance job | tab | is the one shown |
| Downtime | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Replace the jaw heater, test 40 sachetsMNT-0088I | row | goes to `/maintenance/MNT-0088` |

### Frappe Factory: A device: what links to it

`/devices/koyo-1-F9`, board `DeviceConnections`

| Control | Kind | What it does |
| --- | --- | --- |
| Devices | link | goes to `/devices/view` |
| F9 | button | is the one shown |
| Check readings | button | says “Asking OpsEdge K1” |
| Edit | button | opens a window |
| Edit › Asset | select | opens its options: Filler 9ACC-ASS-2025-00034, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Edit › Part of | select | opens its options: Nothing; BH-1; T1; P-101 |
| Edit › Icon | select | opens its options: AnalyserGeneral; BaggerGeneral; Belt conveyorGeneral; Borehole pumpWater and beverage |
| Edit › Edge device | select | opens its options: Nothing, it has no signal; F9Filler 9; F11Filler 11; LT-902Second diesel tank level; AC-1Air compressor |
| Edit › Show popup (one of 3) | button | opens its options: Filler 9ACC-ASS-2025-00034, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Edit › Cancel | button | works, and closes |
| Edit › Save | button | says “Device saved” |
| Asset in ERPNext | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| ACC-ASS-2025-00034 | button | says “ACC-ASS-2025-00034 opens in the app, not in this preview” |
| Readings | button | changes what is shown |
| Used | button | changes what is shown |
| Tags | tab | is the one shown |
| Connections | tab | changes what is shown |
| Icon and state | tab | changes what is shown |
| Layouts | tab | changes what is shown |
| Activity | tab | changes what is shown |
| Alarms | link | goes to `/alarms/view` |
| Interlock trips | link | goes to `/trips/view` |
| Faults | link | goes to `/faults/view` |
| New: Faults | button | opens a window |
| New: Faults › Device | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Faults › Is it still running? | select | opens its options: Still running; Stopped |
| New: Faults › What is wrong | field | can be filled in |
| New: Faults › Note | field | can be filled in |
| New: Faults › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Faults › Cancel | button | works, and closes |
| Downtime | link | goes to `/downtime/view` |
| New: Downtime | button | opens a window |
| New: Downtime › Device | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Downtime › Reason | select | opens its options: Film change or splice; Jaw jam; Power dip; Cleaning |
| New: Downtime › Stopped at | datetime-local | value  |
| New: Downtime › Started again at | datetime-local | value  |
| New: Downtime › Note | field | can be filled in |
| New: Downtime › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Downtime › Cancel | button | works, and closes |
| New: Downtime › Save | button | goes to `/downtime/STOP-1043` |
| Maintenance | link | goes to `/maintenance/view` |
| New: Maintenance | button | opens a window |
| New: Maintenance › Job | field | can be filled in |
| New: Maintenance › Device | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Maintenance › Kind | select | opens its options: Planned; Breakdown; Condition; Preventive |
| New: Maintenance › Assigned to | select | opens its options: Ibrahim K.; Dele O. |
| New: Maintenance › Start | select | opens a window |
| New: Maintenance › Start › Sunday, 1 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Monday, 2 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Tuesday, 3 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Wednesday, 4 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Thursday, 5 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Friday, 6 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Saturday, 7 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Sunday, 8 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Monday, 9 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Tuesday, 10 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Wednesday, 11 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Thursday, 12 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Friday, 13 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Saturday, 14 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Sunday, 15 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Monday, 16 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Tuesday, 17 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Wednesday, 18 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Thursday, 19 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Friday, 20 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Saturday, 21 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Sunday, 22 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Monday, 23 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Tuesday, 24 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Wednesday, 25 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Thursday, 26 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Friday, 27 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Saturday, 28 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Sunday, 29 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Monday, 30 November 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Tuesday, 1 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Wednesday, 2 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Thursday, 3 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Friday, 4 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Saturday, 5 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Sunday, 6 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Monday, 7 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Tuesday, 8 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Wednesday, 9 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Thursday, 10 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Friday, 11 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › Saturday, 12 December 2026 | gridcell | works, and closes |
| New: Maintenance › Start › cycle-calendar-view | button | opens its options |
| New: Maintenance › Start › cycle-calendar-view › Jan | button | works, and closes |
| New: Maintenance › Start › cycle-calendar-view › Feb | button | works, and closes |
| New: Maintenance › Start › cycle-calendar-view › Mar | button | works, and closes |
| New: Maintenance › Start › cycle-calendar-view › Apr | button | works, and closes |
| New: Maintenance › Start › previous | button | changes what is shown |
| New: Maintenance › Start › Today | button | works, and closes |
| New: Maintenance › Start › next | button | changes what is shown |
| New: Maintenance › Due | select | opens a window |
| New: Maintenance › Due › Sunday, 1 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Monday, 2 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Tuesday, 3 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Wednesday, 4 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Thursday, 5 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Friday, 6 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Saturday, 7 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Sunday, 8 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Monday, 9 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Tuesday, 10 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Wednesday, 11 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Thursday, 12 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Friday, 13 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Saturday, 14 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Sunday, 15 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Monday, 16 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Tuesday, 17 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Wednesday, 18 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Thursday, 19 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Friday, 20 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Saturday, 21 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Sunday, 22 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Monday, 23 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Tuesday, 24 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Wednesday, 25 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Thursday, 26 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Friday, 27 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Saturday, 28 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Sunday, 29 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Monday, 30 November 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Tuesday, 1 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Wednesday, 2 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Thursday, 3 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Friday, 4 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Saturday, 5 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Sunday, 6 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Monday, 7 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Tuesday, 8 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Wednesday, 9 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Thursday, 10 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Friday, 11 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › Saturday, 12 December 2026 | gridcell | works, and closes |
| New: Maintenance › Due › cycle-calendar-view | button | opens its options |
| New: Maintenance › Due › cycle-calendar-view › Jan | button | works, and closes |
| New: Maintenance › Due › cycle-calendar-view › Feb | button | works, and closes |
| New: Maintenance › Due › cycle-calendar-view › Mar | button | works, and closes |
| New: Maintenance › Due › cycle-calendar-view › Apr | button | works, and closes |
| New: Maintenance › Due › previous | button | changes what is shown |
| New: Maintenance › Due › Today | button | works, and closes |
| New: Maintenance › Due › next | button | changes what is shown |
| New: Maintenance › Notes | field | can be filled in |
| New: Maintenance › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Maintenance › Cancel | button | works, and closes |
| Rejects | link | goes to `/rejects/view` |
| New: Rejects | button | opens a window |
| New: Rejects › Production run | select | opens its options: RUN-0412; RUN-0411; RUN-0410; RUN-0409 |
| New: Rejects › Device | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Rejects › Reason | select | opens its options: Seal leak; Under-fill; Over-fill; Film misprint; No date code; Other |
| New: Rejects › Quantity | field | can be filled in |
| New: Rejects › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New: Rejects › Cancel | button | works, and closes |

## Downtime: List and Gantt

### Frappe Factory: Downtime / Gantt

`/downtime/view/gantt`, board `CoDowntimeGantt`

| Control | Kind | What it does |
| --- | --- | --- |
| Downtime | link | goes to `/downtime/view` |
| Gantt | button | opens a menu |
| Gantt › List | menu item | goes to `/downtime/view/list` |
| Gantt › Gantt | menu item | works, and closes |
| Gantt › Save this view | menu item | opens a window |
| Gantt › Save this view › Name | field | can be filled in |
| Log downtime | button | opens a window |
| Log downtime › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Log downtime › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line; Refined oil; Bottled oil |
| Device | select | opens its options: Any device; BF-1; EG-1; EX-3 |
| Status | select | opens its options: Any status; Stopped; Needs a reason; Over |
| Type | select | opens its options: Any type; Unplanned; Planned |
| Started | button | opens a window |
| Started › Sort by | select | opens its options: Device |
| Today | button | scrolls to now, which was on screen |
| Scale | select | changes the scale of the time line |

### Frappe Factory: Downtime / List, Koyo 1 in the filter

`/downtime`, board `Downtime`

| Control | Kind | What it does |
| --- | --- | --- |
| Downtime | link | goes to `/downtime/view` |
| List | button | opens a menu |
| List › List | menu item | goes to `/downtime/view/list` |
| List › Gantt | menu item | goes to `/downtime/view/gantt` |
| Log downtime | button | opens a window |
| Log downtime › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Log downtime › Device | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| Log downtime › Reason | select | opens its options: Film change or splice; Jaw jam; Power dip; Cleaning |
| Log downtime › Stopped at | datetime-local | value  |
| Log downtime › Started again at | datetime-local | value  |
| Log downtime › Note | field | can be filled in |
| Log downtime › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| Log downtime › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Device | select | opens its options: Any device; BF-1 |
| Status | select | opens its options: Any status; Stopped; Needs a reason; Over |
| Type | select | opens its options: Any type; Unplanned; Planned |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Started (one of 2) | button | opens a window |
| Started › Sort by | select | opens its options: Device |
| Columns | button | opens a window |
| Columns › Plant | tick box | changes what is shown |
| Columns › Production run | tick box | changes what is shown |
| Columns › Reason | tick box | changes what is shown |
| Columns › Type | tick box | changes what is shown |
| Columns › Lost | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Fault | tick box | changes what is shown |
| Columns › Logged by | tick box | changes what is shown |
| Columns › Started | tick box | changes what is shown |
| Columns › Ended | tick box | changes what is shown |
| Columns › Shift | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “downtime.csv: the rows shown. The file downloads in the app.” |
| no name (one of 21) | tick box | changes what is shown |
| Device | button | changes what is shown |
| Plant | button | changes what is shown |
| Production run | button | changes what is shown |
| Reason | button | changes what is shown |
| Type | button | changes what is shown |
| Lost | button | changes what is shown |
| Status | button | changes what is shown |
| Logged by | button | changes what is shown |
| All fillersKoyo 1RUN-0412Quality hold, interlock | link | goes to `/downtime/STOP-1042` |
| All fillersKoyo 1RUN-0412Not givenUnplanned3 min | link | goes to `/downtime/STOP-1040` |
| F4Koyo 1RUN-0412Film change or spliceUnplanned6  | link | goes to `/downtime/STOP-1039` |
| F2Koyo 1RUN-0412Jaw jamUnplanned4 minOverSSani I | link | goes to `/downtime/STOP-1036` |
| F9Koyo 1NoneMaintenance, jaw heaterPlanned3 h 14 | link | goes to `/downtime/STOP-1034` |
| F7Koyo 1NoneNot givenUnplanned2 minNeeds a reaso | link | goes to `/downtime/STOP-1033` |
| F9Koyo 1RUN-0411Seal temperature lowUnplanned14  | link | goes to `/downtime/STOP-1031` |
| F3Koyo 1RUN-0411Not givenUnplanned5 minNeeds a r | link | goes to `/downtime/STOP-1030` |
| F2Koyo 1RUN-0410Jaw jamUnplanned5 minOverSSani I | link | goes to `/downtime/STOP-1024` |
| F9Koyo 1RUN-0409Seal temperature lowUnplanned21  | link | goes to `/downtime/STOP-1028` |
| F4Koyo 1RUN-0408Film change or spliceUnplanned8  | link | goes to `/downtime/STOP-1029` |
| F9Koyo 1RUN-0407Seal temperature lowUnplanned9 m | link | goes to `/downtime/STOP-1020` |
| F4Koyo 1NoneFilm change or spliceUnplanned22 min | link | goes to `/downtime/STOP-1021` |
| F4Koyo 1NoneFilm change or spliceUnplanned17 min | link | goes to `/downtime/STOP-1022` |
| F2Koyo 1RUN-0406Jaw jamUnplanned19 minOverSSani  | link | goes to `/downtime/STOP-1016` |
| F4Koyo 1RUN-0402Film change or spliceUnplanned10 | link | goes to `/downtime/STOP-1013` |
| F4Koyo 1RUN-0402Film change or spliceUnplanned5  | link | goes to `/downtime/STOP-1014` |
| F9Koyo 1NoneSeal temperature lowUnplanned23 minO | link | goes to `/downtime/STOP-1012` |
| F4Koyo 1NoneFilm change or spliceUnplanned19 min | link | goes to `/downtime/STOP-1006` |
| F9Koyo 1RUN-0395Seal temperature lowUnplanned11  | link | goes to `/downtime/STOP-1004` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Machine stop, needs a reason

`/downtime/STOP-1040`, board `StopReason`

| Control | Kind | What it does |
| --- | --- | --- |
| Downtime | link | goes to `/downtime/view` |
| STOP-1040 | button | is the one shown |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| RUN-0412 | link | goes to `/production/RUN-0412` |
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

### Frappe Factory: Maintenance / List

`/maintenance`, board `CoMaint`

| Control | Kind | What it does |
| --- | --- | --- |
| Maintenance | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/maintenance/view/list` |
| List › Kanban | menu item | goes to `/maintenance/view/kanban` |
| New job | button | opens a window |
| New job › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| New job › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line; Refined oil; Bottled oil |
| Device | select | opens its options: Any device; AT-401; BF-1; CF-102 |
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
| Filter › Condition | select | opens its options: is |
| Filter › Condition › is › Field | select | opens its options |
| Filter › Condition › is › Condition | select | opens its options |
| Filter › Condition › is › Value | select | opens its options |
| Filter › Condition › is › Remove filter | button | changes what is shown |
| Filter › Condition › is › Add filter | button | changes what is shown |
| Filter › Condition › is › Clear all | button | changes what is shown |
| Filter › Value | select | opens its options: Open |
| Filter › Value › Open › Field | select | opens its options |
| Filter › Value › Open › Condition | select | opens its options |
| Filter › Value › Open › Value | select | opens its options |
| Filter › Value › Open › Remove filter | button | changes what is shown |
| Filter › Value › Open › Add filter | button | changes what is shown |
| Filter › Value › Open › Clear all | button | changes what is shown |
| Filter › Remove filter | button | changes what is shown |
| Filter › Add filter | button | changes what is shown |
| Filter › Clear all | button | changes what is shown |
| Clear filters | button | changes what is shown |
| Due (one of 2) | button | opens a window |
| Due › Sort by | select | opens its options: Job; Device; Plant; Line |
| Due › Ascending | button | changes what is shown |
| Due › Remove sort | button | changes what is shown |
| Due › Add sort | button | changes what is shown |
| Due › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Device | tick box | changes what is shown |
| Columns › Plant | tick box | changes what is shown |
| Columns › Line | tick box | changes what is shown |
| Columns › Kind | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › Assigned to | tick box | changes what is shown |
| Columns › Planned start | tick box | changes what is shown |
| Columns › Due | tick box | changes what is shown |
| Columns › Fault | tick box | changes what is shown |
| Columns › ID | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “maintenance.csv: the rows shown. The file downloads in the app.” |
| no name (one of 11) | tick box | changes what is shown |
| Job | button | changes what is shown |
| Device | button | changes what is shown |
| Plant | button | changes what is shown |
| Kind | button | changes what is shown |
| Status | button | changes what is shown |
| Assigned to | button | changes what is shown |
| Clean the membranes in placeRO-1Plant BPreventiv | link | goes to `/maintenance/MNT-0080` |
| Inspect motor and screw after the overloadEX-3Oi | link | goes to `/maintenance/MNT-0087` |
| Check the cooling pad pump and floatH3-PADPoultr | link | goes to `/maintenance/MNT-0089` |
| Replace the jaw heater, test 40 sachetsF9Koyo 1P | link | goes to `/maintenance/MNT-0088` |
| Backwash the carbon filterCF-102Koyo 1ConditionO | link | goes to `/maintenance/MNT-0090` |
| Refill antiscalant from MR-0193DS-1Koyo 1Planned | link | goes to `/maintenance/MNT-0091` |
| Bearing check, every 500 hW-2Rice millPreventive | link | goes to `/maintenance/MNT-0085` |
| Grease the elevator bearingsE-1Rice millPreventi | link | goes to `/maintenance/MNT-0092` |
| Service the generator, every 250 hGEN-1Koyo 1Pre | link | goes to `/maintenance/MNT-0093` |
| Calibrate the lead analyserAT-401Koyo 1Preventiv | link | goes to `/maintenance/MNT-0094` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: Maintenance / Kanban, Koyo 1 selected

`/maintenance/view/kanban`, board `CoMaintKanban`

| Control | Kind | What it does |
| --- | --- | --- |
| Maintenance | link | goes to `/maintenance/view` |
| Kanban | button | opens a menu |
| Kanban › List | menu item | goes to `/maintenance/view/list` |
| Kanban › Kanban | menu item | goes to `/maintenance/view/kanban` |
| Kanban › Gantt | menu item | goes to `/maintenance/view/gantt` |
| Kanban › Save this view | menu item | opens a window |
| Kanban › Save this view › Name | field | can be filled in |
| New job (one of 2) | button | opens a window |
| New job › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| New job › Job | field | can be filled in |
| New job › Device | select | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New job › Kind | select | opens its options: Planned; Breakdown; Condition; Preventive |
| New job › Assigned to | select | opens its options: Ibrahim K.; Dele O. |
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
| New job › Show popup | button | opens its options: BH-1, Borehole pump; T1, Raw water tank; P-101, Raw water pump; MMF-101, Media filter |
| New job › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Device | select | opens its options: Any device; BF-1; RO-1 |
| Kind | select | opens its options: Any kind; Breakdown; Condition; Planned; Preventive |
| Status | select | opens its options: Any status; Open; In progress; Waiting for parts; Overdue; Done |
| Due | button | opens a window |
| Due › Sort by | select | opens its options: Job |
| Open, options (one of 5) | button | opens a menu |
| Open, options › Hide column | menu item | works, and closes |
| Backwash the carbon filter | link | goes to `/maintenance/MNT-0090` |
| CF-102 | link | goes to `/devices/koyo-1-CF-102` |
| Move Backwash the carbon filter | button | opens a menu |
| Move Backwash the carbon filter › In progress | menu item | says “Backwash the carbon filter is now In progress” |
| Move Backwash the carbon filter › Waiting for parts | menu item | says “Backwash the carbon filter is now Waiting for parts” |
| Move Backwash the carbon filter › Done | menu item | says “Backwash the carbon filter is now Done” |
| Service the generator, every 250 h | link | goes to `/maintenance/MNT-0093` |
| GEN-1 | link | goes to `/devices/koyo-1-GEN-1` |
| Move Service the generator, every 250 h | button | opens a menu |
| Move Service the generator, every 250 h › In progress | menu item | says “Service the generator, every 250 h is now In progress” |
| Move Service the generator, every 250 h › Waiting for parts | menu item | says “Service the generator, every 250 h is now Waiting for parts” |
| Move Service the generator, every 250 h › Done | menu item | says “Service the generator, every 250 h is now Done” |
| Calibrate the lead analyser | link | goes to `/maintenance/MNT-0094` |
| AT-401 | link | goes to `/devices/koyo-1-AT-401` |
| Move Calibrate the lead analyser | button | opens a menu |
| Move Calibrate the lead analyser › In progress | menu item | says “Calibrate the lead analyser is now In progress” |
| Move Calibrate the lead analyser › Waiting for parts | menu item | says “Calibrate the lead analyser is now Waiting for parts” |
| Move Calibrate the lead analyser › Done | menu item | says “Calibrate the lead analyser is now Done” |
| Replace the jaw heater, test 40 sachets | link | goes to `/maintenance/MNT-0088` |
| F9 | link | goes to `/devices/koyo-1-F9` |
| Move Replace the jaw heater, test 40 sachets | button | opens a menu |
| Move Replace the jaw heater, test 40 sachets › Open | menu item | says “Replace the jaw heater, test 40 sachets is now Open” |
| Move Replace the jaw heater, test 40 sachets › Waiting for parts | menu item | says “Replace the jaw heater, test 40 sachets is now Waiting for parts” |
| Move Replace the jaw heater, test 40 sachets › Done | menu item | says “Replace the jaw heater, test 40 sachets is now Done” |
| Refill antiscalant from MR-0193 | link | goes to `/maintenance/MNT-0091` |
| DS-1 | link | goes to `/devices/koyo-1-DS-1` |
| Move Refill antiscalant from MR-0193 | button | opens a menu |
| Move Refill antiscalant from MR-0193 › Open | menu item | says “Refill antiscalant from MR-0193 is now Open” |
| Move Refill antiscalant from MR-0193 › In progress | menu item | says “Refill antiscalant from MR-0193 is now In progress” |
| Move Refill antiscalant from MR-0193 › Done | menu item | says “Refill antiscalant from MR-0193 is now Done” |
| Backwash the media filter (one of 8) | link | goes to `/maintenance/MNT-0036` |
| MMF-101 (one of 8) | link | goes to `/devices/koyo-1-MMF-101` |
| Move Backwash the media filter (one of 8) | button | opens a menu |
| Move Backwash the media filter › Open | menu item | says “Backwash the media filter is now Open” |
| Move Backwash the media filter › In progress | menu item | says “Backwash the media filter is now In progress” |
| Move Backwash the media filter › Waiting for parts | menu item | says “Backwash the media filter is now Waiting for parts” |
| Replace the jaw heater (one of 8) | link | goes to `/maintenance/MNT-0037` |
| F3 (one of 8) | link | goes to `/devices/koyo-1-F3` |
| Move Replace the jaw heater (one of 8) | button | opens a menu |
| Move Replace the jaw heater › Open | menu item | says “Replace the jaw heater is now Open” |
| Move Replace the jaw heater › In progress | menu item | says “Replace the jaw heater is now In progress” |
| Move Replace the jaw heater › Waiting for parts | menu item | says “Replace the jaw heater is now Waiting for parts” |

### Frappe Factory: Maintenance / Gantt

`/maintenance/view/gantt`, board `CoMaintGantt`

| Control | Kind | What it does |
| --- | --- | --- |
| Maintenance | link | goes to `/maintenance/view` |
| Gantt | button | opens a menu |
| Gantt › List | menu item | goes to `/maintenance/view/list` |
| Gantt › Kanban | menu item | goes to `/maintenance/view/kanban` |
| Gantt › Gantt | menu item | works, and closes |
| Gantt › Save this view | menu item | opens a window |
| Gantt › Save this view › Name | field | can be filled in |
| New job | button | opens a window |
| New job › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| New job › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line; Refined oil; Bottled oil |
| Device | select | opens its options: Any device; AT-401; BF-1; CF-102 |
| Kind | select | opens its options: Any kind; Breakdown; Condition; Planned; Preventive |
| Status | select | opens its options: Any status; Open; In progress; Waiting for parts; Overdue; Done |
| Clear filters | button | changes what is shown |
| Due | button | opens a window |
| Due › Sort by | select | opens its options: Job |
| Today | button | scrolls to now, which was on screen |
| Scale | select | changes the scale of the time line |

## Shifts, as in Frappe HRMS

### Frappe Factory: Shift assignments / List, read from HRMS

`/shift-assignments`, board `Shifts`

| Control | Kind | What it does |
| --- | --- | --- |
| Shift assignments | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/shift-assignments/view/list` |
| List › Gantt | menu item | goes to `/shift-assignments/view/gantt` |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Shift type | select | opens its options: Any shift type; Morning; Afternoon; Night |
| Employee | field | can be filled in |
| Status | select | opens its options: Any status; Active; Inactive |
| Refresh | button | changes what is shown |
| Filter | button | opens a window |
| Filter › Field | select | opens its options: Employee |
| Filter › Field › Employee › Field | select | opens its options |
| Filter › Field › Employee › Condition | select | opens its options |
| Filter › Field › Employee › Value | field | can be filled in |
| Filter › Field › Employee › Remove filter | button | changes what is shown |
| Filter › Field › Employee › Add filter | button | changes what is shown |
| Filter › Field › Employee › Clear all | button | changes what is shown |
| Filter › Condition | select | opens its options: is on or after |
| Filter › Condition › is on or after › Field | select | opens its options |
| Filter › Condition › is on or after › Condition | select | opens its options |
| Filter › Condition › is on or after › Value | field | can be filled in |
| Filter › Condition › is on or after › Remove filter | button | changes what is shown |
| Filter › Condition › is on or after › Add filter | button | changes what is shown |
| Filter › Condition › is on or after › Clear all | button | changes what is shown |
| Filter › Value | field | can be filled in |
| Filter › Remove filter | button | changes what is shown |
| Filter › Add filter | button | changes what is shown |
| Filter › Clear all | button | changes what is shown |
| Clear filters | button | changes what is shown |
| Sort | button | opens a window |
| Sort › Sort by (one of 2) | select | opens its options: Employee |
| Sort › Sort by › Employee › Sort by (one of 2) | select | opens its options |
| Sort › Sort by › Employee › Ascending (one of 2) | button | changes what is shown |
| Sort › Sort by › Employee › Remove sort (one of 2) | button | changes what is shown |
| Sort › Sort by › Employee › Add sort | button | changes what is shown |
| Sort › Sort by › Employee › Clear sort | button | changes what is shown |
| Sort › Ascending (one of 2) | button | changes what is shown |
| Sort › Remove sort (one of 2) | button | changes what is shown |
| Sort › Add sort | button | changes what is shown |
| Sort › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Plant | tick box | changes what is shown |
| Columns › Position | tick box | changes what is shown |
| Columns › Shift type | tick box | changes what is shown |
| Columns › Start date | tick box | changes what is shown |
| Columns › End date | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › ID | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “shifts.csv: the rows shown. The file downloads in the app.” |
| no name (one of 21) | tick box | changes what is shown |
| Employee | button | changes what is shown |
| Plant | button | changes what is shown |
| Position | button | changes what is shown |
| Shift type | button | changes what is shown |
| Start date | button | changes what is shown |
| End date | button | changes what is shown |
| Status | button | changes what is shown |
| BBola N.Koyo 1Shift supervisorAfternoon6 days ag | link | goes to `/shift-assignments/HR-SHA-26-11-00451` |
| YYusuf B.Koyo 1Filling operatorAfternoon6 days a | link | goes to `/shift-assignments/HR-SHA-26-11-00450` |
| FFunmi T.Koyo 1Quality engineerAfternoon6 days a | link | goes to `/shift-assignments/HR-SHA-26-11-00449` |
| DDele O.Koyo 1Electrical engineerAfternoon6 days | link | goes to `/shift-assignments/HR-SHA-26-11-00448` |
| SSeun F.Oil millShift supervisorAfternoon6 days  | link | goes to `/shift-assignments/HR-SHA-26-11-00381` |
| FFemi A.Oil millPlant engineerAfternoon6 days ag | link | goes to `/shift-assignments/HR-SHA-26-11-00380` |
| DDanladi M.Oil millBottling operatorAfternoon6 d | link | goes to `/shift-assignments/HR-SHA-26-11-00379` |
| EEfe M.Plant BShift supervisorAfternoon6 days ag | link | goes to `/shift-assignments/HR-SHA-26-11-00326` |
| JJoy K.Plant BFiller operatorAfternoon6 days ago | link | goes to `/shift-assignments/HR-SHA-26-11-00325` |
| LLanre S.Plant DShift supervisorAfternoon6 days  | link | goes to `/shift-assignments/HR-SHA-26-11-00282` |
| MMary T.Plant DFilling operatorAfternoon6 days a | link | goes to `/shift-assignments/HR-SHA-26-11-00281` |
| RRuth K.Poultry farmFarm supervisorAfternoon6 da | link | goes to `/shift-assignments/HR-SHA-26-11-00236` |
| MMusa D.Poultry farmHouse attendantAfternoon6 da | link | goes to `/shift-assignments/HR-SHA-26-11-00235` |
| GGarba Y.Rice millShift supervisorAfternoon6 day | link | goes to `/shift-assignments/FSA-0036` |
| HHadiza W.Rice millMill operatorAfternoon6 days  | link | goes to `/shift-assignments/FSA-0035` |
| MMusa A.Koyo 1Shift supervisorMorning6 days agot | link | goes to `/shift-assignments/HR-SHA-26-11-00456` |
| KKemi E.Koyo 1Filling operatorMorning6 days agot | link | goes to `/shift-assignments/HR-SHA-26-11-00455` |
| SSani I.Koyo 1Filling operatorMorning6 days agot | link | goes to `/shift-assignments/HR-SHA-26-11-00454` |
| GGrace O.Koyo 1Quality engineerMorning6 days ago | link | goes to `/shift-assignments/HR-SHA-26-11-00453` |
| IIbrahim K.Koyo 1Plant engineerMorning6 days ago | link | goes to `/shift-assignments/HR-SHA-26-11-00452` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Shift assignments / Gantt, Koyo 1 in the filter

`/shift-assignments/view/gantt`, board `ShiftsGantt`

| Control | Kind | What it does |
| --- | --- | --- |
| Shift assignments | link | goes to `/shift-assignments/view` |
| Gantt | button | opens a menu |
| Gantt › List | menu item | goes to `/shift-assignments/view/list` |
| Gantt › Gantt | menu item | goes to `/shift-assignments/view/gantt` |
| Gantt › Save this view | menu item | opens a window |
| Gantt › Save this view › Name | field | can be filled in |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Shift type | select | opens its options: Any shift type; Morning; Afternoon; Night |
| Employee | field | can be filled in |
| Status | select | opens its options: Any status; Active; Inactive |
| Start date | button | opens a window |
| Start date › Sort by | select | opens its options: Employee |
| Today | button | scrolls to now, which was on screen |
| Scale | select | changes the scale of the time line |

### Frappe Factory: A shift assignment, with the runs of that shift

`/shift-assignments/HR-SHA-26-11-00456`, board `ShiftAssignment`

| Control | Kind | What it does |
| --- | --- | --- |
| Shift assignments | link | goes to `/shift-assignments/view` |
| HR-SHA-26-11-00456 | button | is the one shown |
| Open in HRMS | button | says “HR-SHA-26-11-00456 opens in the app, not in this preview” |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Production runs | tab | is the one shown |
| Activity | tab | changes what is shown |
| RUN-0412Pure water, 50 cl sachet1,743 bagsStoppe | row | goes to `/production/RUN-0412` |
| RUN-0409Pure water, 50 cl sachet5,746 bagsComple | row | goes to `/production/RUN-0409` |
| RUN-0395Pure water, 50 cl sachet5,328 bagsComple | row | goes to `/production/RUN-0395` |
| RUN-0392Pure water, 50 cl sachet5,544 bagsComple | row | goes to `/production/RUN-0392` |

### Frappe Factory: Shift types, read from HRMS

`/settings`, board `ShiftTypes`

| Control | Kind | What it does |
| --- | --- | --- |
| General | tab | changes what is shown |
| Shift types | tab | is the one shown |
| Users | tab | changes what is shown |
| Roles and levels | tab | changes what is shown |
| Process templates | tab | changes what is shown |
| Hold templates | tab | changes what is shown |
| ERPNext | tab | changes what is shown |
| API and webhooks | tab | changes what is shown |
| WhatsApp | tab | changes what is shown |
| ThingsBoard | tab | changes what is shown |
| Open in HRMS | button | says “Open in HRMS opens in the app, not in this preview” |
| Close | button | works, and closes |

### Frappe Factory: Koyo 1 settings: its shift location and shifts

`/plants/koyo-1/settings`, board `ShiftPlant`

| Control | Kind | What it does |
| --- | --- | --- |
| Plant page | tab | changes what is shown |
| Units | tab | changes what is shown |
| Reading units | tab | changes what is shown |
| Positions | tab | changes what is shown |
| Checks and records | tab | changes what is shown |
| People | tab | changes what is shown |
| Shifts | tab | is the one shown |
| Reject reasons | tab | changes what is shown |
| Downtime reasons | tab | changes what is shown |
| Alarm definitions | tab | changes what is shown |
| Notifications | tab | changes what is shown |
| WhatsApp | tab | changes what is shown |
| Connector | tab | changes what is shown |
| Data retention | tab | changes what is shown |
| Open in HRMS | button | says “Open in HRMS opens in the app, not in this preview” |
| Close | button | works, and closes |
| Shift location | select | opens its options: Koyo 1 |
| Shift location › Koyo 1 › Plant page | tab | changes what is shown |
| Shift location › Koyo 1 › Units | tab | changes what is shown |
| Shift location › Koyo 1 › Reading units | tab | changes what is shown |
| Shift location › Koyo 1 › Positions | tab | changes what is shown |
| Shift location › Koyo 1 › Checks and records | tab | changes what is shown |
| Shift location › Koyo 1 › People | tab | changes what is shown |
| Shift location › Koyo 1 › Shifts | tab | changes what is shown |
| Shift location › Koyo 1 › Reject reasons | tab | changes what is shown |
| Shift location › Koyo 1 › Downtime reasons | tab | changes what is shown |
| Shift location › Koyo 1 › Alarm definitions | tab | changes what is shown |
| Shift location › Koyo 1 › Notifications | tab | changes what is shown |
| Shift location › Koyo 1 › WhatsApp | tab | changes what is shown |
| Shift location › Koyo 1 › Connector | tab | changes what is shown |
| Shift location › Koyo 1 › Data retention | tab | changes what is shown |
| Shift location › Koyo 1 › Shift location | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Shift location › Koyo 1 › Morning, Works (one of 3) | switch | changes what is shown |
| Shift location › Koyo 1 › Open in HRMS | button | says “Open in HRMS opens in the app, not in this preview” |
| Shift location › Oil mill | option | opens a window |
| Shift location › Oil mill › Plant page | tab | changes what is shown |
| Shift location › Oil mill › Units | tab | changes what is shown |
| Shift location › Oil mill › Reading units | tab | changes what is shown |
| Shift location › Oil mill › Positions | tab | changes what is shown |
| Shift location › Oil mill › Checks and records | tab | changes what is shown |
| Shift location › Oil mill › People | tab | changes what is shown |
| Shift location › Oil mill › Shifts | tab | changes what is shown |
| Shift location › Oil mill › Reject reasons | tab | changes what is shown |
| Shift location › Oil mill › Downtime reasons | tab | changes what is shown |
| Shift location › Oil mill › Alarm definitions | tab | changes what is shown |
| Shift location › Oil mill › Notifications | tab | changes what is shown |
| Shift location › Oil mill › WhatsApp | tab | changes what is shown |
| Shift location › Oil mill › Connector | tab | changes what is shown |
| Shift location › Oil mill › Data retention | tab | changes what is shown |
| Shift location › Oil mill › Shift location | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Shift location › Oil mill › Morning, Works (one of 3) | switch | changes what is shown |
| Shift location › Oil mill › Open in HRMS | button | says “Open in HRMS opens in the app, not in this preview” |
| Shift location › Plant B | option | opens a window |
| Shift location › Plant B › Plant page | tab | changes what is shown |
| Shift location › Plant B › Units | tab | changes what is shown |
| Shift location › Plant B › Reading units | tab | changes what is shown |
| Shift location › Plant B › Positions | tab | changes what is shown |
| Shift location › Plant B › Checks and records | tab | changes what is shown |
| Shift location › Plant B › People | tab | changes what is shown |
| Shift location › Plant B › Shifts | tab | changes what is shown |
| Shift location › Plant B › Reject reasons | tab | changes what is shown |
| Shift location › Plant B › Downtime reasons | tab | changes what is shown |
| Shift location › Plant B › Alarm definitions | tab | changes what is shown |
| Shift location › Plant B › Notifications | tab | changes what is shown |
| Shift location › Plant B › WhatsApp | tab | changes what is shown |
| Shift location › Plant B › Connector | tab | changes what is shown |
| Shift location › Plant B › Data retention | tab | changes what is shown |
| Shift location › Plant B › Shift location | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Shift location › Plant B › Morning, Works (one of 3) | switch | changes what is shown |
| Shift location › Plant B › Open in HRMS | button | says “Open in HRMS opens in the app, not in this preview” |
| Shift location › Rice mill | option | opens a window |
| Shift location › Rice mill › Plant page | tab | changes what is shown |
| Shift location › Rice mill › Units | tab | changes what is shown |
| Shift location › Rice mill › Reading units | tab | changes what is shown |
| Shift location › Rice mill › Positions | tab | changes what is shown |
| Shift location › Rice mill › Checks and records | tab | changes what is shown |
| Shift location › Rice mill › People | tab | changes what is shown |
| Shift location › Rice mill › Shifts | tab | changes what is shown |
| Shift location › Rice mill › Reject reasons | tab | changes what is shown |
| Shift location › Rice mill › Downtime reasons | tab | changes what is shown |
| Shift location › Rice mill › Alarm definitions | tab | changes what is shown |
| Shift location › Rice mill › Notifications | tab | changes what is shown |
| Shift location › Rice mill › WhatsApp | tab | changes what is shown |
| Shift location › Rice mill › Connector | tab | changes what is shown |
| Shift location › Rice mill › Data retention | tab | changes what is shown |
| Shift location › Rice mill › Shift location | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Shift location › Rice mill › Morning, Works (one of 3) | switch | changes what is shown |
| Shift location › Rice mill › Open in HRMS | button | says “Open in HRMS opens in the app, not in this preview” |
| Shift location › Poultry farm | option | opens a window |
| Shift location › Poultry farm › Plant page | tab | changes what is shown |
| Shift location › Poultry farm › Units | tab | changes what is shown |
| Shift location › Poultry farm › Reading units | tab | changes what is shown |
| Shift location › Poultry farm › Positions | tab | changes what is shown |
| Shift location › Poultry farm › Checks and records | tab | changes what is shown |
| Shift location › Poultry farm › People | tab | changes what is shown |
| Shift location › Poultry farm › Shifts | tab | changes what is shown |
| Shift location › Poultry farm › Reject reasons | tab | changes what is shown |
| Shift location › Poultry farm › Downtime reasons | tab | changes what is shown |
| Shift location › Poultry farm › Alarm definitions | tab | changes what is shown |
| Shift location › Poultry farm › Notifications | tab | changes what is shown |
| Shift location › Poultry farm › WhatsApp | tab | changes what is shown |
| Shift location › Poultry farm › Connector | tab | changes what is shown |
| Shift location › Poultry farm › Data retention | tab | changes what is shown |
| Shift location › Poultry farm › Shift location | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Shift location › Poultry farm › Morning, Works (one of 3) | switch | changes what is shown |
| Shift location › Poultry farm › Open in HRMS | button | says “Open in HRMS opens in the app, not in this preview” |
| Shift location › Plant D | option | opens a window |
| Shift location › Plant D › Plant page | tab | changes what is shown |
| Shift location › Plant D › Units | tab | changes what is shown |
| Shift location › Plant D › Reading units | tab | changes what is shown |
| Shift location › Plant D › Positions | tab | changes what is shown |
| Shift location › Plant D › Checks and records | tab | changes what is shown |
| Shift location › Plant D › People | tab | changes what is shown |
| Shift location › Plant D › Shifts | tab | changes what is shown |
| Shift location › Plant D › Reject reasons | tab | changes what is shown |
| Shift location › Plant D › Downtime reasons | tab | changes what is shown |
| Shift location › Plant D › Alarm definitions | tab | changes what is shown |
| Shift location › Plant D › Notifications | tab | changes what is shown |
| Shift location › Plant D › WhatsApp | tab | changes what is shown |
| Shift location › Plant D › Connector | tab | changes what is shown |
| Shift location › Plant D › Data retention | tab | changes what is shown |
| Shift location › Plant D › Shift location | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Shift location › Plant D › Morning, Works (one of 3) | switch | changes what is shown |
| Shift location › Plant D › Open in HRMS | button | says “Open in HRMS opens in the app, not in this preview” |
| Morning, Works (one of 3) | switch | changes what is shown |

### Frappe Factory: Without HRMS: Shift assignments, with New shift assignment

`/shift-assignments`, board `AloneShifts`

| Control | Kind | What it does |
| --- | --- | --- |
| Shift assignments | link | is the one shown |
| List | button | opens a menu |
| List › List | menu item | goes to `/shift-assignments/view/list` |
| List › Gantt | menu item | goes to `/shift-assignments/view/gantt` |
| New shift assignment | button | opens a window |
| New shift assignment › Person | select | opens its options: Ladi M.; Danjuma K.; Sule M.; Aminu S. |
| New shift assignment › Shift type | select | opens its options: Morning; Afternoon; Night |
| New shift assignment › Start date | select | opens a window |
| New shift assignment › Start date › Sunday, 1 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Monday, 2 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Tuesday, 3 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Wednesday, 4 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Thursday, 5 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Friday, 6 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Saturday, 7 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Sunday, 8 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Monday, 9 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Tuesday, 10 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Wednesday, 11 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Thursday, 12 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Friday, 13 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Saturday, 14 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Sunday, 15 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Monday, 16 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Tuesday, 17 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Wednesday, 18 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Thursday, 19 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Friday, 20 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Saturday, 21 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Sunday, 22 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Monday, 23 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Tuesday, 24 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Wednesday, 25 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Thursday, 26 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Friday, 27 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Saturday, 28 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Sunday, 29 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Monday, 30 November 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Tuesday, 1 December 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Wednesday, 2 December 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Thursday, 3 December 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Friday, 4 December 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Saturday, 5 December 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Sunday, 6 December 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Monday, 7 December 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Tuesday, 8 December 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Wednesday, 9 December 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Thursday, 10 December 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Friday, 11 December 2026 | gridcell | works, and closes |
| New shift assignment › Start date › Saturday, 12 December 2026 | gridcell | works, and closes |
| New shift assignment › Start date › cycle-calendar-view | button | opens its options |
| New shift assignment › Start date › cycle-calendar-view › Jan | button | works, and closes |
| New shift assignment › Start date › cycle-calendar-view › Feb | button | works, and closes |
| New shift assignment › Start date › cycle-calendar-view › Mar | button | works, and closes |
| New shift assignment › Start date › cycle-calendar-view › Apr | button | works, and closes |
| New shift assignment › Start date › previous | button | changes what is shown |
| New shift assignment › Start date › Today | button | works, and closes |
| New shift assignment › Start date › next | button | changes what is shown |
| New shift assignment › End date | select | opens a window |
| New shift assignment › End date › Sunday, 29 November 2026 | gridcell | works, and closes |
| New shift assignment › End date › Monday, 30 November 2026 | gridcell | works, and closes |
| New shift assignment › End date › Tuesday, 1 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Wednesday, 2 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Thursday, 3 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Friday, 4 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Saturday, 5 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Sunday, 6 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Monday, 7 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Tuesday, 8 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Wednesday, 9 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Thursday, 10 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Friday, 11 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Saturday, 12 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Sunday, 13 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Monday, 14 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Tuesday, 15 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Wednesday, 16 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Thursday, 17 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Friday, 18 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Saturday, 19 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Sunday, 20 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Monday, 21 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Tuesday, 22 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Wednesday, 23 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Thursday, 24 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Friday, 25 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Saturday, 26 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Sunday, 27 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Monday, 28 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Tuesday, 29 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Wednesday, 30 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Thursday, 31 December 2026 | gridcell | works, and closes |
| New shift assignment › End date › Friday, 1 January 2027 | gridcell | works, and closes |
| New shift assignment › End date › Saturday, 2 January 2027 (Today) | gridcell | works, and closes |
| New shift assignment › End date › Sunday, 3 January 2027 | gridcell | works, and closes |
| New shift assignment › End date › Monday, 4 January 2027 | gridcell | works, and closes |
| New shift assignment › End date › Tuesday, 5 January 2027 | gridcell | works, and closes |
| New shift assignment › End date › Wednesday, 6 January 2027 | gridcell | works, and closes |
| New shift assignment › End date › Thursday, 7 January 2027 | gridcell | works, and closes |
| New shift assignment › End date › Friday, 8 January 2027 | gridcell | works, and closes |
| New shift assignment › End date › Saturday, 9 January 2027 | gridcell | works, and closes |
| New shift assignment › End date › cycle-calendar-view | button | opens its options |
| New shift assignment › End date › cycle-calendar-view › Jan | button | works, and closes |
| New shift assignment › End date › cycle-calendar-view › Feb | button | works, and closes |
| New shift assignment › End date › cycle-calendar-view › Mar | button | works, and closes |
| New shift assignment › End date › cycle-calendar-view › Apr | button | works, and closes |
| New shift assignment › End date › previous | button | changes what is shown |
| New shift assignment › End date › Today | button | works, and closes |
| New shift assignment › End date › next | button | changes what is shown |
| New shift assignment › Cancel | button | works, and closes |
| New shift assignment › Create | button | goes to `/shift-assignments/FSA-0049` |
| Shift type | select | opens its options: Any shift type; Morning; Afternoon; Night |
| Employee | field | can be filled in |
| Status | select | opens its options: Any status; Active; Inactive |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Field | select | opens its options: Employee |
| Filter › Field › Employee › Field | select | opens its options |
| Filter › Field › Employee › Condition | select | opens its options |
| Filter › Field › Employee › Value | field | can be filled in |
| Filter › Field › Employee › Remove filter | button | changes what is shown |
| Filter › Field › Employee › Add filter | button | changes what is shown |
| Filter › Field › Employee › Clear all | button | changes what is shown |
| Filter › Condition | select | opens its options: is on or after |
| Filter › Condition › is on or after › Field | select | opens its options |
| Filter › Condition › is on or after › Condition | select | opens its options |
| Filter › Condition › is on or after › Value | field | can be filled in |
| Filter › Condition › is on or after › Remove filter | button | changes what is shown |
| Filter › Condition › is on or after › Add filter | button | changes what is shown |
| Filter › Condition › is on or after › Clear all | button | changes what is shown |
| Filter › Value | field | can be filled in |
| Filter › Remove filter | button | changes what is shown |
| Filter › Add filter | button | changes what is shown |
| Filter › Clear all | button | changes what is shown |
| Clear filters | button | changes what is shown |
| Sort | button | opens a window |
| Sort › Sort by (one of 2) | select | opens its options: Employee |
| Sort › Sort by › Employee › Sort by (one of 2) | select | opens its options |
| Sort › Sort by › Employee › Ascending (one of 2) | button | changes what is shown |
| Sort › Sort by › Employee › Remove sort (one of 2) | button | changes what is shown |
| Sort › Sort by › Employee › Add sort | button | changes what is shown |
| Sort › Sort by › Employee › Clear sort | button | changes what is shown |
| Sort › Ascending (one of 2) | button | changes what is shown |
| Sort › Remove sort (one of 2) | button | changes what is shown |
| Sort › Add sort | button | changes what is shown |
| Sort › Clear sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Position | tick box | changes what is shown |
| Columns › Shift type | tick box | changes what is shown |
| Columns › Start date | tick box | changes what is shown |
| Columns › End date | tick box | changes what is shown |
| Columns › Status | tick box | changes what is shown |
| Columns › ID | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “shifts.csv: the rows shown. The file downloads in the app.” |
| no name (one of 17) | tick box | changes what is shown |
| Employee | button | changes what is shown |
| Position | button | changes what is shown |
| Shift type | button | changes what is shown |
| Start date | button | changes what is shown |
| End date | button | changes what is shown |
| Status | button | changes what is shown |
| GGarba Y.Shift supervisorAfternoon6 days agotoda | link | goes to `/shift-assignments/FSA-0036` |
| HHadiza W.Mill operatorAfternoon6 days agotodayA | link | goes to `/shift-assignments/FSA-0035` |
| LLadi M.Shift supervisorMorning6 days agotodayAc | link | goes to `/shift-assignments/FSA-0040` |
| DDanjuma K.Mill operatorMorning6 days agotodayAc | link | goes to `/shift-assignments/FSA-0039` |
| SSule M.Plant engineerMorning6 days agotodayActi | link | goes to `/shift-assignments/FSA-0038` |
| AAminu S.Quality engineerMorning6 days agotodayA | link | goes to `/shift-assignments/FSA-0037` |
| BBello R.Shift supervisorNight6 days agotodayAct | link | goes to `/shift-assignments/FSA-0034` |
| YYakubu A.Mill operatorNight6 days agotodayActiv | link | goes to `/shift-assignments/FSA-0033` |
| BBello R.Shift supervisorAfternoontomorrow29 Nov | link | goes to `/shift-assignments/FSA-0042` |
| YYakubu A.Mill operatorAfternoontomorrow29 NovAc | link | goes to `/shift-assignments/FSA-0041` |
| GGarba Y.Shift supervisorMorningtomorrow29 NovAc | link | goes to `/shift-assignments/FSA-0044` |
| HHadiza W.Mill operatorMorningtomorrow29 NovActi | link | goes to `/shift-assignments/FSA-0043` |
| LLadi M.Shift supervisorNighttomorrow29 NovActiv | link | goes to `/shift-assignments/FSA-0048` |
| DDanjuma K.Mill operatorNighttomorrow29 NovActiv | link | goes to `/shift-assignments/FSA-0047` |
| SSule M.Plant engineerNighttomorrow29 NovActive | link | goes to `/shift-assignments/FSA-0046` |
| AAminu S.Quality engineerNighttomorrow29 NovActi | link | goes to `/shift-assignments/FSA-0045` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

## Devices, tags, interlocks, positions, symbols

### Frappe Factory: Devices / List

`/devices`, board `Devices`

| Control | Kind | What it does |
| --- | --- | --- |
| Devices | link | goes to `/devices/view` |
| List | button | opens a menu |
| List › List | menu item | goes to `/devices/view/list` |
| List › Kanban | menu item | goes to `/devices/view/kanban` |
| Add device | button | opens a window |
| Add device › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Add device › Asset | select | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Add device › Code | field | can be filled in |
| Add device › Part of | select | opens its options: Nothing; BH-1; T1; P-101 |
| Add device › Icon | select | opens its options: AnalyserGeneral; BaggerGeneral; Belt conveyorGeneral; Borehole pumpWater and beverage |
| Add device › Edge device | select | opens its options: Nothing, it has no signal; F11Filler 11; LT-902Second diesel tank level; AC-1Air compressor |
| Add device › Show popup (one of 3) | button | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Add device › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Asset | field | can be filled in |
| Area | select | opens its options: Any area; Treatment; Bottling |
| Status | select | opens its options: Any status; No data; Not linked; Reporting; Not read; Ignored |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Status (one of 2) | button | opens a window |
| Status › Sort by | select | opens its options: Plant |
| Columns | button | opens a window |
| Columns › No data | tick box | changes what is shown |
| Columns › Not linked | tick box | changes what is shown |
| Columns › Reporting | tick box | changes what is shown |
| Columns › Not read | tick box | changes what is shown |
| Columns › Ignored | tick box | changes what is shown |
| Columns › Reset columns | button | changes what is shown |
| More | button | opens a menu |
| More › Export | menu item | says “devices.csv: the rows shown. The file downloads in the app.” |
| More › Config versions | menu item | goes to `/config-versions/view?plant=plant-b` |
| no name (one of 21) | tick box | changes what is shown |
| Asset | button | changes what is shown |
| Plant | button | changes what is shown |
| Code | button | changes what is shown |
| Area | button | changes what is shown |
| Read from | button | changes what is shown |
| Edge device | button | changes what is shown |
| Tags | button | changes what is shown |
| Last data | button | changes what is shown |
| kWhGrid energy meterKoyo 1EM-1PowerOpsEdge K1EM- | link | goes to `/devices/koyo-1-EM-1` |
| Filler 11Koyo 1F11NoneOpsEdge K1F114Not linked48 | link | goes to `/devices/koyo-1-F11` |
| LTSecond diesel tank levelKoyo 1LT-902NoneOpsEdg | link | goes to `/devices/koyo-1-LT-902` |
| Air compressorKoyo 1AC-1NoneOpsEdge K1AC-12Not l | link | goes to `/devices/koyo-1-AC-1` |
| Cartridge filter, 5 µmKoyo 1CF-201ProcessNothing | link | goes to `/devices/koyo-1-CF-201` |
| Reject drainKoyo 1RJ-1ProcessNothing0Not read | link | goes to `/devices/koyo-1-RJ-1` |
| Mineral B dosing pumpKoyo 1DP-BProcessNothing0No | link | goes to `/devices/koyo-1-DP-B` |
| Mineral C dosing pumpKoyo 1DP-CProcessNothing0No | link | goes to `/devices/koyo-1-DP-C` |
| Cartridge filter, 1 µmKoyo 1CF-301ProcessNothing | link | goes to `/devices/koyo-1-CF-301` |
| Board, RO and pumpsKoyo 1DB-ROPowerNothing0Not r | link | goes to `/devices/koyo-1-DB-RO` |
| Board, fillersKoyo 1DB-FILLPowerNothing0Not read | link | goes to `/devices/koyo-1-DB-FILL` |
| Board, lights and officeKoyo 1DB-AUXPowerNothing | link | goes to `/devices/koyo-1-DB-AUX` |
| ATSecond lead analyserKoyo 1AT-402ProcessNothing | link | goes to `/devices/koyo-1-AT-402` |
| Borehole pumpKoyo 1BH-1ProcessOpsEdge K1BH-11Rep | link | goes to `/devices/koyo-1-BH-1` |
| Raw water tankKoyo 1T1ProcessOpsEdge K1T11Report | link | goes to `/devices/koyo-1-T1` |
| Raw water pumpKoyo 1P-101ProcessOpsEdge K1P-1011 | link | goes to `/devices/koyo-1-P-101` |
| Media filterKoyo 1MMF-101ProcessOpsEdge K1MMF-10 | link | goes to `/devices/koyo-1-MMF-101` |
| Carbon filterKoyo 1CF-102ProcessOpsEdge K1CF-102 | link | goes to `/devices/koyo-1-CF-102` |
| Antiscalant dosing pumpKoyo 1DS-1ProcessOpsEdge  | link | goes to `/devices/koyo-1-DS-1` |
| High pressure pumpKoyo 1P-201ProcessOpsEdge K1P- | link | goes to `/devices/koyo-1-P-201` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Devices / Kanban

`/devices/view/kanban`, board `DevicesKanban`

| Control | Kind | What it does |
| --- | --- | --- |
| Devices | link | goes to `/devices/view` |
| Kanban | button | opens a menu |
| Kanban › List | menu item | goes to `/devices/view/list` |
| Kanban › Kanban | menu item | goes to `/devices/view/kanban` |
| Kanban › Save this view | menu item | opens a window |
| Kanban › Save this view › Name | field | can be filled in |
| Add device | button | opens a window |
| Add device › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Add device › Asset | select | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Add device › Code | field | can be filled in |
| Add device › Part of | select | opens its options: Nothing; BH-1; T1; P-101 |
| Add device › Icon | select | opens its options: AnalyserGeneral; BaggerGeneral; Belt conveyorGeneral; Borehole pumpWater and beverage |
| Add device › Edge device | select | opens its options: Nothing, it has no signal; F11Filler 11; LT-902Second diesel tank level; AC-1Air compressor |
| Add device › Show popup (one of 3) | button | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
| Add device › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Asset | field | can be filled in |
| Area | select | opens its options: Any area; Treatment; Bottling |
| Status | select | opens its options: Any status; No data; Not linked; Reporting; Not read; Ignored |
| Status | button | opens a window |
| Status › Sort by | select | opens its options: Plant |
| No data, options (one of 4) | button | opens a menu |
| No data, options › Hide column | menu item | works, and closes |
| Grid energy meter | link | goes to `/devices/koyo-1-EM-1` |
| Filler 11 | link | goes to `/devices/koyo-1-F11` |
| Second diesel tank level | link | goes to `/devices/koyo-1-LT-902` |
| Air compressor | link | goes to `/devices/koyo-1-AC-1` |
| Borehole pump | link | goes to `/devices/koyo-1-BH-1` |
| Raw water tank | link | goes to `/devices/koyo-1-T1` |
| Raw water pump | link | goes to `/devices/koyo-1-P-101` |
| Media filter | link | goes to `/devices/koyo-1-MMF-101` |
| Carbon filter | link | goes to `/devices/koyo-1-CF-102` |
| Antiscalant dosing pump | link | goes to `/devices/koyo-1-DS-1` |
| High pressure pump | link | goes to `/devices/koyo-1-P-201` |
| Reverse osmosis | link | goes to `/devices/koyo-1-RO-1` |
| Permeate tank | link | goes to `/devices/koyo-1-T2` |
| Transfer pump | link | goes to `/devices/koyo-1-P-301` |
| Mineral A dosing pump | link | goes to `/devices/koyo-1-DP-A` |
| UV unit | link | goes to `/devices/koyo-1-UV-301` |
| Lead analyser | link | goes to `/devices/koyo-1-AT-401` |
| Diverter valve | link | goes to `/devices/koyo-1-XV-301` |
| Verification tank | link | goes to `/devices/koyo-1-T4` |
| Fill pump | link | goes to `/devices/koyo-1-P-401` |
| Drain valve of T4 | link | goes to `/devices/koyo-1-XV-402` |
| Quarantine tank | link | goes to `/devices/koyo-1-T5` |
| Recycle pump | link | goes to `/devices/koyo-1-P-501` |
| Resin column | link | goes to `/devices/koyo-1-IX-501` |
| Cartridge filter, 5 µm | link | goes to `/devices/koyo-1-CF-201` |
| Reject drain | link | goes to `/devices/koyo-1-RJ-1` |
| Mineral B dosing pump | link | goes to `/devices/koyo-1-DP-B` |
| Mineral C dosing pump | link | goes to `/devices/koyo-1-DP-C` |
| Cartridge filter, 1 µm | link | goes to `/devices/koyo-1-CF-301` |
| Board, RO and pumps | link | goes to `/devices/koyo-1-DB-RO` |
| Board, fillers | link | goes to `/devices/koyo-1-DB-FILL` |
| Board, lights and office | link | goes to `/devices/koyo-1-DB-AUX` |
| Second lead analyser | link | goes to `/devices/koyo-1-AT-402` |

### Frappe Factory: Tags

`/tags`, board `DevicesTags`

| Control | Kind | What it does |
| --- | --- | --- |
| Tags | link | goes to `/tags/view` |
| Add tag | button | opens a window |
| Add tag › Plant | select | opens its options: Koyo 1; Oil mill; Plant B; Rice mill; Poultry farm; Plant D |
| Add tag › Device | select | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| Add tag › Edge tag | select | opens its options: BH-1.HOURS; BH-1.FAULT; T1.HOURS; T1.FAULT |
| Add tag › Key | field | can be filled in |
| Add tag › Name | field | can be filled in |
| Add tag › Unit | field | can be filled in |
| Add tag › Decimals | select | opens its options: 0; 1; 2; 3 |
| Add tag › Show popup (one of 2) | button | opens its options: BH-1Borehole pump; T1Raw water tank; P-101Raw water pump; MMF-101Media filter |
| Add tag › Cancel | button | works, and closes |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Tag | field | can be filled in |
| Device | select | opens its options: Any device; AT-11; AT-12; BF-1 |
| Area | select | opens its options: Any area; Treatment; Bottling |
| Quality | select | opens its options: Any quality; Bad; Good; Old; No value |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Sort | button | opens a window |
| Sort › Add sort | button | changes what is shown |
| Columns | button | opens a window |
| Columns › Plant | tick box | changes what is shown |
| Columns › Key | tick box | changes what is shown |
| Columns › Device | tick box | changes what is shown |
| Columns › Asset | tick box | changes what is shown |
| Columns › Area | tick box | changes what is shown |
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
| Plant | button | changes what is shown |
| Key | button | changes what is shown |
| Device | button | changes what is shown |
| Asset | button | changes what is shown |
| Area | button | changes what is shown |
| Value | button | changes what is shown |
| Quality | button | changes what is shown |
| Unit | button | changes what is shown |
| Interlock | button | changes what is shown |
| Grid loadKoyo 1EM-1.KWEM-1Grid energy meterPower | link | goes to `/tags/koyo-1-EM-1.KW` |
| Generator loadKoyo 1GEN-1.KWGEN-1GeneratorPower7 | link | goes to `/tags/koyo-1-GEN-1.KW` |
| Diesel day tankKoyo 1LT-901.LVLDT-1Diesel day ta | link | goes to `/tags/koyo-1-LT-901.LVL` |
| Grid has voltageKoyo 1GRID.OKGRIDGrid incomerPow | link | goes to `/tags/koyo-1-GRID.OK` |
| Changeover on generatorKoyo 1ATS-1.GENATS-1Chang | link | goes to `/tags/koyo-1-ATS-1.GEN` |
| GEN-1 runningKoyo 1GEN-1.RUNGEN-1GeneratorPowerO | link | goes to `/tags/koyo-1-GEN-1.RUN` |
| T1 raw levelKoyo 1LT-101.LVLT1Raw water tankProc | link | goes to `/tags/koyo-1-LT-101.LVL` |
| T2 permeate levelKoyo 1LT-201.LVLT2Permeate tank | link | goes to `/tags/koyo-1-LT-201.LVL` |
| T4 verification levelKoyo 1LT-401.LVLT4Verificat | link | goes to `/tags/koyo-1-LT-401.LVL` |
| T5 quarantine levelKoyo 1LT-501.LVLT5Quarantine  | link | goes to `/tags/koyo-1-LT-501.LVL` |
| Media filter pressure dropKoyo 1DP-101.DPMMF-101 | link | goes to `/tags/koyo-1-DP-101.DP` |
| Carbon filter pressure dropKoyo 1DP-102.DPCF-102 | link | goes to `/tags/koyo-1-DP-102.DP` |
| HP pump pressureKoyo 1PT-201.PRESP-201High press | link | goes to `/tags/koyo-1-PT-201.PRES` |
| Permeate flowKoyo 1FT-201.FLOWRO-1Reverse osmosi | link | goes to `/tags/koyo-1-FT-201.FLOW` |
| RO rejectKoyo 1RO-1.REJECTRO-1Reverse osmosisPro | link | goes to `/tags/koyo-1-RO-1.REJECT` |
| UV intensityKoyo 1UV-301.INTUV-301UV unitProcess | link | goes to `/tags/koyo-1-UV-301.INT` |
| LeadKoyo 1AT-401.LEADAT-401Lead analyserProcess9 | link | goes to `/tags/koyo-1-AT-401.LEAD` |
| Resin usedKoyo 1IX-501.USEDIX-501Resin columnPro | link | goes to `/tags/koyo-1-IX-501.USED` |
| BH-1 runningKoyo 1BH-1.RUNBH-1Borehole pumpProce | link | goes to `/tags/koyo-1-BH-1.RUN` |
| P-101 runningKoyo 1P-101.RUNP-101Raw water pumpP | link | goes to `/tags/koyo-1-P-101.RUN` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |
| Load More | button | changes what is shown |

### Frappe Factory: Config version

`/config-versions/koyo-1-v18`, board `ConfigVersion`

| Control | Kind | What it does |
| --- | --- | --- |
| Config versions | link | goes to `/config-versions/view` |
| v18 | button | is the one shown |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| Changes | tab | is the one shown |
| Activity | tab | changes what is shown |
| AT-401.LEADAlert at4 µg/L5 µg/L | row | goes to `/tags/koyo-1-AT-401.LEAD` |

### Frappe Factory: Interlocks

`/interlocks`, board `Interlocks`

| Control | Kind | What it does |
| --- | --- | --- |
| Interlocks | link | is the one shown |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Line | select | opens its options: Any line; Refined oil; Bottled oil |
| Interlock | field | can be filled in |
| Refresh | button | reads the records again |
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
| Lead high-highIL-01Koyo 1AT-4018 µg/LAll fillers | link | goes to `/interlocks/IL-01` |
| Turbidity highIL-02Koyo 1AT-3034 NTUAll fillers, | link | goes to `/interlocks/IL-02` |
| UV intensity lowIL-03Koyo 1UV-301Under 70%All fi | link | goes to `/interlocks/IL-03` |
| RO conductivity highIL-B1Plant BAT-1140 µS/cmThe | link | goes to `/interlocks/IL-B1` |
| Turbidity highIL-B2Plant BAT-124 NTUThe filler l | link | goes to `/interlocks/IL-B2` |
| Deodorizer vacuum lostIL-O1Oil millPT-VAC8 mbarD | link | goes to `/interlocks/IL-O1` |
| House temperature highIL-P1Poultry farmH1 to H43 | link | goes to `/interlocks/IL-P1` |
| Metal detector rejectIL-R1Rice millMD-13 piecesB | link | goes to `/interlocks/IL-R1` |
| 20 | choice | is the one shown |
| 50 | choice | changes what is shown |
| 100 | choice | changes what is shown |

### Frappe Factory: Interlock

`/interlocks/IL-01`, board `Interlock`

| Control | Kind | What it does |
| --- | --- | --- |
| Interlocks | link | goes to `/interlocks/view` |
| IL-01 | button | is the one shown |
| Alarm definitions | link | opens a window |
| Alarm definitions › Plant page | tab | changes what is shown |
| Alarm definitions › Units | tab | changes what is shown |
| Alarm definitions › Reading units | tab | changes what is shown |
| Alarm definitions › Positions | tab | changes what is shown |
| Alarm definitions › Checks and records | tab | changes what is shown |
| Alarm definitions › People | tab | changes what is shown |
| Alarm definitions › Shifts | tab | changes what is shown |
| Alarm definitions › Reject reasons | tab | changes what is shown |
| Alarm definitions › Downtime reasons | tab | changes what is shown |
| Alarm definitions › Alarm definitions | tab | changes what is shown |
| Alarm definitions › Notifications | tab | changes what is shown |
| Alarm definitions › WhatsApp | tab | changes what is shown |
| Alarm definitions › Connector | tab | changes what is shown |
| Alarm definitions › Data retention | tab | changes what is shown |
| Alarm definitions › Search | search | can be filled in |
| Alarm definitions › New definition | button | opens a window |
| Alarm definitions › New definition › Name | field | can be filled in |
| Alarm definitions › New definition › Tag | select | opens its options: EM-1.KWGrid load; GEN-1.KWGenerator load; LT-901.LVLDiesel day tank; LT-101.LVLT1 raw level |
| Alarm definitions › New definition › When the reading is | select | opens its options: Above the limit; Under the limit |
| Alarm definitions › New definition › Limit | field | can be filled in |
| Alarm definitions › New definition › Clears after moving back by | field | can be filled in |
| Alarm definitions › New definition › For at least, seconds (one of 2) | field | can be filled in |
| Alarm definitions › New definition › P1Act now. Safety, product or a stopped line. | choice | changes what is shown |
| Alarm definitions › New definition › P2Act within 15 min, or the line may stop. | choice | changes what is shown |
| Alarm definitions › New definition › P3Act this shift. | choice | changes what is shown |
| Alarm definitions › New definition › Likely cause | field | can be filled in |
| Alarm definitions › New definition › What to do | field | can be filled in |
| Alarm definitions › New definition › First | select | opens its options: Shift supervisor; Filling operator; Quality engineer; Electrical engineer; Plant engineer |
| Alarm definitions › New definition › If nobody answers | select | opens its options: Plant head, after 20 min; Shift supervisor, after 10 min; Nobody |
| Alarm definitions › New definition › May be shelved | select | opens its options: For up to 8 h, with a reason; Never |
| Alarm definitions › New definition › Show popup | button | opens its options: EM-1.KWGrid load; GEN-1.KWGenerator load; LT-901.LVLDiesel day tank; LT-101.LVLT1 raw level |
| Alarm definitions › New definition › Cancel | button | works, and closes |
| Alarm definitions › Filter | button | opens a window |
| Alarm definitions › Filter › Add filter | button | changes what is shown |
| Alarm definitions › Diesel day tank low-low, options (one of 24) | button | opens a menu |
| Alarm definitions › Diesel day tank low-low, options › Edit | menu item | opens a window |
| Alarm definitions › Diesel day tank low-low, options › Edit › Name | field | can be filled in |
| Alarm definitions › Diesel day tank low-low, options › Edit › When the reading is | select | opens its options |
| Alarm definitions › Diesel day tank low-low, options › Edit › Limit | field | can be filled in |
| Alarm definitions › Diesel day tank low-low, options › Edit › Clears after moving back by | field | can be filled in |
| Alarm definitions › Diesel day tank low-low, options › Edit › For at least, seconds (one of 2) | field | can be filled in |
| Alarm definitions › Diesel day tank low-low, options › Edit › P1Act now. Safety, product or a stopped line. | choice | is the one shown |
| Alarm definitions › Diesel day tank low-low, options › Edit › P2Act within 15 min, or the line may stop. | choice | changes what is shown |
| Alarm definitions › Diesel day tank low-low, options › Edit › P3Act this shift. | choice | changes what is shown |
| Alarm definitions › Diesel day tank low-low, options › Edit › Likely cause | field | can be filled in |
| Alarm definitions › Diesel day tank low-low, options › Edit › What to do | field | can be filled in |
| Alarm definitions › Diesel day tank low-low, options › Edit › First | select | opens its options |
| Alarm definitions › Diesel day tank low-low, options › Edit › If nobody answers | select | opens its options |
| Alarm definitions › Diesel day tank low-low, options › Edit › May be shelved | select | opens its options |
| Alarm definitions › Diesel day tank low-low, options › Edit › Cancel | button | works, and closes |
| Alarm definitions › Diesel day tank low-low, options › Edit › Save | button | says “Saved” |
| Alarm definitions › Diesel day tank low-low, options › Remove | menu item | says “Removed” |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| AT-401 | link | goes to `/tags/koyo-1-AT-401.LEAD` |
| Tests | button | changes what is shown |
| Trips | tab | is the one shown |
| Activity | tab | changes what is shown |
| TRIP-0007AT-401 9.4 µg/LSampling32 min32 min ago | row | goes to `/trips/TRIP-0007` |
| TRIP-0006AT-401 8.6 µg/LClosed1 h 12 min14 Nov | row | goes to `/trips/TRIP-0006` |
| TRIP-0003AT-401 8.6 µg/LClosed1 h 12 min13 Oct | row | goes to `/trips/TRIP-0003` |

### Frappe Factory: Positions

`/positions`, board `CoPositions`

| Control | Kind | What it does |
| --- | --- | --- |
| Positions | link | is the one shown |
| Plant | select | opens its options: Any plant; Koyo 1; Oil mill; Plant B |
| Position | field | can be filled in |
| Frappe role | select | opens its options: Any frappe role; Machine Operator; Quality Inspector; Maintenance Technician; Floor Supervisor |
| Refresh | button | reads the records again |
| Filter | button | opens a window |
| Filter › Add filter | button | changes what is shown |
| Position (one of 2) | button | opens a window |
| Position › Sort by | select | opens its options: Position |
| Position › Sort by › Position › Sort by | select | opens its options |
| Position › Sort by › Position › Ascending | button | changes what is shown |
| Position › Sort by › Position › Remove sort | button | changes what is shown |
| Position › Sort by › Position › Add sort | button | changes what is shown |
| Position › Sort by › Position › Clear sort | button | changes what is shown |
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
| Electrical engineerKoyo 1Grid, generator, change | link | goes to `/positions/koyo-1-electrical-engineer` |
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
| Refresh | button | reads the records again |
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
| ChutechuteConnectionsWhat it followsBuilt in4 la | link | goes to `/symbols/chute` |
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
| ATAnalyseranalyser-v1General4value, faultBuilt i | link | goes to `/symbols/analyser-v1` |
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

`/maintenance/MNT-0088`, board `Job`

| Control | Kind | What it does |
| --- | --- | --- |
| Maintenance | link | goes to `/maintenance/view` |
| MNT-0088 | button | is the one shown |
| Use a part | button | opens a window |
| Use a part › Part | select | opens its options: Jaw heater 320 mm; Thermocouple, type K; Bearing 6205; Grease and seals kit; Belt A-42 |
| Use a part › How many | field | can be filled in |
| Use a part › Take from stock | button | says “Taken from stock” |
| Details | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| F9, Filler 9 | link | goes to `/devices/koyo-1-F9` |
| FLT-0025 | link | goes to `/faults/FLT-0025` |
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

`/devices/koyo-1-AT-401`, board `Device`

| Control | Kind | What it does |
| --- | --- | --- |
| Devices | link | goes to `/devices/view` |
| AT-401 | button | is the one shown |
| Check readings | button | says “Asking OpsEdge K1” |
| Edit | button | opens a window |
| Edit › Asset | select | opens its options: Lead analyserACC-ASS-2025-00018, Treatment room - Koyo 1; Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1 |
| Edit › Part of | select | opens its options: Nothing; BH-1; T1; P-101 |
| Edit › Icon | select | opens its options: AnalyserGeneral; BaggerGeneral; Belt conveyorGeneral; Borehole pumpWater and beverage |
| Edit › Edge device | select | opens its options: Nothing, it has no signal; AT-401Lead analyser; F11Filler 11; LT-902Second diesel tank level; AC-1Air compressor |
| Edit › Show popup (one of 3) | button | opens its options: Lead analyserACC-ASS-2025-00018, Treatment room - Koyo 1; Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1 |
| Edit › Cancel | button | works, and closes |
| Edit › Save | button | says “Device saved” |
| Asset in ERPNext | button | changes what is shown |
| Koyo 1 | link | goes to `/plants/koyo-1` |
| ACC-ASS-2025-00018 | button | says “ACC-ASS-2025-00018 opens in the app, not in this preview” |
| Readings | button | changes what is shown |
| Used | button | changes what is shown |
| Tags | tab | is the one shown |
| Connections | tab | changes what is shown |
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
| LeadAT-401.LEAD9.4 µg/LGoodµg/L | row | goes to `/tags/koyo-1-AT-401.LEAD` |

### Frappe Factory: Tag, with its trend and limits

`/tags/koyo-1-AT-401.LEAD`, board `Tag`

| Control | Kind | What it does |
| --- | --- | --- |
| Tags | link | goes to `/tags/view` |
| AT-401.LEAD | button | changes what is shown |
| Open in Trends | link | goes to `/plants/koyo-1?tab=trends&tag=AT-401.LEAD` |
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
| Koyo 1 | link | goes to `/plants/koyo-1` |
| AT-401, Lead analyser | link | goes to `/devices/koyo-1-AT-401` |
| How it shows | button | changes what is shown |
| IL-01 | link | goes to `/interlocks/IL-01` |
| Reading | tab | changes what is shown |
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
| Edit › Reject reasons | tab | changes what is shown |
| Edit › Downtime reasons | tab | changes what is shown |
| Edit › Alarm definitions | tab | changes what is shown |
| Edit › Notifications | tab | changes what is shown |
| Edit › WhatsApp | tab | changes what is shown |
| Edit › Connector | tab | changes what is shown |
| Edit › Data retention | tab | changes what is shown |
| Edit › New position | button | opens a window |
| Edit › New position › Title | field | can be filled in |
| Edit › New position › Frappe role | select | opens its options: Machine Operator; Quality Inspector; Maintenance Technician; Floor Supervisor |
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
| Open layout | link | goes to `/plants/koyo-1/layout/plant` |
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

### Frappe Factory: Layout editor, an area picked on the whole plant

`/plants/koyo-1/layout/plant`, board `LayoutArea`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1?tab=plant` |
| Whole plant | button | is the one shown |
| Whole plant | choice | is the one shown |
| Process | choice | goes to `/plants/koyo-1/layout/process` |
| Packing | choice | goes to `/plants/koyo-1/layout/packing` |
| Power | choice | goes to `/plants/koyo-1/layout/power` |
| More | button | opens a menu |
| More › Add area | menu item | opens a window |
| More › Add area › Area name | field | can be filled in |
| More › Add area › Assigned to | select | opens its options: Filling operator; Quality engineer; Electrical engineer; Plant engineer; Shift supervisor |
| More › Add area › Also works here | button | opens its options |
| More › Add area › Also works here › Nobody else | select | searches the options, which are open |
| More › Add area › Also works here › Filling operator | option | changes what is shown |
| More › Add area › Also works here › Quality engineer | option | changes what is shown |
| More › Add area › Also works here › Electrical engineer | option | changes what is shown |
| More › Add area › Devices | button | opens its options |
| More › Add area › Devices › None yet | select | searches the options, which are open |
| More › Add area › Devices › AT-402Second lead analyser | option | changes what is shown |
| More › Add area › Devices › LCP-1Filler panel and key switch | option | changes what is shown |
| More › Add area › Cancel | button | works, and closes |
| More › Open the process flow | menu item | goes to `/plants/koyo-1/flow` |
| More › View JSON | menu item | opens a window |
| More › View JSON › Layout JSON | field | can be filled in |
| More › View JSON › Copy | button | says “Layout JSON copied” |
| More › Discard draft | menu item | works, and closes |
| Preview | button | changes what is shown |
| Publish | button | opens a window |
| Publish › Publish | button | says “Process is live on the plant page and its kiosks” |
| Search assets and connections | field | can be filled in |
| Pipe | button | changes what is shown |
| Chute | button | changes what is shown |
| Belt | button | changes what is shown |
| Air duct | button | changes what is shown |
| Power line | button | changes what is shown |
| Signal or dosing line | button | changes what is shown |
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
| AT-402, Second lead analyser | button | changes what is shown |
| Add device | button | opens a window |
| Add device › Asset | select | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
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
| Open this area | link | goes to `/plants/koyo-1/layout/packing` |
| Edit area | button | opens a window |
| Edit area › Area name | field | can be filled in |
| Edit area › Assigned to | select | opens its options: Filling operator; Quality engineer; Electrical engineer; Plant engineer; Shift supervisor |
| Edit area › Also works here | button | opens its options |
| Edit area › Also works here › Nobody else | select | searches the options, which are open |
| Edit area › Also works here › Filling operator | option | changes what is shown |
| Edit area › Also works here › Quality engineer | option | changes what is shown |
| Edit area › Also works here › Electrical engineer | option | changes what is shown |
| Edit area › Devices | button | opens its options |
| Edit area › Devices › None yet | select | searches the options, which are open |
| Edit area › Devices › F1Filler 1 | option | changes what is shown |
| Edit area › Devices › F2Filler 2 | option | changes what is shown |
| Edit area › Devices › F3Filler 3 | option | changes what is shown |
| Edit area › Cancel | button | works, and closes |
| Edit area › Save | button | says “Area saved” |
| X | field | value 10 |
| Y | field | value 10 |
| Width | field | can be filled in |
| Height | field | can be filled in |

### Frappe Factory: Layout editor, the Process area: a pump and the device behind it

`/plants/koyo-1/layout/process`, board `LayoutEditor`

| Control | Kind | What it does |
| --- | --- | --- |
| Koyo 1 | link | goes to `/plants/koyo-1?tab=plant&drawing=process` |
| Process | button | is the one shown |
| Whole plant | choice | goes to `/plants/koyo-1/layout/plant` |
| Process | choice | is the one shown |
| Packing | choice | goes to `/plants/koyo-1/layout/packing` |
| Power | choice | goes to `/plants/koyo-1/layout/power` |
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
| Publish › Publish | button | says “Process is live on the plant page and its kiosks” |
| Search assets and connections | field | can be filled in |
| Pipe | button | changes what is shown |
| Chute | button | changes what is shown |
| Belt | button | changes what is shown |
| Air duct | button | changes what is shown |
| Power line | button | changes what is shown |
| Signal or dosing line | button | changes what is shown |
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
| AT-301, pH analyser | button | changes what is shown |
| AT-302, Conductivity analyser | button | changes what is shown |
| AT-303, Turbidity analyser | button | changes what is shown |
| AT-402, Second lead analyser | button | changes what is shown |
| Add device | button | opens a window |
| Add device › Asset | select | opens its options: Filler 11ACC-ASS-2025-00049, Filling hall - Koyo 1; Fill pump driveACC-ASS-2025-00051, Treatment room - Koyo 1 |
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
| Device | select | opens its options: P-301Transfer pump; LCP-1Filler panel and key switch |
| Show popup | button | opens its options: P-301Transfer pump; LCP-1Filler panel and key switch |
| Open device | link | goes to `/devices/koyo-1-LCP-1` |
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
| ERPNext company › Koyo Industries Ltd › Shift types | tab | changes what is shown |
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
| ERPNext company › Koyo Industries Ltd › Show the machine unit next to packs | switch | says “Saved” |
| ERPNext company › Koyo Industries Ltd › Keep summaries | select | opens its options: 5 years; 2 years; 10 years; Koyo Farms Ltd |
| ERPNext company › Koyo Farms Ltd › General | tab | is the one shown |
| ERPNext company › Koyo Farms Ltd › Shift types | tab | changes what is shown |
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
| ERPNext company › Koyo Farms Ltd › Show the machine unit next to packs | switch | says “Saved” |
| ERPNext company › Koyo Farms Ltd › Keep summaries | select | opens its options: 5 years; 2 years; 10 years |
| Default time zone | select | opens its options: Africa/Lagos |
| Default time zone › Africa/Lagos › General | tab | is the one shown |
| Default time zone › Africa/Lagos › Shift types | tab | changes what is shown |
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
| Default time zone › Africa/Lagos › Show the machine unit next to packs | switch | says “Saved” |
| Default time zone › Africa/Lagos › Keep summaries | select | opens its options: 5 years; 2 years; 10 years; Africa/Accra |
| Default time zone › Africa/Accra › General | tab | is the one shown |
| Default time zone › Africa/Accra › Shift types | tab | changes what is shown |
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
| Default time zone › Africa/Accra › Show the machine unit next to packs | switch | says “Saved” |
| Default time zone › Africa/Accra › Keep summaries | select | opens its options: 5 years; 2 years; 10 years; Europe/London |
| Default time zone › Europe/London › General | tab | is the one shown |
| Default time zone › Europe/London › Shift types | tab | changes what is shown |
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
| Default time zone › Europe/London › Show the machine unit next to packs | switch | says “Saved” |
| Default time zone › Europe/London › Keep summaries | select | opens its options: 5 years; 2 years; 10 years |
| Show the machine unit next to packs | switch | changes what is shown |
| Keep summaries | select | opens its options: 5 years |
| Keep summaries › 5 years › General | tab | is the one shown |
| Keep summaries › 5 years › Shift types | tab | changes what is shown |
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
| Keep summaries › 5 years › Show the machine unit next to packs | switch | says “Saved” |
| Keep summaries › 5 years › Keep summaries | select | opens its options: 5 years; 2 years; 10 years; 2 years |
| Keep summaries › 2 years › General | tab | is the one shown |
| Keep summaries › 2 years › Shift types | tab | changes what is shown |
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
| Keep summaries › 2 years › Show the machine unit next to packs | switch | says “Saved” |
| Keep summaries › 2 years › Keep summaries | select | opens its options: 5 years; 2 years; 10 years; 10 years |
| Keep summaries › 10 years › General | tab | is the one shown |
| Keep summaries › 10 years › Shift types | tab | changes what is shown |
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
| A run starts from a work order | switch | changes what is shown |
| Post stock when a run ends | switch | changes what is shown |
| Send stops as Downtime Entry | switch | changes what is shown |
| Set the Workstation status | switch | says “Saved” |
| Default cost center | select | opens its options: Main, KI |
| Default cost center › Main, KI › General | tab | changes what is shown |
| Default cost center › Main, KI › Shift types | tab | changes what is shown |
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
| Default cost center › Main, KI › Post stock when a run ends | switch | changes what is shown |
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
| Quiet hours › 22:00 to 06:00 › Shift types | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › Users | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › Roles and levels | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › Process templates | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › Hold templates | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › ERPNext | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › API and webhooks | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › WhatsApp | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › ThingsBoard | tab | changes what is shown |
| Quiet hours › 22:00 to 06:00 › Quiet hours | select | opens its options: 22:00 to 06:00; None |
| Quiet hours › 22:00 to 06:00 › Acknowledge by reply | switch | says “Saved” |
| Quiet hours › 22:00 to 06:00 › P1 alarm or interlock trip, on (one of 5) | switch | changes what is shown |
| Quiet hours › 22:00 to 06:00 › Send a test | button | says “A test went to your own number” |
| Quiet hours › None | option | opens a window |
| Quiet hours › None › General | tab | changes what is shown |
| Quiet hours › None › Shift types | tab | changes what is shown |
| Quiet hours › None › Users | tab | changes what is shown |
| Quiet hours › None › Roles and levels | tab | changes what is shown |
| Quiet hours › None › Process templates | tab | changes what is shown |
| Quiet hours › None › Hold templates | tab | changes what is shown |
| Quiet hours › None › ERPNext | tab | changes what is shown |
| Quiet hours › None › API and webhooks | tab | changes what is shown |
| Quiet hours › None › WhatsApp | tab | changes what is shown |
| Quiet hours › None › ThingsBoard | tab | changes what is shown |
| Quiet hours › None › Quiet hours | select | opens its options: 22:00 to 06:00; None |
| Quiet hours › None › Acknowledge by reply | switch | says “Saved” |
| Quiet hours › None › P1 alarm or interlock trip, on (one of 5) | switch | changes what is shown |
| Quiet hours › None › Send a test | button | says “A test went to your own number” |
| Acknowledge by reply | switch | says “Saved” |
| P1 alarm or interlock trip, on (one of 5) | switch | changes what is shown |

### Frappe Factory: Settings, ThingsBoard

`/settings`, board `CompanyTB`

| Control | Kind | What it does |
| --- | --- | --- |
| Test connection | button | says “It answered in 0.4 s” |
| Close | button | works, and closes |
| Server | field | can be filled in |
| Replace key | button | opens a window |

## Plant settings: the live page and its units

### Frappe Factory: Plant settings, Plant page, water

`/plants/koyo-1/settings`, board `SettingsPlantPage`

| Control | Kind | What it does |
| --- | --- | --- |
| Close | button | works, and closes |
| Lead, options (one of 6) | button | opens a menu |
| Lead, options › Move up | menu item | changes what is shown |
| Lead, options › Move down | menu item | changes what is shown |
| Lead, options › Remove | menu item | says “Removed” |
| This shift, Show (one of 2) | switch | changes what is shown |
| Number 1 (one of 4) | select | opens its options: Downtime |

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
| Reject reasons | tab | changes what is shown |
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
| Ask for a reason after › 2 min › Reject reasons | tab | changes what is shown |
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
| P1 alarms, In app (one of 5) | switch | changes what is shown |
| P1 alarms, WhatsApp (one of 5) | switch | changes what is shown |
| P1 alarms, Email (one of 5) | switch | changes what is shown |
| Escalate when nobody answers | switch | says “Saved” |
| Quiet hours | switch | changes what is shown |

### Frappe Factory: Plant settings, WhatsApp

`/plants/koyo-1/settings`, board `SettingsWhatsApp`

| Control | Kind | What it does |
| --- | --- | --- |
| Close | button | works, and closes |
| Koyo 1 floor group | switch | says “Saved” |
| Maintenance group | switch | changes what is shown |
| Supervisor on shift | switch | changes what is shown |
| Acknowledge by reply | switch | changes what is shown |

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
| Alarms and trips › Always › Reject reasons | tab | changes what is shown |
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
| Alarms and trips › 10 years › Reject reasons | tab | changes what is shown |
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
| Kiosk sessions › 2 years › Reject reasons | tab | changes what is shown |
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
| Kiosk sessions › 1 year › Reject reasons | tab | changes what is shown |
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
| Kiosk sessions › 5 years › Reject reasons | tab | changes what is shown |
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
| Test now | button | says “It answered in 0.4 s” |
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
| Update open screens every › 2 s › Reject reasons | tab | changes what is shown |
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
| Update open screens every › 2 s › Site | field | can be filled in |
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
| Update open screens every › 1 s › Reject reasons | tab | changes what is shown |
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

`/kiosks/koyo-1-t02/screen`, board `KioskEdit`

| Control | Kind | What it does |
| --- | --- | --- |
| Kiosks | link | goes to `/kiosks/view` |
| Filling hall T-02 | link | goes to `/kiosks/koyo-1-t02` |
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
| Add a block › AreaThe live drawing of the areas the person wor | menu item | works, and closes |
| Add a block › CallCalls a person or sounds the siren | menu item | works, and closes |
| Plant message | button | changes what is shown |
| Fillers | button | changes what is shown |
| Why it stopped | button | changes what is shown |
| My areas | button | changes what is shown |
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
| Log rejects › F6 | button | changes what is shown |
| Log rejects › F7 | button | changes what is shown |
| Log rejects › F8 | button | changes what is shown |
| Log rejects › F9 | button | changes what is shown |
| Log rejects › F10 | button | changes what is shown |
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
| Report a fault › F6 | button | changes what is shown |
| Report a fault › F7 | button | changes what is shown |
| Report a fault › F8 | button | changes what is shown |
| Report a fault › F9 | button | changes what is shown |
| Report a fault › F10 | button | changes what is shown |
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
| I’m here | button | closes the window |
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
| Log rejects › F6 | button | changes what is shown |
| Log rejects › F7 | button | changes what is shown |
| Log rejects › F8 | button | changes what is shown |
| Log rejects › F9 | button | changes what is shown |
| Log rejects › F10 | button | changes what is shown |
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
| Report a fault › F6 | button | changes what is shown |
| Report a fault › F7 | button | changes what is shown |
| Report a fault › F8 | button | changes what is shown |
| Report a fault › F9 | button | changes what is shown |
| Report a fault › F10 | button | changes what is shown |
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
| Process | choice | is the one shown |
| Packing | choice | changes what is shown |
| Power | choice | changes what is shown |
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
| Report a fault › RJ-1 | button | changes what is shown |
| Report a fault › P-301 | button | changes what is shown |
| Report a fault › DP-A | button | changes what is shown |
| Report a fault › DP-B | button | changes what is shown |
| Report a fault › DP-C | button | changes what is shown |
| Report a fault › CF-301 | button | changes what is shown |
| Report a fault › UV-301 | button | changes what is shown |
| Report a fault › P-401 | button | changes what is shown |
| Report a fault › P-501 | button | changes what is shown |
| Report a fault › IX-501 | button | changes what is shown |
| Report a fault › LCP-1 | button | changes what is shown |
| Report a fault › F1 | button | changes what is shown |
| Report a fault › F2 | button | changes what is shown |
| Report a fault › F3 | button | changes what is shown |
| Report a fault › F4 | button | changes what is shown |
| Report a fault › F5 | button | changes what is shown |
| Report a fault › F6 | button | changes what is shown |
| Report a fault › F7 | button | changes what is shown |
| Report a fault › F8 | button | changes what is shown |
| Report a fault › F9 | button | changes what is shown |
| Report a fault › F10 | button | changes what is shown |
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
| Request a spare part › For job › MNT-0088, F9 › Jaw heater 220 V 400 W, Quantity (one of 2) | field | can be filled in |
| Request a spare part › For job › MNT-0088, F9 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0088, F9 › Request | button | says “Material Request sent to ERPNext” |
| Request a spare part › For job › MNT-0090, CF-102 | option | opens a window |
| Request a spare part › For job › MNT-0090, CF-102 › For job | select | opens its options |
| Request a spare part › For job › MNT-0090, CF-102 › Jaw heater 220 V 400 W, Quantity (one of 2) | field | can be filled in |
| Request a spare part › For job › MNT-0090, CF-102 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0090, CF-102 › Request | button | says “Material Request sent to ERPNext” |
| Request a spare part › For job › MNT-0091, DP-1 | option | opens a window |
| Request a spare part › For job › MNT-0091, DP-1 › For job | select | opens its options |
| Request a spare part › For job › MNT-0091, DP-1 › Jaw heater 220 V 400 W, Quantity (one of 2) | field | can be filled in |
| Request a spare part › For job › MNT-0091, DP-1 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0091, DP-1 › Request | button | says “Material Request sent to ERPNext” |
| Request a spare part › For job › No job | option | opens a window |
| Request a spare part › For job › No job › For job | select | opens its options |
| Request a spare part › For job › No job › Jaw heater 220 V 400 W, Quantity (one of 2) | field | can be filled in |
| Request a spare part › For job › No job › Now | button | changes what is shown |
| Request a spare part › For job › No job › Today | button | changes what is shown |
| Request a spare part › For job › No job › Tomorrow | button | changes what is shown |
| Request a spare part › For job › No job › Add part | button | changes what is shown |
| Request a spare part › For job › No job › Cancel | button | works, and closes |
| Request a spare part › For job › No job › Request | button | says “Material Request sent to ERPNext” |
| Request a spare part › Jaw heater 220 V 400 W, Quantity (one of 2) | field | can be filled in |
| Request a spare part › Now | button | changes what is shown |
| Request a spare part › Today | button | changes what is shown |
| Request a spare part › Tomorrow | button | changes what is shown |
| Request a spare part › Add part | button | changes what is shown |
| Request a spare part › Cancel | button | works, and closes |
| Request a spare part › Request | button | says “Material Request sent to ERPNext” |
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
| Process | choice | is the one shown |
| Packing | choice | changes what is shown |
| Power | choice | changes what is shown |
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
| Report a fault › RJ-1 | button | changes what is shown |
| Report a fault › P-301 | button | changes what is shown |
| Report a fault › DP-A | button | changes what is shown |
| Report a fault › DP-B | button | changes what is shown |
| Report a fault › DP-C | button | changes what is shown |
| Report a fault › CF-301 | button | changes what is shown |
| Report a fault › UV-301 | button | changes what is shown |
| Report a fault › P-401 | button | changes what is shown |
| Report a fault › P-501 | button | changes what is shown |
| Report a fault › IX-501 | button | changes what is shown |
| Report a fault › LCP-1 | button | changes what is shown |
| Report a fault › F1 | button | changes what is shown |
| Report a fault › F2 | button | changes what is shown |
| Report a fault › F3 | button | changes what is shown |
| Report a fault › F4 | button | changes what is shown |
| Report a fault › F5 | button | changes what is shown |
| Report a fault › F6 | button | changes what is shown |
| Report a fault › F7 | button | changes what is shown |
| Report a fault › F8 | button | changes what is shown |
| Report a fault › F9 | button | changes what is shown |
| Report a fault › F10 | button | changes what is shown |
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
| Request a spare part › For job › MNT-0088, F9 › Jaw heater 220 V 400 W, Quantity (one of 2) | field | can be filled in |
| Request a spare part › For job › MNT-0088, F9 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0088, F9 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0088, F9 › Request | button | says “Material Request sent to ERPNext” |
| Request a spare part › For job › MNT-0090, CF-102 | option | opens a window |
| Request a spare part › For job › MNT-0090, CF-102 › For job | select | opens its options |
| Request a spare part › For job › MNT-0090, CF-102 › Jaw heater 220 V 400 W, Quantity (one of 2) | field | can be filled in |
| Request a spare part › For job › MNT-0090, CF-102 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0090, CF-102 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0090, CF-102 › Request | button | says “Material Request sent to ERPNext” |
| Request a spare part › For job › MNT-0091, DP-1 | option | opens a window |
| Request a spare part › For job › MNT-0091, DP-1 › For job | select | opens its options |
| Request a spare part › For job › MNT-0091, DP-1 › Jaw heater 220 V 400 W, Quantity (one of 2) | field | can be filled in |
| Request a spare part › For job › MNT-0091, DP-1 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0091, DP-1 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0091, DP-1 › Request | button | says “Material Request sent to ERPNext” |
| Request a spare part › For job › No job | option | opens a window |
| Request a spare part › For job › No job › For job | select | opens its options |
| Request a spare part › For job › No job › Jaw heater 220 V 400 W, Quantity (one of 2) | field | can be filled in |
| Request a spare part › For job › No job › Now | button | changes what is shown |
| Request a spare part › For job › No job › Today | button | changes what is shown |
| Request a spare part › For job › No job › Tomorrow | button | changes what is shown |
| Request a spare part › For job › No job › Add part | button | changes what is shown |
| Request a spare part › For job › No job › Cancel | button | works, and closes |
| Request a spare part › For job › No job › Request | button | says “Material Request sent to ERPNext” |
| Request a spare part › Jaw heater 220 V 400 W, Quantity (one of 2) | field | can be filled in |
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
| Pressing | choice | is the one shown |
| Refining | choice | changes what is shown |
| Bottling | choice | changes what is shown |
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
| Report a fault › SS-1 | button | changes what is shown |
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
| Report a fault › CP-1 | button | changes what is shown |
| Report a fault › LB-1 | button | changes what is shown |
| Report a fault › CT-1 | button | changes what is shown |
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
| Request a spare part › For job › MNT-0087, EX-3 › V-belt B-52, Quantity (one of 2) | field | can be filled in |
| Request a spare part › For job › MNT-0087, EX-3 › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0087, EX-3 › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0087, EX-3 › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0087, EX-3 › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0087, EX-3 › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0087, EX-3 › Request | button | says “Material Request sent to ERPNext” |
| Request a spare part › For job › MNT-0095, Deodorizer | option | opens a window |
| Request a spare part › For job › MNT-0095, Deodorizer › For job | select | opens its options |
| Request a spare part › For job › MNT-0095, Deodorizer › V-belt B-52, Quantity (one of 2) | field | can be filled in |
| Request a spare part › For job › MNT-0095, Deodorizer › Now | button | changes what is shown |
| Request a spare part › For job › MNT-0095, Deodorizer › Today | button | changes what is shown |
| Request a spare part › For job › MNT-0095, Deodorizer › Tomorrow | button | changes what is shown |
| Request a spare part › For job › MNT-0095, Deodorizer › Add part | button | changes what is shown |
| Request a spare part › For job › MNT-0095, Deodorizer › Cancel | button | works, and closes |
| Request a spare part › For job › MNT-0095, Deodorizer › Request | button | says “Material Request sent to ERPNext” |
| Request a spare part › For job › No job | option | opens a window |
| Request a spare part › For job › No job › For job | select | opens its options |
| Request a spare part › For job › No job › V-belt B-52, Quantity (one of 2) | field | can be filled in |
| Request a spare part › For job › No job › Now | button | changes what is shown |
| Request a spare part › For job › No job › Today | button | changes what is shown |
| Request a spare part › For job › No job › Tomorrow | button | changes what is shown |
| Request a spare part › For job › No job › Add part | button | changes what is shown |
| Request a spare part › For job › No job › Cancel | button | works, and closes |
| Request a spare part › For job › No job › Request | button | says “Material Request sent to ERPNext” |
| Request a spare part › V-belt B-52, Quantity (one of 2) | field | can be filled in |
| Request a spare part › Now | button | changes what is shown |
| Request a spare part › Today | button | changes what is shown |
| Request a spare part › Tomorrow | button | changes what is shown |
| Request a spare part › Add part | button | changes what is shown |
| Request a spare part › Cancel | button | works, and closes |
| Request a spare part › Request | button | says “Material Request sent to ERPNext” |
| Start a round | button | opens a window |
| Start a round › Leaks at the presses, Fine (one of 4) | switch | changes what is shown |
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
| Start › Lightest of 10, ml (one of 2) | field | can be filled in |
| Start › Note | field | can be filled in |
| Start › Cancel | button | works, and closes |
| Process | choice | is the one shown |
| Packing | choice | changes what is shown |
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
| Report a fault › BH-1 | button | changes what is shown |
| Report a fault › P-101 | button | changes what is shown |
| Report a fault › MMF-101 | button | changes what is shown |
| Report a fault › CF-102 | button | changes what is shown |
| Report a fault › DS-1 | button | changes what is shown |
| Report a fault › CF-201 | button | changes what is shown |
| Report a fault › P-201 | button | changes what is shown |
| Report a fault › RO-1 | button | changes what is shown |
| Report a fault › RJ-1 | button | changes what is shown |
| Report a fault › P-301 | button | changes what is shown |
| Report a fault › DP-A | button | changes what is shown |
| Report a fault › DP-B | button | changes what is shown |
| Report a fault › DP-C | button | changes what is shown |
| Report a fault › CF-301 | button | changes what is shown |
| Report a fault › UV-301 | button | changes what is shown |
| Report a fault › P-401 | button | changes what is shown |
| Report a fault › P-501 | button | changes what is shown |
| Report a fault › IX-501 | button | changes what is shown |
| Report a fault › LCP-1 | button | changes what is shown |
| Report a fault › F1 | button | changes what is shown |
| Report a fault › F2 | button | changes what is shown |
| Report a fault › F3 | button | changes what is shown |
| Report a fault › F4 | button | changes what is shown |
| Report a fault › F5 | button | changes what is shown |
| Report a fault › F6 | button | changes what is shown |
| Report a fault › F7 | button | changes what is shown |
| Report a fault › F8 | button | changes what is shown |
| Report a fault › F9 | button | changes what is shown |
| Report a fault › F10 | button | changes what is shown |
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
| H1, one less (one of 3) | button | changes what is shown |
| H1, trays of 30 (one of 3) | field | can be filled in |
| H1, one more (one of 3) | button | changes what is shown |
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
| Report a fault › H1-PAD | button | changes what is shown |
| Report a fault › H1-FEED | button | changes what is shown |
| Report a fault › H1-WATER | button | changes what is shown |
| Report a fault › H1-FAN1 | button | changes what is shown |
| Report a fault › H1-FAN2 | button | changes what is shown |
| Report a fault › H2 | button | changes what is shown |
| Report a fault › H2-PAD | button | changes what is shown |
| Report a fault › H2-FEED | button | changes what is shown |
| Report a fault › H2-WATER | button | changes what is shown |
| Report a fault › H2-FAN1 | button | changes what is shown |
| Report a fault › H2-FAN2 | button | changes what is shown |
| Report a fault › H3 | button | changes what is shown |
| Report a fault › H3-PAD | button | changes what is shown |
| Report a fault › H3-FEED | button | changes what is shown |
| Report a fault › H3-WATER | button | changes what is shown |
| Report a fault › H3-FAN1 | button | changes what is shown |
| Report a fault › H3-FAN2 | button | changes what is shown |
| Report a fault › H4 | button | changes what is shown |
| Report a fault › H4-PAD | button | changes what is shown |
| Report a fault › H4-FEED | button | changes what is shown |
| Report a fault › H4-WATER | button | changes what is shown |
| Report a fault › H4-FAN1 | button | changes what is shown |
| Report a fault › H4-FAN2 | button | changes what is shown |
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
| Test all | button | says “41 of 42 answered. No answer from EM-1” |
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
| Serial port | select | opens its options: COM2, 9600 8N1; None |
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
