// What the Process flow page opens, in each state of the sample data.
import { flows } from '@/data/hmi'
import { preview } from './preview'

const clone = (o) => JSON.parse(JSON.stringify(o))
const proposal = { by: 'Kemi E.', role: 'Machine Operator', at: '2026-11-22T08:20:00', change: 'XV-402 feeds the drain', why: 'T4 is drained to the floor drain after a failed sample, not only to T5.', link: { from_asset: 'XV-402', to_asset: 'Drain', medium: 'water' } }

export function sampleFlow(plant) {
  const flow = clone(flows[plant] ?? { name: `${plant}-flow`, plant, version: 0, workflow_state: 'Draft', links: [] })
  const info = { by: { 'koyo-1': 'Ngozi E.', 'oil-mill': 'Tunde B.', 'rice-mill': 'Ibrahim S.', 'plant-b': 'Adaeze K.', 'plant-d': 'Tunde B.', 'poultry-farm': 'Yusuf G.' }[plant], at: '2026-11-20T15:30:00', workflow: true }
  if (preview.state === 'waiting') return { flow, info, proposal: { ...proposal, state: 'Pending approval' } }
  if (preview.state === 'rejected') return { flow, info, proposal: { ...proposal, state: 'Rejected', answer: 'Ngozi E.', reason: 'The floor drain has no neutralizing tank. Water with lead must go to T5.' } }
  if (preview.state === 'deadend') return { flow: { ...flow, links: flow.links.filter((l) => l.to_asset !== 'IX-501' && l.from_asset !== 'IX-501') }, info, proposal: null }
  if (preview.state === 'locked') return { flow, info: { ...info, workflow: false }, proposal: null }
  return { flow, info, proposal: null }
}
