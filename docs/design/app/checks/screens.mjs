// node checks/screens.mjs : every page with its boards, from src/canvas/screens.js.
// Writes SCREENS.md, and fails when a board starts on a route that has no page
// or when a page has no board.
import fs from 'node:fs'
import { createMemoryHistory, createRouter } from 'vue-router'
import { sections } from '../src/canvas/screens.js'

// The routes are read out of the router's source, so nothing is listed twice.
const source = fs.readFileSync('src/router.js', 'utf8')
const own = source.match(/^const own = '([^']+)'/m)[1]
const pages = [
  ...[...source.matchAll(/^ {2}list\('([^']+)', '([^']+)', '([^']+)'/gm)].map(([, path, name, list]) => ({ path: `${path}/view/:viewType?`, alias: path, name, file: `pages/List.vue, lists/ \`${list}\``, shown: path })),
  ...[...source.matchAll(/^ {2}(?:record|named)\('([^']+)', (?:'\w+', )?'([^']+)', \(\) => import\('@\/([^']+)'\)/gm)].map(([, path, name, file]) => ({ path, name, file })),
  // A Device and a Tag: their path is a template with the plant's pattern in it.
  ...[...source.matchAll(/\.\.\.record\(`([^`]+)`, '([^']+)', \(\) => import\('@\/([^']+)'\)/g)].map(([, path, name, file]) => ({ path: path.replace('${own}', own), name, file, sensitive: true, shown: path.replace('${own}', ':plant-').replace(/\(.*\)$/, '') })),
  ...[...source.matchAll(/\bpath: '([^']+)',\s*name: '([^']+)',\s*component: \(\) => import\('@\/([^']+)'\)/g)].map(([, path, name, file]) => ({ path, name, file })),
  { path: '/settings', name: 'Settings', file: 'components/Settings/SettingsWindow.vue' },
  { path: '/plants/:plant/settings', name: 'PlantSettings', file: 'components/Settings/SettingsWindow.vue' },
]
const router = createRouter({ history: createMemoryHistory(), routes: pages.map(({ path, alias, name, sensitive }) => ({ path, ...(alias && { alias }), ...(sensitive && { sensitive }), name, component: {} })) })

const problems = []
const boards = Object.fromEntries(pages.map((p) => [p.name, []]))
let count = 0
for (const [, screens] of sections)
  for (const [board, { title, at }] of Object.entries(screens)) {
    count++
    const page = router.resolve(at).name
    page ? boards[page].push(`${title.replace(/^(Frappe Factory|OpsEdge|OpsKiosk)(, (\w+))?: /, (_, app, comma, size) => (size ? `${size}: ` : ''))} (\`${board}\`)`) : problems.push(`${board} starts on ${at}, which has no page`)
  }
// These open from another page's board and look the same as one that has a board.
const shownElsewhere = { NewPlantKiosk: 'KioskBuilder', Stop: 'the reason dialog of Downtime', NotFound: 'any address that has no page' }
const row = (p) => `| \`${p.shown ?? p.path}\` | \`${p.file.replace(/, lists\/ `(\w+)`/, '`, `lists/$1')}\` | ${boards[p.name].join('; ') || `The same page as ${shownElsewhere[p.name]}`} |`
for (const p of pages) if (!boards[p.name].length && !shownElsewhere[p.name]) problems.push(`${p.path} has no board`)

const groups = [
  ['OpsEdge, on the edge box', (p) => p.path.startsWith('/edge')],
  ['OpsKiosk, on the tablets', (p) => p.path.startsWith('/kiosk') && p.name.startsWith('Kiosk') && p.name !== 'Kiosks'],
  ['Frappe Factory', () => true],
]
const placed = new Map(groups.map(([g]) => [g, []]))
for (const p of pages) placed.get(groups.find(([, test]) => test(p))[0]).push(p)

fs.writeFileSync(
  'SCREENS.md',
  `# Pages and their boards

${count} boards show ${pages.length} pages. Written by \`checks/screens.mjs\` from \`src/router.js\` and \`src/canvas/screens.js\`; it fails when a board starts on a route with no page, or a page has no board.

Each DocType has one list, for every plant, with Plant as a filter in it. The same page on a phone is one page too. Settings open in a window over the page, as in Frappe CRM. The kiosk's pages run on tablets at the plant and the edge pages on the box itself, so neither has the sidebar.
${[...placed].reverse().map(([group, list]) => `\n## ${group}\n\n| Route | Component | Boards |\n| --- | --- | --- |\n${list.map(row).join('\n')}\n`).join('')}`,
)
for (const p of problems) console.log(p)
console.log(problems.length ? `${problems.length} problems` : `${count} boards on ${pages.length} pages`)
process.exit(problems.length ? 1 : 0)
