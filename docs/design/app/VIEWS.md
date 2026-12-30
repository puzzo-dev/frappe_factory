# Views of each list

The page header changes the view, the list holds the filters. A filter never sits in the view switcher.

- **List:** every list.
- **Kanban:** a list whose records have several statuses, one column a status.
- **Gantt:** a list whose records end or are valid for a time: an end date, an end time or both. A record that is still open runs to now.
- **One board, one plant.** A record belongs to one plant. Across plants the list’s own Plant filter says which board shows, as Project does for ERPNext’s Task board. It carries over from the list and back. With no plant chosen the board is empty and asks for one; none is picked by default, and clearing it empties the board again. No drop can move a record to another plant.
- Across plants a Gantt has one group a plant. Inside a plant no view has another plant’s records or a Plant filter.
- A list with only List shows no view switcher.
- Another DocType is another list, with its own menu entry or route.
- A list may open with a filter set. It shows in Filter and can be cleared.

Written by `checks/views.mjs` from `src/lists/index.js`, and part of `npm run check`.

| List | DocType | Statuses | Start and end | Views | Opens | Why no Kanban |
| --- | --- | --- | --- | --- | --- | --- |
| Plants | Plant Status | Status: Tripped, Offline, Alert, Running | None | Cards, List | Everywhere | Cards and List: the cards already show each plant’s state |
| Alarms | Alarm | State: Unacknowledged, Acknowledged, Cleared, not acknowledged, Shelved, Closed | Raised to cleared or shelved until | List, Kanban, Gantt | In a plant and across plants |  |
| Interlock trips | Interlock Trip | Status: Draining, Sampling, Finding the cause, Waiting for QA, Waiting for the key, Restarted, Closed | Tripped to restarted | List, Kanban, Gantt | In a plant and across plants |  |
| Interlocks | Alarm Definition | None | None | List | In a plant and across plants |  |
| Quality holds | Quality Hold | Status: On hold, Waiting for approval, Ready to close, Closed | Opened to closed | List, Kanban, Gantt | In a plant and across plants |  |
| Downtime | Machine Stop | Status: Stopped, Needs a reason, Over | Started to ended | List, Gantt | In a plant and across plants | List and Gantt only: a stop has a start and an end, and nobody moves it |
| Production | Production Run | Status: Running, Stopped by trip, Not posted, Completed | Started to ended | List, Kanban, Gantt | In a plant and across plants |  |
| Work orders | Work Order | Status: Draft, Submitted, Not Started, In Process, Stopped, Completed, Closed, Cancelled | Planned start to planned end | List, Kanban, Gantt | In a plant and across plants |  |
| Job cards | Job Card | Status: Open, Work In Progress, Partially Transferred, Material Transferred, On Hold, Submitted, Completed, Cancelled | Expected start to actual end or expected end | List, Kanban, Gantt | In a plant only |  |
| Maintenance | Maintenance Job | Status: Open, In progress, Waiting for parts, Overdue, Done | Planned start to due | List, Kanban, Gantt | In a plant and across plants |  |
| Shift handovers | Shift Handover | Status: Draft, Signed, Signed late | None | List, Kanban | In a plant only |  |
| Devices | IoT Device Registry | Status: Offline, Online, Found | None | List, Kanban | In a plant only |  |
| Tags | Tag | Quality: Bad, Good, Old | None | List | In a plant only | Not a status: the quality of the last reading |
| Config versions | Version | Status: Live, Replaced | None | List | In a plant only |  |
| Plant and kiosk setups | Kiosk Profile | Against the template: Same, Changed, New version | None | List | In a plant and across plants | Not a status: a comparison with the template |
| Positions | Position | Against the template: Same, Changed | None | List | In a plant and across plants |  |
| Layouts | Plant Floor Layout | Status: Draft open, Pending approval, Published | None | List | In a plant only | A plant has one layout an area, so there is nothing to sort into columns |
| Symbol library | HMI Symbol | None | None | List | Everywhere |  |
