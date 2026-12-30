// node checks/views.mjs : which views a list has, and that a filter is never one.
// The page header changes the view, the list holds the filters. List is for
// every list, Kanban for one with several statuses, Gantt for one whose records
// end or are valid for a time. Writes VIEWS.md and fails on anything else.
import fs from 'node:fs'
import { parse } from 'vue/compiler-sfc'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } })
const { lists } = await vite.ssrLoadModule('/src/lists/index.js')
const { viewTypes } = await vite.ssrLoadModule('/src/stores/views.js')
await vite.close()
// A route list(path, name, list, scope): the lists that also open across plants.
const across = new Set([...fs.readFileSync('src/router.js', 'utf8').matchAll(/^  list\('[^']+', '\w+', '(\w+)'(, 'plant')?\)/gm)].filter((m) => !m[2]).map((m) => m[1]))

const problems = []
const rows = []
for (const [key, list] of Object.entries(lists)) {
  const field = (name) => list.columns.find((c) => c.key === name)
  const fail = (why) => problems.push(`lists/index.js, ${key}: ${why}`)
  if (list.views) fail('has `views`. Filters go in `filters` or `quick`, another DocType is a list of its own')
  for (const t of list.types) if (!viewTypes[t]) fail(`${t} is not a view type`)
  const status = field('state') ?? field('status') ?? field('quality')
  const statuses = Object.keys(status?.theme ?? {})
  if (list.kanban && statuses.length < 3) fail('has a Kanban but not several statuses')
  if (!list.kanban && statuses.length > 2 && !list.noKanban) fail('has several statuses, so it needs a Kanban or a `noKanban` that says why not')
  // One board, one plant. Across plants, Plant is the first quick filter.
  const plantField = list.columns.some((c) => c.type === 'plant')
  if (list.kanban?.fields.includes('plant')) fail('a Kanban card shows the plant, but a board is only ever one plant’s')
  if (list.scope === 'plant' && (across.has(key) || plantField)) fail('has `scope: plant`, so it opens inside a plant only and has no Plant field')
  if (list.kanban && across.has(key) && !plantField) fail('opens across plants with a Kanban, so it needs the Plant field to pick a board')
  if (across.has(key) && plantField && list.quick[0] !== 'plant') fail('opens across plants, so Plant is its first quick filter')
  if (list.gantt?.group === 'plant') fail('the Gantt groups by plant by itself; `group` is for inside one plant')
  const ends = [list.gantt?.end ?? []].flat()
  for (const name of list.gantt ? [list.gantt.start, ...ends] : []) if (field(name)?.type !== 'date') fail(`the Gantt uses ${name}, which is not a date field of the list`)
  rows.push([list.title, list.doctype, statuses.length ? `${status.label}: ${statuses.join(', ')}` : 'None', ends.length ? `${field(list.gantt.start).label} to ${ends.map((e) => field(e).label.toLowerCase()).join(' or ')}` : 'None', list.types.map((t) => viewTypes[t].label).join(', '), key === 'plants' || (across.has(key) && !plantField) ? 'Everywhere' : across.has(key) ? 'In a plant and across plants' : 'In a plant only', list.noKanban ?? ''])
}

// The board gets its plant from the page, and drops any other plant's rows.
const listPage = fs.readFileSync('src/pages/List.vue', 'utf8')
const boardFile = fs.readFileSync('src/components/Kanban/KanbanView.vue', 'utf8')
if (!/v-else-if="onePlant && !board"/.test(listPage) || !/:plant="board"/.test(listPage)) problems.push('pages/List.vue: a Kanban must ask for a plant and pass it on')
if (!/plant: \{ type: String, required: true \}/.test(boardFile) || !/r\.plant === props\.plant/.test(boardFile)) problems.push('KanbanView.vue: a board must take one plant and show only its rows')

// The only switcher in a page header is the ViewSwitcher. A filter in a header,
// or a row of buttons that nobody has listed here, fails.
const buttonsFor = {
  'pages/Dashboard.vue': 'the period, the dashboard’s own filter, on the page and not in its header',
  'pages/Trends.vue': 'the time the charts show, on the page and not in its header',
  'pages/records/Plant.vue': 'the layout field as a drawing or as its JSON',
  'pages/records/Kiosk.vue': 'the manages field as a drawing or as its JSON, and the position it is for',
  'components/Gantt/GanttView.vue': 'the scale of the time line',
  'pages/Plant.vue': 'the product line whose live page shows: a page, not a list',
}
const pickers = new Set(['Select', 'TabButtons', 'Tabs', 'MultiSelect', 'Combobox', 'Checkbox', 'TextInput'])
for (const file of fs.readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.vue'))) {
  const { descriptor } = parse(fs.readFileSync(`src/${file}`, 'utf8'))
  const walk = (node, inHeader, inView) => {
    if (node.type === 1) {
      const at = `src/${file}:${node.loc.start.line}`
      if (node.tag === 'TabButtons' && !buttonsFor[file]) problems.push(`${at} TabButtons: is it a view or a filter? Views go in the ViewSwitcher, filters in the list`)
      if (inHeader && pickers.has(node.tag)) problems.push(`${at} <${node.tag}> in a page header: a filter goes in the list or on the page`)
      if (inHeader && node.tag === 'Dropdown' && /selected:/.test(node.loc.source.split('>')[0])) problems.push(`${at} a header menu that picks a value: a filter goes in the list or on the page`)
      if (inView && !['ViewSwitcher', 'template'].includes(node.tag)) problems.push(`${at} <${node.tag}> in the header’s view slot: only a ViewSwitcher goes there`)
      const slot = node.tag === 'template' && node.props.some((p) => p.name === 'slot' && p.arg?.content === 'view')
      inHeader ||= node.tag === 'AppHeader' || node.tag === 'PageHeader' || node.tag === 'PageHeaderMobile'
      inView ||= inHeader && slot
    }
    for (const child of [...(node.children ?? []), ...(node.branches ?? [])]) walk(child, inHeader, inView)
  }
  descriptor.template?.ast.children.forEach((n) => walk(n, false, false))
}

const table = [
  '# Views of each list',
  '',
  'The page header changes the view, the list holds the filters. A filter never sits in the view switcher.',
  '',
  '- **List:** every list.',
  '- **Kanban:** a list whose records have several statuses, one column a status.',
  '- **Gantt:** a list whose records end or are valid for a time: an end date, an end time or both. A record that is still open runs to now.',
  '- **One board, one plant.** A record belongs to one plant. Across plants the list’s own Plant filter says which board shows, as Project does for ERPNext’s Task board. It carries over from the list and back. With no plant chosen the board is empty and asks for one; none is picked by default, and clearing it empties the board again. No drop can move a record to another plant.',
  '- Across plants a Gantt has one group a plant. Inside a plant no view has another plant’s records or a Plant filter.',
  '- A list with only List shows no view switcher.',
  '- Another DocType is another list, with its own menu entry or route.',
  '- A list may open with a filter set. It shows in Filter and can be cleared.',
  '',
  'Written by `checks/views.mjs` from `src/lists/index.js`, and part of `npm run check`.',
  '',
  '| List | DocType | Statuses | Start and end | Views | Opens | Why no Kanban |',
  '| --- | --- | --- | --- | --- | --- | --- |',
  ...rows.map((r) => `| ${r.join(' | ')} |`),
  '',
]
if (!problems.length) fs.writeFileSync('VIEWS.md', table.join('\n'))
console.log(problems.length ? `${problems.join('\n')}\n${problems.length} problems` : `${rows.length} lists: ${rows.filter((r) => /Kanban/.test(r[4])).length} with Kanban, ${rows.filter((r) => /Gantt/.test(r[4])).length} with Gantt, no filter in a header`)
process.exit(problems.length ? 1 : 0)
