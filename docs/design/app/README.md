# Frappe Factory portal, in real frappe-ui

The pages of the Frappe Factory portal as a Vue 3 app on the real `frappe-ui` package, version 1.3.0, with sample data. Take the pages and components into the app's own `frontend/` as they are, then replace what is in `src/data/`.

Only the portal at `/factory` is drawn. The workspace comes from Frappe by itself.

**Built:** every page of the portal, the kiosk (OpsKiosk) and the edge box's own page (OpsEdge). [SCREENS.md](SCREENS.md) lists each page with its route and states.

```sh
npm install
npm run dev           # http://localhost:5173/factory
npm run check         # fails on anything that is not frappe-ui, see below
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


## The page header changes the view, the list holds the filters

A rule from the user, for every page, phone and kiosk included. The header reads Production / List, Production / Kanban or Production / Gantt, with the plant's name in front inside a plant. A filter never sits in that menu.

- **List** for every list. **Kanban** only for records with several statuses, one column a status. **Gantt** only for records that end or are valid for a time: an end date, an end time or both. A record that is still open runs to now. A list with only List shows no menu.
- Anything that filters (active, shelved, needs a reason, one plant) is a quick filter or a row in Filter. A list may open with a filter set, such as alarms that are not closed. It shows in Filter and can be cleared. A link can bring a filter: `/downtime?state=Needs a reason`.
- Another DocType is another list, with its own menu entry or route: runs and work orders, trips and interlocks, devices and tags.
- The view is in the path, as in CRM: `/production/view/kanban`. Filters and sort stay the same across the views.
- **One board, one plant.** The user, 30 Dec 2026: a Kanban works like the Task board of a project in ERPNext, and never shows another plant's work. Across plants the list's own Plant filter says which plant. It is the same filter as in the list, so it carries over and back. With no plant chosen the board shows nothing and asks for one; none is picked by default. Inside a plant the board opens straight away and there is no Plant filter. No drop moves a record to another plant.
- Across plants a Gantt has one group a plant.
- A card may only be dropped where nothing else is needed. Ending a run, releasing a hold or closing a trip needs its own page, so the card goes back and says so. The rule is `move` in each list's `kanban`.

[VIEWS.md](VIEWS.md) has the table of every list, its statuses, its start and end, and its views. `npm run check` writes it and fails on a filter in a page header, a view without the fields for it, or a list with several statuses and no Kanban or reason.

**Packages for this:** `frappe-gantt` 1.4.2, Frappe's own. Its `timeline` entry is the one behind Desk's Gantt view, and it already uses Frappe's design tokens. `vuedraggable`, as in Frappe CRM's Kanban.

## A plant in ERPNext

Read in ERPNext version 15's source on 30 Dec 2026. ERPNext has no Plant field on a Work Order, so this is how a record finds its plant:

| Here | In ERPNext | How it belongs to the plant |
| --- | --- | --- |
| Plant Area | Plant Floor: `floor_name`, `company`, `warehouse` | Plant settings, General, In ERPNext: company, plant floor and four warehouses |
| Plant Asset | Workstation: `plant_floor`, `workstation_type`, `status` | Its `plant_floor` |
| Work orders | Work Order: `production_item`, `bom_no`, `qty`, `produced_qty`, `planned_start_date`, `planned_end_date`, `status`, `source_warehouse`, `wip_warehouse`, `fg_warehouse`, `scrap_warehouse`, `company` | `fg_warehouse` is the plant's finished goods warehouse. List and count with that filter |
| Job cards | Job Card: `work_order`, `operation`, `workstation`, `for_quantity`, `total_completed_qty`, `expected_start_date`, `expected_end_date`, `status` | Its workstation's `plant_floor` |
| Production Run | Ours. One Work Order, one workstation, one shift | The plant it was started in. Its counts and times go to the Job Card, its good quantity to a Stock Entry of type Manufacture |

- Statuses are ERPNext's own words. Work Order: Draft, Submitted, Not Started, In Process, Completed, Stopped, Closed, Cancelled. Job Card: Open, Work In Progress, Partially Transferred, Material Transferred, On Hold, Submitted, Completed, Cancelled. A Kanban starts with the rare ones hidden; Add column brings them back.
- Nobody drags a work order or a job card. ERPNext sets both from job cards, time logs and stock entries.
- A run or a work order started from a plant has that plant's warehouses filled in.
- Several plants may share a finished goods warehouse in ERPNext. Then a Work Order can't tell them apart, so Plant settings has to refuse a warehouse that another plant already uses. **To build.**
- Without ERPNext a plant has runs and no work orders or job cards.

The Dashboard shows output, OEE, alarms, trips, holds, downtime, maintenance and work orders a row a plant, and each figure opens that plant's own list. Its five cards count plants, never records added up across plants.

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
| Plants | Cards and list | `plants.list()` from Plant Status: `state`, `good_qty_shift`, `open_alarms_p1` to `p3`, `last_seen`. OEE and the day's plan are **new** on it. What a plant runs on and its edge box are columns, from Factory Configuration and IoT Device Registry |
| Plant | Pinned tags | `plant.get_snapshot(area)`, Tag: `label`, `unit`, `lo`, `hi`, `lo_lo`, `hi_hi`; the last 60 minutes from `plant.get_series`. Which tags are pinned, and their order, is a **new** record per plant |
| | Alert at the top | The open Interlock Trip, else the worst Alarm, else `last_seen` |
| | Layout | Plant Floor Layout with its widgets, and HMI Symbol |
| | This shift | Production Run: `good_qty`, `reject_qty`; Machine Stop; the plan from Work Order |
| | Charts | `plant.get_series` with the tag's limits as reference lines; good output an hour from the counter tag |
| | Active alarms, Acknowledge | Alarm with its Alarm Definition; `alarms.acknowledge(alarm, comment)` |
| | Power, time left | Resource Meter: `low_level`, `capacity`; Resource Reading. Time left is worked out on the server |
| Resources | Tanks, power, consumables | Resource Meter, Bin and Item in ERPNext; the Utilities layout for power. Request makes a Material Request, a refill a Stock Entry |
| Trends | Charts, sets | `plant.get_series(tags, from, to)`; a saved set is **new** |
| Maintenance job | Steps, parts | Maintenance Job with its steps; parts are a Stock Entry of type Material Issue |
| Device, tag, symbol | Details, used by | IoT Device Registry, Tag, HMI Symbol. "Used by" is **new**: `layout.where_used` |
| Position, setup | Checks, what the plant changed | Factory Position, Floor Check; `setup.compare(name)` is **new** and sets a plant against its Process Template |
| New plant | Steps | Plant Area as a draft, Process Template, a pairing code for the box |
| Kiosk | Blocks | `kiosk.get(code)` for the Kiosk Profile, then the socket. Records go to the box |
| Edge box | Every page | The agent's local endpoints on the box, not Frappe |
| Sidebar | Counts | **New**: one call for open alarms, trips, holds and stops with no reason |
| Settings | Company | Frappe Factory Settings, User and Role, Process Template, Quality Hold Template, ERPNext Settings, Webhook, WhatsApp |
| | Plant | Plant Area with the ERPNext links above, Factory Position, Floor Check, Kiosk Profile, Shift Type, Downtime Reason, Alarm Definition, Factory Notification, ERPNext Connector. `units` and `reading_units` per plant are **new** |
| Session | Level and rights | The user's roles, and their User Permission on Plant Area |

Rights are checked on the server. Hiding a button for a shift supervisor is only so they don't press something that would be refused.

## Custom parts

| Part | Why |
| --- | --- |
| `components/custom/SymbolDrawing.vue` | One symbol of the library, drawn from its JSON |
| `components/custom/PlantDrawing.vue` | The one renderer of plant layouts. frappe-ui has charts but no process diagram. See "Plant drawings" |
| `components/custom/LayoutCanvas.vue` | The drawing surface of the layout editor, around `PlantDrawing` |

The kiosk's PIN pad and its big answer buttons are frappe-ui Buttons.

## Kiosks

A kiosk is data too: one Kiosk Profile, JSON in `hmi/kiosks/<code>.json` with `hmi/kiosk.schema.json`. It has the positions that use the tablet and a list of blocks. There are twelve kinds of block: message, machines and areas, readings, count, check, record, round, jobs, stop reasons, held product, layout and call. They fit any factory; what makes a kiosk a water plant's or a poultry farm's is the names, the checks and the settings.

- `components/Kiosk/KioskScreen.vue` is the one renderer. The tablet (`pages/Kiosk.vue`), the builder and its preview (`pages/KioskEdit.vue`) all use it.
- `shown_to` on a block lists the positions that see it. Empty is everyone. It never gives a right: those come from the person's Frappe role and are checked on the server.
- Signing in is a Frappe user with a PIN, both checked on the plant's box, so it works without internet. A person with two positions says which one. Forms carry the person's name.
- Buttons on a tablet are 48 px high or more, and one of a few answers is `PickOne.vue`, not a dropdown.
- `checks/hmi.mjs` holds each kiosk to the schema, and to positions and layouts that exist.

**To build:** the values a block shows are named by a source such as `{item}.STATE`. The server turns a source into a tag or into a number it adds up itself, such as good count, rate or lay rate.

## New plant

`pages/NewPlant.vue` is one page with steps, and each step is a form as data in `data/newPlant.js`. A Process Template fills the plant in. A type of factory with no template gets four more steps (positions, checks, kiosks, template), and can be kept as a template at the end. **To build:** the draft is saved after each step, so "Finish later" works.

## The edge box

`pages/edge/` is served by the box itself on the plant network, with technician accounts of its own, so it opens without internet and without Frappe. It shows whether the box reaches its devices. Nothing is set up there except pairing: devices, tags, alarms and layouts are changed in Frappe Factory and arrive as a new config version.

## Plant drawings

A plant drawing is data, not a picture. `PlantDrawing.vue` takes three things and draws them; no plant has an SVG of its own, and `checks/hmi.mjs` fails if one appears.

| What | Where here | In the app |
| --- | --- | --- |
| Layout: items, connections, tag bindings, state rules | `hmi/layouts/*.json`, `layout.schema.json` | Plant Floor Layout, its Plant Floor Widget rows for the items |
| Symbol library: drawing, ports, parts that react | `hmi/symbols/*.json`, `symbol.schema.json` | HMI Symbol with HMI Symbol Port and HMI Symbol Binding |
| Kinds of connection: pipe, chute, belt, duct, power, signal | `hmi/connections.json` | the same file, shipped with the app |
| Tags: label, unit, decimals, limits | `hmi/tags/<plant>.json` | Tag |
| Values of this moment, with their quality, and active alarms | `hmi/samples/<plant>.<state>.json`, `values.schema.json` | the live socket |
| Process flow: which asset feeds which | `hmi/flows/<plant>.json`, `flow.schema.json` | Process Flow with Process Flow Link |

The code in `src/hmi` has no Vue in it, so the page, the editor, the kiosk and the checks share it:

- `engine.js` reads a layout with the values and says what each item and line shows. Rules are read in order and the first that holds gives the state: running, stopped, fault or blocked. Offline, old value and not measured come from a value's quality, never from a rule. A part with no signal of its own follows others.
- `looks.js` is the one table of what a state changes. Symbols carry `ff-*` classes and no colours.
- `geometry.js` finds ports after size, flip and rotation, and routes a line between two of them.
- `validate.js` lists what the editor refuses to publish: loose ends, ports and symbols that don't exist, tags the plant doesn't have. It also compares a layout with the process flow.
- `generate.js` makes a draft layout from the flow.

Koyo 1 is drawn from one layout with three sets of values: `koyo-1.running`, `koyo-1.alert` and `koyo-1.tripped`. The check holds that only the parts that should change do.

The layout editor (`pages/LayoutEditor.vue`, `components/LayoutEditor/`, `stores/layoutEditor.js`) edits the layout's JSON and nothing else. Every change goes through one `change` call, which gives undo and redo. The toolbar, palette, panels and dialogs are frappe-ui; `components/custom/LayoutCanvas.vue` adds the grid, dragging and joining ports around the same `PlantDrawing.vue` the plant page uses. A draft can hold a loose end; publishing is refused until it is joined. `src/hmi/diff.js` words what changed, and puts two drafts together when someone else published first.

What the DocTypes in `docs/trd.md` and `docs/erd.md` don't have yet and this needs:

- Plant Floor Layout: the connections, with their kind, ports, route, what they carry and what they follow. A child table (Plant Floor Connection) or a JSON field.
- Plant Floor Widget: `rotation`, `flip`, the label's place, state rules, figures and level range.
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
- a board that has no page in SCREENS.md, or two

It proves where components come from. It does not prove that a page looks right; that takes looking.
