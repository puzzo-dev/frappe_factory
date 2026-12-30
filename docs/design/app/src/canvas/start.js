// Opens a board on its screen: the route, who is signed in, the state of the
// sample data, and then the same clicks a person would make to get there.
import { router } from '../router'
import { preview } from '../sample/preview'
import { statesOf } from '../sample/previewMenu'
import { screens } from './screens'

const wait = (ms) => new Promise((done) => setTimeout(done, ms))
const name = (e) => (e.getAttribute('aria-label') || e.textContent).trim().replace(/\s+/g, ' ')
const seen = (e) => !e.closest('[aria-hidden=true], [inert]')

async function until(find, what) {
  for (let i = 0; i < 100; i++) {
    const e = find()
    if (e) return e
    await wait(40)
  }
  throw new Error(`could not find ${what}`)
}

const controls = 'button, a, label, [role=menuitem], [role=menuitemcheckbox], [role=menuitemradio], [role=option], [role=tab], [role=radio], [role=checkbox], [role=switch], [role=combobox]'
// `text` is a control's whole name. A `*` at either end stands for anything, and
// `tab:Kiosks*` looks at the tabs only.
const control = (what) => {
  const [, role, text] = /^(?:(\w+):)?(.+)$/.exec(what)
  const bare = text.replace(/^\*|\*$/g, '')
  const hit = text.startsWith('*') ? (n) => n.includes(bare) : text.endsWith('*') ? (n) => n.startsWith(bare) : (n) => n === text
  const all = [...document.querySelectorAll(role ? `[role=${role}]` : controls)].filter((e) => seen(e) && !e.disabled && hit(name(e)))
  return all.at(-1)
}
const press = (e) => {
  for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) {
    const Event = type.startsWith('pointer') ? PointerEvent : MouseEvent
    e.dispatchEvent(new Event(type, { bubbles: true, cancelable: true, button: 0, pointerType: 'mouse' }))
  }
}

const pointer = (e, type, at = {}) => e.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, button: 0, ...at }))
const drawing = () => document.querySelector('svg.drawing')

const steps = {
  click: async (text) => press(await until(() => control(text), text)),
  type: async (label, value) => {
    const box = await until(() => [...document.querySelectorAll('input, textarea')].find((e) => seen(e) && (e.getAttribute('aria-label') ?? e.labels?.[0]?.textContent ?? '').trim().startsWith(label)), label)
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(box), 'value').set.call(box, value)
    box.dispatchEvent(new Event('input', { bubbles: true }))
  },
  // The first `count` rows of a list.
  pick: async (count) => {
    const boxes = () => [...document.querySelectorAll('main [role=checkbox], main input[type=checkbox]')]
    await until(() => boxes().length > count, 'the rows')
    for (const box of boxes().slice(1, count + 1)) press(box)
  },
  // An item or a pipe of a drawing.
  item: async (id) => {
    pointer(await until(() => document.querySelector(`[data-item="${id}"]`), id), 'pointerdown')
    window.dispatchEvent(new PointerEvent('pointerup'))
  },
  line: async (id) => pointer(await until(() => document.querySelector(`[data-line="${id}"]`), id), 'pointerdown'),
  // From the port nearest to one point of the drawing to another point, still held.
  pull: async ({ from, to }) => {
    const far = (c) => Math.hypot(c.getAttribute('cx') - from[0], c.getAttribute('cy') - from[1])
    const ports = await until(() => { const all = [...document.querySelectorAll('svg.drawing circle[r="3.2"]')]; return all.length && all }, 'the ports')
    pointer(ports.sort((a, b) => far(a) - far(b))[0], 'pointerdown')
    await wait(40)
    const box = drawing().getBoundingClientRect()
    const scale = box.width / drawing().getAttribute('viewBox').split(' ')[2]
    pointer(drawing(), 'pointermove', { clientX: box.left + to[0] * scale, clientY: box.top + to[1] * scale })
  },
}

export async function start(board, mount) {
  const { at, under, as = 'manager', state, then = [] } = screens[board]
  preview.person = as
  if (under) await router.push(under)
  await router.push(at)
  if (state) preview.state = statesOf(router.currentRoute.value).find((s) => s.label === state).value
  mount()
  try {
    for (const [step, ...args] of then) {
      await steps[step](...args)
      await wait(20)
    }
  } catch (error) {
    console.error(`${board}: ${error.message}`)
  }
}
