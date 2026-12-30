# frappe-ui standards, checked on every board

29 Dec 2026, on all 231 boards: 189 desktop, 23 kiosk, 19 phone. Rules come from frappe-ui's own skill (`SKILL.md`, `CORE.md`, `DATA.md`), its component source and recipes, `ui-design`, `review-ui-states` and `frappe-app-dev`.

## What was wrong

Colours, type, buttons and the sidebar already followed frappe-ui. Page structure and behaviour did not: number cards sat on ordinary lists, the same list had one design for a plant and another for the company, record pages were crowded with cards, there were no phone screens, and 652 buttons and 346 form fields did nothing.

## Look

| Standard | Result |
| --- | --- |
| Colours come from tokens, no fixed values | 231 of 231 boards. The six app logos in the app switcher keep their own colours |
| Text is 12 px or larger, badges and avatars aside | 29,257 of 29,257 |
| Contrast of 4.5 to 1, light and dark | 57,962 of 57,962, disabled controls aside |
| One primary action per screen or dialog | 231 of 231 |
| Buttons use the library's heights | 1,460 of 1,460 |
| Page header with breadcrumb left and actions right | 208 of 208 desktop and phone boards. Kiosks have their own top bar; the level map and the three log in pages have none, like Frappe's own log in page |
| Every portal page fills the content area beside the sidebar | 167 of 167, at 1440 and at 1920 px wide. The 17 layout editor and level map boards also fill it, checked by eye. Dialogs, settings popups and the 5 log in boards are not pages |
| Side panels are one width | 20rem on every page |
| One sidebar | One component on 161 boards: management links on 34, plant links on 115, the edge box's 6 on 12. Which links show depends on the person's level and on what the plant page setup turned on |
| No number cards or number strips on lists | 0 on 28 list boards |
| Alerts are neutral, with colour in the icon only | 116 of 116 on desktop and phone |
| A status always has the same badge colour | 1,153 badges, no conflicts |
| Dialogs are named, modal and can be closed | 68 of 68 |
| Tabs and segments say which one is selected | 113 of 113 |

## Behaviour

| Standard | Result |
| --- | --- |
| Every control does something | 2,980 pressed, none dead, no script errors |
| Every link opens a real screen | 4,612 of 4,612. One goes to the API reference in this repository |
| Every button, link and field has a name for screen readers | 9,011 of 9,011 |
| List search, with an empty state and Clear when nothing matches | 28 of 28 |
| List headers sort up, down and back | 112 of 112 |
| Select mode, bulk action, toast with Undo | 6 of 6 |
| Select opens a listbox, Escape closes it, focus returns | 136 of 136 |
| Menus move with the arrow keys and close on Escape | 145 of 145 |
| Dialogs take focus and close on Escape | 104 of 104 |
| A missing required field is named under the field | 37 of 37 |
| Light and dark, kept between screens | 231 of 231 |
| Touch targets: 48 px on kiosks, 40 px on phones | 583 of 583 measured. 5 inline ones could not be measured |
| A connection can be picked, drawn, moved with its machine, removed and brought back, in all 7 layout editors | All pass |
| Each person opens on their own level, sees only their own menu, and a kiosk never leads out | All pass, 5 log ins and every kiosk board |
| Both management roles get the same buttons and links on every board that isn't a kiosk or the edge box | 190 of 190 |
| A deviation is approved by a second person, and only an inspector on the kiosk releases a line | All pass, as 4 people |

## Where the design departs from frappe-ui, on purpose

- **Secondary text is gray-6, not gray-5.** frappe-ui's gray-5 reads at 4.2 to 1. This was decided in the UI baseline.
- **Kiosks are larger and use tinted banners.** They are read from a distance with gloves on, so controls are 48 px or more.
- **The sidebar has two scopes.** Management items, or plant items. Management also gets All plants and the switcher inside a plant; plant roles don't. It is one component.
- **Machinery figures are our own.** frappe-ui has no plant symbols. They follow ISA-101.
- **Three small setup tables have no sort:** hold template tests, shifts, and roles and levels. The kiosk picker in App settings has no header row because it selects what the form beside it shows.
- **Boards are HTML that mirrors the components.** Charts are drawn; the app should use frappe-ui's charts.
