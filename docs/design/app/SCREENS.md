# Boards to pages

The 238 boards are 39 real pages with 236 states between them, and 2 boards that get no page. 3 pages are built, covering 25 of the boards. Written by `checks/screens.mjs`, which fails if a board is missing or listed twice.

Settings open in a dialog over the page, as in Frappe CRM. Alarm definitions, positions, checks and records were pages of their own on the canvas and move into Plant settings. These stay pages because they need the room: Devices and tags (a live table with a panel), Process flow, Layout editor and Kiosk builder (each a drawing area with a panel), Setup (two versions side by side) and New plant (steps).

A list for all plants and the same list for one plant are one page. A phone board is the same page on a small screen. Routes of pages not built yet are proposals.

## Signing in

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Log in | `/login` | LoginBox | No | Log in (`Login`), A kiosk role is sent to its tablet (`LoginKiosk`), No plant assigned (`LoginNoPlant`) |

## On every page

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Account menu | `menu` | Dropdown, or a BottomSheet on a phone | No | Menu and app switcher (`DashboardMenu`), Phone (`MYou`), Phone, supervisor (`MYouSupervisor`), Change your kiosk PIN (`KioskPin`) |

## Management

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Dashboard | `/dashboard` | Dashboard | Yes | Live (`Dashboard`), Loading (`DashboardLoading`), Could not load (`DashboardFailed`), No plants yet (`DashboardEmpty`), Phone (`MHome`) |
| Plants | `/plants` | List or cards | Yes | Cards (`Plants`), List (`PlantsList`), Phone (`MPlants`) |
| New plant | `/plants/new` | Steps | No | Industry (`AddPlant`), Details (`AddPlantDetails`), Where it runs (`AddPlantEdge`), Layout (`AddPlantLayout`), Done (`AddPlantDone`), Blank type: positions (`BlankPositions`), Blank type: checks (`BlankChecks`), Blank type: kiosks (`BlankKiosks`), Blank type: done (`BlankFinish`) |
| Production | `/production` | List | No | Live (`CoProduction`) |
| Maintenance | `/maintenance` | List | No | Live (`CoMaint`) |
| Plant and kiosk setups | `/setups` | List | No | By plant (`CoSetups`), By position (`CoPositions`) |
| Setup | `/setups/:plant` | Detail and panel | No | Water (`SetupKoyo`), Poultry (`SetupPoultry`), Copy to other plants (`SetupCopy`), Back to the template (`SetupReset`), New template version (`SetupUpdate`) |
| Compare a position | `/setups/positions/:position` | Detail | No | Three plants side by side (`PositionCompare`) |
| Settings | `popup` | SettingsDialog | No | General (`CompanyGeneral`), Users and roles (`CompanyUsers`), Roles and levels (`CompanyRoles`), Kiosks (`CompanyKiosks`), Process templates (`CompanyTemplates`), Quality hold template (`QHTemplate`), ERPNext (`CompanyERPNext`), API and webhooks (`CompanyAPI`), WhatsApp (`CompanyWhatsApp`), ThingsBoard (`CompanyTB`) |

## All plants and one plant

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Alarms | `/alarms, /plants/:plant/alarms` | List | No | All plants (`CoAlarms`), One plant (`Alarms`), Shelved (`AlarmsShelved`), History (`AlarmsHistory`), Flood held under one trip (`AlarmsFlood`), None active (`AlarmsNone`), Loading (`ListLoading`), Empty (`ListEmpty`), No results (`ListNoResults`), Could not load (`ListFailed`), Phone, all plants (`MAlarms`), Phone, one plant (`MAlarmsPlant`), Phone, loading (`MAlarmsLoading`), Phone, none active (`MAlarmsNone`) |
| Alarm | `/plants/:plant/alarms/:alarm` | Detail and panel | No | Active (`AlarmDetail`), Cleared, not acknowledged (`AlarmsCleared`), Escalated (`AlarmsEscalated`), Phone (`MAlarm`) |
| Interlock trips | `/trips, /plants/:plant/trips` | List | No | All plants (`CoTrips`), One plant (`TripList`) |
| Interlock trip | `/plants/:plant/trips/:trip` | Detail and panel | No | Sampling (`Trip`), A sample failed (`TripSampleFailed`), Waiting for QA (`TripAwaitingRelease`), Waiting for the key reset (`TripAwaitingReset`), Restarted (`TripRestarted`), Phone (`MTrip`) |
| Quality holds | `/holds, /plants/:plant/holds` | List | No | All plants (`CoHolds`), One plant (`HoldList`) |
| Quality hold | `/plants/:plant/holds/:hold` | Detail and panel | No | Deciding lots (`QualityHold`), Deviation needs a second person (`HoldDeviation`), Ready to close (`HoldReadyClose`), ERPNext refused the stock move (`HoldPostFailed`), Closed (`HoldClosed`), Phone (`MHold`) |
| Downtime | `/downtime, /plants/:plant/downtime` | List | No | All plants (`CoDowntime`), One plant (`Downtime`), Reason saved (`DowntimeSaved`), Every stop has a reason (`DowntimeAllGiven`), Phone (`MDowntime`), Phone, pick a reason (`MReason`) |
| Symbol library | `/symbols, /plants/:plant/symbols` | List | No | Equipment (`Symbols`), Connections (`SymbolsConnection`) |

## One plant

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Plant | `/plants/:plant` | Detail and panel | Yes | Stopped by a trip (`Main`), Over an alert limit (`MainAlert`), Running (`MainRun`), Loading (`PlantLoading`), Opened by the plant head (`MainHead`), Opened by a shift supervisor (`MainSupervisor`), Waiting for its first message (`PlantConnecting`), Data delayed (`PlantDelayed`), Offline (`PlantD`), No layout yet (`PlantNoLayout`), Edit pinned tags (`PinnedTags`), Bottled water (`PlantB`), Rice mill (`RiceMill`), Oil mill (`OilMill`), Poultry farm (`PoultryFarm`), Phone (`MPlant`), Phone, offline (`MPlantOffline`) |
| Production runs | `/plants/:plant/runs` | List | No | Live (`Runs`), Start a run (`RunStart`), Without ERPNext (`RunNoERPNext`) |
| Production run | `/plants/:plant/runs/:run` | Detail and panel | No | Running (`RunDetail`), End the run (`RunEndConfirm`), Ended, not posted (`RunPostFailed`), Phone (`MRun`) |
| Resources | `/plants/:plant/resources` | Dashboard | No | Live (`Resources`), Diesel low (`ResourcesDieselLow`), On the grid (`ResourcesGrid`), Source not measured (`ResourcesNotMeasured`), Phone (`MResources`), Phone, log a refill (`MRefill`) |
| Trends | `/plants/:plant/trends` | Dashboard | No | Live (`Trends`) |
| Shift handover | `/plants/:plant/handover` | Detail and panel | No | Draft (`Handover`), Can not close yet (`HandoverBlocked`), Submitted (`HandoverSubmitted`), Accepted (`HandoverAccepted`), Phone (`MHandover`) |
| Past handovers | `/plants/:plant/handovers` | List | No | Live (`HandoverHistory`) |

## Plant setup

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Devices and tags | `/plants/:plant/devices` | List and panel | No | Live (`Devices`), New ones found (`DevicesSuggestions`), A device offline (`DevicesOffline`), A tag out of range (`DevicesBadTag`), Config versions (`DevicesConfigHistory`) |
| Process flow | `/plants/:plant/flow` | Editor | No | Editing (`AssetFlow`), Proposing a change (`FlowProposing`), Rejected (`FlowRejected`), A path ends nowhere (`FlowDeadEnd`), Read only (`FlowReadOnly`) |
| Layout editor | `/plants/:plant/layouts` | Editor | No | Koyo 1 (`LayoutEditor`), A pipe selected (`LayoutConnection`), Drawing a pipe (`LayoutConnect`), A loose end (`LayoutLooseEnd`), Empty (`LayoutEmpty`), Drawn from the flow (`LayoutFromFlow`), Preview (`LayoutPreview`), Publish (`LayoutPublishConfirm`), Someone else published first (`LayoutConflict`), Published (`LayoutPublished`), Koyo 1 power (`LayoutUtilities`), Plant B (`LayoutPlantB`), Plant D (`LayoutPlantD`), Rice mill (`LayoutRice`), Oil mill (`LayoutOil`), Poultry farm (`LayoutPoultry`) |
| Plant settings | `popup` | SettingsDialog | No | General (`SettingsGeneral`), Plant page, water (`SettingsPlantPage`), Plant page, poultry (`SettingsPlantPagePoultry`), Kiosks, water (`SettingsKiosks`), Kiosks, poultry (`SettingsKiosksPoultry`), Positions, water (`SettingsPositions`), Positions, poultry (`SettingsPositionsPoultry`), Checks and records, water (`SettingsChecks`), Checks and records, poultry (`SettingsChecksPoultry`), One position, water (`PositionEdit`), One position, poultry (`PositionEditPoultry`), One check: fill volume (`CheckEdit`), One check: egg quality (`CheckEditPoultry`), One check, tied to an interlock (`CheckLocked`), One record (`RecordEdit`), Alarm definitions (`AlarmDefs`), Production units, water (`SettingsUnits`), Reading units, water (`SettingsUnitsReadings`), Production units, oil (`SettingsUnitsOil`), Reading units, oil (`SettingsUnitsOilReadings`), Production units, poultry (`SettingsUnitsPoultry`), Reading units, poultry (`SettingsUnitsPoultryReadings`), Add a unit (`SettingsUnitAdd`), A unit in use (`SettingsUnitInUse`), Shifts (`SettingsShifts`), Downtime reasons (`SettingsReasons`), Data retention (`SettingsRetention`), Notifications (`SettingsNotify`), WhatsApp (`SettingsWhatsApp`), Commands (`SettingsCommands`), People and roles (`SettingsPeople`), Connector: own box (`Settings`), Connector: on the ERPNext site (`SettingsCloud`), Connector: unsaved (`ConnUnsaved`), Connector: test failed (`ConnTestFailed`), Connector: on the ERPNext site, uplink down (`ConnUplinkDown`), Connector: key refused (`ConnKeyRefused`), Connector: a record rejected (`SettingsSyncProblem`), Connector: no Frappe Factory there (`ConnNoFactory`), Connector: S3 backup (`ConnBackup`), Connector: S3 backup failed (`ConnBackupFailed`), Connector: box with ERPNext (`SettingsPlantSite`), Connector: no internet, records wait (`ConnERPDown`), Connector: code expired (`ConnCodeExpired`) |
| Kiosk builder | `/plants/:plant/kiosks/:kiosk` | Editor | No | Filling hall (`KioskEdit`), Poultry houses (`KioskEditPoultry`), Quality lab, water (`KioskEditQA`), Quality lab, poultry (`KioskEditQAPoultry`), Blank type (`KioskEditBlank`), Preview by position (`KioskPreview`) |

## Kiosk (OpsKiosk)

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Sign in | `/kiosk` | Kiosk | No | Open a session (`KioskOpen`), Name and PIN (`KioskLogin`), First sign-in (`KioskFirstSignIn`), Locked (`KioskLocked`), Choose a position (`KioskTwoPositions`) |
| Kiosk | `/kiosk/:kiosk` | Kiosk | No | Operator, water (`KioskLine`), Maintenance, water (`KioskMaint`), Quality, water (`KioskQA`), Quality, poultry (`KioskQAPoultry`), Engineers, oil mill (`KioskEngineer`), Houses, poultry (`KioskPoultry`), Idle warning (`KioskIdle`), No internet (`KioskOffline`), Save failed, retrying (`KioskSaveRetry`), Close the session (`KioskClosing`), Log rejects (`KioskRejects`), Report a fault (`KioskFault`), Request a part (`KioskSpare`) |
| Kiosk check | `/kiosk/:kiosk/checks/:check` | Kiosk | No | Record a sample (`KioskSample`), Ten eggs (`KioskEggCheck`), Failed (`KioskEggFailed`), Release the line (`KioskRelease`), Decide a held lot (`KioskDecide`) |

## Edge box (OpsEdge, its own local page)

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Sign in and pair | `/login` | LoginBox | No | Log in (`EdgeLogin`), Locked (`EdgeLocked`), First boot (`EdgeUnpaired`), Pairing and network (`EdgePair`) |
| Status | `/` | Dashboard | No | Live (`EdgeStatus`), No link (`EdgeUplinkDown`), Clock not synced (`EdgeClockUnsynced`) |
| Devices | `/devices` | List | No | Live (`EdgeDevices`), A device offline (`EdgeDeviceOffline`), Scan (`EdgeScan`), Scan found nothing (`EdgeScanEmpty`) |
| Live tags | `/tags` | List | No | Live (`EdgeTags`) |
| Logs and update | `/logs` | List | No | Live (`EdgeLogs`), Update installing (`EdgeUpdating`) |

## Boards with no page

- `LevelMap`: A guide to the three levels, not a screen.
- `CoReports`: Frappe already gives this in the workspace: its report list, and Auto Email Report for sending one on a schedule. The portal draws nothing for it.
