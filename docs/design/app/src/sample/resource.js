import { computed, reactive } from 'vue'
import { preview } from './preview'

// A stand-in with the shape of frappe-ui's `useList` and `useCall`:
// { data, loading, error, reload }. `data` is null until it has loaded.
export function sampleResource(read, { empty = [] } = {}) {
  const loading = computed(() => preview.state === 'loading')
  const error = computed(() => (preview.state === 'error' ? new Error('The server did not answer.') : null))
  return reactive({
    data: computed(() => (loading.value || error.value ? null : preview.state === 'empty' ? empty : read())),
    loading,
    error,
    reload: () => (preview.state = 'live'),
  })
}
