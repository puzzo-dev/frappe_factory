import { toast } from 'frappe-ui'
import { offline } from '@/utils/preview'

const cell = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`

export function exportCsv(name, rows) {
  // The preview and the canvas run in a frame that cannot save a file.
  if (offline) return toast.info(`${name}: ${rows.length - 1} rows. The file downloads in the app.`)
  const url = URL.createObjectURL(new Blob([rows.map((r) => r.map(cell).join(',')).join('\n')], { type: 'text/csv' }))
  Object.assign(document.createElement('a'), { href: url, download: name }).click()
  URL.revokeObjectURL(url)
  toast.success(`Exported ${name}`)
}
