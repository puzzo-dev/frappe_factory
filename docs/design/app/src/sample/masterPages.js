// The records of a job, a device, a tag, a symbol and a position. Rows come from
// the lists.
import { hasERPNext } from '@/stores/session'
import { allLayouts, allPlants, assetOf, devicesOfPlant, layoutsOf, symbolById, tagsOfPlant } from '@/data/hmi'
import { kiosksOf } from '@/data/kiosks'
import { tagsOf } from '@/hmi/engine'
import { kinds } from '@/hmi/looks'
import { drawnOn, sourceOf } from './devices'
import { sampleLists } from './lists'
import { plantById } from './plants'
import { workOf } from './settings/industries'
import { trendSeries } from './trends'

const F = (label, value, more) => ({ label, value, ...more })
const A = (at, who, text, note = null, icon = 'lucide-pencil') => ({ at, who, text, note, icon })
const row = (list, id) => sampleLists[list].find((r) => r.name === id) ?? sampleLists[list][0]
const badge = (list, r) => [r.state, { Open: 'gray', 'In progress': 'blue', 'Waiting for parts': 'amber', Overdue: 'red', Done: 'green', Reporting: 'green', 'No data': 'red', 'Not linked': 'blue', 'Not read': 'gray' }[r.state] ?? 'gray']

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
      { label: 'Why', fields: [F('Raised from', jaw ? 'ALM-2270, F9 jaw temperature low' : r.kind === 'Preventive' ? 'The maintenance plan' : 'An alarm'), ...(hasERPNext.value ? [F('Asset in ERPNext', assetOf(r.plant, r.machine)?.name ?? 'None')] : [])] },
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
  const kiosks = kiosksOf(plant).filter((k) => k.manages.some((m) => m.devices.includes(id)))
  const minutes = r.state === 'No data' ? Math.round((Date.parse('2026-11-22T08:46:00Z') - Date.parse(`${r.seen}Z`)) / 60000) : 0
  return {
    id: r.name, title: r.title, subtitle: [r.name, r.location].filter(Boolean).join(', '), icon: 'lucide-cpu', status: badge('devices', r), row: r, found: r.state === 'Not linked', device: d, asset, drawn,
    tags: sampleLists.tags.filter((t) => t.plant === plant && t.device === id),
    cards: r.state === 'Reporting' ? [{ title: 'Last reading', value: '2 s ago' }, { title: 'Readings arrived', value: 99.8, suffix: '%', deltaCaption: 'Last 24 hours' }] : r.state === 'Not linked' ? [{ title: 'Tags it offers', value: r.tags }, { title: 'Last reading', value: '4 s ago' }] : r.state === 'No data' ? [{ title: 'Last reading', value: `${Math.floor(minutes / 60)} h ${minutes % 60} min ago` }, { title: 'Readings arrived', value: 0, suffix: '%', deltaCaption: 'Last hour' }] : [],
    sections: [
      hasERPNext.value ? { label: 'Asset in ERPNext', fields: asset ? [F('Asset', asset.name, { site: `/app/asset/${asset.name}` }), F('Name', asset.asset_name), F('Item', asset.item_code), F('Category', asset.asset_category), F('Location', asset.location), F('Status', asset.status, { badge: conditions[asset.status] ?? 'gray' })] : [F('Asset', 'Not linked yet')] } : { label: 'Machine', fields: [F('Name', r.title), ...(asset ? [F('Category', asset.asset_category), F('Location', asset.location), F('Maker and model', asset.maker || 'Not filled in'), F('Serial number', asset.serial || 'Not filled in')] : [])] },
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
      ...on.map((l) => ({ name: l.name, title: l.title, kind: 'Layout', route: { name: 'Layout', params: { plant, layout: l.name } } })),
      ...(r.interlock ? [{ name: r.interlock, title: `${r.interlock} interlock`, kind: 'Interlock', route: { name: 'PlantInterlocks', params: { plant } } }] : []),
      ...(limits.length ? [{ name: 'limits', title: `Alarm limits, ${limits.length}`, kind: 'Alarm definition', route: { name: 'PlantSettings', params: { plant }, query: { tab: 'alarms' } } }] : []),
    ],
    sections: [
      { label: 'Where it comes from', fields: [F('Device', `${r.device}, ${r.machine}`, { route: { name: 'Device', params: { plant, device: r.device } } }), F('Sent by', r.box), F(r.box === 'ThingsBoard' ? 'Key there' : 'Edge tag', r.edge)] },
      { label: 'How it shows', fields: [F('Unit', def.unit || 'None'), F('Decimals', String(def.decimals ?? 0)), F('Alert', def.hi != null ? `At ${def.hi}` : def.lo != null ? `Under ${def.lo}` : 'None'), F('Trip', def.hi_hi != null ? `At ${def.hi_hi}` : def.lo_lo != null ? `Under ${def.lo_lo}` : 'None'), ...(r.interlock ? [F('Interlock', r.interlock)] : [])] },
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
        return times ? [{ name: l.name, title: l.title, plant: l.plant, times }] : []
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
const kioskOf = (r) => kiosksOf(r.plant).filter((k) => k.manages.some((m) => m.position === r.title)).map((k) => k.title).join(', ') || 'None'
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
