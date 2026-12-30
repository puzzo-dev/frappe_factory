// The setup records. In the app: useDoc for Maintenance Job, IoT Device Registry,
// Tag, HMI Symbol, Position and Kiosk Profile, with the linked rows from
// setup.compare(name) and layout.where_used(symbol).
import { comparePositions, devicePage, jobPage, positionPage, setupPage, symbolPage, tagPage } from '@/sample/setupPages'
import { sampleResource } from '@/sample/resource'

const pages = { Job: jobPage, Device: devicePage, Tag: tagPage, Symbol: symbolPage, Position: positionPage, Setup: setupPage }
export const useSetupPage = (page, id) => sampleResource(() => pages[page](id))
export { comparePositions }
