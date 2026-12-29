# frappe-ui standards, checked on every board

29 Dec 2026, on all 169 boards: 136 desktop, 16 kiosk, 17 phone. Rules come from frappe-ui's own skill (`SKILL.md`, `CORE.md`, `DATA.md`), its component source and recipes, `ui-design`, `review-ui-states` and `frappe-app-dev`.

## What was wrong

Colours, type, buttons and the sidebar already followed frappe-ui. Page structure and behaviour did not: number cards sat on ordinary lists, the same list had one design for a plant and another for the company, record pages were crowded with cards, there were no phone screens, and 652 buttons and 346 form fields did nothing.

## Look

| Standard | Result |
| --- | --- |
| Colours come from tokens, no fixed values | 169 of 169 boards. The six app logos in the app switcher keep their own colours |
| Text is 12 px or larger, badges and avatars aside | 19,920 of 19,920 |
| Contrast of 4.5 to 1, light and dark | 39,390 of 39,390, disabled controls aside |
| One primary action per screen or dialog | 169 of 169 |
| Buttons use the library's heights | 903 of 903 |
| Page header with breadcrumb left and actions right | 153 of 153 desktop and phone boards. Kiosks have their own top bar |
| One sidebar | The same 11 company links on 29 boards, the same 15 plant links on 93, the edge box's 6 on 12 |
| No number cards or number strips on lists | 0 on 28 list boards |
| Alerts are neutral, with colour in the icon only | 84 of 84 on desktop and phone |
| A status always has the same badge colour | 878 badges, no conflicts |
| Dialogs are named, modal and can be closed | 43 of 43 |
| Tabs and segments say which one is selected | 84 of 84 |

## Behaviour

| Standard | Result |
| --- | --- |
| Every control does something | 2,182 pressed, none dead, no script errors |
| Every link opens a real screen | 3,189 of 3,189. One goes to the API reference in this repository |
| Every button, link and field has a name for screen readers | 6,088 of 6,088 |
| List search, with an empty state and Clear when nothing matches | 24 of 24 |
| List headers sort up, down and back | 81 of 81 |
| Select mode, bulk action, toast with Undo | 6 of 6 |
| Select opens a listbox, Escape closes it, focus returns | 101 of 101 |
| Menus move with the arrow keys and close on Escape | 105 of 105 |
| Dialogs take focus and close on Escape | 75 of 75 |
| A missing required field is named under the field | 28 of 28 |
| Light and dark, kept between screens | 169 of 169 |
| Touch targets: 48 px on kiosks, 40 px on phones | 470 of 470 measured. 5 inline ones could not be measured |

## Where the design departs from frappe-ui, on purpose

- **Secondary text is gray-6, not gray-5.** frappe-ui's gray-5 reads at 4.2 to 1. This was decided in the UI baseline.
- **Kiosks are larger and use tinted banners.** They are read from a distance with gloves on, so controls are 48 px or more.
- **The sidebar has two scopes.** Company items, or a plant switcher and plant items. It is one component.
- **Machinery figures are our own.** frappe-ui has no plant symbols. They follow ISA-101.
- **Two small setup tables have no sort:** hold template tests and shifts. The kiosk picker in App settings has no header row because it selects what the form beside it shows.
- **Boards are HTML that mirrors the components.** Charts are drawn; the app should use frappe-ui's charts.
