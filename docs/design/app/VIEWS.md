# Views of each list

The page header changes the view, the list holds the filters. A filter never sits in the view switcher.

- **List:** every list.
- **Kanban:** a list whose records have several statuses, one column a status.
- **Gantt:** a list whose records end or are valid for a time: an end date, an end time or both. A record that is still open runs to now.
- A list with only List shows no view switcher.
- Another DocType is another list, with its own menu entry or route.
- A list may open with a filter set. It shows in Filter and can be cleared.

Written by `checks/views.mjs` from `src/lists/index.js`, and part of `npm run check`.

| List | DocType | Statuses | Start and end | Views | Why no Kanban |
| --- | --- | --- | --- | --- | --- |
| Plants | Plant Status | Status: Tripped, Offline, Alert, Running | None | Cards, List | Cards and List: the cards already show each plant’s state |
| Alarms | Alarm | State: Unacknowledged, Acknowledged, Cleared, not acknowledged, Shelved, Closed | Raised to cleared or shelved until | List, Kanban, Gantt |  |
| Interlock trips | Interlock Trip | Status: Draining, Sampling, Finding the cause, Waiting for QA, Waiting for the key, Restarted, Closed | Tripped to restarted | List, Kanban, Gantt |  |
| Interlocks | Alarm Definition | None | None | List |  |
| Quality holds | Quality Hold | Status: On hold, Waiting for approval, Ready to close, Closed | Opened to closed | List, Kanban, Gantt |  |
| Downtime | Machine Stop | Status: Stopped, Needs a reason, Over | Started to ended | List, Gantt | List and Gantt only: a stop has a start and an end, and nobody moves it |
| Production | Production Run | Status: Running, Stopped by trip, Not posted, Completed | Started to ended | List, Kanban, Gantt |  |
| Work orders | Work Order | Status: Not started, In process, Stopped by trip, Overdue, Completed | Planned start to due | List, Kanban, Gantt |  |
| Maintenance | Maintenance Job | Status: Open, In progress, Waiting for parts, Overdue, Done | Planned start to due | List, Kanban, Gantt |  |
| Shift handovers | Shift Handover | Status: Draft, Signed, Signed late | None | List | Open question: draft, signed and signed late are statuses |
| Devices | IoT Device Registry | Status: Offline, Online, Found | None | List | Open question: online, offline and found are statuses, set by the edge box |
| Tags | Tag | Quality: Bad, Good, Old | None | List | Not a status: the quality of the last reading |
| Config versions | Version | Status: Live, Replaced | None | List |  |
| Plant and kiosk setups | Kiosk Profile | Against the template: Same, Changed, New version | None | List | Not a status: a comparison with the template |
| Positions | Position | Against the template: Same, Changed | None | List |  |
| Symbol library | HMI Symbol | None | None | List |  |
