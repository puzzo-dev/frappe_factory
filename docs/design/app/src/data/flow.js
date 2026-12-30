// A plant's Process Flow and the change waiting for approval. In the app:
//   flow.graph(plant), and useDoc for `Process Flow` with its Workflow state.
import { flowOfPlant, publishedLayout, symbols } from '@/data/hmi'
import { sampleFlow } from '@/sample/flow'

export const openFlow = (plant) => sampleFlow(plant)
export const publishFlow = (plant, flow) => Object.assign(flowOfPlant(plant), JSON.parse(JSON.stringify(flow)))
// The asset's symbol, from the layout it is drawn on.
export const symbolOfAsset = (plant) => {
  const items = publishedLayout(plant)?.items ?? []
  return (asset) => items.find((i) => i.asset === asset)?.symbol
}
const ends = new Set(['Filler', 'Other'])
const alsoEnds = new Set(['store', 'bagger', 'conveyor-screw', 'cold-room', 'bottle-filler', 'layer-house'])
export const isEnd = (plant) => {
  const symbolOf = symbolOfAsset(plant)
  return (asset) => {
    const code = symbolOf(asset)
    return alsoEnds.has(code) || (code === 'sachet-filler' && ends.has(symbols[code]?.category))
  }
}
