// OpsEdge's own page, served by the box on the plant network. In the app these
// are the agent's local endpoints, /api/status, /api/devices, /api/tags,
// /api/scan and /api/logs, with a local technician account.
import { reactive } from 'vue'
import * as edge from '@/sample/edge'

export { edge }
// Which moment of the box the preview shows: ?state= on the address.
export const session = reactive({ user: 'ibrahim.k' })
