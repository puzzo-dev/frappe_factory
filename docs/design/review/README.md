# Checks on the design

Every board is loaded with the canvas's own runtime in a simulated page (jsdom) and measured with a layout engine (Takumi). No real browser was used, so animation, scrolling and font fallback are not covered here.

| Script | What it checks |
| --- | --- |
| `audit.mjs` | Every rule in [standards.md](standards.md): colour tokens, text size, contrast in light and dark, one primary action, names, headers, sidebar, lists, dialogs, badges, touch targets |
| `beh.mjs` | How the controls behave: search, sort, selection, bulk action with Undo, selects, menus, dialogs, form errors, theme |
| `width.mjs` | That every portal page fills the content area beside the sidebar, and every side panel is 20rem. `W=1920 node width.mjs ../boards` repeats it on a wider screen |
| `click.mjs` | Presses every control and follows every link; a control that changes nothing is reported |
| `levels.mjs` | Connections in every layout editor, who is signed in, where each log in lands, the kiosk builder, the preview by position, that a check tied to an interlock offers nothing looser, that a kiosk never leads out, that both management roles have the same controls, and the two-person rules |
| `render.mjs` | Draws a board to PNG for `docs/design/screens` |

Setup: `npm install jsdom postcss @takumi-rs/core`, then save the canvas's `dc-runtime.js` beside the scripts. Run as `node audit.mjs ../boards 0 1`. `audit.py` is the first review's version and needs Chrome.
