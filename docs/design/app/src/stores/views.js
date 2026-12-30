import { reactive } from 'vue'

// The three view types of CRM's list pages, and the Plants page's cards.
export const viewTypes = {
  cards: { label: 'Cards', icon: 'lucide-layout-grid' },
  list: { label: 'List', icon: 'lucide-list' },
  kanban: { label: 'Kanban', icon: 'lucide-kanban' },
  gantt: { label: 'Gantt', icon: 'lucide-chart-gantt' },
}

// The view each list was last open in, and the views people saved. In the app
// both are records for the signed-in person, as CRM's View Settings.
export const lastType = reactive({})
export const savedViews = reactive({})
