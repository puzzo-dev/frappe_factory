# Views of each list

The page header changes the view, the list holds the filters. A filter never sits in the view switcher.

- **List:** every list.
- **Kanban:** a list whose records have several statuses, one column a status.
- **Gantt:** a list whose records end or are valid for a time: an end date, an end time or both. A record that is still open runs to now.
- **One board, one plant.** A record belongs to one plant. The list’s own Plant filter says which board shows, as Project does for ERPNext’s Task board. It carries over from the list and back. With no plant chosen the board is empty and asks for one; none is picked by default, and clearing it empties the board again. No drop can move a record to another plant.
- Every list is global. A person who is given one plant sees only its records, and no Plant filter.
- A Gantt has one group a plant. With one plant in the filter it groups by the list’s own field.
- A list with only List shows no view switcher.
- Another DocType is another list, with its own menu entry or route.
- A list may open with a filter set. It shows in Filter and can be cleared.

Written by `checks/views.mjs` from `src/lists/index.js`, and part of `npm run check`.

| List | DocType | Statuses | Start and end | Views | Quick filters | Why no Kanban |
| --- | --- | --- | --- | --- | --- | --- |
| Plants | Plant | Status: Tripped, Offline, Alert, Running, Connecting | None | List, Cards | Plant, Status, Industry | List and Cards: the server works a plant’s status out, so nobody can move a card to another column |
| Kiosks | Kiosk | Status: Online, Offline, Not registered | None | List | Plant, Line, Kiosk, Positions, Status | Not a status people set: the tablet answers or it doesn’t |
| Alarms | Alarm | State: Unacknowledged, Acknowledged, Cleared, not acknowledged, Shelved, Closed | Raised to cleared or shelved until | List, Kanban, Gantt | Plant, Device, Area, Priority, State |  |
| Interlock trips | Interlock Trip | Status: Draining, Sampling, Finding the cause, Waiting for QA, Waiting for the key, Restarted, Closed | Tripped to restarted | List, Kanban, Gantt | Plant, Line, Device, Interlock, Status |  |
| Interlocks | Alarm Definition | None | None | List | Plant, Line, Interlock |  |
| Rejects | Reject | None | None | List | Production run, Plant, Line, Device, Reason | A reject is a count, it has no status |
| Quality holds | Quality Hold | Status: On hold, Waiting for approval, Ready to close, Closed | Opened to closed | List, Kanban, Gantt | Production run, Plant, Line, Raised by, Status |  |
| Faults | Fault | Status: Open, In repair, Fixed | Reported to fixed | List, Kanban, Gantt | Plant, Line, Device, Area, Status |  |
| Downtime | Machine Stop | Status: Stopped, Needs a reason, Over | Started to ended | List, Gantt | Plant, Line, Device, Status, Type | List and Gantt only: a stop has a start and an end, and nobody moves it |
| Production runs | Production Run | Status: Running, Stopped by trip, Not posted, Completed | Started to ended | List, Kanban, Gantt | Plant, Line, Product, Workstation, Shift, Status |  |
| Work orders | Work Order | Status: Draft, Submitted, Not Started, In Process, Stopped, Completed, Closed, Cancelled | Planned start to planned end | List, Kanban, Gantt | Plant, Line, Product, Work order, Status |  |
| Job cards | Job Card | Status: Open, Work In Progress, Partially Transferred, Material Transferred, On Hold, Submitted, Completed, Cancelled | Expected start to actual end or expected end | List, Kanban, Gantt | Plant, Line, Operation, Workstation, Status |  |
| Maintenance | Maintenance Job | Status: Open, In progress, Waiting for parts, Overdue, Done | Planned start to due | List, Kanban, Gantt | Plant, Line, Device, Kind, Status |  |
| Shift assignments | Shift Assignment | Status: Active, Inactive | Start date to end date | List, Gantt | Plant, Shift type, Employee, Status | An assignment is active or it is not |
| Items | Factory Item | None | None | List | Item, Item code, Used as | An item has no status |
| BOMs | Factory BOM | Status: Active, Replaced | None | List | Product, BOM, Status | Active or not is a check on the BOM |
| Devices | Device | Status: No data, Not linked, Reporting, Not read, Ignored | None | List, Kanban | Plant, Asset, Area, Status |  |
| Tags | Plant Tag | Quality: Bad, Good, Old, No value | None | List | Plant, Tag, Device, Area, Quality | Not a status: the quality of the last reading |
| Tags | Plant Tag | Quality: Bad, Good, Old, No value | None | List | Tag, Area, Limits, Quality | Not a status: the last reading |
| Config versions | Edge Config | Status: Live, Replaced | None | List | Plant, What changed, Changed by, Status |  |
| Positions | Factory Position | None | None | List | Plant, Position, Frappe role |  |
| Symbol library | HMI Symbol | None | None | List | Symbol, Pack, From |  |
