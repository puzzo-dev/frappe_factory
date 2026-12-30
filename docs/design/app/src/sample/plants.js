import { reactive } from 'vue'

// The six sample plants. `status` is what the server works out from a plant's
// live data: Running, Alert, Tripped or Offline. What a person can change is in
// /hmi/plants, the Plant records themselves.
export const plants = reactive([
  { id: 'koyo-1', head: 'Ngozi E.', name: 'Koyo 1', code: 'K1', makes: 'Sachet water', site: 'Koyo', status: 'Tripped', oee: 70, made: 1743, planned: 2490, unit: 'bags', seen: '2026-11-22T08:45:58', box: 'OpsEdge K1, v0.4.2' },
  { id: 'oil-mill', head: 'Zainab U.', name: 'Oil mill', code: 'OM', makes: 'Edible oil', site: 'Ibadan', status: 'Alert', oee: 61, made: 6.1, planned: 8.4, unit: 't', seen: '2026-11-22T08:45:58', box: 'OpsEdge O1, v0.4.2' },
  { id: 'plant-b', head: 'Tunde B.', name: 'Plant B', code: 'PB', makes: 'Bottled water', site: 'Koyo', status: 'Alert', oee: 82, made: 14200, planned: 18000, unit: 'bottles', seen: '2026-11-22T08:45:55', box: 'ThingsBoard' },
  { id: 'rice-mill', head: 'Ibrahim S.', name: 'Rice mill', code: 'RM', makes: 'Milled rice', site: 'Kano', status: 'Running', oee: 88, made: 21.6, planned: 30, unit: 't', seen: '2026-11-22T08:45:58', box: 'OpsEdge R1, v0.4.1' },
  { id: 'poultry-farm', head: 'Ifeoma D.', name: 'Poultry farm', code: 'PF', makes: 'Eggs', site: 'Ogun', status: 'Alert', oee: 79, made: 9870, planned: 13200, unit: 'eggs', seen: '2026-11-22T08:45:50', box: 'OpsEdge P1, v0.4.2' },
  { id: 'plant-d', head: 'Kunle A.', name: 'Plant D', code: 'PD', makes: 'Sachet water', site: 'Koyo', status: 'Offline', oee: null, made: null, planned: null, unit: 'bags', seen: '2026-11-22T05:34:00', box: 'OpsEdge D1, v0.4.0' },
])
export const plantById = reactive(Object.fromEntries(plants.map((p) => [p.id, p])))
