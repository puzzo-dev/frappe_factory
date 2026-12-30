// In the app: useList({ doctype: 'Interlock Trip', filters: { restarted_at: ['is', 'not set'] } })
import { trips } from '@/sample/records'
import { sampleResource } from '@/sample/resource'

export const useOpenTrips = () => sampleResource(() => trips.filter((t) => t.open))
