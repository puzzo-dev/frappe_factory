import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { homeFor } from '@/stores/session'
import { samplePages } from './plantPage'
import { people, preview } from './preview'

// PREVIEW ONLY. The last group of the account menu.
export function usePreviewMenu() {
  const route = useRoute()
  const router = useRouter()

  const states = computed(() => {
    const plant = samplePages[route.params.plant]
    const own =
      route.name === 'Plant' && plant
        ? Object.entries(plant.states).map(([value, s], i) => ({ value: i ? value : 'live', label: s.label }))
        : [{ value: 'live', label: 'Live' }]
    return [
      ...own,
      { value: 'loading', label: 'Loading' },
      { value: 'error', label: 'Could not load' },
      ...(route.name === 'Plant' ? [] : [{ value: 'empty', label: 'No plants yet' }]),
    ]
  })

  return computed(() => ({
    group: 'Preview',
    options: [
      {
        label: 'Sign in as',
        icon: 'lucide-users',
        submenu: Object.entries(people).map(([id, p]) => ({
          label: p.role,
          selected: preview.person === id,
          onClick: () => {
            preview.person = id
            preview.state = 'live'
            router.push(homeFor(p))
          },
        })),
      },
      {
        label: 'Sample state',
        icon: 'lucide-flask-conical',
        submenu: states.value.map((s) => ({
          label: s.label,
          selected: preview.state === s.value,
          onClick: () => (preview.state = s.value),
        })),
      },
    ],
  }))
}
