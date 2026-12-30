import { toast } from 'frappe-ui'
import { offline } from './preview'

// Leads out of the portal: to Desk, or to a record on the ERPNext site.
export const openSite = (name, url) => (offline ? toast.info(`${name} opens in the app, not in this preview`) : window.open(url, '_blank', 'noopener'))
