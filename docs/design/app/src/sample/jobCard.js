// A Job Card, as ERPNext v15 has it: one operation of a work order on one
// workstation, with its time logs, its own materials and its scrap. Its runs are the
// production runs of the same work order on the same workstation.
import { duration, fullDate, number } from '@/utils/format'
import { bomOf, materialsOf } from './boms'
import { today } from './dates'
import { sampleLists } from './lists'
import { crewAt } from './shiftParts'

const F = (label, value, more) => ({ label, value, ...more })
const A = (at, who, text, note = null, icon = null) => ({ at, who, text, note, icon })
const clock = today('08:46')
const minutes = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 60000)
const add = (iso, min) => new Date(Date.parse(`${iso}Z`) + min * 60000).toISOString().slice(0, 19)
const packing = /^(BAG|LBL|SHR|CTN|WB|THR|TRAY)-/
const batches = { 'JC-0412': 'PW-50CL-221126-M' }
const scrapOf = { 'PW-50CL': ['Waste film', 'SCRAP-FILM'], 'BW-75CL': ['Waste bottles', 'SCRAP-PET'], 'EGG-T30': ['Broken eggs', 'EGG-BROKEN'] }

// The people who work at it: everyone on the shift whose position is an operator.
const workers = (plant, at) => {
  const crew = crewAt(plant, at)
  const operators = crew.filter((c) => /operator|attendant/i.test(c.position))
  return (operators.length ? operators : crew.slice(0, 1)).map((c) => c.employee)
}
// A card that takes days is worked on one shift a day.
function days(card, to) {
  const out = []
  for (let from = card.start; from < to; from = add(from, 1440)) {
    const end = add(from, 420)
    out.push([from, card.state !== 'Completed' && end > to ? '' : end < to ? end : to, 1])
  }
  return out
}
function timeLogs(card, runs) {
  if (!card.made) return []
  const stopped = today('08:14')
  const spans = runs.length
    ? runs.map((r) => [r.at, r.state === 'Stopped by trip' ? stopped : r.ended, r.good])
    : card.state === 'On Hold' ? [[card.start, stopped, 1]] : days(card, card.ended || clock)
  const all = spans.flatMap(([from, to, good]) => (workers(card.plant, from).length ? workers(card.plant, from) : workers(card.plant, card.start)).map((employee) => ({ employee, from_time: from, to_time: to, share: good })))
  // The completed quantities add up to the card's own.
  const total = all.reduce((n, l) => n + l.share, 0) || 1
  const digit = card.unit === 't' ? 10 : 1
  let left = card.made
  return all.map((l, i) => {
    const quantity = i === all.length - 1 ? +left.toFixed(1) : Math.floor((card.made * digit * l.share) / total) / digit
    left -= quantity
    return { name: `${card.name}-${i + 1}`, employee: l.employee, from_time: l.from_time, to_time: l.to_time, time: l.to_time ? minutes(l.from_time, l.to_time) : minutes(l.from_time, clock), quantity, unit: card.unit }
  })
}

export function jobCard(id) {
  const c = sampleLists.jobCards.find((r) => r.name === id)
  if (!c) return null
  const order = sampleLists.workOrders.find((o) => o.name === c.order)
  const runs = sampleLists.production.filter((r) => r.order === c.order && r.line === c.workstation && (sampleLists.jobCards.find((x) => x.order === c.order && x.workstation === c.workstation) === c))
  const logs = timeLogs(c, runs)
  const last = /-2$/.test(id)
  const single = sampleLists.jobCards.filter((x) => x.order === c.order).length === 1
  const rejected = sampleLists.rejects.filter((x) => runs.some((r) => r.name === x.run))
  const scrap = rejected.length && scrapOf[order.code] ? [{ name: scrapOf[order.code][0], code: scrapOf[order.code][1], quantity: rejected.reduce((n, x) => n + x.quantity, 0), unit: rejected[0].unit }] : []
  const inspection = c.state === 'Completed' ? `MAT-QA-2026-0${id.replace(/\D/g, '').padEnd(5, '1')}` : ''
  const spent = logs.reduce((n, l) => n + l.time, 0)
  return {
    id, title: c.operation, subtitle: `${c.site}, ${c.item}`, icon: 'lucide-id-card', status: [c.state, { Open: 'gray', 'Work In Progress': 'amber', 'On Hold': 'red', Completed: 'green' }[c.state] ?? 'gray'], row: c,
    logs, runs, scrap,
    materials: materialsOf(order).filter((m) => single || packing.test(m.code) === last),
    sections: [
      { label: 'Details', fields: [F('Work order', c.order, { route: { name: 'WorkOrder', params: { order: c.order } } }), F('Product', c.item), F('Operation', c.operation), F('Workstation', c.workstation), F('To make', `${number(c.planned)} ${c.unit}`), F('Completed', `${number(c.made)} ${c.unit}, ${c.done}%`, { progress: c.done }), ...(spent ? [F('Time worked', duration(spent))] : [])] },
      { label: 'Dates', fields: [F('Expected start', fullDate(c.start)), F('Expected end', fullDate(c.end)), F('Actual start', logs[0] ? fullDate(logs[0].from_time) : 'Not started'), F('Actual end', c.ended ? fullDate(c.ended) : logs[0] ? 'Not finished' : 'Not started')] },
      { label: 'Linked records', fields: [...(bomOf(order) ? [F('BOM', bomOf(order).name, { site: `/app/bom/${bomOf(order).name}` })] : []), F('Batch', batches[id] ?? 'None'), F('Quality inspection', inspection || 'None yet', inspection ? { site: `/app/quality-inspection/${inspection}` } : {})] },
    ],
    activity: [
      ...(c.ended ? [A(fullDate(c.ended), null, 'Completed with its last run', null, 'lucide-check')] : []),
      ...(c.state === 'On Hold' ? [A('Today, 08:14', null, 'Put on hold, TRIP-0007 stopped the line', null, 'lucide-pause')] : []),
      ...(logs[0] ? [A(fullDate(logs[0].from_time), logs[0].employee, 'started the first time log', null, 'lucide-play')] : []),
      A(fullDate(add(c.start, -14 * 60)), 'Bisi O.', `submitted ${c.order}, which made this job card`),
    ],
  }
}
