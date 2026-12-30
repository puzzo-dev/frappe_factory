// The setup records: a job, a device, a tag, a symbol, a position and what a
// plant changed from its template. Rows come from the lists.
import { layouts, symbolById, tagsOfPlant } from '@/data/hmi'
import { kinds } from '@/hmi/looks'
import { ago, today } from './dates'
import { sampleLists } from './lists'
import { plantById, plants } from './plants'
import { trendSeries } from './trends'

const F = (label, value, more) => ({ label, value, ...more })
const A = (at, who, text, note = null, icon = 'lucide-pencil') => ({ at, who, text, note, icon })
const row = (list, id) => sampleLists[list].find((r) => r.name === id) ?? sampleLists[list][0]
const badge = (list, r) => [r.state, { Open: 'gray', 'In progress': 'blue', 'Waiting for parts': 'amber', Overdue: 'red', Done: 'green', Online: 'green', Offline: 'red', Found: 'blue' }[r.state] ?? 'gray']

export const jobPage = (id) => {
  const r = row('maintenance', id)
  const jaw = r.name === 'MNT-0088'
  return {
    id: r.name, title: r.title, subtitle: `${r.machine}, ${r.site}`, icon: 'lucide-wrench', status: badge('maintenance', r), row: r,
    steps: jaw
      ? [['Lock out F9 and hang the tag', true], ['Remove the old heater', true], ['Fit the new heater and thermocouple', true], ['Run to 140 °C and hold for 10 min', false], ['Test 40 sachets for seal strength', false], ['Take the lock off and tell the operator', false]]
      : [['Stop the machine and lock it out', r.state !== 'Open'], ['Do the work', false], ['Test it with the operator', false], ['Take the lock off', false]],
    parts: jaw
      ? [{ name: 'HTR-J320', title: 'Jaw heater 320 mm', need: '1', store: '1 used, 2 left', state: 'Used' }, { name: 'TC-K-6', title: 'Thermocouple, type K', need: '1', store: '1 used, 5 left', state: 'Used' }]
      : [{ name: 'GEN-KIT', title: 'Grease and seals kit', need: '1', store: '3 in store', state: 'In store' }],
    sections: [
      { label: 'Details', fields: [F('Machine', r.machine), F('Kind', r.kind), F('Assigned to', r.assigned, { user: true }), F('Due', r.due === '2026-11-22' ? 'Today' : r.due), F('Time planned', '2 h'), F('Lockout', jaw ? 'LOTO-031, held by Ibrahim K.' : 'Needed')] },
      { label: 'Why', fields: [F('Raised from', jaw ? 'ALM-2270, F9 jaw temperature low' : r.kind === 'Preventive' ? 'The maintenance plan' : 'An alarm'), F('Asset in ERPNext', r.machine)] },
    ],
    activity: jaw
      ? [A('Today, 08:20', 'Ibrahim K.', 'used 1 jaw heater from Koyo 1 Stores', null, 'lucide-package'), A('Today, 07:55', 'Ibrahim K.', 'started the job', null, 'lucide-play'), A('Today, 05:41', 'Musa A.', 'planned it for today', 'The heater reads 96 °C and won’t climb.')]
      : [A('Yesterday, 16:00', 'Ngozi E.', `assigned it to ${r.assigned}`)],
  }
}

export const devicePage = (id) => {
  const r = row('devices', id)
  const own = sampleLists.tags.filter((t) => t.device === r.title || t.device === { 'filler-plcs': 'Filler PLCs' }[r.name])
  return {
    id: r.title, title: r.title, subtitle: r.what, icon: 'lucide-cpu', status: badge('devices', r), row: r, found: r.state === 'Found',
    tags: own,
    cards: r.state === 'Online' ? [{ title: 'Last answer', value: '2 s ago' }, { title: 'Answers', value: 99.8, suffix: '%', deltaCaption: 'Last 24 hours' }, { title: 'Slowest answer', value: 42, suffix: ' ms', deltaCaption: 'Last hour' }] : r.state === 'Found' ? [{ title: 'Tags it offers', value: r.tags }, { title: 'Last answer', value: '4 s ago' }] : [{ title: 'Last answer', value: '2 h 10 min ago' }, { title: 'Answers', value: 0, suffix: '%', deltaCaption: 'Last hour' }],
    sections: [
      { label: 'Connection', fields: [F('Protocol', r.protocol), F('Address', r.address), F('Edge box', 'OpsEdge K1'), F('Firmware', r.firmware), F('Tags', String(r.tags))] },
      { label: 'Rules', fields: [F('Writes', 'Off. The box only reads'), F('If it stops answering', 'Alarm after 30 s')] },
    ],
    activity: r.state === 'Offline' ? [A('Today, 06:36', null, 'It stopped answering', 'No reply on port 502.', 'lucide-plug-zap'), A('12 Nov, 09:41', 'Ibrahim K.', 'added it with 6 tags')] : r.state === 'Found' ? [A(r.seen.startsWith('2026-11-22') ? `Today, ${r.seen.slice(11, 16)}` : '21 Nov, 16:40', null, 'The edge box found it on the network', null, 'lucide-radar')] : [A('26 Oct, 10:00', 'Ibrahim K.', 'added it')],
  }
}

export const tagPage = (id) => {
  const r = row('tags', id)
  const def = tagsOfPlant('koyo-1')[r.name]
  const on = Object.values(layouts).filter((l) => l.plant === 'koyo-1' && JSON.stringify([l.items, l.connections]).includes(`"${r.name}"`))
  const limits = def ? [['hi_hi', 'Trip', 'red'], ['lo_lo', 'Trip', 'red'], ['hi', 'Alert', 'amber'], ['lo', 'Alert', 'amber']].filter(([k]) => def[k] != null).map(([k, label, tone]) => ({ value: def[k], label: `${label} ${def[k]}`, tone, dashed: tone === 'amber', labelPlacement: 'start-top' })) : []
  return {
    id: r.name, title: r.title, subtitle: r.name, icon: 'lucide-tag', status: [r.quality, { Good: 'green', Old: 'amber', Bad: 'red' }[r.quality]], row: r,
    cards: [{ title: 'Now', value: r.reading || 'No value' }, { title: 'Quality', value: r.quality }, { title: 'Read every', value: r.poll }],
    reading: def?.unit ? { title: r.title, unit: def.unit, data: trendSeries('koyo-1', r.name, '1h'), limits } : null,
    uses: [
      ...on.map((l) => ({ name: l.name, title: l.title, kind: 'Layout', route: { name: 'Layout', params: { plant: 'koyo-1', layout: l.name } } })),
      ...(r.interlock ? [{ name: r.interlock, title: `${r.interlock} interlock`, kind: 'Interlock', route: { name: 'PlantInterlocks', params: { plant: 'koyo-1' } } }] : []),
      ...(limits.length ? [{ name: 'limits', title: `Alarm limits, ${limits.length}`, kind: 'Alarm definition', route: { name: 'PlantSettings', params: { plant: 'koyo-1' }, query: { tab: 'alarms' } } }] : []),
    ],
    sections: [
      { label: 'Where it comes from', fields: [F('Device', r.device), F('Address', r.address), F('Read every', r.poll), F('Deadband', r.deadband), F('Can be written', r.write)] },
      { label: 'How it shows', fields: [F('Unit', def?.unit || 'None'), F('Decimals', String(def?.decimals ?? 0)), F('Alert', def?.hi != null ? `At ${def.hi}` : def?.lo != null ? `Under ${def.lo}` : 'None'), F('Trip', def?.hi_hi != null ? `At ${def.hi_hi}` : def?.lo_lo != null ? `Under ${def.lo_lo}` : 'None'), F('Kept for', '90 days, then hourly')] },
    ],
    activity: [A('18 Nov, 16:20', 'Ngozi E.', 'changed its alert limit'), A('26 Oct, 10:02', 'Ibrahim K.', 'added it')],
  }
}

export const symbolPage = (id) => {
  const kind = kinds[id] ? id : null
  const symbol = kind ? null : symbolById(id) ?? symbolById('pump-centrifugal')
  const used = Object.values(layouts).flatMap((l) => {
    const n = kind ? l.connections.filter((c) => c.kind === kind).length : l.items.filter((i) => i.symbol === symbol.symbol_code).length
    return n ? [{ name: l.name, title: l.title, plant: l.plant, times: n }] : []
  })
  const title = kind ? kinds[kind].label : symbol.symbol_name
  return {
    id: title, title, subtitle: kind ? 'Connection' : symbol.pack, icon: 'lucide-shapes', status: ['Published', 'green'], kind, symbol, used,
    sections: [
      kind
        ? { label: 'Details', fields: [F('Code', kind), F('Carries', kinds[kind].carries), F('State from', 'The items it follows'), F('From', 'Built in')] }
        : { label: 'Details', fields: [F('Code', `${symbol.symbol_code}-v${symbol.version}`), F('Pack', symbol.pack), F('Category', symbol.category), F('For assets', symbol.asset_types.join(', ')), F('Size', `${symbol.width} by ${symbol.height}`), F('From', symbol.is_standard ? 'Built in' : 'Your company')] },
      { label: 'Used', fields: [F('Layouts', String(used.length)), F('Times', String(used.reduce((n, u) => n + u.times, 0)))] },
    ],
  }
}

// ---- Positions
const work = {
  'koyo-1-quality-engineer': {
    checks: [['Lead at SP-1', 'Every 2 h', 'Under 5 µg/L'], ['Lead after a trip', 'Three in a row', 'Under 5 µg/L'], ['Fill volume', 'Every 2 h', '490 to 510 ml, 10 sachets'], ['Seal and leak', 'Every 4 h', 'No leak at 5 kg'], ['Coliform plate', 'Every day', 'None found']],
    records: ['Customer complaint', 'Machine fault'], people: ['Grace O.', 'Funmi T.'], kiosk: 'Quality lab T-06', jobs: ['Analyser calibration'], fails: 'Bags since the last pass are held',
  },
  'poultry-farm-quality-engineer': {
    checks: [['Egg quality', 'Every day', 'Weight, shell and yolk color'], ['Drinking water', 'Every day', 'Chlorine 0.2 to 0.5 ppm'], ['Feed batch', 'Before use', 'Protein 16 to 18%'], ['House swab', 'Before a flock', 'No Salmonella']],
    records: ['Dead bird examination', 'Vaccination', 'Dead birds', 'Machine fault'], people: ['Uche N.'], kiosk: 'Flock and egg lab T-02', jobs: ['Vaccines due, from the flock plan'], fails: 'Eggs from that house are held',
  },
  'oil-mill-quality-engineer': {
    checks: [['Free fatty acid', 'Every 4 h', 'Under 0.1%'], ['Peroxide value', 'Every shift', 'Under 10 meq/kg'], ['Seed moisture', 'Each truck', '9 to 13%'], ['Bottle weight', 'Every hour', '915 to 925 g']],
    records: ['Machine fault'], people: ['Hauwa D.'], kiosk: 'Engineers T-03', jobs: ['Lab instrument calibration'], fails: 'The refined oil tank is held',
  },
  'rice-mill-quality-engineer': {
    checks: [['Paddy moisture', 'Each truck', '12 to 14%'], ['Broken grains', 'Every 2 h', 'Under 5%'], ['Whiteness', 'Every 2 h', '38 to 42'], ['Metal test pieces', 'Every 4 h', 'All three rejected'], ['Bag weight', 'Every hour', '50.0 to 50.3 kg']],
    records: ['Machine fault'], people: ['Aminu S.'], kiosk: 'Mill floor T-01', jobs: ['Metal detector calibration'], fails: 'Bags since the last pass are held',
  },
}
const plain = (r) => ({ checks: r.checks ? [['Start-up check', 'Every shift', 'All points passed'], ['Line walk', 'Every 4 h', 'Nothing abnormal']].slice(0, r.checks) : [], records: ['Machine fault', 'Shift note'].slice(0, r.records), people: ['Musa A.', 'Kemi E.'].slice(0, 2), kiosk: { 'koyo-1': 'Filling hall T-02', 'rice-mill': 'Mill floor T-01', 'plant-b': 'Bottling hall T-01', 'poultry-farm': 'Houses T-01', 'oil-mill': 'Bottling T-01', 'plant-d': 'Filling hall T-01' }[r.plant], jobs: [], fails: 'The supervisor is called' })
export const positionPage = (id) => {
  const r = row('positions', id)
  const w = work[r.name] ?? plain(r)
  const same = sampleLists.positions.filter((p) => p.title === r.title)
  return {
    id: r.title, title: r.title, subtitle: plantById[r.plant].name, icon: 'lucide-contact', status: r.state === 'Changed' ? ['Changed from the template', 'blue'] : ['Same as the template', 'gray'], row: r,
    others: same.length - 1,
    checks: w.checks.map(([title, often, limits]) => ({ name: title, title, often, limits })),
    records: w.records.map((title) => ({ name: title, title, when: 'When it happens' })),
    people: w.people.map((name) => ({ name, role: r.role, kiosk: w.kiosk })),
    sections: [
      { label: 'Details', fields: [F('Plant', plantById[r.plant].name), F('Looks after', r.after), F('Frappe role', r.role), F('Kiosk', w.kiosk)] },
      { label: 'When a check fails', fields: [F('Then', w.fails), F('Jobs that reach them', w.jobs.join(', ') || 'None')] },
    ],
    activity: [...(r.state === 'Changed' ? [A('19 Nov, 15:05', r.plant === 'koyo-1' ? 'Ngozi E.' : 'Ifeoma D.', 'changed its checks')] : []), A('26 Oct, 10:00', null, 'Started from the plant’s template', null, 'lucide-copy')],
  }
}
export const comparePositions = (title) =>
  sampleLists.positions.filter((p) => p.title === title).map((r) => {
    const w = work[r.name] ?? plain(r)
    return { name: r.name, plant: r.plant, makes: plantById[r.plant].makes ?? '', after: [r.after], checks: w.checks.map(([a, b]) => `${a}, ${b.toLowerCase()}`), records: w.records, jobs: w.jobs, fails: [w.fails], kiosk: [w.kiosk], role: [r.role], people: w.people }
  })

// ---- What a plant changed from its template
const changes = {
  'koyo-1-page': [['Readings at the top', '5 readings', 'pH added as the second reading', 'Ngozi E.', '2026-11-18'], ['Fill volume check', '5 sachets', '10 sachets', 'Ngozi E.', '2026-11-09'], ['Power', 'Off', 'On, in the side panel', 'Ngozi E.', '2026-11-04'], ['Units', 'Bag of 20', 'Bulk water added, in m³', 'Ngozi E.', '2026-11-03']],
  'poultry-farm-page': [['Readings at the top', 'Average of all houses', 'House H3 temperature and ammonia', 'Ifeoma D.', '2026-11-20'], ['Quality engineer', 'Egg weight and shell', 'Yolk color added to the egg check', 'Ifeoma D.', '2026-11-19'], ['Vaccines due', 'Farm supervisor', 'Moved to the quality engineer', 'Ifeoma D.', '2026-11-19'], ['Power', 'On', 'Off, the farm has no meter', 'Ifeoma D.', '2026-11-02'], ['Menu', '8 items', 'Production hidden', 'Ifeoma D.', '2026-11-02'], ['Units', 'Egg, tray of 30', 'Crate of 12 trays added', 'Ifeoma D.', '2026-10-28']],
}
const news = [
  { name: 'Date code and seal', was: 'New check, every hour', here: 'Not here yet', result: 'Added', take: true },
  { name: 'Seal and leak', was: 'Now every 4 h', here: 'Every shift', result: 'Changed', take: true },
  { name: 'Rejects', was: 'New cause: wrong film', here: 'Two causes of your own', result: 'Added to yours', take: true },
  { name: 'Filling operator', was: 'New title', here: 'Machine minder', result: 'Yours stays', take: false },
  { name: 'Lead after a trip', was: 'Under 3 µg/L, it was 5', here: 'Under 5 µg/L', result: 'Always taken', take: true, required: true },
]
export const setupPage = (id) => {
  const r = row('setups', id)
  const rows = (changes[r.name] ?? Array.from({ length: r.changes }, (_, i) => [['Blocks', 'Title', 'Shown to', 'Order'][i % 4], 'As in the template', ['Two blocks added', 'Renamed', 'Every position', 'Checks first'][i % 4], r.by, r.at.slice(0, 10)])).map(([name, was, now, by, at]) => ({ name, was, now, by, at }))
  const kiosks = sampleLists.setups.filter((s) => s.plant === r.plant && s.kind === 'Kiosk' && s.name !== r.name)
  const state = r.state ?? (rows.length ? 'Changed' : 'Same')
  return {
    id: r.title, title: r.title, subtitle: `Started from ${r.template}`, icon: r.kind === 'Kiosk' ? 'lucide-tablet' : 'lucide-layout-dashboard', status: [state === 'Same' ? 'Same as the template' : state === 'New version' ? 'New version' : 'Changed from the template', { Same: 'gray', 'New version': 'amber' }[state] ?? 'blue'], row: r,
    changes: rows, kiosks: kiosks.map((k) => ({ ...k, note: k.changes ? `${k.changes} ${k.changes === 1 ? 'change' : 'changes'}` : 'Same as the template' })),
    same: ['Positions', 'Layout', 'Numbers for the shift', 'Menu', 'Downtime reasons', 'Alarm definitions'].filter((n) => !rows.some((c) => c.name === n)),
    news: state === 'New version' ? news : null,
    others: plants.filter((p) => p.id !== r.plant).map((p) => ({ name: p.id, title: p.name, fits: { 'koyo-1': ['plant-b', 'plant-d'], 'plant-b': ['koyo-1', 'plant-d'] }[r.plant]?.includes(p.id) ?? false })),
    sections: [
      { label: 'Details', fields: [F('Plant', plantById[r.plant].name), F('Kind', r.kind), F('Started from', r.template), F('Changes', String(rows.length || 'None')), F('Last change', rows.length && r.by ? r.by : 'None yet', rows.length && r.by ? { user: true } : {})] },
    ],
    activity: [...rows.map((c) => A(`${+c.at.slice(8)} ${c.at.slice(5, 7) === '11' ? 'Nov' : 'Oct'}`, c.by, `changed ${c.name.toLowerCase()}`)), A('26 Oct', null, `Started from ${r.template}`, null, 'lucide-copy')],
  }
}
