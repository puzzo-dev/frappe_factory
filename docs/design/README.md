# Screen design sources

- `app/`: **the pages in real frappe-ui components**, as a Vue app with sample data. Start here to build a page. [Its README](app/README.md) has the layout, the data each page needs and the custom parts; [SCREENS.md](app/SCREENS.md) lists every page with its boards.
- `boards/`: the boards (`*.dc.html`), `canvas.json` and the app as three files, the same boards as [Frappe Factory screens](https://claude.ai/artifact/8NiCgasgTHvjFr3z7civXz). Every board runs the app itself and only says where it starts. `npm run canvas` in `app/` writes them.
- `screens/`: pictures of the first hand-drawn boards, kept for the record. They are not the design any more. `../images/screens/` holds the ones [screens.md](../screens.md) shows.
- `review/`: the frappe-ui standards with a result for each, in [standards.md](review/standards.md), written for the first hand-drawn boards. The checks that count now are in `app/checks`.
- `build/`: the Python that made those first boards. Not used any more.

`CONTROLS.md` lists every button, menu, tab, filter and form of the app and what each does.

## One structure for the whole app

**Decided by the user, 30 Dec 2026.** One global menu; one global list for each DocType with its filters in the list; Plant is an ordinary record. Rejects and quality holds link to a production run. Faults, alarms, trips, maintenance and downtime link to a device. There is no Resources page and no shift handover: materials are rows of the Work Order as in ERPNext, and shifts are Frappe HRMS's. [How records belong together](app/README.md#how-records-belong-together) has the table, and [erd.md](../erd.md) the fields.

## Where a plant runs

The screens follow the deployment decision of 29 Dec 2026 on `v15-dev`: Frappe Factory runs on the plant's own box and ERPNext stays on another site. There is one kind of ERPNext link, set by an address and an API key.

**Decided 29 Dec 2026:** OpsCloud is only a brand name for ERPNext with I-Varse's own Frappe apps installed. It is not a kind of site, setup or link, so the interface says ERPNext and never shows the brand.

What a plant gets from its link depends on whether Frappe Factory is installed on that ERPNext site. With it, the site has the all-plants pages and takes the box's nightly backup. Without it, posting still works and the box needs a backup of its own.

**Decided 29 Dec 2026:** installing Frappe Factory on a plant's ERPNext stays optional.

**Proposed, not yet confirmed:** a plant whose ERPNext has no Frappe Factory can back its box up with Frappe's own S3 Backup Settings. `ConnNoFactory` shows it not set up, `ConnBackup` set up and `ConnBackupFailed` failed. What Frappe version 15 does, read in its source on 29 Dec 2026:

- It sends to Amazon S3 or storage with the same API, daily, weekly or monthly, with or without files. The box only calls out. Only a System Manager can change it or start one.
- It keeps no last run and no failure for S3. It only emails, and the scheduled job reads Complete even when the upload failed. **To build:** Frappe Factory looks in the bucket for the newest copy and takes the status from that. The email needs an outgoing email account on the box.
- Encryption is the site-wide Encrypt Backups setting and needs `gpg` on the box. It covers the database and files. `site_config.json` is uploaded as it is, with the encryption key and database password in it, so the bucket has to stay private.
- It never deletes old copies from the bucket. TimescaleDB readings are not in it.
- Google Drive is not drawn. Its sign-in returns to the site's own address, and Google accepts only public HTTPS addresses, so a box on the plant network can't finish it. It could work if the box is opened from outside the plant for the sign-in; that is untested.

Plant settings → Connector asks two things: what reads the machines (see [the edge tool](#the-edge-tool-opsedge-or-thingsboard)) and where Frappe Factory runs. For the second there are three setups. The four in `architecture.md` map to them like this:

| Setup on screen | In `architecture.md` |
| --- | --- |
| On the plant's own box (recommended) | 1, standalone edge with remote ERPNext |
| On the plant's own box, with ERPNext | 3, full edge with a central site. With copying to head office off, also 2 when that site is at the plant |
| On the ERPNext site | 4, cloud-only agent, and 2 when that site is in the cloud or at the office |

**Decided 29 Dec 2026:** Alarm Definitions and Downtime Reasons are edited in Frappe Factory, per plant. They are not pulled from ERPNext, which replaces what `decisions.md` on `v15-dev` lists. The ERPNext stop reason on each downtime reason is only the value sent when a stop is posted.

The docs leave these open or disagree, so the screens keep the docs' default:

- An earlier decision tests two setups, both with a cloud site that holds every record. The new default keeps the records at the plant.
- The docs don't say how a new box gets its Frappe Factory site. The screens use one pairing code from Add plant.
- `trd.md` sends the nightly backup to object storage at the central site. The screens show it going to the linked ERPNext site when Frappe Factory is there. The same gap exists for a plant with its own ERPNext and copying to head office off; that state is not drawn.

## The edge tool: OpsEdge or ThingsBoard

**Decided by the user, 30 Dec 2026:** "frappe factory is being designed to handle opsedge or things board depending on which edge tool is used by the factory". So it is a choice on each **plant**, not on the site: a company can have some plants on one and some on the other. Koyo 1 reads from OpsEdge and Plant B from ThingsBoard.

| | OpsEdge | ThingsBoard |
| --- | --- | --- |
| Chosen | New plant → Edge tool, or Plant settings → Connector | The same |
| A device links to | A device of the plant's box | A device of the ThingsBoard server |
| Readings are kept | In TimescaleDB on the box | In ThingsBoard, read through its API |
| Alarms | Rules run on the box | Rule chains post to Frappe Factory |
| Alarm limits | Edited in Frappe Factory, sent to the box | Edited in Frappe Factory, sent to the device in ThingsBoard, where its alarm rule reads them. **Assumed, to confirm** |
| Source stops answering | "Edge box offline"; the box keeps readings and sends them later | "ThingsBoard does not answer"; screens show the last values |
| OpsEdge's own pages | Yes | None. ThingsBoard has its own, which are not drawn |
| Turning machines on and off | In OpsEdge | Not from our apps |

Everything else is the same page: devices, tags, layouts, alarms, trends, kiosks, runs. Changing a plant's edge tool empties the device links, because the two name their devices differently; changing back brings the old links back.

## Product lines

**Decided by the user, 30 Dec 2026:** a product line "depends on how the plant is configured, it can be configured to have multiple lines in one factory or one line a factory".

- **A line is the repo's own Plant Area with `area_type` Line** (`erd.md`), under its Plant. ERPNext 15 has no DocType for one, and Plant Area is already in the tree and on Production Run, so nothing new is needed.
- **ERPNext finds it through the workstations.** A line has a list of Workstations. A Work Order belongs to the line its operations' workstations are in, and a Job Card to its own workstation's line. A workstation is in one line only.
- **A machine can serve several lines.** Device has a list of lines; empty means all of them, such as the borehole or the generator.
- **One line shows nothing extra.** The Line field, column and filter appear only in a plant with two or more, so Koyo 1 looks as it did. The Oil mill has two, Refined oil and Bottled oil.
- With several lines the live page has a switch for the line, for the figures of the shift. Lists get a Product line filter. A Kanban is still one plant.

## With ERPNext, and without it

**Decided by the user, 30 Dec 2026:** "Work Orders can be created in the Factory App, but only when Erpnext is not installed, if erpnext is installed, work orders is created from erpnext and read from inside the factory app". So `required_apps` can only name `frappe`.

| With ERPNext | Without it |
| --- | --- |
| Work Order, made in ERPNext, read here | **Factory Work Order** (new DocType): product, quantity, plant, line, planned start and end, ordered for, status. Made here with New work order; its Kanban cards can be moved. Its materials come from the BOM. The name differs from ERPNext's, because one site can't have two DocTypes of the same name |
| Job Card | None. The run holds the counts and times |
| Item | **Factory Item** (new DocType): code, name, raw material or product, unit |
| BOM | **Factory BOM** (new DocType): a product, a quantity and each material with its quantity. A work order takes its rows from it and keeps them, so a later BOM doesn't change an old order |
| Asset | Name, category, location, maker and serial number are fields on the Device |
| Workstation | The device, or the line |
| Warehouse, Bin | None, so there is no "transferred" quantity and no stock. A tank level is a tag |
| Employee | Frappe's User |
| Quality Inspection | Quality Sample and Quality Hold, which are ours |
| Company, Plant Floor | None |
| Shift Type, Shift Assignment | These are HRMS's, not ERPNext's. Without HRMS: **Factory Shift Type** and **Factory Shift Assignment** (new DocTypes) |
| Material Request, Production Plan | Hidden |

A company that installs ERPNext later keeps its finished runs. Moving open work orders over is not drawn. **To decide.**

## Turning machines on and off

**Decided by the user, 30 Dec 2026:** in release 1, "the opsedge should be able to control each machine inside the factory, turn them on and off individually or all at once", and asked whether the Factory app should have the buttons too: "No, only in OpsEdge". So the Factory app and the kiosks show whether a machine runs and never switch it, for either edge tool.

On OpsEdge, `pages/edge/Machines.vue`, `Commands.vue` and `Control.vue`:

- **On and off come from the machine's own running signal**, never from the command. Until it answers the machine reads Starting or Stopping; after 10 seconds without it, No confirmation.
- **The PLC can refuse.** The refusal shows with its reason. Interlocks and the emergency stop stay in the PLC and the wiring, and nothing here goes round them.
- **A machine that is tripped, locked out, on Local or not answering can't be turned on**, and the row says why. Sensors and analysers have no buttons.
- **All on goes one machine after another in the plant's own order, all off the other way round.** The order, the wait after each machine and what the PLC wants running first are settings. It shows how far it is, can be halted, and lists what did not change and why. One product line can be switched the same way (added by the design).
- **Every command asks for a reason** and is kept with who, when, what it reached and the result. The list can't be edited.
- **Only the plant head and the shift supervisor may switch machines.** Decided by the user, 30 Dec 2026. It is a right on the box's own accounts.
- **A second person's approval is a setting, off for turning on and off.** Decided by the user, 30 Dec 2026, because it would slow every shift. The other choices are "all machines or a line" and "every command".
- The order, the waits and the rest of Koyo 1's and the Oil mill's figures are samples.

## Three levels

**Decided 29 Dec 2026, narrowed 30 Dec 2026:** the app has three levels, and the plants a person is given decide where they open, not their job title. One plant opens that plant. More than one opens the management level with those plants and no others. A kiosk role opens on its kiosk. The rest of this section is how the screens carry that out, each with its reason.

Who has the Factory app follows the company, in the user's words of 30 Dec 2026: "operations manager can open factory app if its just one product line, if its multiple product lines then product manager does the factory access while operations manager manages production planning with the production manager and reports in erpnext reads everything that happens in the factory app". "Product manager" and "production manager" are taken to be one person.

- **One product line:** the operations manager has the Factory app.
- **Several product lines:** the production manager has it, for the plants they are given. The operations manager plans in ERPNext and reads ERPNext's reports, and needs no role here.
- **What counts is product lines, not plants.** One plant with two lines already makes it several. Access is still given by plant; access to one line of a plant is not drawn.

| Level | Role | Opens on | Can change |
| --- | --- | --- | --- |
| 1 Management | Production Manager (new) | `Dashboard` with the plants they are given, or their one plant | Those plants: templates, people, links, plant pages and kiosks |
| 1 Management | Operations Manager (new) | The same, in a company with one product line | The same |
| 1 Management | Operations Executive (new) | `Dashboard`, every plant | The same as a Production Manager |
| 2 Plant | Factory Manager, who is the plant head | `Main`, their assigned plant | That plant's page, kiosks, layouts, flow, units and people |
| 2 Plant | Floor Supervisor | `MainSupervisor`, the same plant | Runs the shift. No Setup; proposes flow and layout changes through a Workflow |
| None | Storekeeper | ERPNext | Items, stock and material requests are there. The role has no page in the Factory app |
| 3 Kiosk | Maintenance Technician, e.g. plant engineer, farm technician | `KioskMaint`, `KioskEngineer` | Records their work |
| 3 Kiosk | Quality Inspector, e.g. quality engineer | `KioskQA`, `KioskQAPoultry` | Checks, held lots, QA release |
| 3 Kiosk | Machine Operator, e.g. filling operator, house attendant | `KioskLine`, `KioskPoultry` | Counts, stop reasons, records |

The role is the same at every plant. The job title is a position, which each plant sets up; see [Positions, checks and kiosks](#positions-checks-and-kiosks).

- **Three new roles, and none for the plant head or the plant engineer.** The Factory Manager role already runs one plant, so the plant head uses it with a Frappe User Permission on the plant. The Maintenance Technician role already has the jobs, faults and spare parts a plant engineer needs.
- **Executives make changes too.** Decided by the user on 29 Dec 2026: "the executives should be able to make changes too". The management roles start with the same rights on every screen. They stay separate so a customer can take rights away from one of them in Frappe's Role Permissions Manager.
- **Two-person rules compare people, not roles.** Management's rights don't get round them:
  - A release with deviation is approved by the plant head or management, and never by whoever proposed it (`HoldDeviation`). `architecture.md` names only the Factory Manager; management is added because it can do whatever a plant head can.
  - Only a Quality Inspector releases a line after a trip, on the quality kiosk with their PIN (`KioskRelease`). The plant page shows who it waits for and has no button to sign (`TripAwaitingRelease`). Whoever releases can't also restart the line, even with both roles.
- **The plants come from User Permissions on Plant.** Frappe then applies them to every list, count and link by itself. With none, a person sees every plant. A plant head who is given a second plant opens on the dashboard with both.
- **Everybody has the same menu.** A plant head opens on their plant and their lists hold only its records, with no Plant filter to choose. Nobody has a plant switcher.
- **A kiosk never leads out of itself**, and no menu outside it opens one. A kiosk role that logs in from a browser is sent to its tablet (`LoginKiosk`). Tablets are registered under Kiosks in settings. Only a supervisor has a Kiosk PIN in the menu, because they open and close the session.
- **Someone with a plant role and no plant** gets `LoginNoPlant`, which says who can assign one.
- **System Manager is not a level.** It stays Frappe's role for keys and system settings.

On the phone, management has Home, Plants, Alarms and Menu; the plant level has Plant, Alarms, Runs and Menu. In the boards, Tweaks → Signed in as shows a screen as another person.

## Page width

**Decided by the user, 30 Dec 2026:** every portal page covers the full width of the content area beside the sidebar. No page is narrow, and the width does not change from one page to the next. Only Frappe's own Workspace has that.

| | Width |
| --- | --- |
| Sidebar | 15rem, or icons only |
| Page | All the rest, with 20 px on each side. No `max-width` and no centred column, on any screen size |
| Side panel | 20rem against the right edge; a record's own fields 18 to 22rem on the left, as in CRM |

- **Use the space, don't stretch it.** Forms go to three columns (two beside a panel), a chart sits beside its table, and a list of facts goes to two or three columns.
- **Lists always fill.** Give text columns `minmax(0, 1fr)` and numbers, dates and badges a fixed width.
- **One line of help text can be short.** The page and its blocks are what fill, not every sentence.
- **These stay smaller, because they are not pages:** dialogs and the settings popups, menus, toasts, and the log in boxes. Kiosks and phones fill their own screen.

In Vue, one page layout component owns the header, the 20 px gutter and the optional side panel, and no page sets its own width. So leave out `max-w-*`, `container` and `mx-auto` on page wrappers, frappe-ui's own examples included. `npm run check` fails on any page that breaks this, see [how a page follows the window](app/README.md#every-page-follows-the-window).

## Built to fit the operation

Every plant starts from its Process Template and can differ from it. Nothing is coded per industry.

- **Plant page** (`SettingsPlantPage`): up to 6 readings at the top, which blocks show, the shift numbers and the menu. Alarms can't be turned off, because hiding them is unsafe.
- **Positions, checks and kiosks**: see the next section.
- **Who builds:** the plant head builds for their plant, since they know the work. There is no copying of one plant's setup to another and no way back to the template; Frappe's Duplicate copies a plant or a kiosk (the user, 30 Dec 2026).
- **A new template version never changes a plant by itself.** People on shift must not find a different screen.

## Positions, checks and kiosks

**Decided by the user, 29 Dec 2026:** kiosks can be customised by type of factory, "because a quality engineer in a poultry is different from a quality engineer [in] a water manufacturing company". How to do that was left to the design. Everything below is that design, with the reason for each choice.

The idea in one line: **a role gives rights, a position gives work, a kiosk shows the work.**

| | Sachet water, Koyo 1 | Poultry farm |
| --- | --- | --- |
| Position | Quality engineer | Quality engineer |
| Frappe role | Quality Inspector | Quality Inspector |
| Checks | Lead, fill volume, seal and leak, coliform plate | Egg quality, drinking water, feed batch, house swab |
| Records | Customer complaint, machine fault | Dead bird examination, vaccination, dead birds, machine fault |
| Boards | `PositionEdit`, `KioskEditQA`, `KioskQA` | `PositionEditPoultry`, `KioskEditQAPoultry`, `KioskQAPoultry` |

- **Titles belong to the plant, rights belong to Frappe.** A plant can rename or add positions without anyone making a new role, so permissions stay the same eight roles everywhere.
- **Blocks are general and named by the plant.** Twelve kinds cover every kiosk drawn, from sachets to eggs and bread. Adding "Egg collection" is a Count block with a name, not new code.
- **One builder makes checks, records and rounds.** A check has limits and can fail, a record only writes down what happened, a round is a list to tick off.
- **At most three settings to a block**, besides its name, who sees it and its width. More than that and people stop using the builder.
- **A kiosk asks which position** when someone has more than one (`KioskTwoPositions`). One position at a time keeps the screen short, and each entry says which position it was made in. Two-person rules still compare the person.
- **A type of factory with no template** starts from common jobs and five kinds of check (`BlankPositions` to `BlankFinish`), then can be kept as a template.

### Records

New DocTypes, unless marked. Names follow the ones in `erd.md`.

| DocType | Main fields | Notes |
| --- | --- | --- |
| Factory Position | title, plant, role (Link Role), designation (optional, ERPNext), template_row | Unique on plant and title. The role must be one of the app's own roles |
| ↳ Position Area | asset or area | What the person looks after. Filters machines, checks and jobs |
| ↳ Position Holder | user | The user must already hold the role. Saving never grants it |
| ↳ Position Job Source | source: maintenance, calibration, plan | Which jobs reach this position |
| Floor Check | title, plant, kind (Check, Record, Round), positions, samples, sample_from, every, due_by, start_on, locked_by (Link Interlock), template_row, version | `every` in minutes, per shift, per batch or on event |
| ↳ Floor Check Line | label, entry_type (Number, Count, Pass or fail, Choice, Photo, Note, Date), unit, rule (Between, At least, At most, Under), min, max, choices, passing_choices, help, required, erpnext_parameter | One line for each thing entered |
| ↳ Floor Check Action | when (fails, adds up to), action (hold, call, alarm, photo, open a check), target, amount | What a failure does |
| Floor Entry | check, check_version, position, user, session, asset, batch, status, client_id (unique), entered_at | Submittable. Extends Quality Sample to every kind of plant; a trip's samples keep their link to the Interlock Event |
| ↳ Floor Entry Value | line, sample_no, value, passed, file | |
| Kiosk (was Kiosk Profile) | plant, title, place, tablet, runs_on, login_again, sign_out, `manages` (JSON), `blocks` (JSON) | Decided by the user, 30 Dec 2026: an ordinary DocType with fields and JSON for the part of the plant its people manage. Both JSON fields are checked against `app/hmi/kiosk.schema.json` when saved. Drop the fixed `view` |
| Plant (was Plant Area) | the plant's fields, `layout` (JSON), `layout_draft` (JSON), `layout_version` | Decided by the user, 30 Dec 2026. There is no DocType for a plant's or a kiosk's setup |
| Device (was IoT Device Registry) | plant, device_code, asset, symbol, part_of, edge_device, shows (JSON) | One for each ERPNext Asset. No protocol, address or credentials: those are OpsEdge's |
| Process Template (exists) | `kiosk_views` becomes child rows for positions, checks and kiosk blocks | Each row has a key that never changes, see Template updates |

A new Doctype for each type of factory was ruled out: every new customer would need a developer. Free JSON for the values was ruled out too, because reports and trends need rows.

### Blocks

| Kind | Settings | Reads and writes |
| --- | --- | --- |
| Message | which priorities | Alarms, trips and holds that wait for this position |
| Machines and areas | which, main number, second number | Asset state and tags |
| Readings | tags, how many | Live tags with their limits |
| Count | what, by whom (machine or person), unit | Production count, Reject |
| Check | which checks, what to show first | Floor Entry |
| Record | which record | Floor Entry |
| Round | which round | Floor Entry |
| Jobs | which sources | Maintenance Job, Fault, plans |
| Stop reasons | which machines, how many | Downtime Event |
| Held product | which holds | Hold Lot |
| Layout | which layout | Published layout, read only |
| Call | who | Notification |

- **On the server**, each kind is one Python module with a settings schema, a `get_data(block, session)` and the actions it allows. They are listed under one key in `hooks.py`, read with `frappe.get_hooks`.
- **On the kiosk**, a map goes from kind to a Vue component built from frappe-ui. One generic component draws the grid, asks each block for its data and sends its actions. A kind it doesn't know draws a plain "Update this kiosk" box instead of failing.
- **A new kind is code**, because its Vue component is compiled into the kiosk. It goes into Frappe Factory, not into a customer's site. The builder says so on screen.
- **Rights are checked in the action**, on the server, with the person's role. A block that a role can't use is hidden, and calling it anyway is refused.
- **Whitelisted methods**, typed and namespaced: `factory.kiosk.bundle(profile: str)`, `factory.kiosk.block_data(profile: str, block: str)`, `factory.kiosk.submit_entry(entry: dict)`, `factory.kiosk.decide(...)`. The kiosk session and position are read from the session record, never trusted from the request.

### Without the internet, and without the plant's box

The kiosk talks to the plant's own box, which holds the full records, so losing the internet changes nothing. For the moments a tablet can't reach the box:

- The tablet keeps one bundle for each profile: blocks, positions, the people and their PIN hashes, checks with their lines and version, and the last data of each block.
- An entry is saved on the tablet with a `client_id` and sent when the box answers. The unique `client_id` means a repeat send is stored once.
- Pass or fail is worked out on the tablet so the person sees it at once, then again on the box with the same check version. The box's result is the one that counts.
- Photos follow after the entry. The entry is valid without waiting for them.
- **QA release, deciding held product and closing the session always need the box.** Two tablets must not decide the same lot.

### Checks tied to a safety interlock

`CheckLocked` shows one. `locked_by` points to the interlock, whose hold template carries the loosest limit, the fewest samples and the shortest wait.

- The check's `validate` refuses anything looser than that, from every screen, import and API call. Hiding a field is not enough.
- It can't be turned off, removed from its last position or left out of a template update.
- The interlock itself is in the PLC. No kiosk setting can start a line. Release still needs a Quality Inspector's PIN, and whoever releases can't restart it.

### Template updates

No screen shows this: the user took the setups pages out on 30 Dec 2026. The rule is kept here for when a template changes. **To confirm before it is built.** Rows are matched by `template_row`, never by title, since plants rename things. Each row is compared three ways: the old template, the new template and the plant.

| At the plant | In the new version | Result |
| --- | --- | --- |
| Never changed | Changed | Offered, on |
| Changed | Changed | The plant's stays; the new one is offered, off |
| Its own rows added to a list | New rows in that list | Both kept |
| Removed | Any | Stays removed |
| Not there | New row | Offered, on |
| Any | A stricter safety limit | Always taken |

Nothing changes until someone presses Update, and saved entries never change because each keeps its `check_version`.

### With ERPNext, and without

Read in ERPNext version 15's source on 29 Dec 2026.

- A **Quality Inspection** needs an item, an inspector and a reference such as a Job Card or a Stock Entry. So a check posts there only when it tests a product with one: fill volume, egg quality. A house swab, dead birds or drinking water stay in Frappe Factory.
- A **Quality Inspection Template** holds a parameter with a minimum and maximum, a value or a formula, and an inspection holds up to ten readings of each. It has no timing, photos, choices or action after a failure, so those stay on the Floor Check.
- When an item has a template, the kiosk reads the limits from it and shows them locked (`CheckEdit`), because ERPNext would judge the inspection by its own limits anyway.
- More than ten samples post their average, lowest and highest; every sample stays in Frappe Factory.
- `designation` is filled only when ERPNext is linked. Nothing depends on it.
- With no ERPNext, checks, holds and kiosks work the same.

### Build it in this order

1. Factory Position, Floor Check and Floor Entry, with the four check types a plant uses first: Number, Count, Pass or fail, Choice.
2. The kiosk with Message, Machines and areas, Check, Record and Call. That already replaces the three fixed views.
3. The remaining kinds, then the builder screens. Until then a template's kiosks can be edited in Desk.
4. Template updates, then setting up from blank.

## Units

Plant settings → Units has two parts, because a plant counts what it makes and reads what it measures.

- **Production:** each product has what counts it (a tag and its pulse), the machine unit, the pack, and the unit it is planned in. The same table holds sachets and bags, tonnes of seed and cans of oil, or eggs, trays and crates (`SettingsUnits`, `SettingsUnitsOil`, `SettingsUnitsPoultry`).
- **Readings:** one display unit and number of decimals for each quantity, used on every screen, kiosk, trend and report. A tag can be the exception.
- **A tag keeps the unit its device sends**, and limits are checked in that unit. So changing what people see never moves an alarm or interlock limit, and stored readings are not rewritten.
- **A changed pack size starts with the next run**, so finished runs keep the size they were made with. A unit in use can't be deleted (`SettingsUnitInUse`).
- **ERPNext's stock unit of an item is fixed once it has stock moves**, so posting always uses it. ERPNext converts by a factor only, which can't turn °F into °C, so Frappe Factory converts readings itself.

## Connections in the layout editor

**Decided by the user, 30 Dec 2026:** a layout holds two things, assets and connections. An asset on it is one of the plant's devices and where it stands. A connection is what it is, what it joins and its state. No product is named on a layout: that comes from the work order.

A connection has six kinds: pipe, chute, belt, air duct, power line and signal line. It is drawn from one symbol's port to another's and follows them when they move (`LayoutConnect`, `LayoutConnection`).

| State | Drawn as | When |
| --- | --- | --- |
| Running | Filled, with moving dashes and arrows | What feeds it runs |
| Off | Hollow | What feeds it has stopped, or a valve on the way is closed |
| Blocked | Two bars, amber | What feeds it runs, but the next machine tripped or the flow tag reads under its limit |
| No data | Dotted | A tag it depends on is stale, or the edge box is offline |

- **The state follows the machines by default**, because most lines have no flow meter. A line with one can follow a flow tag and a limit, or a running tag.
- **Shape tells the state before colour does**, for people who can't tell the colours apart. The dashes stand still when the device asks for reduced motion.
- **There is no fault state.** Faults belong to machines. A conveyor with its own motor is a symbol, not a connection.
- **Process flow stays the source of truth.** Removing a line only removes the drawing; a new line is added to Process flow when the layout is published. Power and fuel lines are drawn but are not part of the flow, which carries product.
- **A loose end is listed as a problem** before publishing (`LayoutLooseEnd`).

## What ERPNext's reports read

The Factory app draws no reports. The user, 30 Dec 2026: "reports in erpnext reads everything that happens in the factory app". Reports belong to the workspace. This says where each figure is, from the repo's integration docs; the last column names what they leave open.

| What a report needs | On the same site | ERPNext on another site | Open |
| --- | --- | --- | --- |
| Runs, good and reject counts | Production Run: `good_qty`, `reject_qty`; Reject for each one with its reason and device. Its good quantity is a Stock Entry of type Manufacture, which updates Work Order `produced_qty`; its counts and times are on the Job Card | The Stock Entry, the Work Order and the Job Card time log. The box pushes the run when it is submitted (`architecture.md` 202, `decisions.md` 112) | The reject **reasons** have no ERPNext field. Workstation process loss holds one number |
| Stops with reasons | Machine Stop with its Downtime Reason | Downtime Entry: `workstation`, `from_time`, `to_time`, `stop_reason` | ERPNext's `stop_reason` is a fixed list, so the plant's own reason goes in `remarks` (`trd.md` 303) |
| Quality results | Quality Sample | Quality Inspection, type In Process, against the Job Card (`trd.md` 324) | Only for a check that tests an item. Drinking water, swabs and dead birds stay in Frappe Factory |
| Holds and what was decided | Quality Hold, Hold Lot | Batch `disabled`, Non Conformance, and a Material Issue for scrap (`trd.md` 324) | Lots, their quantities and "released with deviation" have no ERPNext record |
| Materials used | Stock Entry of the run | The same Stock Entry | Diesel and other things no batch uses up are issued in ERPNext |
| Trips | Interlock Trip | Pushed (`architecture.md` 202) | **Gap:** no doc says which ERPNext record a trip becomes. ERPNext has none for it. The stop it caused is a Downtime Entry |
| Output by shift | Shift Production Summary: `good_qty`, `reject_qty`, `uptime_min`, `downtime_min`, `oee` | Not in the list of what is pushed | **Gap.** Job Card time logs carry an employee and times and no shift |

With Frappe Factory installed on the ERPNext site too, the box sends its own records there and a report reads them directly: runs, stops, trips, holds and shift summaries. Without it, a report sees only the ERPNext records in the third column. So a company that wants reports on trips, holds or shifts needs Frappe Factory on that site. **To confirm:** installing it stays optional, as the user decided on 29 Dec 2026, and this is what is lost without it.

## Where the docs need changing

**Changed on `design/ui-review` for the new structure, 30 Dec 2026:**

| Doc | What changed |
| --- | --- |
| `architecture.md` | How records belong together is new. Plant is a DocType of its own and Plant Area is no tree. Reject, Fault and Maintenance Job added. The Resources module is replaced by materials and shifts. Navigation says one global menu; it said every screen is scoped to the open plant. Access is by Plant. The Storekeeper works in ERPNext. The screen list has Items and BOMs, and Shift assignments, in place of Resources and Shift handover |
| `erd.md` | Plant, Reject, Reject Reason, Fault, Maintenance Job and the five Factory DocTypes added. Resource Meter, Resource Reading and Refill Entry removed. Production Run, Machine Stop, Alarm, Interlock Trip, Quality Hold, Kiosk Profile and the summaries have their new links |
| `decisions.md` | A section for 30 Dec 2026 with the user's decisions, and what is not decided |
| `prd.md` | US-401 to US-403 dropped, US-404 and US-405 added, US-501 and US-502 without a handover |
| `trd.md` | `rejects.log` and `faults.report` added, `runs.close` without rejects, access by Plant, no Resource Meter notification, no runway |
| `screens.md`, `ui-states.md` | A note on top: they show the first drawings, and Resources and Shift handover no longer exist |

The pictures in those docs were not redrawn: the ERD and the shift workflow still show the old records, and say so.

**Not changed there.** The user's other decisions of 30 Dec 2026, on the edge box, devices and commands, go against these lines of `v15-dev`. They are for the coding session.

| Line | Says | Should say |
| --- | --- | --- |
| `trd.md` 38 | The protocol is a field on IoT Device Registry | It is OpsEdge's own setting |
| `trd.md` 281 | Devices, tags and scaling are edited in Frappe Factory only; the box never edits config | Devices, registers, scaling and read rates are set up on OpsEdge. Alarm definitions and interlock monitors still go from Frappe Factory to the box |
| `trd.md` 282 | Poll rate, scaling and deadband come from that config | They come from OpsEdge |
| `trd.md` 287 | Scan results go to `edge.suggest_devices` and show in Devices | A scan is used on OpsEdge. Frappe Factory gets the names of the box's devices and tags to link to |
| `trd.md` 133, 382 | `plant.get_series` reads TimescaleDB through a read-only Frappe user | It asks OpsEdge, which owns the database |
| `architecture.md` 190; `decisions.md` 41, 47; `prd.md` 11, 44, 178; `scada-hmi.md` 7, 18; `trd.md` 17, 286 | Release 1 is monitor-only; the command path ships switched off | Turning machines on and off is in release 1, in OpsEdge. Setpoints stay for later |
| `trd.md` 52, 53, 162 to 184 | Commands start in Frappe: Device Command, `Factory Configuration.enable_commands`, `Tag.writable`, `IoTConnector.send_command`, the ThingsBoard adapter's RPC, role Factory Operator Command | They start and are kept on OpsEdge, with one switch, a right on the box's accounts, and which machines may be switched. Frappe Factory sends none, for either edge tool. If head office should see them, the box sends its list up, read only |
| `architecture.md` 190; `trd.md` 175 | Each command needs an approval; the status always goes through Approved | A reason and a record on every command. The approval is the setting `trd.md` 178 already has, off for turning on and off, and Approved is only a step when it is on |
| `trd.md` 291, `decisions.md` 88 | The box's own page has Status, Pairing, Devices, Live tags (read-only), Scan, Logs and update | Add Machines, Commands and Control settings |
| `architecture.md` 57; `trd.md` 144 | Every site picks one connector | Every plant does |
| `frappe_factory/hooks.py` 8, `pyproject.toml` 25 | `required_apps = ["erpnext"]` | Only `frappe`. ERPNext is used when it is there |
| `decisions.md` 71, `prd.md` 123, `trd.md` 299, `screens.md` 5, `erd.md` 7 | Production needs ERPNext; without it, it is hidden | Without ERPNext, work orders and runs are made in Frappe Factory; see [With ERPNext, and without it](#with-erpnext-and-without-it) |
| `trd.md` 32, 433, 437 | Raw readings go to a cloud TimescaleDB every minute | Not settled: `architecture.md` says raw readings never leave the box |
| `erd.md` 25 | IoT Device Registry has `protocol`, `address`, `credentials` | Device: `asset`, `symbol`, `part_of`, `edge_device` |
| `erd.md` 26 | Tag has `scale`, `offset`, `register_or_node`, `data_type`, `sample_ms` | Tag: `device`, `edge_tag`, `label`, `unit`, `decimals` |
| `erd.md` 62, 63 | Machine Telemetry reads TimescaleDB; Factory Configuration holds its connection and retention | Machine Telemetry asks OpsEdge; the connection and the retention are OpsEdge's |
| `erd.md` 24 and its links in 33, 37, 45 to 48, 70, 84 | Plant Asset | Device, which links to ERPNext's Asset |
| `architecture.md` 76, 118 | Device credentials and protocol in Frappe | On the box, in OpsEdge |
| `architecture.md` 92, 154 | Frappe reads TimescaleDB through `frappe_factory/timeseries/`, and sets the retention | OpsEdge does both |
| `architecture.md` 117; `decisions.md` 80; `scada-hmi.md` 54, 63, 82; `trd.md` 195, 205, 239, 243 | Plant Asset | Device |
| `architecture.md` 200, `decisions.md` 113 | Item, BOM, Employee, Alarm Definition and Downtime Reason are pulled from ERPNext | Add **Asset**. Take out Alarm Definition and Downtime Reason, which are edited in Frappe Factory |
| `erd.md` 81 | Process Template has a layout and assets | Neither: a layout holds a plant's own devices |

## To build for these

- The Production Manager, Operations Manager and Operations Executive roles, and landing by the plants a person is given after login. `architecture.md` lists the roles without them.
- Process Template: a child table for several products with their counter, machine unit, pack and planning unit.
- Layout data: kind and what its state follows, for each connection.
- Factory Item, Factory BOM and Factory Work Order, for a site without ERPNext; Factory Shift Type and Factory Shift Assignment, for one without HRMS.
- Reject, Fault and Maintenance Job, with the plant and area filled in from the run or the device.
- Plant: `shift_location` and the shift types it works. **Ours:** Shift Location over Branch, because it stands on the assignment and one person can cover two plants.
- Plant: `edge_tool`. Plant Area of type Line: its workstations. Device: `lines`.
- OpsEdge: switching a machine, the command list, the start order and the rights.
- Positions, checks and kiosk blocks, as listed under [Records](#records). In `erd.md` Kiosk Profile has only three fixed views and Quality Sample covers only trips and holds.
- The changes to `trd.md`, `erd.md`, `architecture.md`, `decisions.md` and `scada-hmi.md` under [Where the docs need changing](#where-the-docs-need-changing).

## How the boards are made

`npm run canvas` in `app/` builds the app into `boards/app/` and writes one board for each entry of `src/canvas/screens.js`, where each says its route, who is signed in and what is pressed first. `canvas.json` places them. Change a page in the app, never a board.
