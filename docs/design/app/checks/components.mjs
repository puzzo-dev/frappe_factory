// node checks/components.mjs : the pages may only use frappe-ui components.
// Reads every template, follows each component to the package it is imported
// from, and fails on raw controls, drawn charts and colours off the token scale.
import fs from 'node:fs'
import path from 'node:path'
import { parse } from 'vue/compiler-sfc'

const files = fs.readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.vue'))
const customParts = {
  'components/custom/SymbolDrawing.vue': 'one symbol of the HMI library, drawn from its JSON',
  'components/custom/LayoutCanvas.vue': 'the drawing surface of the layout editor, around PlantDrawing',
  'components/custom/PlantDrawing.vue': 'the one renderer of plant layouts: frappe-ui has no process diagram',
}
// Frappe's own packages beside frappe-ui, and one that Frappe CRM uses too.
const alsoUsed = { vuedraggable: 'the Kanban’s drag and drop, as in Frappe CRM', 'frappe-gantt/timeline': 'the Gantt view, Frappe’s own package, the one behind Desk’s Gantt' }
const controls = new Set(['a', 'button', 'input', 'select', 'option', 'textarea', 'table', 'thead', 'tbody', 'tr', 'td', 'th', 'dialog', 'details', 'summary', 'progress', 'meter', 'label'])
const drawing = new Set(['svg', 'path', 'canvas', 'polyline', 'rect', 'circle', 'line'])
const layout = new Set(['div', 'span', 'section', 'aside', 'header', 'main', 'p', 'h1', 'h2', 'h3', 'dl', 'form', 'dt', 'dd', 'ul', 'li'])
const vue = new Set(['template', 'slot', 'component', 'Teleport', 'Transition', 'KeepAlive', 'Suspense'])
const router = new Set(['RouterLink', 'RouterView'])
const rawColour = /\b(?:bg|text|border|ring|fill|stroke|divide)-(?:slate|zinc|neutral|stone|gray|red|blue|green|amber|orange|yellow|teal|cyan|violet|purple|pink|black|white)(?:-\d+)?\b|#[0-9a-f]{3,8}\b|\brgb\(|\boklch\(/i

const problems = []
const uses = {}
const locals = {}
for (const file of files) {
  const source = fs.readFileSync(path.join('src', file), 'utf8')
  const { descriptor } = parse(source)
  const from = {}
  for (const [, names, pkg] of (descriptor.scriptSetup?.content ?? '').matchAll(/import\s+([^'"]+?)\s+from\s+['"]([^'"]+)['"]/g)) {
    for (const name of names.replace(/[{}]/g, '').split(',')) from[name.trim().split(/\s+as\s+/).at(-1)] = pkg
  }
  if (/^(pages|components)\//.test(file)) for (const pkg of Object.values(from)) if (pkg.startsWith('@/sample')) problems.push(`src/${file} imports ${pkg}: read it through @/data`)
  const custom = file in customParts
  const fail = (node, why) => problems.push(`src/${file}:${node.loc.start.line} ${why}`)
  uses[file] = new Set()
  locals[file] = new Set()
  const walk = (node) => {
    if (node.type === 1) {
      const { tag } = node
      const pkg = from[tag]
      if (pkg?.startsWith('frappe-ui')) uses[file].add(tag)
      else if (alsoUsed[pkg]) null
      else if (/^[.@]\//.test(pkg ?? '')) locals[file].add(pkg.startsWith('@/') ? pkg.slice(2) : path.posix.normalize(path.posix.join(path.posix.dirname(file), pkg)))
      else if (tag === 'component') {
        const is = node.props.find((p) => p.arg?.content === 'is')?.exp?.loc.source ?? ''
        for (const name of is.match(/\b[A-Z]\w+/g) ?? []) from[name]?.startsWith('frappe-ui') ? uses[file].add(name) : fail(node, `<component :is> can be ${name}`)
      } else if (custom) null
      else if (controls.has(tag)) fail(node, `raw <${tag}>`)
      else if (drawing.has(tag)) fail(node, `drawn <${tag}>`)
      else if (!layout.has(tag) && !vue.has(tag) && !router.has(tag)) fail(node, `<${tag}> is not from frappe-ui`)
      for (const p of node.props) {
        const text = p.value?.content ?? p.exp?.loc.source ?? ''
        if (!custom && p.name === 'html') fail(node, 'v-html')
        // A log in form is a form, so Enter works and a password manager finds it.
        if (!custom && layout.has(tag) && p.type === 7 && p.name === 'on' && !(tag === 'form' && p.arg?.content === 'submit')) fail(node, `<${tag}> has a ${p.arg?.content} handler`)
        if ((p.name === 'class' || p.arg?.content === 'class' || p.name === 'style' || p.arg?.content === 'style') && rawColour.test(text)) fail(node, `colour off the token scale: ${text.match(rawColour)[0]}`)
      }
    }
    node.children?.forEach(walk)
    node.branches?.forEach(walk)
  }
  descriptor.template?.ast.children.forEach(walk)
}

const all = (file, seen = new Set()) => {
  if (seen.has(file)) return seen
  seen.add(file)
  locals[file]?.forEach((f) => all(f, seen))
  return seen
}
for (const page of files.filter((f) => f.startsWith('pages/') && !f.includes('NotRebuilt'))) {
  const parts = [...all(page)]
  const names = new Set(parts.flatMap((f) => [...(uses[f] ?? [])]))
  console.log(`${page.slice(6, -4)}: ${[...names].sort().join(', ')}${parts.some((f) => f in customParts) ? ' + custom ' + parts.filter((f) => f in customParts).map((f) => path.basename(f, '.vue')) : ''}`)
}
console.log(`Shell: ${[...new Set(['components/Layouts/AppLayout.vue', 'components/Layouts/AppSidebar.vue', 'components/Layouts/AccountSheet.vue', 'App.vue'].flatMap((f) => [...uses[f]]))].sort().join(', ')}`)
for (const [pkg, why] of Object.entries(alsoUsed)) console.log(`Package: ${pkg}, ${why}`)
for (const [f, why] of Object.entries(customParts)) console.log(`Custom: src/${f}, ${why}`)
console.log(problems.length ? `\n${problems.join('\n')}\n${problems.length} problems` : `\n${files.length} files, no raw controls, drawn charts or off-token colours`)
process.exit(problems.length ? 1 : 0)
