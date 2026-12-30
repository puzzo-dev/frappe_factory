// In the app: useList({ doctype: 'HMI Symbol', fields: ['name', 'symbol_name', 'category', 'svg'] })
import { symbols } from '@/sample/symbols'

export const symbolSvg = Object.fromEntries(symbols.map(([code, , , svg]) => [code, svg]))
