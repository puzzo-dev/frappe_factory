# Boards to pages

The 326 boards are 54 real pages with 326 states between them, 54 pages are built, covering 326 of the boards. Written by `checks/screens.mjs`, which fails if a board is missing or listed twice.

Settings open in a dialog over the page, as in Frappe CRM. Alarm definitions, positions, checks and records were pages of their own on the canvas and move into Plant settings. These stay pages because they need the room: Process flow, Layout editor and Kiosk builder (each a drawing area with a panel), Setup (two versions side by side) and New plant (steps).

A list for all plants and the same list for one plant are one page. A phone board is the same page on a small screen. The kiosk pages run on tablets at the plant and the edge pages on the box itself, so neither has the sidebar.

## Signing in

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Log in | `/login` | LoginBox | Yes | Log in (`Login`), A kiosk role is sent to its tablet (`LoginKiosk`), No plant assigned (`LoginNoPlant`), Phone (`MLogin`) |

## On every page

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Account menu | `menu` | Dropdown, or a BottomSheet on a phone | Yes | Phone, how alarms sound (`MAlarmSounds`), Menu and app switcher (`DashboardMenu`), Phone (`MYou`), Phone, supervisor (`MYouSupervisor`), Change your kiosk PIN (`KioskPin`) |

## Management

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Dashboard | `/dashboard` | Dashboard | Yes | Live (`Dashboard`), Loading (`DashboardLoading`), Could not load (`DashboardFailed`), No plants yet (`DashboardEmpty`), Phone (`MHome`) |
| Plants | `/plants` | List, with cards as its first view | Yes | Cards (`Plants`), List (`PlantsList`), Phone (`MPlants`) |
| New plant | `/plants/new` | Steps | Yes | Phone (`MAddPlant`), Industry (`AddPlant`), Details (`AddPlantDetails`), Where it runs (`AddPlantEdge`), Layout (`AddPlantLayout`), Done (`AddPlantDone`), Blank type: positions (`BlankPositions`), Blank type: checks (`BlankChecks`), Blank type: kiosks (`BlankKiosks`), Blank type: done (`BlankFinish`) |
| Production | `/production, /plants/:plant/production` | List, Kanban, Gantt | Yes | List (`CoProduction`), Kanban, one plant selected (`CoProductionKanban`), Kanban, no plant selected (`KanbanPickPlant`), Phone, no plant selected (`MKanbanPickPlant`), Gantt (`CoProductionGantt`), One plant, List (`Runs`), One plant, Kanban (`RunsKanban`), One plant, Gantt (`RunsGantt`), Gantt by day (`RunsGanttDay`), The view menu open (`ViewMenu`), Phone, List (`MProduction`), Phone, Kanban (`MProductionKanban`), Phone, Gantt (`MProductionGantt`) |
| Work orders | `/work-orders, /plants/:plant/work-orders` | List, Kanban, Gantt | Yes | List (`WorkOrders`), Kanban, one plant selected (`WorkOrdersKanban`), Gantt (`WorkOrdersGantt`), One plant, List (`PlantWorkOrders`), One plant, Kanban (`PlantWorkOrdersKanban`), One plant, Gantt (`PlantWorkOrdersGantt`), New work order (`WorkOrderNew`), Phone, Gantt (`MWorkOrdersGantt`) |
| Work order | `/plants/:plant/work-orders/:order` | Record | Yes | With its job cards and runs (`WorkOrder`), Phone (`MWorkOrder`) |
| Job cards | `/plants/:plant/job-cards` | List, Kanban, Gantt | Yes | List (`JobCards`), Kanban (`JobCardsKanban`), Gantt by workstation (`JobCardsGantt`) |
| Maintenance | `/maintenance, /plants/:plant/maintenance` | List, Kanban, Gantt | Yes | List (`CoMaint`), One plant, List (`PlantMaint`), One plant, Kanban (`PlantMaintKanban`), Kanban, one plant selected (`CoMaintKanban`), Gantt (`CoMaintGantt`), Phone, Kanban (`MMaintKanban`) |
| Plant and kiosk setups | `/setups` | List | Yes | Live (`CoSetups`) |
| Positions | `/positions` | List | Yes | Live (`CoPositions`) |
| Setup | `/setups/:setup` | Record | Yes | Water (`SetupKoyo`), Poultry (`SetupPoultry`), Its kiosks (`SetupKiosks`), Copy to other plants (`SetupCopy`), Back to the template (`SetupReset`), New template version (`SetupUpdate`) |
| Position | `/positions/:position` | Record | Yes | Water (`Position`), Poultry (`PositionPoultry`) |
| Compare a position | `/positions/compare/:title` | Page | Yes | Every plant that has it, side by side (`PositionCompare`) |
| Symbol | `/symbols/:symbol` | Record | Yes | Its states (`Symbol`), What moves in it (`SymbolMoves`), A pipe (`SymbolPipe`) |
| Settings | `/settings, over any page` | SettingsDialog | Yes | General (`CompanyGeneral`), Hold templates (`CompanyHolds`), Users (`CompanyUsers`), Roles and levels (`CompanyRoles`), Kiosks (`CompanyKiosks`), Process templates (`CompanyTemplates`), Quality hold template (`QHTemplate`), ERPNext (`CompanyERPNext`), API and webhooks (`CompanyAPI`), WhatsApp (`CompanyWhatsApp`), ThingsBoard (`CompanyTB`) |

## All plants and one plant

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Alarms | `/alarms, /plants/:plant/alarms` | List, Kanban, Gantt | Yes | List (`CoAlarms`), Kanban (`CoAlarmsKanban`), Gantt (`CoAlarmsGantt`), One plant, List (`Alarms`), One plant, Kanban (`AlarmsKanban`), One plant, Gantt (`AlarmsGantt`), Three picked (`AlarmsPicked`), Filtered to shelved (`AlarmsShelved`), Filtered to closed (`AlarmsHistory`), Nothing found, as on any list (`AlarmsNone`), Loading, as on any list (`ListLoading`), Could not load, as on any list (`ListFailed`), Phone, List (`MAlarms`), Phone, Kanban (`MAlarmsKanban`), Phone, Gantt (`MAlarmsGantt`) |
| Alarm | `/plants/:plant/alarms/:alarm` | Record | Yes | Not acknowledged (`AlarmDetail`), Acknowledged (`AlarmAcked`), Cleared, not acknowledged (`AlarmsCleared`), Escalated (`AlarmsEscalated`), Shelve it (`AlarmShelve`), Phone (`MAlarm`) |
| Interlock trips | `/trips, /plants/:plant/trips` | List, Kanban, Gantt | Yes | List (`CoTrips`), Kanban (`CoTripsKanban`), Gantt (`CoTripsGantt`), One plant (`TripList`), Phone, Kanban (`MTripsKanban`) |
| Interlocks | `/interlocks, /plants/:plant/interlocks` | List | Yes | Live (`Interlocks`) |
| Interlock trip | `/plants/:plant/trips/:trip` | Record | Yes | Sampling (`Trip`), A sample failed (`TripSampleFailed`), Waiting for QA (`TripAwaitingRelease`), Waiting for the key reset (`TripAwaitingReset`), Restarted (`TripRestarted`), The reading (`TripReading`), Phone (`MTrip`) |
| Quality holds | `/holds, /plants/:plant/holds` | List, Kanban, Gantt | Yes | List (`CoHolds`), Kanban (`CoHoldsKanban`), Gantt (`CoHoldsGantt`), One plant (`HoldList`), Phone, Kanban (`MHoldsKanban`) |
| Quality hold | `/plants/:plant/holds/:hold` | Record | Yes | Deciding lots (`QualityHold`), Tests (`HoldTests`), Deviation needs a second person (`HoldDeviation`), Ready to close (`HoldReadyClose`), ERPNext refused the stock move (`HoldPostFailed`), Closed (`HoldClosed`), Phone (`MHold`) |
| Downtime | `/downtime, /plants/:plant/downtime` | List, Gantt | Yes | List (`CoDowntime`), Gantt (`CoDowntimeGantt`), One plant, List (`Downtime`), Filtered to needs a reason (`DowntimeReasons`), One plant, Gantt by machine (`DowntimeGantt`), Phone, Gantt (`MDowntimeGantt`) |
| Symbol library | `/symbols, /plants/:plant/symbols` | List | Yes | Live (`Symbols`), Filtered to connections (`SymbolsConnection`) |

## One plant

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Plant | `/plants/:plant` | Detail and panel | Yes | Stopped by a trip (`Main`), Over an alert limit (`MainAlert`), Running (`MainRun`), Loading (`PlantLoading`), Opened by the plant head (`MainHead`), Opened by a shift supervisor (`MainSupervisor`), Waiting for its first message (`PlantConnecting`), Data delayed (`PlantDelayed`), Offline (`PlantD`), No layout yet (`PlantNoLayout`), Edit pinned tags (`PinnedTags`), Bottled water (`PlantB`), Rice mill (`RiceMill`), Oil mill (`OilMill`), Poultry farm (`PoultryFarm`), Phone (`MPlant`), Phone, offline (`MPlantOffline`) |
| Start a run | `popup` | FormDialog | Yes | From one of the plant’s work orders (`RunStart`) |
| Machine stop | `/plants/:plant/downtime/:stop` | Record | Yes | Needs a reason (`StopReason`), Phone, pick a reason (`MReason`) |
| Production run | `/plants/:plant/production/:run` | Record | Yes | Running (`RunDetail`), Fillers (`RunFillers`), Stops (`RunStops`), Materials (`RunMaterials`), End the run (`RunEndConfirm`), Ended, not posted (`RunPostFailed`), Without ERPNext (`RunNoERPNext`), Phone (`MRun`) |
| Resources | `/plants/:plant/resources` | Dashboard | Yes | Poultry farm (`ResourcesPoultry`), Request materials (`MaterialsRequest`), Live (`Resources`), Diesel low (`ResourcesDieselLow`), On the grid (`ResourcesGrid`), Source not measured (`ResourcesNotMeasured`), Phone (`MResources`) |
| Consumable | `/plants/:plant/resources/:item` | Record | Yes | Stock (`Resource`), Log a refill (`ResourceRefill`), Phone, log a refill (`MRefill`) |
| Trends | `/plants/:plant/trends` | Dashboard | Yes | Lead and polishing (`Trends`), RO health, 24 hours (`TrendsDay`), Poultry farm (`TrendsPoultry`), Phone (`MTrends`) |
| Shift handover | `/plants/:plant/handover` | Record | Yes | Draft (`Handover`), Handed over (`HandoverItems`), Checks (`HandoverChecks`), Can not close yet (`HandoverBlocked`), Submitted (`HandoverSubmitted`), Accepted (`HandoverAccepted`), Phone (`MHandover`) |
| Past handovers | `/plants/:plant/handovers` | List, Kanban | Yes | List (`HandoverHistory`), Kanban (`HandoverKanban`) |

## Plant setup

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Maintenance job | `/plants/:plant/jobs/:job` | Record | Yes | In progress (`Job`), Parts (`JobParts`), Phone (`MJob`) |
| Device | `/plants/:plant/devices/:device` | Record | Yes | Online (`Device`), Its tags (`DeviceTags`), Offline (`DeviceOffline`), Found, not added (`DeviceFound`) |
| Tag | `/plants/:plant/tags/:tag` | Record | Yes | Its reading (`Tag`), What uses it (`TagUses`) |
| Devices | `/plants/:plant/devices` | List, Kanban | Yes | Live (`Devices`), Kanban (`DevicesKanban`), Filtered to found on the network (`DevicesSuggestions`) |
| Tags | `/plants/:plant/tags` | List | Yes | Live (`DevicesTags`) |
| Config versions | `/plants/:plant/config-versions` | List | Yes | Live (`DevicesConfigHistory`) |
| Process flow | `/plants/:plant/flow` | Drawing, links and panel | Yes | An asset picked (`AssetFlow`), A change to approve (`FlowApprove`), Proposing a change (`FlowProposing`), Rejected (`FlowRejected`), A path ends nowhere (`FlowDeadEnd`), No approval workflow (`FlowReadOnly`), Add a link (`FlowAdd`), Rice mill (`FlowRice`), Poultry farm (`FlowPoultry`), Phone (`MFlow`) |
| Layouts | `/plants/:plant/layouts` | List | Yes | Live (`Layouts`), New layout (`LayoutNew`) |
| Layout editor | `/plants/:plant/layouts/:layout` | Editor of the layout JSON | Yes | How an item looks (`LayoutLook`), The layout as JSON (`LayoutJson`), Import JSON (`LayoutImport`), Phone (`MLayout`), Koyo 1 (`LayoutEditor`), A pipe selected (`LayoutConnection`), Drawing a pipe (`LayoutConnect`), A loose end (`LayoutLooseEnd`), Empty (`LayoutEmpty`), Drawn from the flow (`LayoutFromFlow`), Preview (`LayoutPreview`), Publish (`LayoutPublishConfirm`), Someone else published first (`LayoutConflict`), Published (`LayoutPublished`), Koyo 1 power (`LayoutUtilities`), Plant B (`LayoutPlantB`), Plant D (`LayoutPlantD`), Rice mill (`LayoutRice`), Oil mill (`LayoutOil`), Poultry farm (`LayoutPoultry`) |
| Plant settings | `/plants/:plant/settings, over any page` | SettingsDialog | Yes | An alarm definition (`AlarmDefEdit`), General (`SettingsGeneral`), Plant page, water (`SettingsPlantPage`), Plant page, poultry (`SettingsPlantPagePoultry`), Kiosks, water (`SettingsKiosks`), Kiosks, poultry (`SettingsKiosksPoultry`), Positions, water (`SettingsPositions`), Positions, poultry (`SettingsPositionsPoultry`), Checks and records, water (`SettingsChecks`), Checks and records, poultry (`SettingsChecksPoultry`), One position, water (`PositionEdit`), One position, poultry (`PositionEditPoultry`), One check: fill volume (`CheckEdit`), One check: egg quality (`CheckEditPoultry`), One check, tied to an interlock (`CheckLocked`), One record (`RecordEdit`), Alarm definitions (`AlarmDefs`), Production units, water (`SettingsUnits`), Reading units, water (`SettingsUnitsReadings`), Production units, oil (`SettingsUnitsOil`), Reading units, oil (`SettingsUnitsOilReadings`), Production units, poultry (`SettingsUnitsPoultry`), Reading units, poultry (`SettingsUnitsPoultryReadings`), Add a unit (`SettingsUnitAdd`), A unit in use (`SettingsUnitInUse`), Shifts (`SettingsShifts`), Downtime reasons (`SettingsReasons`), Data retention (`SettingsRetention`), Notifications (`SettingsNotify`), WhatsApp (`SettingsWhatsApp`), Commands (`SettingsCommands`), People and roles (`SettingsPeople`), Connector: own box (`Settings`), Connector: on the ERPNext site (`SettingsCloud`), Connector: unsaved (`ConnUnsaved`), Connector: test failed (`ConnTestFailed`), Connector: on the ERPNext site, uplink down (`ConnUplinkDown`), Connector: key refused (`ConnKeyRefused`), Connector: a record rejected (`SettingsSyncProblem`), Connector: no Frappe Factory there (`ConnNoFactory`), Connector: S3 backup (`ConnBackup`), Connector: S3 backup failed (`ConnBackupFailed`), Connector: box with ERPNext (`SettingsPlantSite`), Connector: no internet, records wait (`ConnERPDown`), Connector: code expired (`ConnCodeExpired`) |
| Kiosk builder | `/plants/:plant/kiosks/:kiosk` | Editor of the kiosk’s JSON | Yes | Add a block (`KioskEditAdd`), As JSON (`KioskJson`), Filling hall (`KioskEdit`), Poultry houses (`KioskEditPoultry`), Quality lab, water (`KioskEditQA`), Quality lab, poultry (`KioskEditQAPoultry`), Blank type (`KioskEditBlank`), Preview by position (`KioskPreview`) |

## Kiosk (OpsKiosk)

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Sign in | `/kiosk, /kiosk/:kiosk` | Kiosk | Yes | Who is working here (`KioskNames`), Open a session (`KioskOpen`), Name and PIN (`KioskLogin`), First sign-in (`KioskFirstSignIn`), Locked (`KioskLocked`), Choose a position (`KioskTwoPositions`) |
| Kiosk | `/kiosk/:kiosk` | Kiosk | Yes | Operator, water (`KioskLine`), Maintenance, water (`KioskMaint`), Quality, water (`KioskQA`), Quality, poultry (`KioskQAPoultry`), Engineers, oil mill (`KioskEngineer`), Houses, poultry (`KioskPoultry`), Idle warning (`KioskIdle`), No internet (`KioskOffline`), Save failed, retrying (`KioskSaveRetry`), Close the session (`KioskClosing`), Log rejects (`KioskRejects`), Report a fault (`KioskFault`), Request a part (`KioskSpare`) |
| Kiosk check | `/kiosk/:kiosk` | Form over the kiosk | Yes | Record a sample (`KioskSample`), Ten eggs (`KioskEggCheck`), Failed (`KioskEggFailed`), Release the line (`KioskRelease`), Decide a held lot (`KioskDecide`) |

## Edge box (OpsEdge, its own local page)

| Page | Route | Kind | Built | States (board) |
| --- | --- | --- | --- | --- |
| Sign in and pair | `/edge/login, /edge/pairing` | LoginBox, page | Yes | Log in (`EdgeLogin`), Locked (`EdgeLocked`), First boot (`EdgeUnpaired`), Pairing and network (`EdgePair`) |
| Status | `/edge` | Dashboard | Yes | Live (`EdgeStatus`), No link (`EdgeUplinkDown`), Clock not synced (`EdgeClockUnsynced`) |
| Devices and scan | `/edge/devices, /edge/scan` | Table | Yes | Live (`EdgeDevices`), A device offline (`EdgeDeviceOffline`), Scan (`EdgeScan`), Scan found nothing (`EdgeScanEmpty`) |
| Live tags | `/edge/tags` | Table | Yes | Live (`EdgeTags`) |
| Logs and update | `/edge/logs` | Table | Yes | Live (`EdgeLogs`), Update installing (`EdgeUpdating`) |

## First drawings that got no page

- `LevelMap`: It was a guide to the three levels, not a screen. The levels are described in ../README.md and on the canvas.
- `CoReports`: Frappe already gives this in the workspace: its report list, and Auto Email Report for sending one on a schedule. The portal draws nothing for it.
