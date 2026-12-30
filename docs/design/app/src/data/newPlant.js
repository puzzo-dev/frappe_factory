// A new plant: a draft Plant, filled from a Process Template. In the app each step
// saves the draft, so the person can finish it later.
import { sampleNewPlant, templates } from '@/sample/newPlant'

export const newPlant = (type) => sampleNewPlant(type)
export { templates }
