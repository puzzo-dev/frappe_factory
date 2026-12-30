# Screen design sources

- `app/`: **the pages in real frappe-ui components**, as a Vue app with sample data. Start here to build a page. [Its README](app/README.md) has the layout, the data each page needs and the custom parts; [SCREENS.md](app/SCREENS.md) says which boards become which page. The boards below are drawn by hand: use them for content and flow, not for the look.
- `boards/`: the boards (`*.dc.html`) and `canvas.json`, the same files as [Frappe Factory screens](https://claude.ai/artifact/8NiCgasgTHvjFr3z7civXz). The first page of the canvas, Frappe UI, holds the app's own pages, one board a state. The second holds the old drawings that are not rebuilt yet, each marked OLD.
- `screens/`: a picture of every board. `../images/screens/` holds the ones [screens.md](../screens.md) shows.
- `review/`: the frappe-ui standards with a result for each, in [standards.md](review/standards.md), and the scripts that check them.
- `build/`: the Python that generates every board.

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

Plant settings → Connector has three setups. The four in `architecture.md` map to them like this:

| Setup on screen | In `architecture.md` |
| --- | --- |
| On the plant's own box (recommended) | 1, standalone edge with remote ERPNext |
| On the plant's own box, with ERPNext | 3, full edge with a central site. With copying to head office off, also 2 when that site is at the plant |
| On the ERPNext site, with an edge box | 4, cloud-only agent, and 2 when that site is in the cloud or at the office |

**Decided 29 Dec 2026:** Alarm Definitions and Downtime Reasons are edited in Frappe Factory, per plant. They are not pulled from ERPNext, which replaces what `decisions.md` on `v15-dev` lists. The ERPNext stop reason on each downtime reason is only the value sent when a stop is posted.

The docs leave these open or disagree, so the screens keep the docs' default:

- An earlier decision tests two setups, both with a cloud site that holds every record. The new default keeps the records at the plant.
- The docs don't say how a new box gets its Frappe Factory site. The screens use one pairing code from Add plant.
- `trd.md` sends the nightly backup to object storage at the central site. The screens show it going to the linked ERPNext site when Frappe Factory is there. The same gap exists for a plant with its own ERPNext and copying to head office off; that state is not drawn.

## Three levels

**Decided 29 Dec 2026:** the app has three levels. A person's role decides which level they open on, and the plant or kiosk they are assigned to decides which one. The user set the levels, that plant pages and kiosks are customised per plant with management managing it, and that shift supervisors open on the plant with fewer rights. The rest of this section is how the screens carry that out, each with its reason.

| Level | Role | Opens on | Can change |
| --- | --- | --- | --- |
| 1 Management | Operations Manager (new) | `Dashboard`, every plant | Plants, templates, users, links, and any plant page or kiosk |
| 1 Management | Operations Executive (new) | `Dashboard`, every plant | The same as an Operations Manager |
| 2 Plant | Factory Manager, who is the plant head | `Main`, their assigned plant | That plant's page, kiosks, layouts, flow, units and people |
| 2 Plant | Floor Supervisor | `MainSupervisor`, the same plant | Runs the shift. No Setup; proposes flow and layout changes through a Workflow |
| 2 Plant | Storekeeper | Resources at their plant | Refills, stock and material requests |
| 3 Kiosk | Maintenance Technician, e.g. plant engineer, farm technician | `KioskMaint`, `KioskEngineer` | Records their work |
| 3 Kiosk | Quality Inspector, e.g. quality engineer | `KioskQA`, `KioskQAPoultry` | Checks, held lots, QA release |
| 3 Kiosk | Machine Operator, e.g. filling operator, house attendant | `KioskLine`, `KioskPoultry` | Counts, stop reasons, records |

The role is the same at every plant. The job title is a position, which each plant sets up; see [Positions, checks and kiosks](#positions-checks-and-kiosks).

- **Two new roles, not three.** The Factory Manager role already runs one plant, so the plant head uses it with a Frappe User Permission on the plant. The Maintenance Technician role already has the jobs, faults and spare parts a plant engineer needs.
- **Executives make changes too.** Decided by the user on 29 Dec 2026: "the executives should be able to make changes too". Both management roles start with the same rights on every screen. They stay two roles so a customer can take rights away from one of them in Frappe's Role Permissions Manager.
- **Two-person rules compare people, not roles.** Management's rights don't get round them:
  - A release with deviation is approved by the plant head or management, and never by whoever proposed it (`HoldDeviation`). `architecture.md` names only the Factory Manager; management is added because it can do whatever a plant head can.
  - Only a Quality Inspector releases a line after a trip, on the quality kiosk with their PIN (`KioskRelease`). The plant page shows who it waits for and has no button to sign (`TripAwaitingRelease`). Whoever releases can't also restart the line, even with both roles.
- **The highest level wins** when a person has several roles, because they can go down from there. A plant head with several plants opens on the last one and switches between theirs only.
- **A plant head has no list of plants and no switcher.** Management opens the same plant page with All plants and the switcher added (`MainManager`), so there is one plant page to build, not two.
- **A kiosk never leads out of itself**, and no menu outside it opens one. A kiosk role that logs in from a browser is sent to its tablet (`LoginKiosk`). Tablets are registered under Kiosks in settings. Only a supervisor has a Kiosk PIN in the menu, because they open and close the session.
- **Someone with a plant role and no plant** gets `LoginNoPlant`, which says who can assign one.
- **System Manager is not a level.** It stays Frappe's role for keys and system settings.

On the phone, management has Home, Plants, Alarms and You; the plant level has Plant, Alarms, Handover and You. In the boards, Tweaks → Signed in as shows a screen as another person.

## Page width

**Decided by the user, 30 Dec 2026:** every portal page covers the full width of the content area beside the sidebar. No page is narrow, and the width does not change from one page to the next. Only Frappe's own Workspace has that.

| | Width |
| --- | --- |
| Sidebar | 14rem, or 48 px collapsed |
| Page | All the rest, with 20 px on each side. No `max-width` and no centred column, on any screen size |
| Side panel of a record or editor | 20rem on every page, against the right edge |

- **Use the space, don't stretch it.** Forms go to three columns (two beside a panel), a chart sits beside its table, and a list of facts goes to two or three columns.
- **Lists always fill.** Give text columns `minmax(0, 1fr)` and numbers, dates and badges a fixed width.
- **One line of help text can be short.** The page and its blocks are what fill, not every sentence.
- **These stay smaller, because they are not pages:** dialogs and the settings popups, menus, toasts, and the log in boxes. Kiosks and phones fill their own screen.

In Vue, one page layout component owns the header, the 20 px gutter and the optional side panel, and no page sets its own width. So leave out `max-w-*`, `container` and `mx-auto` on page wrappers, frappe-ui's own examples included. `review/width.mjs` fails on any page that breaks this.

## Built to fit the operation

Every plant starts from its Process Template and can differ from it. Nothing is coded per industry.

- **Plant page** (`SettingsPlantPage`): up to 6 readings at the top, which blocks show, the shift numbers and the menu. Alarms can't be turned off, because hiding them is unsafe.
- **Positions, checks and kiosks**: see the next section.
- **Who builds:** the plant head builds for their plant, since they know the work. Management sees what each plant changed against its template (`CoSetups`, `SetupKoyo`), copies a setup to other plants (`SetupCopy`) and sets one back (`SetupReset`).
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
| Kiosk Profile (exists) | drop the fixed `view`; add blocks and positions | `machines` and `allowed_actions` move to the block and the role |
| ↳ Kiosk Block | kind, label, width (1, 2 or 4), positions, settings (JSON), template_row | `settings` is checked against the kind's schema when saved |
| Process Template (exists) | `kiosk_views` becomes child rows for positions, checks and kiosk blocks | Each row has a key that never changes, see Template updates |

A new Doctype for each type of factory was ruled out: every new customer would need a developer. Free JSON for the values was ruled out too, because reports and trends need rows.

### Blocks

| Kind | Settings | Reads and writes |
| --- | --- | --- |
| Message | which priorities | Alarms, trips and holds that wait for this position |
| Machines and areas | which, main number, second number | Asset state and tags |
| Readings | tags, how many | Live tags with their limits |
| Count | what, by whom (machine or person), unit | Production count |
| Check | which checks, what to show first | Floor Entry |
| Record | which record | Floor Entry |
| Round | which round | Floor Entry |
| Jobs | which sources | Maintenance Job, plans |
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

`SetupUpdate` shows one. Rows are matched by `template_row`, never by title, since plants rename things. Each row is compared three ways: the old template, the new template and the plant.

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

A connection is an item in the editor, with five kinds: pipe, chute, belt, air duct and power line. It is drawn from one symbol's port to another's and follows them when they move (`LayoutConnect`, `LayoutConnection`).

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

## To build for these

- The Operations Manager and Operations Executive roles, and landing by role after login. `architecture.md` lists the roles without them.
- Process Template: a child table for several products with their counter, machine unit, pack and planning unit.
- Layout data: kind, what it carries and what its state follows, for each connection.
- Records for the plant page setup, with a history of changes against the template.
- Positions, checks and kiosk blocks, as listed under [Records](#records). In `erd.md` Kiosk Profile has only three fixed views and Quality Sample covers only trips and holds.

## Build

`cd build && python3 build_all.py` draws each board into `raw/` (not committed), then `kit.py` wires it and writes `../boards/`. `python3 canvas_layout.py <live canvas.json>` lays the canvas out by flow.

| File | Holds |
| --- | --- |
| `ff.py` | The shell: tokens, sidebar, page header, and the CSS that mirrors frappe-ui's components |
| `ui.py` | One helper per page pattern: list, record with a meta panel, settings popup, strip, alert, empty state |
| `data.py` | One set of sample records, so a plant list and the company list can't disagree |
| `kit.js`, `kit.css`, `kit_chrome.html` | Behaviour every board shares: select, menu, dialog, toast, sort, search, selection, theme |
| `kit_wire.py`, `kit_actions.py`, `kit_editor.py`, `kit_layout.js` | What each control does, and the layout editor |
| `p_*.py`, `s_*.py` | The boards. `p_mobile.py` has the phone screens, `s_states.py` most states |
| `s_levels.py`, `s_screens.py`, `s_units.py` | The level map, log in and management's view of setups; the plant page and kiosk builders; units |
| `s_positions.py` | Positions, the check and record builder, a type of factory from blank, and the poultry quality engineer's kiosk |
| `conn.py` | Connections: kinds, states, legend and the editor's side panel |
| `symbols.py`, `symbols_ind.py` | Machinery figures |

`s_alarms.py`, `s_handover.py`, `s_qhold.py`, `s_downtime.py`, `regen_main.py`, `render_dc.py`, `sheet.py` and `shot.py` are from the first version and are no longer run.

These are design references for the code agent, not app code. The real screens are Vue components built with frappe-ui; class names here (`.si`, `.lr`, `.bd`) map to `SidebarItem`, `ListRow`, `Badge`.
