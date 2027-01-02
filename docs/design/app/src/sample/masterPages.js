// The records of a job, a device, a tag, a symbol and a position. Rows come from
// the lists.
import { hasERPNext, hasHRMS } from '@/stores/session'
import { allLayouts, allPlants, areaTitle, assetOf, devicesOfPlant, keyOf, layoutsOf, plantDocs, symbolById, tagsOfPlant } from '@/data/hmi'
import { kioskById, kiosksOf } from '@/data/kiosks'
import { tagsOf } from '@/hmi/engine'
import { kinds } from '@/hmi/looks'
import { fullDate, number } from '@/utils/format'
import { boms } from './boms'
import { drawnOn, sourceOf } from './devices'
import { sampleLists } from './lists'
import { plantById } from './plants'
import { hoursOf } from './shifts'
import { workOf } from './settings/industries'
import { trendSeries } from './trends'

const F = (label, value, more) => ({ label, value, ...more })
const A = (at, who, text, note = null, icon = 'lucide-pencil') => ({ at, who, text, note, icon })
const row = (list, id) => sampleLists[list].find((r) => r.name === id) ?? sampleLists[list][0]
const badge = (list, r) => [r.state, { Open: 'gray', 'In progress': 'blue', 'Waiting for parts': 'amber', Overdue: 'red', Done: 'green', Reporting: 'green', 'No data': 'red', 'Not linked': 'blue', 'Not read': 'gray' }[r.state] ?? 'gray']

// Without ERPNext: an item with the BOMs it is in, and a BOM with its materials.
export const itemPage = (id) => {
  const r = row('items', id)
  const made = boms.filter((b) => b.code === r.name)
  const used = boms.filter((b) => b.materials.some((m) => m.code === r.name))
  const bomLine = (b) => ({ name: b.name, title: b.item, per: b.materials.find((m) => m.code === r.name), unit: b.unit })
  return {
    id: r.name, title: r.title, subtitle: r.name, icon: 'lucide-package', status: [r.kind, r.kind === 'Product' ? 'blue' : 'gray'], row: r,
    boms: made.length ? made.map((b) => ({ ...bomLine(b), takes: `${b.materials.length} materials` })) : used.map(bomLine).map((b) => ({ ...b, takes: `${b.per.per} ${b.per.uom || 'each'} per ${b.unit.toLowerCase()}` })),
    orders: sampleLists.workOrders.filter((o) => (made.length ? o.code === r.name : used.some((b) => b.code === o.code))),
    sections: [{ label: 'Details', fields: [F('Item code', r.name), F('Used as', r.kind), F('Unit', r.unit)] }],
    activity: [A('3 Nov, 09:12', 'Ibrahim S.', 'added the item', null, 'lucide-plus')],
  }
}
export const bomPage = (id) => {
  const b = boms.find((x) => x.name === id) ?? boms[0]
  return {
    id: b.name, title: b.item, subtitle: b.name, icon: 'lucide-list-tree', status: [b.state, b.state === 'Active' ? 'green' : 'gray'], row: row('boms', id), code: b.code, unit: b.unit,
    materials: b.materials.map((m) => ({ name: m.code, title: m.name, takes: `${m.per} ${m.uom || 'each'}` })),
    orders: sampleLists.workOrders.filter((o) => o.bom === b.name),
    sections: [{ label: 'Details', fields: [F('Product', b.item, { route: { name: 'Item', params: { item: b.code } } }), F('Quantity', '1'), F('Unit', b.unit), F('Materials', String(b.materials.length))] }],
    activity: [A('3 Nov, 09:20', 'Ibrahim S.', 'added the BOM', null, 'lucide-plus')],
  }
}

// A fault, with the job and the stop it is linked to. Its status is the job's.
export const faultPage = (id) => {
  const r = row('faults', id)
  const job = sampleLists.maintenance.find((j) => j.name === r.job)
  return {
    id: r.name, title: r.what, subtitle: `${r.device}, ${r.site}`, icon: 'lucide-triangle-alert', status: [r.state, { Open: 'amber', 'In repair': 'blue', Fixed: 'green' }[r.state]], row: r, job: job ? [job] : [],
    stops: sampleLists.downtime.filter((s) => s.name === r.stop),
    sections: [
      { label: 'Details', fields: [F('Device is', r.stopped, { badge: r.stopped === 'Stopped' ? 'red' : 'gray' }), F('Reported by', r.by, { user: true }), F('Reported', fullDate(r.at)), ...(r.fixed ? [F('Fixed', fullDate(r.fixed))] : []), ...(r.kiosk ? [F('Kiosk', kioskById(r.kiosk)?.title ?? r.kiosk)] : []), ...(r.note ? [F('Note', r.note)] : [])] },
    ],
    activity: [...(r.fixed ? [A(fullDate(r.fixed), job?.assigned, `finished ${r.job}`, null, 'lucide-check')] : []), A(fullDate(r.at), r.by, 'reported it', null, 'lucide-triangle-alert')],
  }
}
export const rejectPage = (id) => {
  const r = row('rejects', id)
  const run = sampleLists.production.find((x) => x.name === r.run)
  return {
    id: r.name, title: `${number(r.quantity)} ${r.unit}, ${r.reason.toLowerCase()}`, subtitle: `${r.device}, ${r.site}`, icon: 'lucide-package-x', status: [r.reason, 'gray'], row: r,
    same: sampleLists.rejects.filter((x) => x.run === r.run && x.name !== id),
    sections: [
      { label: 'Details', fields: [F('Product', r.item), F('Reason', r.reason), F('Quantity', `${number(r.quantity)} ${r.unit}`), F('Logged by', r.by, { user: true }), F('Logged', fullDate(r.at)), ...(r.kiosk ? [F('Kiosk', kioskById(r.kiosk)?.title ?? r.kiosk)] : [])] },
      { label: 'In ERPNext', fields: [F('Work order', run?.order ?? '', { route: { name: 'WorkOrder', params: { order: run?.order } } }), F('Stock', run?.state === 'Completed' ? 'Posted as scrap with the run' : 'Posts as scrap when the run ends')] },
    ],
    activity: [A(fullDate(r.at), r.by, 'logged it', null, 'lucide-package-x')],
  }
}

// An Alarm Definition that trips: what it watches, what it stops, and its trips.
export const interlockPage = (id) => {
  const r = row('interlocks', id)
  const tag = sampleLists.tags.find((t) => t.plant === r.plant && (t.interlock === r.name || t.device === r.source))
  const trips = sampleLists.trips.filter((t) => t.plant === r.plant && t.interlock.startsWith(r.name))
  const tripped = trips.some((t) => !['Closed', 'Restarted'].includes(t.state))
  return {
    id: r.name, title: r.title, subtitle: `${r.source}, ${r.site ?? plantById[r.plant].name}`, icon: 'lucide-lock', status: tripped ? ['Tripped', 'red'] : ['Ready', 'green'], row: r, trips,
    sections: [
      { label: 'Details', fields: [F('Tag', r.source, tag ? { route: { name: 'Tag', params: { plant: r.plant, tag: tag.name } } } : {}), F('Trips at', r.limit), F('It stops', r.action), F('Acts in', 'The PLC'), F('Priority', 'P1', { badge: 'red' })] },
      { label: 'Tests', fields: [F('Last tested', fullDate(r.tested)), F('Trips this year', String(r.trips))] },
    ],
    activity: [...trips.slice(0, 5).map((t) => A(fullDate(t.at), null, `It tripped at ${t.reading}`, null, 'lucide-octagon-alert')), A(fullDate(r.tested), plantById[r.plant].head, 'recorded a test, it tripped as it should', null, 'lucide-check')],
  }
}

// One Edge Config: what changed in it, each with the tag it is about.
const configChanges = {
  v18: [['AT-401.LEAD', 'Alert at', '4 µg/L', '5 µg/L']],
  v17: [['EM-1.PF', 'Power factor alert', 'None', 'Under 0.8']],
  v16: Array.from({ length: 10 }, (_, i) => [`F${i + 1}.TJAW`, 'Jaw temperature alert', 'None', 'Under 130 °C']),
  v15: [['DP-102.DP', 'Unit', 'kPa', 'bar']],
  v14: [['LT-901.LVL', 'Diesel alert', 'Under 25%', 'Under 30%']],
}
export const versionPage = (id, plant) => {
  const r = sampleLists.versions.find((v) => v.name === id && v.plant === plant)
  return {
    id: r.name, title: r.title, subtitle: `${r.name}, ${plantById[plant].name}`, icon: 'lucide-history', status: [r.state, r.state === 'Live' ? 'green' : 'gray'], row: r,
    changes: (configChanges[id] ?? []).map(([on, field, was, now], i) => ({ name: `${id}-${i}`, on, field, was, now, tag: sampleLists.tags.find((t) => t.plant === plant && t.name === on)?.name, device: sampleLists.devices.find((d) => d.plant === plant && d.name === on)?.name })),
    sections: [{ label: 'Details', fields: [F('Version', r.name), F('Changed by', r.by, { user: true }), F('Sent to the plant', fullDate(r.at)), F('Read by', plantDocs[plant].edge_box ?? 'OpsEdge')] }],
    activity: [A(fullDate(r.at), r.by, 'sent it to the plant', null, 'lucide-send')],
  }
}

// A person's shift from one date to another, with the runs of that shift at the plant.
export const shiftPage = (id) => {
  const r = row('shifts', id)
  const hours = hoursOf(r.shift)
  return {
    id: r.name, title: r.employee, subtitle: `${r.shift} shift, ${plantById[r.plant].name}`, icon: 'lucide-calendar-clock', status: [r.state, r.state === 'Active' ? 'green' : 'gray'], row: r,
    runs: sampleLists.production.filter((x) => x.plant === r.plant && x.shift === r.shift && x.at.slice(0, 10) >= r.start_date && (!r.end_date || x.at.slice(0, 10) <= r.end_date)),
    sections: [
      { label: 'Details', fields: [F('Employee', r.employee, { user: true }), F('Position', r.position), F('Shift type', r.shift), F('Hours', hours), F('Start date', fullDate(r.start_date)), F('End date', r.end_date ? fullDate(r.end_date) : 'Open'), ...(hasHRMS.value ? [F('Shift location', plantDocs[r.plant].shift_location)] : [])] },
    ],
    activity: r.added ? [A('Today, 08:46', 'You', 'made the assignment', null, 'lucide-plus')] : [A(fullDate(new Date(Date.parse(r.start_date) - 3 * 86400000).toISOString()), plantById[r.plant].head, hasHRMS.value ? 'submitted the assignment in HRMS' : 'made the assignment', null, 'lucide-plus')],
  }
}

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
      { label: 'Details', fields: [F('Kind', r.kind), F('Assigned to', r.assigned, { user: true }), F('Due', r.due === '2026-11-22' ? 'Today' : r.due), F('Time planned', '2 h'), F('Lockout', jaw ? 'LOTO-031, held by Ibrahim K.' : 'Needed')] },
      { label: 'Why', fields: [F('Raised from', r.fault ? 'A fault somebody reported' : jaw ? 'ALM-2270, F9 jaw temperature low' : r.kind === 'Preventive' ? 'The maintenance plan' : 'An alarm'), ...(hasERPNext.value ? [F('Asset in ERPNext', assetOf(r.plant, r.machine)?.name ?? 'None')] : [])] },
    ],
    activity: jaw
      ? [A('Today, 08:20', 'Ibrahim K.', 'used 1 jaw heater from Koyo 1 Stores', null, 'lucide-package'), A('Today, 07:55', 'Ibrahim K.', 'started the job', null, 'lucide-play'), A('Today, 05:41', 'Musa A.', 'planned it for today', 'The heater reads 96 °C and won’t climb.')]
      : [A('Yesterday, 16:00', 'Ngozi E.', `assigned it to ${r.assigned}`)],
  }
}

const conditions = { Submitted: 'gray', 'In Maintenance': 'amber', 'Out of Order': 'red' }
export const devicePage = (id, plant) => {
  const r = sampleLists.devices.find((x) => x.name === id && x.plant === plant)
  const d = devicesOfPlant(plant)[id]
  const asset = assetOf(plant, id)
  const drawn = drawnOn(plant, id)
  const kiosks = kiosksOf(plant).filter((k) => k.areas.includes(d?.area))
  const minutes = r.state === 'No data' ? Math.round((Date.parse('2026-11-22T08:46:00Z') - Date.parse(`${r.seen}Z`)) / 60000) : 0
  return {
    id: r.name, title: r.title, subtitle: [r.name, r.location].filter(Boolean).join(', '), icon: 'lucide-cpu', status: badge('devices', r), row: r, found: r.state === 'Not linked', device: d, asset, drawn,
    tags: sampleLists.tags.filter((t) => t.plant === plant && t.device === id),
    cards: r.state === 'Reporting' ? [{ title: 'Last reading', value: '2 s ago' }, { title: 'Readings arrived', value: 99.8, suffix: '%', deltaCaption: 'Last 24 hours' }] : r.state === 'Not linked' ? [{ title: 'Tags it offers', value: r.tags }, { title: 'Last reading', value: '4 s ago' }] : r.state === 'No data' ? [{ title: 'Last reading', value: `${Math.floor(minutes / 60)} h ${minutes % 60} min ago` }, { title: 'Readings arrived', value: 0, suffix: '%', deltaCaption: 'Last hour' }] : [],
    sections: [
      hasERPNext.value ? { label: 'Asset in ERPNext', fields: asset ? [F('Asset', asset.name, { site: `/app/asset/${asset.name}` }), F('Name', asset.asset_name), F('Item', asset.item_code), F('Category', asset.asset_category), F('Location', asset.location), F('Area', areaTitle(plant, d?.area) || 'None yet'), F('Status', asset.status, { badge: conditions[asset.status] ?? 'gray' })] : [F('Asset', 'Not linked yet')] } : { label: 'Machine', fields: [F('Name', r.title), ...(asset ? [F('Category', asset.asset_category), F('Location', asset.location), F('Maker and model', asset.maker || 'Not filled in'), F('Serial number', asset.serial || 'Not filled in')] : [])] },
      { label: 'Readings', fields: r.box ? [F('Come from', r.box), F(sourceOf(plant) === 'ThingsBoard' ? 'Device there' : 'Edge device', r.edge), F('Data', r.state === 'No data' ? 'Not arriving' : 'Arriving', { badge: r.state === 'No data' ? 'red' : 'green' }), F('If it goes silent', 'Alarm after 30 s')] : [F('Come from', 'Nothing. It has no signal')] },
      { label: 'Used', fields: [F('Layouts', drawn.map((l) => l.title).join(', ') || 'Not placed yet'), F('Kiosks', kiosks.map((k) => k.title).join(', ') || 'None'), ...(r.part_of ? [F('Part of', r.part_of, { route: { name: 'Device', params: { plant, device: r.part_of } } })] : [])] },
    ],
    activity: r.state === 'No data' ? [A(r.seen.slice(0, 10) === '2026-11-22' ? `Today, ${r.seen.slice(11, 16)}` : 'Yesterday', null, 'Its readings stopped arriving', `${r.box} gets no answer from ${r.edge}.`, 'lucide-wifi-off'), A('26 Oct, 10:00', plantById[plant].head, 'added it')] : r.state === 'Not linked' ? [A(r.seen.startsWith('2026-11-22') ? `Today, ${r.seen.slice(11, 16)}` : `${Number(r.seen.slice(8, 10))} Nov, ${r.seen.slice(11, 16)}`, null, `It was set up on ${r.box}`, null, 'lucide-plug')] : [A('26 Oct, 10:00', plantById[plant].head, 'added it')],
  }
}

export const tagPage = (id, plant) => {
  const r = sampleLists.tags.find((x) => x.name === id && x.plant === plant)
  const def = tagsOfPlant(plant)[r.name]
  const on = layoutsOf(plant).filter((l) => tagsOf(l).includes(r.name))
  const limits = [['hi_hi', 'Trip', 'red'], ['lo_lo', 'Trip', 'red'], ['hi', 'Alert', 'amber'], ['lo', 'Alert', 'amber']].filter(([k]) => def[k] != null).map(([k, label, tone]) => ({ value: def[k], label: `${label} ${def[k]}`, tone, dashed: tone === 'amber', labelPlacement: 'start-top' }))
  return {
    id: r.name, title: r.title, subtitle: `${r.name}, ${r.machine}`, icon: 'lucide-tag', status: [r.quality, { Good: 'green', Old: 'amber', Bad: 'red' }[r.quality] ?? 'gray'], row: r,
    cards: [{ title: 'Now', value: r.reading || 'No value' }, { title: 'Quality', value: r.quality }, { title: 'Last reading', value: r.quality === 'Old' ? '2 h 10 min ago' : r.reading ? '2 s ago' : 'Never' }],
    reading: def.unit ? { title: r.title, unit: def.unit, data: trendSeries(plant, r.name, '1h'), limits } : null,
    uses: [
      ...on.map((l) => ({ name: l.name, title: l.title, kind: 'Layout', route: { name: 'Layout', params: { plant, layout: keyOf(l) } } })),
      ...(r.interlock ? [{ name: r.interlock, title: [r.interlock, sampleLists.interlocks.find((i) => i.name === r.interlock)?.title].filter(Boolean).join(' '), kind: 'Interlock', route: { name: 'Interlock', params: { interlock: r.interlock } } }] : []),
      ...(limits.length ? [{ name: 'limits', title: `Alarm limits, ${limits.length}`, kind: 'Alarm definition', route: { name: 'PlantSettings', params: { plant }, query: { tab: 'alarms' } } }] : []),
    ],
    sections: [
      { label: 'Where it comes from', fields: [F('Device', `${r.device}, ${r.machine}`, { route: { name: 'Device', params: { plant, device: r.device } } }), F('Sent by', r.box), F(r.box === 'ThingsBoard' ? 'Key there' : 'Edge tag', r.edge)] },
      { label: 'How it shows', fields: [F('Unit', def.unit || 'None'), F('Decimals', String(def.decimals ?? 0)), F('Alert', def.hi != null ? `At ${def.hi}` : def.lo != null ? `Under ${def.lo}` : 'None'), F('Trip', def.hi_hi != null ? `At ${def.hi_hi}` : def.lo_lo != null ? `Under ${def.lo_lo}` : 'None'), ...(r.interlock ? [F('Interlock', r.interlock, { route: { name: 'Interlock', params: { interlock: r.interlock } } })] : [])] },
    ],
    activity: [A('18 Nov, 16:20', plantById[plant].head, 'changed its alert limit'), A('26 Oct, 10:02', plantById[plant].head, 'added it')].slice(limits.length ? 0 : 1),
  }
}

export const symbolPage = (id) => {
  const kind = kinds[id] ? id : null
  const symbol = kind ? null : symbolById(id) ?? symbolById('pump-centrifugal')
  // A kind of connection is on layouts; an icon is on devices.
  const used = kind
    ? allLayouts().flatMap((l) => {
        const times = l.connections.filter((c) => c.kind === kind).length
        return times ? [{ name: l.name, title: l.title, area: l.area, plant: l.plant, times }] : []
      })
    : allPlants().flatMap((plant) => sampleLists.devices.filter((d) => d.plant === plant && d.symbol === symbol.symbol_code && devicesOfPlant(plant)[d.name]).map((d) => ({ name: d.name, title: d.title, plant })))
  const title = kind ? kinds[kind].label : symbol.symbol_name
  const version = Number(id.match(/-v(\d+)$/)?.[1] ?? symbol?.version)
  const draft = sampleLists.symbols.find((r) => r.name === id)?.draft
  return {
    id: title, title, subtitle: kind ? 'Connection' : symbol.pack, icon: 'lucide-shapes', status: draft ? ['Draft', 'gray'] : ['Published', 'green'], kind, symbol, draft, used: draft ? [] : used,
    sections: [
      kind
        ? { label: 'Details', fields: [F('Code', kind), F('For', kinds[kind].used_for), F('State from', 'The assets it joins'), F('From', 'Built in')] }
        : { label: 'Details', fields: [F('Code', `${symbol.symbol_code}-v${version}`), F('Pack', symbol.pack), F('Category', symbol.category), F('For assets', symbol.asset_types.join(', ')), F('Size', `${symbol.width} by ${symbol.height}`), F('From', symbol.is_standard ? 'Built in' : 'Your company')] },
      { label: 'Used', fields: kind ? [F('Layouts', String(used.length)), F('Times', String(used.reduce((n, u) => n + u.times, 0)))] : [F('Devices', String(draft ? 0 : used.length)), F('Plants', String(draft ? 0 : new Set(used.map((u) => u.plant)).size))] },
    ],
  }
}

// ---- Positions
const then = { 'Quality engineer': { 'koyo-1': ['Analyser calibration'], 'poultry-farm': ['Vaccines due, from the flock plan'], 'oil-mill': ['Lab instrument calibration'], 'rice-mill': ['Metal detector calibration'] } }
// The kiosks where a position works, from the kiosks themselves.
const kioskOf = (r) => kiosksOf(r.plant).filter((k) => k.positions.includes(r.title)).map((k) => k.title).join(', ') || 'None'
const workHere = (r) => {
  const w = workOf(r.plant, r.title)
  return { checks: w.checks, records: w.records, people: w.people, kiosk: kioskOf(r), jobs: /engineer|technician/i.test(r.title) && !/Quality/.test(r.title) ? ['Every maintenance job'] : then[r.title]?.[r.plant] ?? [], fails: [...new Set(w.checks.map((c) => c.fails).filter(Boolean))] }
}
export const positionPage = (id) => {
  const r = row('positions', id)
  const w = workHere(r)
  const same = sampleLists.positions.filter((p) => p.title === r.title)
  return {
    id: r.title, title: r.title, subtitle: plantById[r.plant].name, icon: 'lucide-contact', row: r,
    others: same.length - 1,
    checks: w.checks.map((c) => ({ ...c, title: c.name })),
    records: w.records.map((c) => ({ name: c.name, title: c.name, when: c.often })),
    people: w.people.map((name) => ({ name, role: r.role, kiosk: w.kiosk })),
    sections: [
      { label: 'Details', fields: [F('Plant', plantById[r.plant].name), F('Looks after', r.after), F('Frappe role', r.role), F('Kiosk', w.kiosk)] },
      { label: 'When a check fails', fields: [F('Then', w.fails.join(', ') || 'Nothing to check here'), F('Jobs that reach them', w.jobs.join(', ') || 'None')] },
    ],
    activity: [...(r.title === 'Quality engineer' ? [A('19 Nov, 15:05', plantById[r.plant].head, 'changed its checks')] : []), A('26 Oct, 10:00', plantById[r.plant].head, 'added it with the plant')],
  }
}
export const comparePositions = (title) =>
  sampleLists.positions.filter((p) => p.title === title).map((r) => {
    const w = workHere(r)
    return { name: r.name, plant: r.plant, makes: plantById[r.plant].makes ?? '', after: [r.after], checks: w.checks.map((c) => `${c.name}, ${c.often[0].toLowerCase()}${c.often.slice(1)}`), records: w.records.map((c) => c.name), jobs: w.jobs, fails: w.fails, kiosk: [w.kiosk], role: [r.role], people: w.people }
  })
