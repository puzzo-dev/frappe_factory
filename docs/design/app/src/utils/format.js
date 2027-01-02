import { now } from '@/data/clock'

// 92 -> "1 h 32 min"
export const duration = (min) => {
  if (min == null) return ''
  const h = Math.floor(min / 60)
  if (h >= 48) return `${Math.floor(h / 24)} days`
  const m = String(Math.round(min % 60))
  return h ? `${h} h${m === '0' ? '' : ` ${m.padStart(2, '0')} min`}` : `${m} min`
}

const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })
export const fullDate = (iso) =>
  iso ? `${day.format(new Date(iso))}${iso.length > 10 ? `, ${iso.slice(11, 16)}` : ''}` : ''

// Frappe's short relative dates: "32 min ago", "5 h ago", "yesterday", "3 days ago".
export const timeAgo = (iso) => {
  if (!iso) return ''
  const sec = Math.round((now() - new Date(iso)) / 1000)
  if (iso.length > 10 && sec > 0 && sec < 60) return `${sec} s ago`
  const min = Math.round(sec / 60)
  const ahead = min < 0
  const size = Math.abs(min)
  const days = Math.round((new Date(now().toDateString()) - new Date(new Date(iso).toDateString())) / 86400000)
  if (iso.length <= 10 || days) {
    if (!days) return 'today'
    if (Math.abs(days) === 1) return ahead || days < 0 ? 'tomorrow' : 'yesterday'
    if (Math.abs(days) < 7) return days < 0 ? `in ${-days} days` : `${days} days ago`
    return fullDate(iso.slice(0, 10))
  }
  const text = size < 60 ? `${size} min` : `${Math.round(size / 60)} h`
  return size < 1 ? 'now' : ahead ? `in ${text}` : `${text} ago`
}

export const number = (n, digits) =>
  n == null || n === '' ? '' : typeof n === 'number' ? n.toLocaleString('en-US', digits == null ? undefined : { minimumFractionDigits: digits, maximumFractionDigits: digits }) : n
// How a unit follows its number: 96%, 12 bar, 42/min.
export const withUnit = (unit) => (unit === '%' || unit.startsWith('/') || unit.startsWith('°') ? unit : ` ${unit}`)
