# Screen design sources

- `boards/`: the 205 finished boards (`*.dc.html`) and `canvas.json`, the same files as [Frappe Factory screens](https://claude.ai/artifact/8NiCgasgTHvjFr3z7civXz). 167 are desktop, 19 kiosk and 19 phone. The canvas is grouped by level and starts with `LevelMap`, the map of who opens where.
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
| 3 Kiosk | Maintenance Technician, also plant engineers | `KioskMaint`, `KioskEngineer` | Records their work |
| 3 Kiosk | Quality Inspector | `KioskQA` | Samples, held lots, QA release |
| 3 Kiosk | Machine Operator | `KioskLine`, `KioskPoultry` | Counts, stop reasons, rejects |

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

## Built to fit the operation

Every plant starts from its Process Template and can differ from it. Nothing is coded per industry.

- **Plant page** (`SettingsPlantPage`): up to 6 readings at the top, which blocks show, the shift numbers and the menu. Alarms can't be turned off, because hiding them is unsafe.
- **Kiosks** (`SettingsKiosks`, `KioskEdit`): built from blocks such as machines, readings, checklist, jobs and held product. Every action still checks the person's own role, so adding a block never gives a right.
- **Who builds:** the plant head builds for their plant, since they know the work. Management sees what each plant changed against its template (`CoSetups`, `SetupKoyo`), copies a setup to other plants (`SetupCopy`) and sets one back (`SetupReset`).
- **A new template version never changes a plant by itself.** People on shift must not find a different screen.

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
- Records for the plant page setup and the Kiosk Profile's blocks, each with a history of changes against the template. Kiosk Profile has only three fixed views in the docs.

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
| `conn.py` | Connections: kinds, states, legend and the editor's side panel |
| `symbols.py`, `symbols_ind.py` | Machinery figures |

`s_alarms.py`, `s_handover.py`, `s_qhold.py`, `s_downtime.py`, `regen_main.py`, `render_dc.py`, `sheet.py` and `shot.py` are from the first version and are no longer run.

These are design references for the code agent, not app code. The real screens are Vue components built with frappe-ui; class names here (`.si`, `.lr`, `.bd`) map to `SidebarItem`, `ListRow`, `Badge`.
