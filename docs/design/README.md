# Screen design sources

- `boards/`: the 170 finished boards (`*.dc.html`) and `canvas.json`, the same files as [Frappe Factory screens](https://claude.ai/artifact/8NiCgasgTHvjFr3z7civXz). 137 are desktop, 16 kiosk and 17 phone.
- `screens/`: a picture of every board. `../images/screens/` holds the ones [screens.md](../screens.md) shows.
- `review/`: the frappe-ui standards with a result for each, in [standards.md](review/standards.md), and the scripts that check them.
- `build/`: the Python that generates every board.

## Where a plant runs

The screens follow the deployment decision of 29 Dec 2026 on `v15-dev`: Frappe Factory runs on the plant's own box and ERPNext stays on another site, linked with an API key. Plant settings → Connector shows that first, then the three other setups: same site as ERPNext, plant site with OpsCloud, and on OpsCloud with an edge box.

**OpsCloud is ERPNext plus custom apps** such as Frappe Factory and Frappe PMS (confirmed 29 Dec 2026). It is one site, so a plant has one address and one key for it. The records a plant posts there also fill the all-plants pages. A plant can link to another ERPNext instead; that site has no Frappe Factory, so it has no all-plants pages.

**Decided 29 Dec 2026:** Alarm Definitions and Downtime Reasons are edited in Frappe Factory, per plant. They are not pulled from ERPNext, which replaces what `decisions.md` on `v15-dev` lists. The ERPNext stop reason on each downtime reason is only the value sent when a stop is posted.

The docs leave these open or disagree, so the screens keep the docs' default:

- A plant on another ERPNext has no all-plants pages. Nothing says whether that company could install Frappe Factory there to get them, or add OpsCloud beside it.
- With OpsCloud as the remote ERPNext, the default and "Plant site with OpsCloud" differ only when the plant also needs its own ERPNext. The docs keep both, so the screens do too.
- An earlier decision tests two setups, both with a cloud site that holds every record. The new default keeps the records at the plant.
- The docs don't say how a new box gets its Frappe Factory site. The screens use one pairing code from Add plant.
- `trd.md` backs the box up to OpsCloud each night, which the screens show. It doesn't say where a plant without OpsCloud backs up.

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
| `symbols.py`, `symbols_ind.py` | Machinery figures |

`s_alarms.py`, `s_handover.py`, `s_qhold.py`, `s_downtime.py`, `regen_main.py`, `render_dc.py`, `sheet.py` and `shot.py` are from the first version and are no longer run.

These are design references for the code agent, not app code. The real screens are Vue components built with frappe-ui; class names here (`.si`, `.lr`, `.bd`) map to `SidebarItem`, `ListRow`, `Badge`.
