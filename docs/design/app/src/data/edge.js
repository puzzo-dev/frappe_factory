// OpsEdge's own page, served by the box on the plant network. In the app these
// are the agent's local endpoints, /api/status, /api/devices, /api/tags,
// /api/scan and /api/logs, with a local technician account.
import * as sample from '@/sample/edge'
import * as control from '@/sample/edgeControl'

export { control }
export const edge = new Proxy({}, { get: (_, key) => sample.ofBox[sample.here.value]?.[key] ?? sample[key] })
// PREVIEW ONLY: ?box= and ?as= on the address pick the box and who is logged in.
export function openBox({ box, as, state }) {
  if (box) sample.here.value = box
  if (as) session.user = as
  if (control.moments.includes(state)) control.moment.value = state
}
// Who is logged in on the box. ?state= on the address is the moment the preview shows.
export const session = control.session
