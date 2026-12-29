# Screen design sources

- `boards/`: the 165 finished boards (`*.dc.html`) and `canvas.json`, the same files as [Frappe Factory screens](https://claude.ai/artifact/8NiCgasgTHvjFr3z7civXz). 132 are desktop, 16 kiosk and 17 phone.
- `screens/`: a picture of every board. `../images/screens/` holds the ones [screens.md](../screens.md) shows.
- `review/`: the frappe-ui standards with a result for each, in [standards.md](review/standards.md), and the scripts that check them.
- `build/`: the Python that generates every board.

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
