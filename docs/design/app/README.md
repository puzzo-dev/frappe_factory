# Frappe Factory portal, in real frappe-ui

The pages of the Frappe Factory portal as a Vue 3 app on the real `frappe-ui` package, version 1.3.0, with sample data. Take the pages and components into the app's own `frontend/` as they are, then replace what is in `src/data/`.

Only the portal at `/factory` is drawn. The workspace comes from Frappe by itself.

**Built:** every page of the portal, the kiosk (OpsKiosk) and the edge box's own page (OpsEdge). [SCREENS.md](SCREENS.md) lists each page with its route and its boards.

```sh
npm install
npm run dev           # http://localhost:5173/factory
npm run check         # fails on anything that is not frappe-ui, see below
npm run canvas        # the app and its boards, into ../boards
npm run preview-page  # one HTML file, dist-artifact/page.html
```

The account menu has a Preview group: sign in as each role, and switch the sample data between live, loading, failed, empty and the plant's other states.

## Layout

The same split as Frappe CRM's `frontend/src`.

| Folder | Holds |
| --- | --- |
| `pages/` | One component per route |
| `components/`, `components/Layouts/` | Shared parts; the shell, sidebar, page header and account menu |
| `lists/` | One entry a list: its DocType, columns, quick filters, the filters it opens with, its Kanban and Gantt, actions and the page a row opens. `pages/List.vue` draws them all |
| `components/custom/` | The only parts that are not frappe-ui, listed below |
| `data/` | **The seam.** Each file has one composable and, at the top, the call that replaces it |
| `stores/`, `composables/`, `utils/` | The signed-in person; phone or desktop; CSV export |
| `sample/` | Sample records and the Preview menu. Delete it when `data/` is real |

A composable in `data/` returns what `useList` and `useCall` return: `{ data, loading, error, reload }`, with `data` null until it has loaded. No page or component imports `sample/`; the check fails if one does. Three things still need a line changed when `sample/` goes: `stores/session.js` (the user), `components/Layouts/accountMenu.js` (the Preview group) and the names and options in `data/plants.js`.

## How records belong together

Agreed with the user on 30 Dec 2026, after ERPNext and Frappe HRMS. Every DocType has one global list, and Plant is an ordinary record. There is no plant switcher and no menu inside a plant.

| Record | Links to | Plant and area come from |
| --- | --- | --- |
| Device, Kiosk, Position | Plant | Its own field |
| Tag | Device | The device |
| Production Run | Work Order, workstation, line | Its own field, set from the order |
| Reject, Quality Hold | Production Run | The run |
| Fault, Alarm, Interlock Trip, Maintenance Job, Machine Stop | Device. A stop and a trip also name the run they stopped | The device |
| Shift Assignment | Shift Type, Shift Location | The plant with that Shift Location |

- `sample/links.js` joins them for the sample data. In the app these are `fetch_from` fields or are set in `validate`, stored on the record, so a list can filter on them and User Permission on Plant works by itself.
- A plant, device or run shows what links to it, on its Connections tab or in tabs of its own. Each opens the global list with that record in the filter: `/alarms?plant=koyo-1&device=F9`.
- **Materials.** Everything used up is an Item. The rows are on the Work Order (`sample/boms.js`), and a run shows them read only.
- **Rejects.** The run's count and percentage are the sum of its Reject records, wherever they show. Nobody types them.
- **Faults.** Saving one makes its Maintenance Job and joins the stop that is open on that device (`logFault` in `sample/logged.js`). Its status is read from the job.
- **Kiosks.** What is logged there is saved through the same three functions as in the app, with the kiosk's name on the record.
- **Shifts.** They are HRMS's, read only: Shift Type and Shift Assignment, with the plant's Shift Location. A record gets its shift and date from its time. Without HRMS the app has its own two (`hasHRMS` in `stores/session.js`). There is no shift handover.

The whole table, and the DocTypes behind it, are in [`../../erd.md`](../../erd.md).

## The page header changes the view, the list holds the filters

A rule from the user, for every page, phone and kiosk included. The header reads Production / List, Production / Kanban or Production / Gantt. A filter never sits in that menu.

- **List** for every list. **Kanban** only for records with several statuses, one column a status. **Gantt** only for records that end or are valid for a time: an end date, an end time or both. A record that is still open runs to now. A list with only List shows no menu.
- Anything that filters (active, shelved, needs a reason, one plant) is a quick filter or a row in Filter. A list may open with a filter set, such as alarms that are not closed. It shows in Filter and can be cleared. A link can bring a filter: `/downtime?state=Needs a reason`.
- Another DocType is another list, with its own menu entry or route: runs and work orders, trips and interlocks, devices and tags.
- The view is in the path, as in CRM: `/production/view/kanban`. Filters and sort stay the same across the views.
- **One board, one plant.** The user, 30 Dec 2026: a Kanban works like the Task board of a project in ERPNext, and never shows another plant's work. The list's own Plant filter says which plant. It is the same filter as in the list, so it carries over and back. With no plant chosen the board shows nothing and asks for one; none is picked by default. A person who is given one plant has no Plant filter, and the board opens straight away. No drop moves a record to another plant.
- **The Kanban is built like Frappe CRM's.** A column has a dot, its name and its menu. A card has a title, then values without labels, then the record it belongs to. So a number on a card says what it counts: `{ key, label, text }` in `kanban.fields`. The plus stands only on the column a new record starts in (`kanban.add`). The list's Columns button shows and hides statuses.
- **The Gantt is frappe-gantt as it comes:** its bars, its popup, its Today button and its menu of scales. One row a record, in the list's own order and pages. `gantt` in each list says what starts and ends the bar, its name, what the popup says and the scale it opens on. The colour is the status, or `gantt.color` where the status says little, as on shift assignments.
- A card may only be dropped where nothing else is needed. Ending a run, releasing a hold or closing a trip needs its own page, so the card goes back and says so. The rule is `move` in each list's `kanban`.
- **To try in a real browser:** dragging a Kanban card, and dragging a Gantt bar. Both were built without one. Moving a card from its own menu, and a Gantt bar moved by made-up mouse events, worked on a simulated page.

[VIEWS.md](VIEWS.md) has the table of every list, its statuses, its start and end, and its views. `npm run check` writes it and fails on a filter in a page header, a view without the fields for it, or a list with several statuses and no Kanban or reason.

**Packages for this:** `frappe-gantt` 1.4.2, Frappe's own. Its classic `Gantt` class is used, coloured through its own `--g-*` variables. `vuedraggable`, as in Frappe CRM's Kanban.

## Every page follows the window

A rule from the user, 30 Dec 2026, after a page stopped short of the window: "fix all of them, i don't want the dev thinking that is normal". A page fills whatever it is opened in, from a phone to a wide desktop. Nothing is cut off, and the page never scrolls sideways.

| Window | Sidebar | Side panel | Lists | Charts and cards |
| --- | --- | --- | --- | --- |
| Under 640 px, phone | Tabs at the bottom | Under the page; a record's fields are its first tab | Rows with a title, a line and a status | One column |
| 640 to 1023 px, tablet | Icons, until the user opens it | Under the page; a record's fields are its first tab; behind a button in an editor | Columns keep a width they can be read at; the list scrolls, never the page | Two columns |
| 1024 to 1279 px, laptop | Icons, until the user opens it | Beside the page | The same | Two columns |
| 1280 px and over | Open | Beside the page | Text columns take what is left | Two or three; figures never in one long line of empty space |

- **The shell owns the width.** `PageWithPanel` and `RecordPage` place the panel, and no page sets a width of its own: no `max-w-*`, `container`, `mx-auto` or width in pixels. Use the space with more columns, not wider ones.
- **Write for the phone, then add.** `grid lg:grid-cols-2`, never `grid-cols-2` alone for blocks of text.
- **What can't shrink scrolls inside its own box**, with `overflow-x-auto` around it: a drawing, a board, a Gantt, a table with many columns.
- **Text gives way first.** `min-w-0` and `truncate` on the text in a row, `shrink-0` on badges, numbers and buttons.
- These stay smaller because they are not pages: dialogs, popovers, menus, toasts and the log in box. None is wider than the window.
- `isPhone`, `belowLg` and `belowXl` in `composables/screen.js` are for what CSS can't do, such as another component on a phone. Don't measure the window anywhere else.

`checks/width.mjs` reads every template and fails on a width that a page can't give up; what is allowed one is listed there with its reason. It can't see a page, so also open each new page at 390, 820, 1024, 1440 and 1920 pixels.

## A plant in ERPNext

Read in ERPNext version 15's source on 30 Dec 2026. ERPNext has no Plant field on a Work Order, so this is how a record finds its plant:

| Here | In ERPNext | How it belongs to the plant |
| --- | --- | --- |
| Plant | Plant Floor: `floor_name`, `company`, `warehouse` | Fields on the plant: company, plant floor and four warehouses |
| Device | Asset: `asset_name`, `item_code`, `asset_category`, `location`, `status` | The device's `plant`. One device for each asset; the asset's own fields are read, never copied |
| Line | Workstation: `plant_floor`, `workstation_type`, `status` | Its `plant_floor` |
| Work orders | Work Order: `production_item`, `bom_no`, `qty`, `produced_qty`, `planned_start_date`, `planned_end_date`, `status`, `source_warehouse`, `wip_warehouse`, `fg_warehouse`, `scrap_warehouse`, `company` | `fg_warehouse` is the plant's finished goods warehouse. List and count with that filter |
| Job cards | Job Card: `work_order`, `operation`, `workstation`, `for_quantity`, `total_completed_qty`, `expected_start_date`, `expected_end_date`, `status` | Its workstation's `plant_floor` |
| Production Run | Ours. One Work Order, one workstation | Its own `plant` field, set from the order. Its counts and times go to the Job Card, its good quantity to a Stock Entry of type Manufacture |

- Statuses are ERPNext's own words. Work Order: Draft, Submitted, Not Started, In Process, Completed, Stopped, Closed, Cancelled. Job Card: Open, Work In Progress, Partially Transferred, Material Transferred, On Hold, Submitted, Completed, Cancelled. A Kanban starts with the rare ones hidden; the Columns button brings them back.
- Nobody drags a work order or a job card. ERPNext sets both from job cards, time logs and stock entries.
- **With ERPNext, planning is ERPNext's.** The user, 30 Dec 2026: the BOM, the production plan and the work order are made there, and the Factory app shows a plant's work orders and starts runs from them. No page here makes one. A run has the plant's warehouses filled in.
- **Without ERPNext the app has its own Items, BOMs and work orders.** `hasERPNext` in `stores/session.js` is the one switch; [the design README](../README.md#with-erpnext-and-without-it) says what replaces each ERPNext record. Preview → Rice mill, no ERPNext shows it.
- Whoever plans needs two ERPNext roles, Manufacturing User and Manufacturing Manager: in version 15 only Manufacturing User may create and submit a Work Order and a Production Plan (read by the coordinating session in ERPNext's own files, 30 Dec 2026).
- Several plants may share a finished goods warehouse in ERPNext. Then a Work Order can't tell them apart, so Plant settings has to refuse a warehouse that another plant already uses. **To build.**
- **Product lines** are Plant Area records of type Line. `data/productLines.js` is where a page asks for them, and it hides the field, the column and the filter in a plant with one.

The Dashboard shows output, OEE, alarms, trips, holds, downtime, maintenance and work orders a row a plant, and each figure opens the list with that plant in the filter. Its five cards count plants, never records added up across plants.

## Settings

Settings open in frappe-ui's `SettingsDialog` over the page, as in CRM. The company's settings and a plant's are the same window (`components/Settings/`) with other panels. `/settings?tab=users` and `/plants/koyo-1/settings?tab=units` open it over the page you are on. A panel is data: sections of rows, a table or a choice. `components/FormDialog.vue` is the one form dialog, for a settings row and for the New button of every list. On a phone Settings are not offered.

## What each page needs

DocTypes and methods are the ones in `../../erd.md` and `../../trd.md` unless marked **new**.

| Page | Part | Comes from |
| --- | --- | --- |
| Dashboard | OEE, plan attainment, downtime, and the three charts | Shift Production Summary: `oee`, `good_qty`, `downtime_min`, grouped by plant and period; Machine Stop: `duration_min`, `planned`, Downtime Reason. **New** method `dashboard.get_figures(period, plant)`. OEE's target and the planned hours that weigh it are **new** fields |
| | Active alarms, open trips | Alarm: `status`, `acked_by`. Interlock Trip: `tripped_at`, `restarted_at` |
| | Work orders, shortages, inspections, production plan | ERPNext: Work Order, Quality Inspection, Production Plan. Leave these cards and the list out when a plant has no ERPNext |
| | Stopped plant alert | Interlock Trip: `steps` done of all, `tripped_at` |
| Any list | Rows, filters, sort, count | `useList` on the DocType in its `lists/` entry, and `frappe.client.get_count`. The call is written out at the top of `data/lists.js`. A saved view is Frappe's own List View Settings and List Filter |
| Plants | Cards and list | `plants.list()` from Plant Status: `state`, `good_qty_shift`, `open_alarms_p1` to `p3`, `last_seen`. OEE and the day's plan are **new** on it. What a plant runs on and its edge box are columns, from Factory Configuration and the box's own record |
| Plant | Pinned tags | `plant.get_snapshot(area)`, Tag: `label`, `unit`, `lo`, `hi`, `lo_lo`, `hi_hi`; the last 60 minutes from `plant.get_series`. Which tags are pinned, and their order, is a **new** record per plant |
| | Alert at the top | The open Interlock Trip, else the worst Alarm, else `last_seen` |
| | Layout | The plant's `layout`, its Devices and HMI Symbol |
| | This shift | Production Run: `good_qty`; the sum of its Rejects; Machine Stop; the plan from Work Order |
| | Charts | `plant.get_series` with the tag's limits as reference lines; good output an hour from the counter tag |
| | Active alarms, Acknowledge | Alarm with its Alarm Definition; `alarms.acknowledge(alarm, comment)` |
| | Tags | Every Tag of the plant's devices, with its last value and quality |
| | Trends | `plant.get_series(tags, from, to)`; a saved set is **new** |
| | Connections | `frappe.client.get_count` on each DocType, with the plant in the filter |
| Production run | Materials | Work Order Item of its order, read only |
| | Rejects, holds, stops | Reject, Quality Hold and Machine Stop, with the run in the filter |
| | On shift | Shift Assignment at the plant's Shift Location, on the run's date and Shift Type |
| Reject, Fault | Fields, form | Reject and Fault, both **new**. `after_insert` of Fault makes the Maintenance Job |
| Shift assignments | List, record | HRMS: Shift Assignment. Factory Shift Assignment without it |
| Items, BOMs | List, record | Factory Item and Factory BOM. Only without ERPNext; with it they are hidden |
| Work order | Materials, job cards, runs | Work Order with its Work Order Items; Job Card and Production Run with the order in the filter. No overview tab: it would repeat the others |
| Job card | Time logs, runs, materials, scrap | Job Card: its time logs, `items` and `scrap_items`, and the Production Run of its workstation and order. ERPNext fills `items` only when materials are moved against the job card. Read only |
| Interlock | Rule, trips | The Alarm Definitions that trip, and the Interlock Trips that link to each |
| Config version | What changed | `Edge Config`, one numbered version a save (`trd.md`) |
| Maintenance job | Steps, parts | Maintenance Job with its steps; parts are a Stock Entry of type Material Issue |
| Device, tag, symbol | Details, used by | Device, Tag, HMI Symbol, and the Asset through the ERPNext link. "Used by" is **new**: `layout.where_used` |
| Position | Checks, records, people | Factory Position, Floor Check |
| New plant | Steps | Plant as a draft, Process Template, the Assets of a location, a pairing code for the box |
| Kiosk | Blocks | `kiosk.get(code)` for the Kiosk, then the socket. Records go to the box |
| Edge box | Every page | The agent's local endpoints on the box, not Frappe |
| Sidebar | Counts | **New**: one call for open alarms, trips, holds and stops with no reason |
| Settings | Company | Frappe Factory Settings, User and Role, Process Template, Quality Hold Template, ERPNext Settings, Webhook, WhatsApp |
| | Plant | Plant with the ERPNext links above, Factory Position, Floor Check, Kiosk, Shift Type, Downtime Reason, Alarm Definition, Factory Notification, ERPNext Connector. `units` and `reading_units` per plant are **new** |
| Session | Level and rights | The user's roles, and their User Permissions on Plant |

Rights are checked on the server. Hiding a button for a shift supervisor is only so they don't press something that would be refused.

## Custom parts

| Part | Why |
| --- | --- |
| `components/custom/SymbolDrawing.vue` | One symbol of the library, drawn from its JSON |
| `components/custom/PlantDrawing.vue` | The one renderer of plant layouts. frappe-ui has charts but no process diagram. See "Plant drawings" |
| `components/custom/LayoutCanvas.vue` | The drawing surface of the layout editor, around `PlantDrawing` |

The kiosk's PIN pad and its big answer buttons are frappe-ui Buttons.

## Kiosks

A Kiosk is one tablet at one plant. The user, 30 Dec 2026: it is a DocType like any other, with fields and "some form of json too to show what part of the plant each kiosk users manage". Records are in `hmi/kiosks/<code>.json`, held by `hmi/kiosk.schema.json`. Two fields are JSON:

- `manages`: for each position on the tablet, its people and the devices of the plant they look after.
- `blocks`: what the screen shows. Twelve kinds: message, machines and areas, readings, count, check, record, round, jobs, stop reasons, held product, layout and call. They fit any factory; what makes a kiosk a water plant's or a poultry farm's is the names, the checks and the settings. Stop reasons come from the plant's Downtime Reasons and are not kept on the block.

- `components/Kiosk/KioskScreen.vue` is the one renderer. The tablet (`pages/Kiosk.vue`), the builder and its preview (`pages/KioskEdit.vue`) and the record all use it.
- `shown_to` on a block lists the positions that see it. Empty is everyone. It never gives a right: those come from the person's Frappe role and are checked on the server.
- Signing in is a Frappe user with a PIN, both checked on the plant's box, so it works without internet. A person with two positions says which one. Forms carry the person's name.
- Buttons on a tablet are 48 px high or more, and one of a few answers is `PickOne.vue`, not a dropdown.
- `checks/hmi.mjs` holds each kiosk to the schema, and to positions, devices and layouts that exist.

**To build:** the values a block shows are named by a source such as `{device}.STATE`. The server turns a source into a tag or into a number it adds up itself, such as good count, rate or lay rate.

## New plant, and Duplicate

`pages/NewPlant.vue` is one page with steps, and each step is a form as data in `sample/newPlant.js`. A Process Template fills in units, alarm definitions, downtime reasons, positions, checks and kiosks. A type of factory with no template gets four more steps (positions, checks, kiosks, template), and can be kept as a template at the end. The Devices step lists the ERPNext Assets at the plant's location: each one kept becomes a Device with a code and an icon. **To build:** the draft is saved after each step, so "Finish later" works; `plant.create(draft)` makes everything in one transaction.

A plant is not copied from another one and has no way back to a template. The user, 30 Dec 2026: "no 2 plants are the same", "but we can always use doctype item duplicate". So the plant and the kiosk have Frappe's Duplicate in their menu, and it behaves as Frappe's does: a new record opens with the copied fields, and nothing exists until it is saved.

| DocType | Fields to mark **No Copy** | What a duplicate then has |
| --- | --- | --- |
| Plant | `plant_name`, `plant_code`, `address`, `edge_box`, `plant_floor`, `source_warehouse`, `wip_warehouse`, `fg_warehouse`, `scrap_warehouse`, `pinned_tags`, `layout_version`, `layout_draft`, `layout_draft_status`, `layout_draft_by` | Industry, company, plant head, time zone, where it runs, the shift numbers and `layout`. No devices, tags, kiosks or process flow: those are records of the first plant that link to it, and Duplicate copies one record |
| Kiosk | `kiosk_code`, `title`, `tablet` | Plant, place, sign-in rules, `manages` and `blocks` |
| Device | `device_code`, `asset`, `edge_device` | Icon and what it shows. An asset has one device, so it can't be copied |

- `plant_code`, `kiosk_code` and `Device.asset` are unique, so a copy without a new value is refused on save.
- The copied `layout` names devices by their code. Until the new plant has a device with that code its place is drawn as a dashed box, and the layout can't be published.
- When a duplicated kiosk goes to another plant, devices, tags, positions and layouts that plant doesn't have are left out of the two JSON fields, and the form names them. People are never taken along to another plant.
- Read: Frappe's page on duplicating a record, and that a field marked No Copy stays empty. **Not read, to check in Frappe's code:** that child rows are copied, and that `name`, `amended_from` and `docstatus` are reset.

## The edge box

OpsEdge is its own app on the plant's box, and `pages/edge/` are its pages. The user, 30 Dec 2026: "its the edge that sends the data that the factory app reads, the factory app shouldnt read from the modbus directly", and "the edge is where the timescaledb lives". It is served on the plant network with technician accounts of its own, so it opens without internet and without Frappe.

| | OpsEdge, on the box | Frappe Factory |
| --- | --- | --- |
| Device | Protocol, address, PLC, how often it is read, scan | The ERPNext Asset, the icon, which edge device it reads from, whether data arrives |
| Tag | Register, scaling, deadband, live value | Name, unit, decimals, how it shows, which edge tag it is. Limits are its Alarm Definitions |
| Readings | Kept in TimescaleDB on the box, with how long; sent on when the link is back | Asked for from the box for a trend. No page sets up a database |

Turning machines on and off is OpsEdge's too, and only its: `Machines.vue`, `Commands.vue` and `Control.vue`, with the rules in [the design README](../README.md#turning-machines-on-and-off). In `sample/edgeControl.js` the machines answer by themselves after a moment, refuse or don't answer, so every case can be seen.

A plant on ThingsBoard has no OpsEdge. `sourceOf(plant)` and `toolOf(plant)` in `data/hmi.js` give the words and the state for either, so no page asks which one it is.

No page of one shows the other's settings. `checks/hmi.mjs` fails when a Factory page names a protocol, a register or the readings database.

## Plant drawings

A plant drawing is data, not a picture. `PlantDrawing.vue` takes three things and draws them; no plant has an SVG of its own, and `checks/hmi.mjs` fails if one appears.

| What | Where here | In the app |
| --- | --- | --- |
| Layout: which devices stand where, and the connections between them. Nothing else: no text, no product | `layout` in `hmi/plants/<plant>.json`, `layout.schema.json` | The JSON field `layout` of the Plant |
| Devices: asset, icon, what the drawing shows of it | `hmi/devices/<plant>.json`, `device.schema.json` | Device |
| Assets | `hmi/assets/<plant>.json`, `asset.schema.json` | ERPNext's Asset, read only |
| Symbol library: drawing, ports, parts that react | `hmi/symbols/*.json`, `symbol.schema.json` | HMI Symbol with HMI Symbol Port and HMI Symbol Binding |
| Kinds of connection: pipe, chute, belt, duct, power, signal | `hmi/connections.json` | the same file, shipped with the app |
| Tags: device, label, unit, decimals; limits as the server joins them from the Alarm Definitions | `hmi/tags/<plant>.json`, `tag.schema.json` | Tag, Alarm Definition |
| What the box reads and how, Koyo 1 only | `hmi/edge/koyo-1.json`, `edge.schema.json` | OpsEdge's own configuration |
| Values of this moment, with their quality, and active alarms | `hmi/samples/<plant>.<state>.json`, `values.schema.json` | the live socket |
| Process flow: which asset feeds which | `hmi/flows/<plant>.json`, `flow.schema.json` | Process Flow with Process Flow Link |

The code in `src/hmi` has no Vue in it, so the page, the editor, the kiosk and the checks share it:

- `assets.js` joins a saved layout with the devices into the `items` the rest works with, and turns them back to save. A device brings its icon, its state rules and its figures to every drawing.
- `engine.js` reads a layout with the values and says what each item and line shows. Rules are read in order and the first that holds gives the state: running, stopped, fault or blocked. Offline, old value and not measured come from a value's quality, never from a rule. A part with no signal of its own follows others.
- `looks.js` is the one table of what a state changes. Symbols carry `ff-*` classes and no colours.
- `geometry.js` finds ports after size, flip and rotation, and routes a line between two of them.
- `validate.js` lists what the editor refuses to publish: loose ends, ports and symbols that don't exist, tags the plant doesn't have. It also compares a layout with the process flow.
- `generate.js` makes a draft layout from the flow.

Koyo 1 is drawn from one layout with three sets of values: `koyo-1.running`, `koyo-1.alert` and `koyo-1.tripped`. The check holds that only the parts that should change do.

The layout editor (`pages/LayoutEditor.vue`, `components/LayoutEditor/`, `stores/layoutEditor.js`) edits the layout's JSON and nothing else. Every change goes through one `change` call, which gives undo and redo. The toolbar, palette, panels and dialogs are frappe-ui; `components/custom/LayoutCanvas.vue` adds the grid, dragging and joining ports around the same `PlantDrawing.vue` the plant page uses. A draft can hold a loose end; publishing is refused until it is joined. `src/hmi/diff.js` words what changed, and puts two drafts together when someone else published first.

What the DocTypes in `docs/trd.md` and `docs/erd.md` don't have yet and this needs:

- Plant: the JSON fields `layout` and `layout_draft`, with `layout_version`. They replace Plant Floor Layout and Plant Floor Widget.
- Device: `asset`, `symbol`, `symbol_version`, `part_of`, `edge_device` and `shows` (state rules, level, figures).
- HMI Symbol: named places for figures (`slots`) and other words for a state (`states`), such as Open for a valve.
- HMI Symbol: the moving parts are found by class instead of id, because one symbol stands on a page many times.
- Tag value quality in the socket message, so that an old value never looks live.

## Where the patterns come from

| Page | Follows |
| --- | --- |
| Shell, sidebar, phone tabs | Frappe CRM: 240 px sidebar, app menu at the top, flat list with small icons, Collapse at the bottom. Built with `DesktopShell`, `Sidebar` and `MobileShell`, as in the Tickets recipes |
| Dashboard | Frappe CRM's: Refresh in the page header, a filter row under it, five `NumberCard`s a row, then charts two across in `ChartCard` at `h-80` |
| Any list | The CRM site's list: breadcrumbs and the view menu in the header (Production / List), quick filters at the start of the row, then Refresh, Filter, Sort, Columns and More, a gray header bar with checkboxes, 40 px rows that open the record, an action bar for picked rows, and a footer with 20, 50, 100, Load More and the count. It is `ListView` from `frappe-ui/experimental`, the component that CRM site uses. frappe-ui calls it parked until `frappe-ui/list` has columns set by data, so it is used in one file only, `pages/List.vue`. A phone gets `frappe-ui/list` rows |
| Plant cards | Name and status on one line, then output against the plan, which leads, then OEE and alarms in columns that end at the card's edge. The same places on every card; a figure that is not known is a dash |
| Plant | Content with a 20rem panel on the right, as a CRM record |

### Where it differs from Frappe CRM on purpose

The user's own CRM site was the reference on 30 Dec 2026.

- **Cards have a thin border, CRM's have a soft shadow.** That is an older frappe-ui. 1.3.0 draws them as they are here, and nothing overrides it.
- **OEE, plan attainment and downtime show their change** since the period before, in red or green. It is `NumberCard`'s own `delta`. The other cards are a label and a number, and hovering says what the number counts.
- **A stopped plant gets an Alert above the cards.** CRM has nothing that urgent.
- **Pinned tags carry their limit and a small trend**, because a reading means nothing without its limit.
- **Plants opens as cards**, with List one click away. The user asked for a card per plant.
- **The plant page has its panel on the right**, like a CRM deal and unlike a contact, because the live drawing needs the room and is read first.
- **Downtime has no timeline or reasons tab.** Reasons are a chart on the dashboard and a column to sort and filter by.
- **Notifications are not in the sidebar.** The user put them in the app menu; they come with that menu's own round.

frappe-ui's recipes cap a dashboard's width. Every page here fills the space beside the sidebar instead, as the user decided and as CRM does.

## Versions

`frappe-ui` 1.3.0 on Frappe v15 and v16, from reading the sources on 30 Dec 2026. Not run on a site.

- Insights is on the 1.3.0 code and allows Frappe 15 to 17, so that pair is in use.
- `useList`, `useDoc` and `useCall` call `/api/v2/document` and `/api/v2/method`. Frappe v15.133 has both.
- CRM is not proof for v15: its branch with 1.3.0 needs Frappe 16.63 or later, and its branch that allows v15 is on 1.0.0-rc.2.
- `architecture.md` says `createResource` and `createListResource`. frappe-ui's own guide for new code is `useCall`, `useList` and `useDoc`.

## The check

`npm run check` reads every template and fails on:

- a raw `button`, `input`, `select`, `table`, link or other control, a drawn `svg` or `canvas`, or a click handler on a plain element, outside the custom parts
- a component that is not from frappe-ui or this app
- a colour that is not one of frappe-ui's tokens
- a page that reads sample data directly
- a page or a block with a width of its own, see [Every page follows the window](#every-page-follows-the-window)
- a board whose route has no page

`checks/views.mjs` also holds that every list is global with Plant among its first filters. `checks/screens.mjs` holds that every board starts on a page that exists.

It proves where components come from. It does not prove that a page looks right; that takes looking.
