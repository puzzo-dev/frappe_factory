// In the app: useCall({
//   url: '/api/v2/method/frappe_factory.api.dashboard.get_figures', // to build
//   params: () => ({ period: period.value, plant: plant.value }),
// })
import { dashboard } from '@/sample/dashboard'
import { sampleResource } from '@/sample/resource'

export { periods } from '@/sample/dashboard'
export const workOrderTheme = { 'Stopped by trip': 'red', 'In process': 'blue', Overdue: 'amber' }

export const useDashboard = (period, plant) =>
  sampleResource(() => dashboard(period.value, plant.value === 'all' ? null : plant.value), { empty: null })
