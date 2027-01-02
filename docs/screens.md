# Screens

> **These are the first drawings, of November 2026, kept for the record.** The design is now the app in [design/app](design/app/README.md), and [its list of pages](design/app/SCREENS.md) replaces the numbers below. Since 30 Dec 2026 there is one global menu with no plant switcher. Resources (31, 77, 78) and Shift handover (33, 34, 76) no longer exist.

Frappe Factory screen designs, built on frappe-ui. Live, clickable version: [Frappe Factory — screens](https://claude.ai/artifact/8NiCgasgTHvjFr3z7civXz). Board sources are in [design/boards](design/boards); the scripts that generate them are in [design/build](design/build). How each board measures against frappe-ui is in [design/review/standards.md](design/review/standards.md).

Production runs, run detail and the Manufacturing half of the Dashboard need ERPNext linked; everything else works standalone. Each plant runs on its own box by default, linked to ERPNext on another site by address and API key. The other setups are in Plant settings → Connector. The main story is Koyo 1 at 08:46 on 22 Nov, 32 minutes after the lead interlock tripped. Koyo 1 is the real pilot; every other plant is sample data. Plant B (bottled water through ThingsBoard), Plant D (no link to the plant, last values shown), the rice mill, oil mill and poultry farm show the same plant screen drawn from other industry symbol packs, and each plant has its own layout editor. Every board is linked, and every button, menu, tab, filter and form field works. Inside another plant, the sidebar opens that plant’s own records. Tag addresses and protocols on Devices and tags are sample values until the PLC protocol is chosen.

Every desktop screen uses one Sidebar component. At the top is the app menu (brand and user), opening profile, notifications, theme, apps, help and log out, as in Frappe CRM and Helpdesk. App settings shows only to management and Kiosk PIN only to a shift supervisor. Below it come the management items, or, inside a plant, the plant items. Only management has the plant switcher. It stays fixed and only scrolls if its own items outgrow the screen; the page body scrolls under a fixed header. Desktop boards are 1440 × 900. Phone boards are 390 × 844. Floor kiosks are a 1180 × 820 tablet with no sidebar, by design, built from blocks; the line, maintenance and quality views are the starting points. A kiosk sign-in is the user's own Frappe login; the Kiosk Profile assignment decides who may open it.

Units: a sachet is 50 cl and a bag is 20 sachets (10 L). Each Koyo filler is rated at 2,000 sachets (100 bags) an hour, to be confirmed on site. Machine rates and rejects are in sachets, output and plans in bags, and held product in both.

### Three levels

The app has three levels, and a person's role decides which one they open on: management sees every plant, a plant head or shift supervisor opens on their one plant, and engineers, inspectors and operators open on their kiosk. Who opens where and why is in [design/README.md](design/README.md#three-levels).

![Three levels, and who opens where](design/screens/LevelMap.png)

![What each plant and kiosk changed, seen by management](design/screens/CoSetups.png)

![Building a kiosk from blocks](design/screens/KioskEdit.png)

The same job title means different work in each type of factory, so each plant sets up its own positions, checks and kiosks. How to build that is in [design/README.md](design/README.md#positions-checks-and-kiosks).

![Quality engineer in water, poultry and oil, compared](design/screens/PositionCompare.png)

![A quality engineer's kiosk at a poultry farm](design/screens/KioskQAPoultry.png)

![Building a check](design/screens/CheckEditPoultry.png)

![Units for production, Koyo 1](design/screens/SettingsUnits.png)

![Layout editor with a pipe selected](design/screens/LayoutConnection.png)

### Management

## 0 · Dashboard · factory and manufacturing

![Dashboard · factory and manufacturing](images/screens/00-Dashboard.png)

## 1 · App menu open (apps and Desk)

![App menu open (apps and Desk)](images/screens/01-DashboardMenu.png)

## 2 · Plants

![Plants](images/screens/02-Plants.png)

## 3 · New plant · choose industry

![New plant · choose industry](images/screens/03-AddPlant.png)

### Across all plants

## 5 · Alarms · all plants

![Alarms · all plants](images/screens/05-CoAlarms.png)

## 6 · Interlock trips · all plants

![Interlock trips · all plants](images/screens/06-CoTrips.png)

## 7 · Production · all plants · needs ERPNext

![Production · all plants · needs ERPNext](images/screens/07-CoProduction.png)

## 8 · Downtime · all plants

![Downtime · all plants](images/screens/08-CoDowntime.png)

## 9 · Quality holds · all plants

![Quality holds · all plants](images/screens/09-CoHolds.png)

## 10 · Maintenance · all plants

![Maintenance · all plants](images/screens/10-CoMaint.png)

## 11 · Reports

![Reports](images/screens/11-CoReports.png)

### App settings

## 12 · Settings · General

![Settings · General](images/screens/12-CompanyGeneral.png)

## 13 · Settings · Users and roles

![Settings · Users and roles](images/screens/13-CompanyUsers.png)

## 14 · Settings · Kiosks and assigned users

![Settings · Kiosks and assigned users](images/screens/14-CompanyKiosks.png)

## 15 · Settings · Process templates

![Settings · Process templates](images/screens/15-CompanyTemplates.png)

## 16 · Quality hold template editor

![Quality hold template editor](images/screens/16-QHTemplate.png)

## 17 · Settings · ERPNext

![Settings · ERPNext](images/screens/17-CompanyERPNext.png)

## 18 · Settings · API and webhooks

![Settings · API and webhooks](images/screens/18-CompanyAPI.png)

## 19 · Settings · WhatsApp

![Settings · WhatsApp](images/screens/19-CompanyWhatsApp.png)

## 20 · Settings · ThingsBoard

![Settings · ThingsBoard](images/screens/20-CompanyTB.png)

### Inside a plant

## 21 · Plant · Koyo 1 (live)

![Plant · Koyo 1 (live)](images/screens/21-Main.png)

## 22 · Alarms

![Alarms](images/screens/22-Alarms.png)

## 23 · Interlock trips · Koyo 1

![Interlock trips · Koyo 1](images/screens/23-TripList.png)

## 24 · Interlock trip recovery

![Interlock trip recovery](images/screens/24-Trip.png)

## 25 · Quality holds · Koyo 1

![Quality holds · Koyo 1](images/screens/25-HoldList.png)

## 26 · Quality hold (QA decides held product)

![Quality hold (QA decides held product)](images/screens/26-QualityHold.png)

## 27 · Edit pinned tags

![Edit pinned tags](images/screens/27-PinnedTags.png)

### Production

## 28 · Production runs · needs ERPNext

![Production runs · needs ERPNext](images/screens/28-Runs.png)

## 29 · Run detail · needs ERPNext

![Run detail · needs ERPNext](images/screens/29-RunDetail.png)

## 30 · Downtime

![Downtime](images/screens/30-Downtime.png)

## 31 · Resources

![Resources](images/screens/31-Resources.png)

### Analysis and shifts

## 32 · Trends

![Trends](images/screens/32-Trends.png)

## 33 · Shift handover

![Shift handover](images/screens/33-Handover.png)

## 34 · Past shift handovers

![Past shift handovers](images/screens/34-HandoverHistory.png)

### Floor kiosks · full screen like ERPNext POS · line, maintenance and quality views · Frappe login

## 35 · Kiosk · open session

![Kiosk · open session](images/screens/35-KioskOpen.png)

## 36 · Kiosk · log in with Frappe

![Kiosk · log in with Frappe](images/screens/36-KioskLogin.png)

## 37 · Kiosk · line view (filling and packing)

![Kiosk · line view (filling and packing)](images/screens/37-KioskLine.png)

## 38 · Kiosk · log rejects

![Kiosk · log rejects](images/screens/38-KioskRejects.png)

## 39 · Kiosk · maintenance view

![Kiosk · maintenance view](images/screens/39-KioskMaint.png)

## 40 · Kiosk · report a fault

![Kiosk · report a fault](images/screens/40-KioskFault.png)

## 41 · Kiosk · request a spare part

![Kiosk · request a spare part](images/screens/41-KioskSpare.png)

## 42 · Kiosk · quality view

![Kiosk · quality view](images/screens/42-KioskQA.png)

## 43 · Kiosk · record a sample

![Kiosk · record a sample](images/screens/43-KioskSample.png)

## 44 · Kiosk · decide a held lot

![Kiosk · decide a held lot](images/screens/44-KioskDecide.png)

### Every other plant: bottled water, sachet water offline, rice, oil, poultry

## 45 · Plant · Plant B bottled water (ThingsBoard)

![Plant · Plant B bottled water (ThingsBoard)](images/screens/45-PlantB.png)

## 46 · Plant · Plant D sachet water (offline)

![Plant · Plant D sachet water (offline)](images/screens/46-PlantD.png)

## 47 · Plant · Rice mill

![Plant · Rice mill](images/screens/47-RiceMill.png)

## 48 · Plant · Oil mill

![Plant · Oil mill](images/screens/48-OilMill.png)

## 49 · Plant · Poultry farm (layers)

![Plant · Poultry farm (layers)](images/screens/49-PoultryFarm.png)

### Plant setup · process flow (feeds into) and an editable layout for every plant

## 50 · Devices and tags

![Devices and tags](images/screens/50-Devices.png)

## 51 · Process flow · feeds into

![Process flow · feeds into](images/screens/51-AssetFlow.png)

## 52 · Layout editor · Koyo 1 water

![Layout editor · Koyo 1 water](images/screens/52-LayoutEditor.png)

## 53 · Layout editor · Plant B

![Layout editor · Plant B](images/screens/53-LayoutPlantB.png)

## 54 · Layout editor · Plant D

![Layout editor · Plant D](images/screens/54-LayoutPlantD.png)

## 55 · Layout editor · rice mill

![Layout editor · rice mill](images/screens/55-LayoutRice.png)

## 56 · Layout editor · oil mill

![Layout editor · oil mill](images/screens/56-LayoutOil.png)

## 57 · Layout editor · poultry farm

![Layout editor · poultry farm](images/screens/57-LayoutPoultry.png)

## 58 · Symbol library · industry packs

![Symbol library · industry packs](images/screens/58-Symbols.png)

## 59 · Alarm definitions

![Alarm definitions](images/screens/59-AlarmDefs.png)

## 60 · Plant settings · connector

![Plant settings · connector](images/screens/60-Settings.png)

## 61 · Plant settings · commands

![Plant settings · commands](images/screens/61-SettingsCommands.png)

### Alarm record

## 62 · Alarm record, opened from any alarms list

![Alarm record, opened from any alarms list](images/screens/62-AlarmDetail.png)

### Phone · Factory Manager, Floor Supervisor and Storekeeper

The same site on a phone, 390 × 844, as a web page. Lists become rows, record pages become one column with the main action at the bottom, and popups open from the bottom.

## 63 · Phone · Home, the manager’s day

![Phone · Home, the manager’s day](images/screens/63-MHome.png)

## 64 · Phone · Plants

![Phone · Plants](images/screens/64-MPlants.png)

## 65 · Phone · Plant, tripped

![Phone · Plant, tripped](images/screens/65-MPlant.png)

## 66 · Phone · Plant, offline

![Phone · Plant, offline](images/screens/66-MPlantOffline.png)

## 67 · Phone · Alarms

![Phone · Alarms](images/screens/67-MAlarms.png)

## 68 · Phone · Alarms, loading

![Phone · Alarms, loading](images/screens/68-MAlarmsLoading.png)

## 69 · Phone · Alarms, none active

![Phone · Alarms, none active](images/screens/69-MAlarmsNone.png)

## 70 · Phone · Alarm

![Phone · Alarm](images/screens/70-MAlarm.png)

## 71 · Phone · Interlock trip recovery

![Phone · Interlock trip recovery](images/screens/71-MTrip.png)

## 72 · Phone · Quality hold

![Phone · Quality hold](images/screens/72-MHold.png)

## 73 · Phone · Downtime

![Phone · Downtime](images/screens/73-MDowntime.png)

## 74 · Phone · Pick a stop reason

![Phone · Pick a stop reason](images/screens/74-MReason.png)

## 75 · Phone · Production run

![Phone · Production run](images/screens/75-MRun.png)

## 76 · Phone · Shift handover

![Phone · Shift handover](images/screens/76-MHandover.png)

## 77 · Phone · Resources

![Phone · Resources](images/screens/77-MResources.png)

## 78 · Phone · Log a refill

![Phone · Log a refill](images/screens/78-MRefill.png)

## 79 · Phone · You, alarms and theme

![Phone · You, alarms and theme](images/screens/79-MYou.png)
