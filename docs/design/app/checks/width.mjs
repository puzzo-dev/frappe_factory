// node checks/width.mjs : every page fills the window and follows it.
// Reads the classes and styles of every template and fails on a width that a
// page can't give up. The rule is in the README, "Every page follows the window".
import fs from 'node:fs'
import { parse } from '@vue/compiler-sfc'

// The narrowest window the app is made for, in pixels.
const PHONE = 360
// What may keep a width of its own, and why.
const allowed = {
  'components/LoginBox.vue': 'the log in box, not a page',
  'pages/KioskOpen.vue': 'the list of tablets on a log in box',
  'components/Lists/FilterButton.vue': 'a popover, no wider than the window',
  'components/custom/LayoutCanvas.vue': 'the drawing surface, which scrolls and zooms',
}
// A few short figures side by side fit a phone too.
const manyColumns = {
  'components/PlantCards.vue': 'four figures of a plant card',
  'components/PlantFigures.vue': 'three figures of a card',
  'components/Kiosk/KioskScreen.vue': 'its blocks take all twelve columns below md',
  'components/Kiosk/PinPad.vue': 'the PIN pad',
  'components/LayoutEditor/LayoutPanel.vue': 'three icons in a panel',
  'components/LayoutEditor/ConditionRow.vue': 'one rule in a panel',
}
const size = (v) => {
  const m = /^\[?([\d.]+)(px|rem|vw)?\]?$/.exec(v)
  if (!m) return 0
  return m[2] === 'vw' ? 0 : m[2] === 'px' ? +m[1] : m[2] === 'rem' ? +m[1] * 16 : +m[1] * 4
}
const scrolls = /(^|[\s'"`])([a-z]+:)*overflow-(x-)?(auto|scroll)([\s'"`]|$)/
const problems = []
let read = 0

const files = fs.readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.vue')).map((f) => f.replaceAll('\\', '/'))
for (const file of files) {
  const { descriptor } = parse(fs.readFileSync(`src/${file}`, 'utf8'))
  if (!descriptor.template) continue
  read++
  const walk = (node, inScroll) => {
    if (node.type === 1) {
      const text = (name) => node.props.map((p) => (p.type === 6 && p.name === name ? p.value?.content : p.type === 7 && p.name === 'bind' && p.arg?.content === name ? p.exp?.content : '')).join(' ')
      const all = text('class').match(/[^\s'"`]+/g) ?? []
      const at = `src/${file}:${node.loc.start.line} <${node.tag}>`
      const say = (what, why) => problems.push(`${at} ${what}: ${why}`)
      const scroll = inScroll || ['ScrollArea', 'Popover'].includes(node.tag) || scrolls.test(text('class'))
      if (!allowed[file]) {
        for (const c of all) {
          if (/^([a-z]+:)*(container|mx-auto)$/.test(c)) say(c, 'a page is not a centred column')
          const max = /^([a-z]+:)*max-w-(.+)$/.exec(c)
          if (max && !['full', 'none'].includes(max[2]) && !/^\[(calc\()?100(vw|%)/.test(max[2])) say(c, 'pages and their blocks have no greatest width')
          const wide = /^(min-)?w-(.+)$/.exec(c)
          if (wide && size(wide[2]) > PHONE && !scroll) say(c, `wider than a phone (${PHONE} px) with nothing around it that scrolls`)
          const panel = /^((?:[a-z]+:)*)w-(.+)$/.exec(c)
          if (panel && !panel[1] && size(panel[2]) >= 240 && size(panel[2]) <= PHONE && !scroll && !all.includes('max-w-full') && node.tag !== 'template' && !/^[A-Z]/.test(node.tag) && !/(^|\s)(max-)?(sm|md|lg|xl):|hidden|phone|Phone/.test(text('class')) && !hidesOnPhone(node)) say(c, 'a panel of a fixed width has to step aside on a small window')
        }
        const style = text('style')
        for (const m of style.matchAll(/(?<!max-)(?<!max)(?:min-)?(?:minW|w|W)idth['"]?:\s*['"`]?([\d.]+)(px|rem)/g)) if (size(m[1] + m[2]) > PHONE && !scroll) say(m[0], 'a fixed width in a style')
      }
      const cols = all.map((c) => /^grid-cols-(\d+)$/.exec(c)?.[1]).find(Boolean)
      if (cols > 2 && !manyColumns[file]) say(`grid-cols-${cols}`, 'more than two columns need a breakpoint in front, such as lg:')
      node.children.forEach((c) => walk(c, scroll))
    } else if (node.children) node.children.forEach((c) => walk(c, inScroll))
  }
  walk(descriptor.template.ast, false)
}
// A panel may also be left out by the page: v-if or v-else on the window's size.
function hidesOnPhone(node) {
  return node.props.some((p) => p.type === 7 && ['if', 'else', 'else-if', 'show'].includes(p.name))
}

for (const f of [...Object.keys(allowed), ...Object.keys(manyColumns)]) if (!files.includes(f)) problems.push(`${f} is allowed a width of its own and does not exist`)
for (const p of problems) console.log(p)
console.log(problems.length ? `${problems.length} problems` : `${read} templates, no page or block with a width of its own`)
process.exit(problems.length ? 1 : 0)
