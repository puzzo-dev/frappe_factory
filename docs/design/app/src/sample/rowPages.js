// The page of any record that is not written out in recordPages.js, made from
// its list row: { page: (row) => what the page shows }.
import { duration, fullDate, number } from '@/utils/format'
import { pageOf } from '@/utils/pageOf'
import { today } from './dates'
import { inERPNext, sampleLists } from './lists'
import { crewAt, crewSection, shiftField } from './shiftParts'

const F = (label, value, more) => ({ label, value, ...more })
const A = (at, who, text, note = null, icon = null) => ({ at, who, text, note, icon })
const at = (r, name, params) => pageOf(name, r.plant, params)
const shift = (iso, min) => new Date(Date.parse(`${iso}Z`) + min * 60000).toISOString().slice(0, 19)
const crew = {
  'koyo-1': ['Musa A.', 'Grace O.'], 'oil-mill': ['Kola A.', 'Hauwa D.'], 'plant-b': ['Nneka U.', 'Bisi A.'], 'rice-mill': ['Ladi M.', 'Aminu S.'], 'poultry-farm': ['Amaka F.', 'Uche N.'], 'plant-d': ['Musa A.', 'Grace O.'],
}
const jobCardField = (r) => sampleLists.jobCards.filter((c) => c.order === r.order && c.workstation === r.line).slice(0, 1).map((c) => F('Job card', c.name, { route: at(r, 'JobCard', { card: c.name }) }))
const supervisor = (r) => crewAt(r.plant, r.at ?? r.raised)[0]?.employee ?? crew[r.plant][0]
const inspector = (r) => crewAt(r.plant, r.at ?? r.raised).find((c) => c.position === 'Quality engineer')?.employee ?? crew[r.plant][1]

// One reading going over its limit at `when` and, if it cleared, back again.
function reading(title, text, limit, when, minutes = 40) {
  const value = parseFloat(text.replace(/^.*?(?=[\d.]+ ?[^\d]*$)/, ''))
  const top = parseFloat(limit?.match(/[\d.]+/)?.[0])
  if (Number.isNaN(value) || Number.isNaN(top)) return null
  const normal = value > top ? top * 0.75 : top * 1.25
  const back = Math.min(minutes, 40)
  const data = Array.from({ length: 36 }, (_, i) => {
    const m = i * 2 - 30
    const share = m < 0 ? Math.max(0, 1 + m / 14) * 0.85 : m <= 6 ? 1 : Math.max(0, 1 - (m - 6) / back)
    return { time: shift(when, m), value: +(normal + (value - normal) * share + ((i * 7) % 5) * (top / 400)).toFixed(top < 10 ? 2 : 1) }
  })
  return { title, unit: text.match(/[^\d.\s]\D*$/)?.[0].trim() ?? '', data, limits: [{ value: top, label: `${/trip/.test(limit) ? 'Trip' : 'Alert'} ${top}`, tone: /trip/.test(limit) ? 'red' : 'amber', labelPlacement: 'start-top' }] }
}

const causes = [
  [/lead/i, 'The resin is used up, or raw water changed after the borehole restarted.', 'Take a sample at SP-1 and call the quality engineer.'],
  [/filter|ΔP/i, 'The filter bed is full.', 'Backwash it at the end of this run.'],
  [/diesel|bin|feed below|low$/i, 'It is used faster than it was planned.', 'Check the level by hand and order more.'],
  [/overload|load high/i, 'Something is stuck, or the feed is too fast.', 'Stop the feed, lock the machine out and look inside.'],
  [/temperature/i, 'A fan, a heater or its sensor.', 'Check the fans or the heater, then compare with a hand thermometer.'],
  [/silo|full/i, 'The next machine is slower than the intake.', 'Hold the next truck until the level is under 80%.'],
]
const alarmTheme = { Unacknowledged: ['Not acknowledged', 'amber'], Acknowledged: ['Acknowledged', 'blue'], 'Cleared, not acknowledged': ['Cleared, not acknowledged', 'amber'], Shelved: ['Shelved', 'gray'], Closed: ['Closed', 'gray'] }

const steps = [['stop', 'Line stopped by the PLC'], ['drain', 'Drain and rinse'], ['samples', 'Two results under the limit'], ['cause', 'Record the cause'], ['release', 'QA release'], ['reset', 'Key reset at the panel'], ['restart', 'Restart the line']]

export const rowPages = {
  Alarm: (r) => {
    const [, cause, todo] = causes.find(([is]) => is.test(r.title)) ?? [null, 'Not known yet.', `Look at ${r.source} and write down what you find.`]
    const by = supervisor(r)
    return {
      id: r.name, title: r.title, subtitle: `${r.site}, raised ${fullDate(r.raised)}`, icon: 'lucide-bell', status: alarmTheme[r.state], priority: r.priority, open: !r.by && r.state !== 'Closed',
      reading: reading(r.source, r.reading, r.limit, r.raised, r.lasted),
      advice: [['Likely cause', cause], ['What to do', todo]],
      told: [{ name: by, role: 'Floor Supervisor', how: r.priority === 'P3' ? 'In the app' : 'WhatsApp', at: r.raised.slice(11, 16), state: r.by ? 'Read' : 'Delivered' }],
      sections: [
        { label: 'Details', fields: [F('Priority', r.priority, { badge: { P1: 'red', P2: 'amber', P3: 'gray' }[r.priority] }), F('Value', r.reading), F('Limit', r.limit.replace(/^\w/, (c) => c.toUpperCase())), F('Tag', r.source), F('Area', r.area), F('Raised', fullDate(r.raised)), ...(r.cleared ? [F('Cleared', fullDate(r.cleared))] : []), F('Acknowledged by', r.by || 'Nobody yet', r.by ? { user: true } : {})] },
        { label: 'Linked records', fields: [F('Definition', 'Alarm definitions', { route: { ...at(r, 'PlantSettings'), query: { tab: 'alarms' } } })] },
      ],
      activity: [
        ...(r.cleared ? [A(fullDate(r.cleared), null, 'The reading went back inside its limit', null, 'lucide-check')] : []),
        ...(r.state === 'Shelved' ? [A(fullDate(shift(r.raised, 6)), r.by, `shelved it until ${r.ended?.slice(11, 16)}`, null, 'lucide-bell-off')] : r.by ? [A(fullDate(shift(r.raised, 4)), r.by, 'acknowledged it')] : []),
        A(fullDate(r.raised), null, `Raised at ${r.reading}`, null, 'lucide-bell'),
      ],
    }
  },

  Trip: (r) => {
    const [code] = r.interlock.split(' ')
    const lock = sampleLists.interlocks.find((i) => i.name === code)
    const [value] = r.reading.match(/[\d.]+ ?\D*$/) ?? [r.reading]
    const time = (m) => shift(r.at, m).slice(11, 16)
    const parts = [0, 0.2, 0.5, 0.6, 0.8, 0.93, 1].map((p) => time(Math.round(r.stopped * p)))
    const who = [null, supervisor(r), inspector(r), supervisor(r), inspector(r), supervisor(r), supervisor(r)]
    const sampled = (n, m) => ({ name: `Sample ${n}`, value: 'Under the limit', at: time(m), by: inspector(r), method: 'Portable meter', result: 'Pass' })
    return {
      id: r.name, title: r.interlock.slice(code.length + 1), subtitle: `${r.site}, tripped ${fullDate(r.at)}`, icon: 'lucide-octagon-alert', status: ['Closed', 'gray'], done: 7, completed: true, current: 'restart',
      steps: steps.map(([v, label], i) => ({ value: v, label, description: who[i] ? `${who[i]}, ${parts[i]}` : `The PLC did this at ${parts[i]}` })),
      samples: [sampled(1, r.stopped * 0.4), sampled(2, r.stopped * 0.5)], next: 1,
      reading: lock && reading(lock.source, value, `trip at ${lock.limit}`, r.at, r.stopped),
      sections: [
        { label: 'Details', fields: [F('Interlock', r.interlock, lock ? { route: at(r, 'Interlock', { interlock: lock.name }) } : {}), F('Reading', r.reading), F('Trips at', lock?.limit), F('It stops', lock?.action), F('Tripped', fullDate(r.at)), F('Stopped for', duration(r.stopped)), F('Cause', r.phase)] },
        { label: 'Linked records', fields: [F('Quality hold', r.hold || 'None', r.hold ? { route: at(r, 'Hold', { hold: r.hold }) } : {})] },
      ],
      activity: [A(fullDate(r.restarted), supervisor(r), 'restarted the line', null, 'lucide-play'), A(fullDate(shift(r.at, Math.round(r.stopped * 0.6))), supervisor(r), 'recorded the cause', r.phase), A(fullDate(r.at), null, `The PLC tripped ${code}`, null, 'lucide-octagon-alert')],
    }
  },

  Hold: (r) => {
    const open = r.state !== 'Closed'
    const scrap = /scrap/i.test(r.outcome), rework = /rework/i.test(r.outcome)
    const decision = open ? '' : scrap && !/released/i.test(r.outcome) ? 'Scrap' : rework ? 'Rework' : /deviation/.test(r.outcome) ? 'Release with deviation' : 'Release'
    return {
      id: r.name, title: `${r.reason}, ${r.held} held`, subtitle: `${r.site}, held since ${fullDate(r.at)}`, icon: 'lucide-shield', status: [r.state, open ? 'amber' : 'gray'],
      alert: open ? { theme: 'amber', title: `${r.held} on hold`, text: `${r.outcome}.` } : null,
      lots: [{ name: 'L1', what: `From ${fullDate(r.at)}`, quantity: r.held, where: inERPNext[r.plant].finished.replace(/ - \w+$/, ''), tests: open ? 'None yet' : '3 of 3 done', decision }],
      tests: open ? [] : ['S-1', 'S-2', 'S-3'].map((name, i) => ({ name, taken: fullDate(shift(r.at, 40 + i * 12)), method: 'Portable meter', lot: 'L1', value: scrap && i === 2 ? 'Over the limit' : 'Under the limit', result: scrap && i === 2 ? 'Fail' : 'Pass' })),
      editable: open, close: open ? {} : null, rule: 'A lot can be released once every sample passes.',
      sections: [
        { label: 'Details', fields: [F('Opened by', r.source), F('Opened', fullDate(r.at)), F('Held', r.held), F('Inspector', inspector(r), { user: true }), F('Outcome', r.outcome), ...(r.closed ? [F('Closed', fullDate(r.closed))] : [])] },
      ],
      activity: [...(r.closed ? [A(fullDate(r.closed), inspector(r), 'closed the hold', r.outcome)] : []), A(fullDate(r.at), null, `Opened, ${r.reason}`, null, 'lucide-shield')],
    }
  },

  Run: (r) => {
    const over = r.state === 'Completed' || r.state === 'Not posted'
    const small = r.unit === 't'
    const hours = r.good ? Math.max(1, Math.round((Date.parse(r.ended || today('08:46')) - Date.parse(r.at)) / 3600000)) : 0
    const part = (share) => (small ? +(r.good * share).toFixed(1) : Math.round(r.good * share))
    const bags = r.item.includes('sachet')
    const running = r.state === 'Running'
    const stops = sampleLists.downtime.filter((s) => s.plant === r.plant && s.at >= r.at && s.at < (r.ended || today('08:46')))
    return {
      id: r.name, title: r.item, subtitle: `${r.site}, ${r.shift.toLowerCase()} shift`, icon: 'lucide-play', status: [r.state, { Running: 'blue', Completed: 'green', 'Not posted': 'amber', 'Stopped by trip': 'red' }[r.state] ?? 'gray'], canEnd: !over, retry: r.state === 'Not posted', row: r,
      cards: [{ title: 'Good output', value: r.good, target: r.planned, deltaCaption: r.unit.replace(/^\w/, (c) => c.toUpperCase()) }, { title: 'OEE', value: r.oee, suffix: '%', target: 80 }, { title: 'Rejects', value: r.rejects, suffix: '%' }, { title: 'Run time', value: duration(Math.round((Date.parse(r.ended || today('08:46')) - Date.parse(r.at)) / 60000)) }],
      output: Array.from({ length: hours }, (_, i) => ({ hour: `${String((+r.at.slice(11, 13) + i) % 24).padStart(2, '0')}:00`, good: part((1 + ((i * 3) % 4) / 20 - 0.075) / hours) })), plan: +(r.planned / 8).toFixed(small ? 1 : 0),
      oee: [{ part: 'Availability', value: Math.min(99, Math.round(r.oee * 1.12)) }, { part: 'Performance', value: Math.min(99, Math.round(r.oee / Math.min(0.99, r.oee * 0.0112) / (1 - r.rejects / 100))) }, { part: 'Quality', value: +(100 - r.rejects).toFixed(1) }],
      fillers: bags && r.good ? Array.from({ length: r.plant === 'plant-d' ? 6 : 10 }, (_, i, n = r.plant === 'plant-d' ? 6 : 10) => ({ name: `F${i + 1}`, operator: i < n / 2 ? 'Kemi E.' : 'Sani I.', good: Math.round((r.good * 20 * (1 + (4 - i) / 90)) / n), speed: running ? 32 : 0, state: running ? 'Running' : 'Stopped' })) : [],
      stops, order: r.order,
      sections: [
        { label: 'Details', fields: [shiftField(r.at), F('Started', fullDate(r.at)), F('Ended', r.ended ? fullDate(r.ended) : 'Still running')] },
        { label: 'In ERPNext', fields: [F('Work order', r.order, { route: at(r, 'WorkOrder', { order: r.order }) }), ...jobCardField(r), F('Workstation', r.line), F('Takes from', inERPNext[r.plant].source), F('Posts to', inERPNext[r.plant].finished)] },
        crewSection(r.plant, r.at),
      ],
      activity: [...(r.ended ? [A(fullDate(r.ended), supervisor(r), `ended the run at ${number(r.good)} ${r.unit}`)] : []), A(fullDate(r.at), r.supervisor ?? supervisor(r), `started the run from ${r.order}`, null, 'lucide-play')],
    }
  },

  Stop: (r) => ({
    id: r.name, title: `${r.where}, ${r.lost ? duration(r.lost) : 'still stopped'}`, subtitle: `${r.site}, stopped ${fullDate(r.at)}`, icon: 'lucide-clock', status: [r.state, { Stopped: 'red', 'Needs a reason': 'amber', Over: 'gray' }[r.state]], given: r.reason, row: r,
    hint: r.state === 'Needs a reason' ? 'It stopped by itself, and nobody has said why yet.' : null,
    sections: [
      { label: 'Details', fields: [F('Started', fullDate(r.at)), F('Ended', r.ended ? fullDate(r.ended) : 'Still stopped'), F('Type', r.type, { badge: r.type === 'Planned' ? 'gray' : 'amber' }), F('Reason', r.reason || 'Not given'), F('Logged by', r.by)] },
    ],
    activity: [...(r.ended ? [A(fullDate(r.ended), null, `${r.where} restarted`, null, 'lucide-play')] : []), ...(r.reason ? [A(fullDate(shift(r.at, 2)), r.by, `gave the reason, ${r.reason.toLowerCase()}`)] : []), A(fullDate(r.at), null, `The PLC saw ${r.where} stop`, null, 'lucide-square')],
  }),

}
