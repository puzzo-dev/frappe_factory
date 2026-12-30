import { computed, reactive, ref } from 'vue'
import { preview } from './preview'

// A stand-in with the shape of frappe-ui's `useList` and `useCall`:
// { data, loading, error, reload }. `data` is null until it has loaded.
export function sampleResource(read, { empty = [] } = {}) {
  const waiting = computed(() => preview.state === 'loading')
  const again = ref(false) // a reload keeps the old data on screen, as useList does
  const loading = computed(() => waiting.value || again.value)
  const error = computed(() => (preview.state === 'error' ? new Error('The server did not answer.') : null))
  return reactive({
    data: computed(() => (waiting.value || error.value ? null : preview.state === 'empty' ? empty : read())),
    loading,
    error,
    reload: async () => {
      preview.state = 'live'
      again.value = true
      await new Promise((done) => setTimeout(done, 400))
      again.value = false
    },
  })
}
