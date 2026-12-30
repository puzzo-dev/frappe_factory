// Resources of a plant. In the app: useCall for resources.get(plant), which joins
// the tank and power tags with ERPNext's stock, and resources.log_refill, which
// makes a Stock Entry.
import { sampleResource as stand } from '@/sample/resource'
import { logRefill, requestItems, sampleResource, sampleResources } from '@/sample/resources'

export { logRefill, requestItems }

export const useResources = (plant) => stand(() => sampleResources(plant))
export const useStockItem = (plant, id) => stand(() => sampleResource(plant, id))
