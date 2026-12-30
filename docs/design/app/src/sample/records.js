// Sample records, dated 22 Nov 2026 at 08:46.
import { reactive } from 'vue'

const A = (id, priority, title, source, value, limit, plant, by, raised, age) =>
  ({ id, priority, title, source, value, limit, plant, by, raised, age })

export const alarms = reactive([
  A('ALM-2291', 1, 'AT-401 lead trip', 'AT-401', '9.4 µg/L', 'trip at 8', 'koyo-1', 'Musa A.', '08:14', '32 min'),
  A('ALM-2294', 2, 'T4 failed verification', 'SP-2', '6.1 µg/L', 'alert at 5', 'koyo-1', '', '08:26', '20 min'),
  A('ALM-2288', 3, 'DP-102 carbon filter ΔP high', 'DP-102', '1.3 bar', 'alert at 1.2', 'koyo-1', 'Ibrahim K.', '07:52', '54 min'),
  A('ALM-2279', 3, 'Diesel runway under 48 h', 'LT-901', '41 h', 'alert under 48', 'koyo-1', 'Musa A.', '06:10', '2 h 36 min'),
  A('ALM-0410', 2, 'EX-3 overload trip', 'EX-3', '48 A', 'trip at 40', 'oil-mill', 'Femi A.', '07:41', '1 h 05 min'),
  A('ALM-0409', 3, 'Seed feed below plan', 'FT-01', '2.7 t/h', 'alert under 3.5', 'oil-mill', '', '07:42', '1 h 04 min'),
  A('ALM-0333', 3, 'RO salt rejection low', 'RO-1', '96.1%', 'alert under 97', 'plant-b', 'Chidi O.', '06:55', '1 h 51 min'),
  A('ALM-0552', 3, 'W-2 load high', 'W-2', '96%', 'alert at 95', 'rice-mill', '', '07:58', '48 min'),
  A('ALM-0549', 3, 'Silo S-2 nearly full', 'LT-S2', '92%', 'alert at 90', 'rice-mill', 'Halima S.', '07:20', '1 h 26 min'),
  A('ALM-0871', 2, 'H3 temperature high', 'TT-H3', '31.8 °C', 'alert at 30', 'poultry-farm', '', '08:05', '41 min'),
  A('ALM-0873', 3, 'Feed bin FB-1 low', 'FB-1', '18%', 'alert under 20', 'poultry-farm', '', '08:31', '15 min'),
])

export const trips = [{ id: 'TRIP-0007', plant: 'koyo-1', open: true, since: '08:14', stopped: 32, step: 3, steps: 7 }]
export const holds = [
  { id: 'QH-0031', plant: 'koyo-1', open: true },
  { id: 'QH-0032', plant: 'poultry-farm', open: true },
]
export const stopsWithoutReason = [
  { plant: 'koyo-1', start: '07:40' },
  { plant: 'koyo-1', start: '05:32' },
  { plant: 'koyo-1', start: '01:18' },
  { plant: 'rice-mill', start: '06:55' },
]

const W = (id, item, plant, done, planned, unit, due, status) => ({ id, item, plant, done, planned, unit, due, status })
export const workOrders = [
  W('WO-0412', 'Pure water, 50 cl sachet', 'koyo-1', 1743, 7200, 'bags', 'Today', 'Stopped by trip'),
  W('WO-0118', 'Refined soybean oil, 1 L', 'oil-mill', 6.1, 8.4, 't', 'Today', 'In process'),
  W('WO-0790', 'Bottled water, 75 cl', 'plant-b', 14200, 18000, 'bottles', 'Today', 'In process'),
  W('WO-0233', 'Parboiled long grain, 50 kg', 'rice-mill', 432, 600, 'bags', 'Tomorrow', 'In process'),
  W('WO-0051', 'Table eggs, tray of 30', 'poultry-farm', 329, 440, 'trays', 'Today', 'In process'),
  W('WO-0309', 'Pure water, 50 cl sachet', 'plant-d', 8820, 10000, 'bags', 'Yesterday', 'Overdue'),
]
