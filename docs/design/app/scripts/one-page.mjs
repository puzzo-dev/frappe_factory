// Folds `vite build --mode artifact` into one HTML file with no outside requests.
import fs from 'node:fs'
import path from 'node:path'

const dir = 'dist-artifact'
const read = (f) => fs.readFileSync(path.join(dir, 'assets', f), 'utf8')
const files = fs.readdirSync(path.join(dir, 'assets'))
const css = files.filter((f) => f.endsWith('.css')).map(read).join('\n')
const js = files.filter((f) => f.endsWith('.js'))
if (js.length !== 1) throw new Error(`expected one script, got ${js.join(', ')}`)

const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Frappe Factory</title>
<meta name="claude:search" content="A clickable preview of Frappe Factory, a factory operations app built from Frappe UI components, with sample data. It has a dashboard with number cards and charts, a list of plants, and a page for each plant with pinned tags, a live process layout, alarms and shift figures.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>${css.replaceAll('</style', '<\\/style')}</style>
</head>
<body>
<div id="app"></div>
<script type="module">${read(js[0]).replaceAll('</script', '<\\/script').replaceAll('<!--', '<\\!--')}</script>
</body>
</html>
`
fs.writeFileSync(path.join(dir, 'page.html'), page)
console.log('page.html', (page.length / 1e6).toFixed(2), 'MB,', (page.match(/data:/g) || []).length, 'data URIs')
