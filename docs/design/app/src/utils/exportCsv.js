import { toast } from 'frappe-ui'

const cell = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`

export function exportCsv(name, rows) {
  // The one-page preview runs in a frame that cannot start a download.
  if (import.meta.env.MODE === 'artifact') return toast.info('Exports are off in this preview')
  const url = URL.createObjectURL(new Blob([rows.map((r) => r.map(cell).join(',')).join('\n')], { type: 'text/csv' }))
  Object.assign(document.createElement('a'), { href: url, download: name }).click()
  URL.revokeObjectURL(url)
  toast.success(`Exported ${name}`)
}
