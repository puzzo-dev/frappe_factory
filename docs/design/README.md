# Screen design sources

- `boards/`: the 171 finished boards (`*.dc.html`) and `canvas.json`, the same files as [Frappe Factory screens](https://claude.ai/artifact/8NiCgasgTHvjFr3z7civXz). 138 are desktop, 16 kiosk and 17 phone.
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
