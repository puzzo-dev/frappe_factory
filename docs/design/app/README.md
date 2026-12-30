# Frappe Factory portal, in real frappe-ui

The pages of the Frappe Factory portal as a Vue 3 app on the real `frappe-ui` package, version 1.3.0, with sample data. Take the pages and components into the app's own `frontend/` as they are, then replace what is in `src/data/`.

Only the portal at `/factory` is drawn. The workspace comes from Frappe by itself.

**Built so far:** Dashboard, the plant page, every list with its views, and the record pages of an alarm, an interlock trip, a quality hold, a production run, a machine stop and a shift handover. [SCREENS.md](SCREENS.md) says which page and state replaces each of the boards in `../boards/`. Until a page is built, its board is still the design for its content and flow, not for its look.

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
- A card may only be dropped where nothing else is needed. Ending a run, releasing a hold or closing a trip needs its own page, so the card goes back and says so. The rule is `move` in each list's `kanban`.

[VIEWS.md](VIEWS.md) has the table of every list, its statuses, its start and end, and its views. `npm run check` writes it and fails on a filter in a page header, a view without the fields for it, or a list with several statuses and no Kanban or reason.

**Packages for this:** `frappe-gantt` 1.4.2, Frappe's own. Its `timeline` entry is the one behind Desk's Gantt view, and it already uses Frappe's design tokens. `vuedraggable`, as in Frappe CRM's Kanban.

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
| Sidebar | Counts | **New**: one call for open alarms, trips, holds and stops with no reason |
| Session | Level and rights | The user's roles, and their User Permission on Plant Area |

Rights are checked on the server. Hiding a button for a shift supervisor is only so they don't press something that would be refused.

## Custom parts

| Part | Why |
| --- | --- |
| `components/custom/SymbolDrawing.vue` | One plant symbol, an SVG kept on its HMI Symbol record |
| `components/custom/PlantMimic.vue` | The live process drawing. frappe-ui has charts but no process diagram. It is one SVG per layout, coloured only with frappe-ui's tokens. Here the drawings are fixed files; in the app they come from Plant Floor Layout, and state changes set classes on them |

The layout editor and the kiosk keypad will be the others.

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
