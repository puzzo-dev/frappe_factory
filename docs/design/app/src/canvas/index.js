// The design canvas runs this app. `vite build --mode canvas` makes one script
// and one style sheet, and every board on the canvas is the same line with
// another name:
//
//   <x-import component-from-global-scope="FrappeFactory.Screen" screen="Main">
//
// `screens.js` says where each name starts. From there it is the app: every
// menu, tab, dialog and form works on the sample data, and what you change
// stays until the board is loaded again. A board is a frame of its own, so the
// app's breakpoints follow the board's width.
import { Button } from 'frappe-ui'
import { createApp } from 'vue'
import '../index.css'
import App from '../App.vue'
import { router } from '../router'
import { start } from './start'

// For the checks, which go from page to page.
export { router }

function mount(el, name) {
  const app = createApp(App)
  app.component('Button', Button)
  app.use(router)
  start(name, () => app.mount(el))
  return () => app.unmount()
}

// The canvas is drawn with React and supplies it.
export function Screen({ screen }) {
  const { createElement, useEffect, useRef } = window.React
  const el = useRef(null)
  useEffect(() => mount(el.current, screen), [screen])
  return createElement('div', { ref: el, 'data-screen': screen, style: { height: '100vh' } })
}
