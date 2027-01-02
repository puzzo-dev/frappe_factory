# UI states

> **From the first drawings, of November 2026, kept for the record.** The boards of today are listed in [design/app/SCREENS.md](design/app/SCREENS.md). Since 30 Dec 2026 there is no plant switcher, no Shift handover and no Resources, so those states no longer apply.

The states each flow can be in, beyond the main screens. Each one is a board on the design canvas (`docs/design/boards/<Name>.dc.html`), built by `docs/design/build` from its base screen, and on the canvas it sits to the right of that screen. From the 23 Nov 2026 UI review (Frappe `ui-design` and `review-ui-states`).

## Levels and log in

| Board | State |
| --- | --- |
| `Login` | One log in page for everyone. The role decides the level that opens. |
| `LoginKiosk` | A kiosk role logs in from a browser and is sent to their tablet. |
| `LoginNoPlant` | A plant role with no plant assigned: who can assign one. |
| `MainManager` | Management opens a plant: the same page, with All plants and the switcher. |
| `MainSupervisor` | A shift supervisor on their plant: no Setup and no plant settings. |

## Plant page and kiosk setups

| Board | State |
| --- | --- |
| `SetupKoyo`, `SetupPoultry` | What one plant changed against its template. |
| `SetupCopy` | Copying a setup to other plants: they keep what else they changed, and readings they do not have are left out and listed. |
| `SetupReset` | Going back to the template says what goes back, what stays, and that this version is kept in the history. |
| `SetupUpdate` | A new template version beside a plant's own changes: what is added, what stays, and the safety limit that is always taken. |
| `KioskEdit`, `KioskEditPoultry`, `KioskEditQA`, `KioskEditQAPoultry`, `KioskEditBlank` | A kiosk being built from blocks, with the tablet beside it. |
| `KioskPreview` | One tablet as each position on it sees it, and what is hidden from them. |

## Positions and checks

| Board | State |
| --- | --- |
| `CheckEdit` | A check whose limits come from the ERPNext item, shown locked. |
| `CheckLocked` | A check tied to an interlock. It can be made stricter, never looser. |
| `RecordEdit` | A record: no limits, but it can call someone when it adds up. |
| `BlankPositions`, `BlankChecks`, `BlankKiosks`, `BlankFinish` | Setting up a type of factory that has no template, step by step. |
| `KioskTwoPositions` | Someone with two positions picks one after the PIN. |
| `KioskEggFailed` | A check failed: what was held, who was told, and what to do next. |

## Units

| Board | State |
| --- | --- |
| `SettingsUnitAdd` | Adding a unit and what it equals. |
| `SettingsUnitInUse` | A unit in use can't be deleted; it lists what uses it. |

## Kiosk session

| Board | State |
| --- | --- |
| `KioskLocked` | Five wrong PINs lock that user on every kiosk at the plant for 15 min. |
| `KioskFirstSignIn` | First sign-in on a kiosk: Frappe login (online), then choose a PIN. Repeated every 7 days. |
| `KioskIdle` | After 9.5 min without a tap the kiosk warns, then logs out at 10 min. |
| `KioskOffline` | Internet down: the kiosk saves to the plant's own box as usual; only records for ERPNext wait. |
| `KioskSaveRetry` | A save that fails keeps the entry and retries; the button shows the attempt. |
| `KioskClosing` | Closing the kiosk session: a supervisor reviews the shift totals and open items. |

## Alarm lifecycle

| Board | State |
| --- | --- |
| `AlarmsCleared` | A cleared alarm nobody acknowledged stays listed and keeps escalating. |
| `AlarmsShelved` | Shelved alarms with who shelved them, why, and until when. |
| `AlarmsHistory` | Closed alarms with how long they took to acknowledge. |
| `AlarmsEscalated` | An unacknowledged alarm past its response time goes up a level. |
| `AlarmsFlood` | A flood: downstream alarms are held under the trip so the four that matter stay visible. |
| `AlarmsNone` | The calm state: no active alarms, with the last one named. |

## Plant monitoring

| Board | State |
| --- | --- |
| `PlantConnecting` | A newly paired plant before its first message: nothing is shown as a value. |
| `PlantDelayed` | Between live and offline: data 30 s to 5 min old, shown as delayed. |
| `PlantNoLayout` | A plant with tags but no layout: live values elsewhere work, the layout area invites one. |

## Trip recovery

| Board | State |
| --- | --- |
| `TripAwaitingRelease` | Both samples passed; the plant page waits for the Quality Inspector and can't sign for them. |
| `KioskRelease` | The same moment on the quality kiosk, where the inspector releases the line with their PIN. |
| `TripAwaitingReset` | QA released; the PLC interlock is reset only by the key at the panel. |
| `TripRestarted` | Restarted after the key reset; the trip closes with its quality hold. |
| `TripSampleFailed` | A failed release sample sends recovery back to sampling. |

## Quality hold

| Board | State |
| --- | --- |
| `HoldReadyClose` | Every lot decided: the hold can be closed and its stock moves posted. |
| `HoldClosed` | A closed hold shows what was posted and closes its trip. |
| `HoldDeviation` | A release with deviation waits for a second person: the plant head or management, never the one who proposed it. |
| `HoldPostFailed` | If ERPNext refuses a stock move, the hold stays open and says why. |

## Downtime reason

| Board | State |
| --- | --- |
| `DowntimeSaved` | After picking a reason: the row updates and a short confirmation shows. |
| `DowntimeAllGiven` | Every stop today has a reason: the badge says so instead of disappearing. |

## Production run

| Board | State |
| --- | --- |
| `RunStart` | Start a run from a work order; it stays disabled while a hold blocks it. |
| `RunEndConfirm` | Ending a run shows what will post to ERPNext before it does. |
| `RunPostFailed` | Ended but not posted: counts are kept and the ERPNext error is shown. |
| `RunNoERPNext` | The same run with ERPNext off: no work order, nothing posted. |

## Shift handover

| Board | State |
| --- | --- |
| `HandoverSubmitted` | Submitted and waiting for the incoming supervisor to accept. |
| `HandoverAccepted` | Accepted: the shift closes and the handover becomes read-only. |
| `HandoverBlocked` | Without a submitted handover the shift cannot close. |

## Layout editor

| Board | State |
| --- | --- |
| `LayoutEmpty` | A new layout: start from the Process Flow or by dragging symbols. |
| `LayoutFromFlow` | Generated from the Process Flow; a notice says what was placed and what to check. |
| `LayoutConnection` | A pipe selected: kind, what it carries, what its state follows, and its four states. |
| `LayoutConnect` | Drawing a pipe from one symbol's port to another's. |
| `LayoutLooseEnd` | A pipe that ends nowhere is listed as a problem before publishing. |
| `LayoutPreview` | Preview shows the draft as operators will see it, with live values, before publishing. |
| `LayoutPublishConfirm` | Publishing shows what changed and any problems left. |
| `LayoutPublished` | Published: the version is live and the previous one is kept. |
| `LayoutConflict` | Two people editing: the second publisher merges or saves a new version. |

## Process flow

| Board | State |
| --- | --- |
| `FlowProposing` | Roles below Factory Manager propose a change through the workflow. |
| `FlowRejected` | A rejected proposal keeps the reason and leaves the live version unchanged. |
| `FlowReadOnly` | With no workflow for their role, lower roles can only read the flow, so the asset panel has no fields. |
| `FlowDeadEnd` | Validation blocks approval while any path ends without a filler, drain or return. |

## Add plant

| Board | State |
| --- | --- |
| `AddPlantDetails` | Step 1: the plant's name, code, place and warehouse. |
| `AddPlantEdge` | Step 3: choose where the plant runs, its own box first, then pair the box with a code. |
| `AddPlantLayout` | Step 4: the first layout, from the template, another plant or blank. |
| `AddPlantDone` | Finished: what was created and what happens next. |

## Resources and power

| Board | State |
| --- | --- |
| `ResourcesGrid` | The grid is back: the switch is read from ATS-1 and the generator stops. |
| `ResourcesNotMeasured` | Without an ATS, controller or meter signal, the source is shown as not measured. |
| `ResourcesDieselLow` | Diesel under its reorder point, with the request already raised. |

## Connector

| Board | State |
| --- | --- |
| `Settings` | The default: Frappe Factory on the plant's own box, linked to ERPNext on another site by address and API key. |
| `ConnNoFactory` | The linked ERPNext has no Frappe Factory, which is optional: posting works, and the box has no backup outside the plant yet. |
| `ConnBackup` | The same plant with the box backed up to S3 storage: newest copy, bucket, how often, files and encryption. |
| `ConnBackupFailed` | Last night's copy did not reach the bucket: the date of the newest one there, and Back up now. |
| `ConnUnsaved` | A changed field shows a save bar; closing asks before discarding. |
| `ConnTestFailed` | Test now fails: the message says which side did not answer. |
| `ConnERPDown` | No internet: the plant carries on and records for ERPNext wait on the box. |
| `ConnKeyRefused` | ERPNext refuses the API key: posting stops for this plant only, until a new key is entered. |
| `SettingsSyncProblem` | A record ERPNext rejected is kept with its reason, fixed and sent again under the same number. |
| `SettingsPlantSite` | Frappe Factory and ERPNext both on the plant's box, with records copied to head office. |
| `SettingsCloud` | Frappe Factory on the ERPNext site, with an edge box at the plant: what is kept where, broker, credentials and pairing. |
| `ConnUplinkDown` | On the ERPNext site, uplink down: the buffer fills on the box and screens say how old the data is. |
| `ConnCodeExpired` | On the ERPNext site: an unused pairing code expires after 24 h; a new one is one click. |

## Edge box

| Board | State |
| --- | --- |
| `EdgeUplinkDown` | No internet, seen from the box: records for ERPNext wait, the plant carries on. |
| `EdgeClockUnsynced` | With the clock unsynced the box keeps reading but holds back records for ERPNext. |
| `EdgeUnpaired` | First boot: the only job is to enter the pairing code. |
| `EdgeUpdating` | An update in progress, with the automatic rollback stated and Install switched off until it ends. |
| `EdgeDeviceOffline` | One device stops answering: which port, since when, and what still works. |
| `EdgeScanEmpty` | A scan that finds nothing says what it tried and what to check. |
| `EdgeLocked` | Local logins lock after five wrong passwords, with the way to reset on the box. |

## Devices and tags

| Board | State |
| --- | --- |
| `DevicesOffline` | A device that stops answering marks its tags Bad and points to the edge page. |
| `DevicesBadTag` | A value outside the sensor range is marked Bad and pauses its alarms. |
| `DevicesSuggestions` | Devices the edge box found arrive as suggestions to review. |
| `DevicesConfigHistory` | The history of config versions sent to the box, with restore. |

## Company lists

| Board | State |
| --- | --- |
| `ListLoading` | Loading: rows keep their shape so nothing jumps when data arrives. |
| `ListEmpty` | Empty: says the plants are reporting, so empty means calm, not broken. |
| `ListNoResults` | No results for a search or filter, with a way out. |
| `ListFailed` | A failed load says what failed and that alarms are still being raised. |

## Phone

| Board | State |
| --- | --- |
| `MPlantOffline` | A plant with no data: the last values with their time, and what the box is doing meanwhile. |
| `MAlarmsLoading` | Loading: rows keep their shape. |
| `MAlarmsNone` | No active alarms, with when the last one closed. |
| `MAlarmsPlant` | A plant head's alarms: their plant only. |
| `MYouSupervisor` | A shift supervisor's own page, with their kiosk PIN. |

## Shared by every list

A search or filter with no match names it and offers Clear. Select mode shows a checkbox on each row, the count and the bulk actions; each bulk action ends in a toast with Undo. Forms name a missing required field under the field. Light and dark are kept between screens.
