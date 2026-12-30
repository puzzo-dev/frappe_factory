import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { homeFor } from '@/stores/session'
import { pageOf } from './plantPage'
import { pageStates } from './recordPages'
import { people, preview } from './preview'

// The states a page can show, as { value, label }. The first is the page as it opens.
export function statesOf({ name, params }) {
  const plant = name === 'Plant' && pageOf(params.plant)
  const own = plant ? Object.entries(plant.states).map(([value, s]) => [value, s.label]) : Object.entries(pageStates[name] ?? { live: 'Live' })
  return [
    ...own.map(([value, label], i) => ({ value: i ? value : 'live', label })),
    { value: 'loading', label: 'Loading' },
    { value: 'error', label: 'Could not load' },
    ...(['Dashboard', 'Plants'].includes(name) ? [{ value: 'empty', label: 'No plants yet' }] : []),
  ]
}

// PREVIEW ONLY. The last group of the account menu.
export function usePreviewMenu() {
  const route = useRoute()
  const router = useRouter()

  return computed(() => ({
    group: 'Preview',
    options: [
      {
        label: 'Sign in as',
        icon: 'lucide-users',
        submenu: Object.entries(people).map(([id, p]) => ({
          label: p.as ?? p.role,
          selected: preview.person === id,
          onClick: () => {
            preview.person = id
            preview.state = 'live'
            router.push(homeFor())
          },
        })),
      },
      {
        label: 'Sample state',
        icon: 'lucide-flask-conical',
        submenu: statesOf(route).map((s) => ({
          label: s.label,
          selected: preview.state === s.value,
          onClick: () => (preview.state = s.value),
        })),
      },
    ],
  }))
}
