// Writes the canvas: the app as `app/factory.js`, `app/charts.js` and
// `app/factory.css`, and one board per entry in `src/canvas/screens.js`.
// Run it with `npm run canvas`.
import fs from 'node:fs'
import path from 'node:path'
import { screens } from '../src/canvas/screens.js'

const out = process.argv[2] ?? '../boards'
const built = 'dist-canvas'
const files = ['factory.js', 'charts.js', 'factory.css']

const code = Object.fromEntries(files.map((f) => [f, fs.readFileSync(path.join(built, f), 'utf8')]))
for (const [f, text] of Object.entries(code)) {
  const mb = Buffer.byteLength(text) / 2 ** 20
  if (mb > 2) throw new Error(`${f} is ${mb.toFixed(2)} MB. An open canvas takes a file of up to 2 MB.`)
  if (/[\w-]\.dc\.html/.test(text)) throw new Error(`${f} names a board, so the canvas would load that board with every other one.`)
}
const { FactoryCharts } = new Function(`${code['charts.js']};return{FactoryCharts}`)()
const params = /^var FrappeFactory=\(function\(([^)]*)\)/.exec(code['factory.js'])[1].split(',').slice(1)
// Vue goes along whole, so only the parts of ECharts are looked up by name.
const given = /\}\)\(\{\},([^()]*)\);?\s*$/.exec(code['factory.js'])[1].split(',')
const used = new Set(params.filter((p, i) => given[i] !== 'FactoryCharts.Vue').flatMap((p) => [...code['factory.js'].matchAll(new RegExp(`(?<![\\w$.])${p.replace('$', '\\$')}\\.([A-Za-z]+)`, 'g'))].map((m) => m[1])))
const missing = [...used].filter((n) => !(n in FactoryCharts))
if (missing.length) throw new Error(`src/canvas/charts.js does not export ${missing.join(', ')}`)

const board = (name, { title, w = 1440, h = 900 }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title} · Frappe Factory</title>
<script src="./support.js"></script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap">
<link rel="stylesheet" href="app/factory.css">
<script src="app/charts.js"></script>
<script src="app/factory.js"></script>
</head>
<body>
<x-dc>
<helmet><style>body{margin:0}</style></helmet>
<div style="width: 100%; height: 100vh; box-sizing: border-box; overflow: hidden">
<x-import component-from-global-scope="FrappeFactory.Screen" screen="${name}"></x-import>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>
class Component extends DCLogic {
renderVals() { return {}; }
}
</script>
</body>
</html>
`

fs.mkdirSync(path.join(out, 'app'), { recursive: true })
for (const f of files) fs.writeFileSync(path.join(out, 'app', f), code[f])
for (const [name, screen] of Object.entries(screens)) fs.writeFileSync(path.join(out, `${name}.dc.html`), board(name, screen))
console.log(`${Object.keys(screens).length} boards, used from charts: ${[...used].join(' ')}`)
