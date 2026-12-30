import { addDevice, deviceRowOf, edgeTagsOf, freeAssets, freeEdgeDevices, saveDevice, saveTag, sourceOf } from '@/data/devices'
import { assetsOfPlant, devicesOfPlant, symbols, tagsOfPlant } from '@/data/hmi'
import { kiosksOf } from '@/data/kiosks'
import { addKiosk, addPlant, copyKiosk } from '@/data/plantRecords'
import { logRefill, requestItems } from '@/data/resources'
import { hasERPNext, user } from '@/stores/session'
import { hasLines, linesOf, lineOf } from '@/data/productLines'
import { addSymbol } from './symbols'
import { inERPNext, lines, sampleLists } from './lists'
import { nextName } from './changes'
import { industryOf, reasonsOf } from './settings/industries'
import { plantById, plants } from './plants'

const f = (label, type, value, more = {}) => ({ label, type, value, ...more })
const sel = (label, value, others = [], more) => f(label, 'select', value, { options: [...new Set([value, ...others].filter(Boolean))], ...more })
const need = { required: true }
const none = 'Nothing, it has no signal'
const where = (plant) => (plant ? [] : [sel('Plant', plants[0].name, plants.map((p) => p.name), need)])
// What can stop or need work at a plant: its devices, by code.
const machinesOf = (plant) => sampleLists.devices.filter((d) => d.plant === plant && devicesOfPlant(plant)[d.name]).map((d) => ({ value: d.name, label: `${d.name}, ${d.title}` }))
// A plant's own warehouses come first; ERPNext still allows another.
const warehouses = (plant) => Object.values(inERPNext[plant]).slice(2)

// The Line of a record: asked for only at a plant that has more than one.
const lineField = (plant, now, more = {}) => (plant && hasLines(plant) ? [sel('Product line', now || linesOf(plant)[0].title, linesOf(plant).map((l) => l.title), { ...need, ...more })] : [])
// A device can serve several lines, so there it is a pick of many.
const serves = (plant, codes = []) => (plant && hasLines(plant) ? [f('Product lines', 'multiselect', codes, { wide: true, placeholder: 'All lines', options: linesOf(plant).map((l) => ({ value: l.code, label: l.title })), description: 'The lines that stop when it stops. Empty means it is shared by all of them, such as a borehole or a generator.' })] : [])
// The fields that hold ERPNext's records, where ERPNext is linked.
const withERP = (section) => (hasERPNext.value ? [section] : [])

const idOf = (plant, v) => plant ?? plants.find((p) => p.name === v.Plant).id
const here = (plant) => ({ plant, site: plantById[plant].name })
const full = (at) => (at?.length === 16 ? `${at}:00` : at ?? '')
const put = (list, row, said) => {
  sampleLists[list].unshift({ ...row, added: true })
  return row.name
}
const positionsOf = (plant) => sampleLists.positions.filter((p) => p.plant === plant).map((p) => p.title)
const people = (plant, role) => industryOf(plant).people.filter((p) => p[2] === role).map((p) => p[0])
const leads = (plant) => people(plant, 'Floor Supervisor')
const industries = ['Sachet and bottled water', 'Edible oil', 'Rice milling', 'Poultry farm', 'Bakery', 'Other']
const heads = ['Ngozi E.', 'Ifeoma D.', 'Zainab U.', 'Kunle A.', 'Ibrahim S.', 'Tunde B.', 'Adaeze K.']
const days = ['30 days', '7 days', 'Every shift'], idle = ['2 min', '5 min', '10 min', '15 min']

// The fields of a Plant and of a Kiosk. `read` turns the form back into them.
export const recordForms = {
  plant: (doc) => {
    const at = inERPNext[doc.name], own = [at.source, at.wip, at.finished, at.scrap]
    return {
      key: 'plant', title: `Edit ${doc.plant_name}`, done: 'Plant saved', size: '2xl',
      sections: [
        { fields: [f('Plant name', 'text', doc.plant_name, need), f('Code', 'text', doc.plant_code, { ...need, description: 'In front of every record’s number.' }), sel('Industry', doc.industry, industries), sel('Plant head', doc.plant_head, heads, need), f('Address', 'text', doc.address, { wide: true }), sel('Time zone', doc.time_zone, ['Africa/Lagos', 'Africa/Accra'])] },
        ...withERP({ label: 'In ERPNext', fields: [sel('Company', doc.company, ['Koyo Industries Ltd', 'Koyo Farms Ltd'], need), sel('Plant floor', doc.plant_floor, ['Main floor'], need), sel('Source warehouse', doc.source_warehouse, own), sel('Work in progress warehouse', doc.wip_warehouse, own), sel('Finished goods warehouse', doc.fg_warehouse, own, { description: 'A work order belongs to this plant when it finishes here.' }), sel('Scrap warehouse', doc.scrap_warehouse, own)] }),
      ],
      read: (v) => ({ plant_name: v['Plant name'], plant_code: v.Code, industry: v.Industry, plant_head: v['Plant head'], address: v.Address, time_zone: v['Time zone'], ...(hasERPNext.value && { company: v.Company, plant_floor: v['Plant floor'], source_warehouse: v['Source warehouse'], wip_warehouse: v['Work in progress warehouse'], fg_warehouse: v['Finished goods warehouse'], scrap_warehouse: v['Scrap warehouse'] }) }),
    }
  },
  // Frappe's Duplicate: a new record with the copied fields, saved only by Create.
  // `noCopy` are the fields with "No Copy" on in the DocType: see the README.
  plantCopy: (doc) => ({
    key: 'copy', title: 'New plant', save: 'Create', done: 'Plant created', size: '2xl', note: `Not saved. Copied from ${doc.plant_name}`,
    alert: { theme: 'blue', title: 'It starts with no devices, tags or kiosks', text: `Those are records of ${doc.plant_name} itself. The layout is copied: each place on it waits for a device with the same code.` },
    sections: [
      { fields: [f('Plant name', 'text', '', { ...need, placeholder: 'Koyo 2' }), f('Code', 'text', '', { ...need, placeholder: 'K2', description: 'In front of every record’s number.' }), sel('Industry', doc.industry, industries), sel('Plant head', doc.plant_head, heads, need), f('Address', 'text', '', { wide: true }), sel('Time zone', doc.time_zone, ['Africa/Lagos', 'Africa/Accra'])] },
      ...withERP({ label: 'In ERPNext', fields: [sel('Company', doc.company, ['Koyo Industries Ltd', 'Koyo Farms Ltd'], need), f('Plant floor', 'text', '', { placeholder: 'Koyo 2' }), f('Source warehouse', 'text', '', { placeholder: 'Koyo 2 Stores - KI' }), f('Work in progress warehouse', 'text', '', { placeholder: 'Koyo 2 WIP - KI' }), f('Finished goods warehouse', 'text', '', { ...need, placeholder: 'Koyo 2 Finished Goods - KI' }), f('Scrap warehouse', 'text', '', { placeholder: 'Koyo 2 Scrap - KI' })] }),
    ],
    insert: (v) => {
      const same = ['edge_tool', 'runs_on', 'shift_numbers', 'show_power']
      const copied = JSON.parse(JSON.stringify(Object.fromEntries(same.map((k) => [k, doc[k]]))))
      const lines = linesOf(doc.name).map(({ title, makes }) => ({ title, makes }))
      const plant = addPlant({ ...copied, layout: JSON.parse(JSON.stringify(doc.layout)), ...recordForms.plant(doc).read({ 'Plant name': v['Plant name'], ...v }), edge_box: '' }, { lines })
      return { name: 'PlantRecord', params: { plant } }
    },
  }),
  kioskCopy: (doc) => {
    const leftOut = (v) => copyKiosk(doc, plants.find((p) => p.name === v.Plant).id).leftOut
    return {
      key: 'copy', title: 'New kiosk', save: 'Create', done: 'Kiosk created', size: '2xl', note: `Not saved. Copied from ${doc.title}`,
      check: (v) => {
        const out = v.Plant ? leftOut(v) : []
        return out.length ? { theme: 'amber', title: `${v.Plant} doesn’t have ${out.length === 1 ? 'everything' : 'all'} this kiosk points at`, text: `Left out: ${out.join(', ')}. Pick the plant’s own after you create it.` } : null
      },
      sections: [{ fields: [sel('Plant', plantById[doc.plant].name, plants.map((p) => p.name), need), f('Name', 'text', '', { ...need, placeholder: 'Filling hall T-04' }), f('Place', 'text', doc.place), f('Tablet', 'text', '', { placeholder: 'T-04' }), sel('Runs on', doc.runs_on, ['OpsKiosk', 'Cloud site'])] }, { label: 'Sign in', fields: [sel('Frappe login again after', doc.login_again, days), sel('Sign out when idle for', doc.sign_out, idle)] }],
      insert: (v) => {
        const plant = plants.find((p) => p.name === v.Plant).id
        const { manages, blocks } = copyKiosk(doc, plant)
        const kiosk = addKiosk({ plant, title: v.Name, place: v.Place, tablet: v.Tablet, runs_on: v['Runs on'], login_again: v['Frappe login again after'], sign_out: v['Sign out when idle for'], manages }, blocks)
        return { name: 'KioskRecord', params: { plant, kiosk } }
      },
    }
  },
  // A product line of the plant. With ERPNext it is made up of Workstations of the
  // plant's Plant Floor, and that is how a Work Order finds its line.
  line: (doc, row) => ({
    key: 'line', row, title: row ? `Edit ${row.title}` : 'Add a product line', save: row ? 'Save' : 'Add', done: row ? 'Product line saved' : 'Product line added', size: '2xl',
    alert: !row && !hasLines(doc.name) ? { theme: 'blue', title: `${doc.plant_name} then has two lines, and its pages can be filtered by line`, text: 'Its machines serve both until you say on each device which line it is for.' } : null,
    sections: [
      { fields: [f('Name', 'text', row?.title ?? '', { ...need, placeholder: 'Bottling line' }), f('What it makes', 'text', row?.makes ?? '', { placeholder: 'Bottled water, 75 cl' })] },
      ...withERP({ label: 'Workstations in ERPNext', table: {
        columns: [{ key: 'name', label: `On the floor ${doc.plant_floor}`, type: 'title', width: 2 }, { key: 'line', label: 'Belongs to', width: 1.2, blank: 'No line yet' }, { key: 'on', label: 'In this line', type: 'switch', width: '6rem', align: 'right' }],
        rows: [...new Set([...linesOf(doc.name).flatMap((l) => l.workstations), 'Spare bay'])].map((name) => ({ name, line: linesOf(doc.name).find((l) => l.workstations.includes(name))?.title ?? '', on: !!row?.workstations.includes(name) })),
      } }),
    ],
    read: (v) => ({ title: v.Name, makes: v['What it makes'], ...(hasERPNext.value && { workstations: v['Workstations in ERPNext'].filter((r) => r.on).map((r) => r.name) }) }),
  }),
  drawing: (doc) => ({ key: 'drawing', title: 'Add drawing', save: 'Add', done: 'Drawing added to the layout', sections: [{ fields: [f('Title', 'text', '', { ...need, placeholder: 'Utilities and power' }), sel('Area', 'Utilities', ['Process'], { description: 'Process shows on the live page, Utilities on Resources.' }), ...lineField(doc.name)] }] }),
  kiosk: (doc) => ({
    key: 'kiosk', title: `Edit ${doc.title}`, done: 'Kiosk saved',
    sections: [
      { fields: [f('Name', 'text', doc.title, need), f('Place', 'text', doc.place), f('Tablet', 'text', doc.tablet), sel('Runs on', doc.runs_on, ['OpsKiosk', 'Cloud site'], { description: 'OpsKiosk runs at the plant and works without the internet.' })] },
      { label: 'Sign in', fields: [sel('Frappe login again after', doc.login_again, days), sel('Sign out when idle for', doc.sign_out, idle)] },
    ],
    read: (v) => ({ title: v.Name, place: v.Place, tablet: v.Tablet, runs_on: v['Runs on'], login_again: v['Frappe login again after'], sign_out: v['Sign out when idle for'] }),
  }),
  kioskPerson: (doc) => ({
    key: 'person', title: `Add a person to ${doc.title}`, save: 'Add', done: 'Added. They set a PIN the first time they sign in',
    sections: [{ fields: [sel('Person', 'Ade O.', ['Halima S.', 'Femi A.', 'Kemi E.', 'Bola N.', 'Grace O.'], need), sel('Position', doc.manages[0].position, positionsOf(doc.plant), need)] }],
  }),
}

export const listForms = {
  kiosk: (plant) => {
    const from = plant ?? plants[0].id
    const models = kiosksOf(from)
    return {
      title: 'New kiosk', save: 'Create', done: 'Kiosk created', size: '2xl',
      sections: [{ fields: [...where(plant), f('Name', 'text', '', { ...need, placeholder: 'Filling hall T-04' }), f('Place', 'text', '', { placeholder: 'Filling hall' }), f('Tablet', 'text', '', { placeholder: 'T-04' }), sel('Position', positionsOf(from)[0] ?? 'Plant engineer', [...new Set(sampleLists.positions.map((p) => p.title))], need), sel('Screen', models.length ? `Copy of ${models[0].title}` : 'Empty', [...models.map((k) => `Copy of ${k.title}`), 'Empty'], { description: 'You can change every block afterwards.' }), sel('Runs on', 'OpsKiosk', ['Cloud site'])] }],
      insert: (v) => {
        const at = plant ?? plants.find((p) => p.name === v.Plant).id
        const model = models.find((k) => v.Screen === `Copy of ${k.title}`)
        const blocks = JSON.parse(JSON.stringify(model?.blocks ?? [])).map((b) => ({ ...b, shown_to: b.shown_to.filter((t) => t === v.Position) }))
        const kiosk = addKiosk({ plant: at, title: v.Name, place: v.Place, tablet: v.Tablet, runs_on: v['Runs on'], position: v.Position }, blocks)
        return { name: 'KioskRecord', params: { plant: at, kiosk } }
      },
    }
  },
  // A run starts from an open Work Order of this plant, on one of its workstations.
  run: (plant, order) => {
    const at = inERPNext[plant]
    const open = sampleLists.workOrders.filter((o) => o.plant === plant && ['Not Started', 'In Process'].includes(o.state))
    const name = (o) => `${o.name}, ${o.item}`
    const erp = hasERPNext.value
    const first = order ?? open.find((o) => o.state === 'Not Started') ?? open[0]
    return {
      title: `Start a run at ${plantById[plant].name}`, save: 'Start run', done: 'The run has started', size: '2xl',
      sections: [
        { fields: [sel('Work order', first ? name(first) : '', open.map(name), { ...need, wide: true }), ...(erp ? [sel('Workstation', lines[plant].find((w) => hasLines(plant) && first && lineOf('production', { plant, line: w }) === lineOf('workOrders', first)) ?? lines[plant][0], lines[plant], { ...need, description: hasLines(plant) ? 'It decides the product line.' : '' })] : lineField(plant)), sel('Shift', 'Morning', ['Afternoon', 'Night'], need), sel('Supervisor', leads(plant)[0] ?? '', leads(plant), need), f('Planned output', 'number', first?.planned ?? '', { description: first ? `In ${first.unit}` : '' })] },
        ...withERP({ label: 'Warehouses', fields: [sel('Takes materials from', at.source, warehouses(plant)), sel('In progress', at.wip, warehouses(plant)), sel('Posts finished goods to', at.finished, warehouses(plant)), sel('Posts rejects to', at.scrap, warehouses(plant))] }),
      ],
      insert: (v) => {
        const o = open.find((x) => name(x) === v['Work order']) ?? first
        const planned = Number(v['Planned output']) || o.planned
        const run = put('production', { name: nextName('production', 'RUN-', 4), item: o.item, unit: o.unit, ...here(plant), shift: v.Shift, at: '2026-11-22T08:46:00', planned_start: '2026-11-22T08:46:00', planned_end: { Morning: '2026-11-22T14:00:00', Afternoon: '2026-11-22T22:00:00' }[v.Shift] ?? '2026-11-23T06:00:00', good: 0, planned, done: 0, rejects: 0, oee: null, state: 'Running', line: v.Workstation ?? '', ...(v['Product line'] && { product_line: v['Product line'] }), order: o.name, supervisor: v.Supervisor })
        if (o.state === 'Not Started') Object.assign(o, { state: 'In Process' })
        return { name: 'Run', params: { plant, run } }
      },
    }
  },
  // Only without ERPNext: the app's own work order. The products are the plant's
  // own list, under Plant settings > Units.
  workOrder: (plant) => {
    const products = industryOf(plant).products
    const unitOf = (name) => (products.find((p) => p[0] === name) ?? products[0])?.[4].toLowerCase() ?? 'unit'
    const many = { bag: 'bags', bottle: 'bottles', tray: 'trays', carton: 'cartons', tonne: 't' }
    return {
      title: 'New work order', save: 'Create', done: 'Work order created', size: '2xl',
      alert: products.length ? null : { theme: 'amber', title: 'This plant has no product yet', text: 'Add what it makes under Plant settings, Units.' },
      sections: [{ fields: [sel('Product', products[0]?.[0] ?? '', products.map((p) => p[0]), { ...need, wide: true }), f('Quantity', 'number', '', { ...need, description: `In ${many[unitOf()] ?? unitOf()}, the unit the plant plans in` }), ...lineField(plant), f('Planned start', 'date', '2026-11-23', need), f('Planned end', 'date', '2026-11-24', need), f('Ordered for', 'text', '', { placeholder: 'A customer, or stock' }), f('Notes', 'textarea', '')] }],
      check: (v) => (v['Planned end'] < v['Planned start'] ? { theme: 'red', title: 'The planned end is before the start', text: 'Change one of the two dates.' } : null),
      insert: (v) => {
        const unit = unitOf(v.Product)
        const row = { name: nextName('workOrders', 'WO-', 4), item: v.Product, code: '', ...here(plant), made: 0, planned: Number(v.Quantity), unit: many[unit] ?? unit, done: 0, start: v['Planned start'], due: v['Planned end'], state: 'Not Started', warehouse: '', ...(v['Product line'] && { product_line: v['Product line'] }), customer: v['Ordered for'], notes: v.Notes, own: user.value.name }
        return { name: 'WorkOrder', params: { plant, order: put('workOrders', row) } }
      },
    }
  },
  // What was made between two moments goes on hold, whatever run it was in.
  hold: (plant) => {
    const runs = sampleLists.production.filter((x) => x.plant === plant).slice(0, 4)
    const checkers = people(plant, 'Quality Inspector')
    return {
      title: 'Hold product', save: 'Hold', done: 'The product is on hold', size: '2xl',
      sections: [{ fields: [f('Reason', 'text', '', { ...need, wide: true, placeholder: 'Seals leak on F4' }), sel('Run', runs[0]?.name ?? '', runs.map((x) => x.name)), f('Quantity', 'text', '', { ...need, placeholder: `40 ${runs[0]?.unit ?? ''}` }), f('Made from', 'datetime-local', '2026-11-22T06:00', need), f('Made until', 'datetime-local', '2026-11-22T08:14', need), sel('Inspector', checkers[0] ?? '', checkers)] }],
      insert: (v) => ({ name: 'Hold', params: { plant, hold: put('holds', { name: nextName('holds', 'QH-', 4), reason: v.Reason, source: 'By hand', ...here(plant), held: v.Quantity, at: '2026-11-22T08:46:00', state: 'On hold', outcome: 'No sample taken yet', closed: '' }) } }),
    }
  },
  downtime: (plant) => {
    const at = plant ?? plants[0].id
    const machines = machinesOf(at)
    return {
      title: 'Log downtime', done: 'Downtime logged',
      sections: [{ fields: [...where(plant), f('Machine', 'combobox', machines[0]?.value ?? null, { ...need, options: machines }), sel('Reason', reasonsOf(at)[0], reasonsOf(at), need), f('Stopped at', 'datetime-local', '2026-11-22T08:20', need), f('Started again at', 'datetime-local', '', { description: 'Leave empty if it is still stopped' }), f('Note', 'textarea', '')] }],
      insert: (v) => {
        const [from, to] = [full(v['Stopped at']), full(v['Started again at'])]
        const type = industryOf(at).reasons.find((x) => x[0] === v.Reason)?.[1] ?? 'Unplanned'
        return { name: 'Stop', params: { plant: at, stop: put('downtime', { name: nextName('downtime', 'STOP-', 4), at: from, ended: to, lost: Math.max(1, Math.round((Date.parse(to || '2026-11-22T08:46:00') - Date.parse(from)) / 60000)), ...here(at), where: v.Machine, reason: v.Reason, type, by: user.value.name, state: to ? 'Over' : 'Stopped' }) } }
      },
    }
  },
  job: (plant) => {
    const at = plant ?? plants[0].id
    const machines = plant ? machinesOf(at) : plants.flatMap((p) => machinesOf(p.id).map((m) => ({ ...m, value: `${p.id}/${m.value}`, description: p.name })))
    const who = plant ? people(at, 'Maintenance Technician') : [...new Set(plants.flatMap((p) => people(p.id, 'Maintenance Technician')))]
    return {
      title: 'New maintenance job', save: 'Create', done: 'Job created', size: '2xl',
      sections: [{ fields: [f('Job', 'text', '', { ...need, wide: true, placeholder: 'Backwash the carbon filter' }), f('Device', 'combobox', null, { ...need, placeholder: 'Select a device', options: machines }), sel('Kind', 'Planned', ['Breakdown', 'Condition', 'Preventive']), sel('Assigned to', who[0] ?? '', who), f('Start', 'date', '2026-11-23'), f('Due', 'date', '2026-11-24', need), f('Notes', 'textarea', '')] }],
      insert: (v) => {
        const [p, machine] = plant ? [plant, v.Device] : v.Device.split('/')
        return { name: 'Job', params: { plant: p, job: put('maintenance', { name: nextName('maintenance', 'MNT-', 4), title: v.Job, machine, ...here(p), kind: v.Kind, assigned: v['Assigned to'], start: v.Start, due: v.Due, state: 'Open', notes: v.Notes }) } }
      },
    }
  },
  // A device stands for one ERPNext asset. A row is one to change, or one that the
  // edge tool reads and nobody has linked yet. How it is read is set up in that tool.
  device: (plant, row) => {
    const d = devicesOfPlant(plant)[row?.name]
    const erp = hasERPNext.value
    const own = assetsOfPlant(plant)[d?.asset]
    const assets = freeAssets(plant, d?.asset)
    const edge = freeEdgeDevices(plant, d?.edge_device)
    const box = sourceOf(plant)
    return {
      title: d ? `Edit ${row.title}` : 'Add device', save: d ? 'Save' : 'Add', done: d ? 'Device saved' : 'Device added', size: '2xl',
      alert: assets.length || !erp ? null : { theme: 'amber', title: 'Every asset at this plant has a device', text: 'Add the new asset in ERPNext first.' },
      sections: [
        { fields: [
          ...(erp ? [f('Asset', 'combobox', d?.asset ?? assets.find((a) => a.asset_name === row?.title)?.name ?? null, { ...need, wide: true, placeholder: 'Select an asset', options: assets.map((a) => ({ value: a.name, label: a.asset_name, description: `${a.name}, ${a.location}` })), description: 'From ERPNext. Its name, item, location and status are read from there.' })] : [f('Name', 'text', own?.asset_name ?? d?.device_name ?? row?.title ?? '', { ...need, placeholder: 'Air compressor' }), sel('Category', own?.asset_category ?? 'Machine', ['Machine', 'Conveyor', 'Tank', 'Meter', 'Instrument', 'Power']), f('Location', 'text', own?.location ?? '', { placeholder: 'Compressor room' }), f('Maker and model', 'text', own?.maker ?? ''), f('Serial number', 'text', own?.serial ?? '')]),
          f('Code', 'text', d?.device_code ?? row?.name ?? '', { ...need, placeholder: 'P-101', disabled: !!d, description: 'As on its plate.' }),
          sel('Part of', d?.part_of ?? 'Nothing', ['Nothing', ...Object.keys(devicesOfPlant(plant)).filter((c) => c !== d?.device_code)], { description: 'For a part inside another device.' }),
          f('Icon', 'icon', d?.symbol ?? row?.symbol ?? null, { ...need, wide: true }),
          ...serves(plant, d?.lines),
          f('Edge device', 'combobox', d?.edge_device ?? row?.edge ?? none, { wide: true, options: [{ value: none, label: none }, ...edge.map((e) => ({ value: e.name, label: e.name, description: e.title }))], description: `Which device of ${box} its readings come from. It is set up there.` }),
        ] },
      ],
      insert: (v) => {
        // Without ERPNext the machine's own details are fields of the Device.
        const asset = erp ? v.Asset : (own?.name ?? `${plant}/${v.Code}`)
        if (!erp) assetsOfPlant(plant)[asset] = { name: asset, item_code: '', status: 'Submitted', ...own, asset_name: v.Name, asset_category: v.Category, location: v.Location, maker: v['Maker and model'], serial: v['Serial number'] }
        const values = { ...(v['Product lines'] && { lines: v['Product lines'].length ? [...v['Product lines']] : null }), asset, symbol: v.Icon, symbol_version: symbols[v.Icon].version, part_of: v['Part of'] === 'Nothing' ? '' : v['Part of'], edge_device: !v['Edge device'] || v['Edge device'] === none ? '' : v['Edge device'] }
        if (d) return void saveDevice(plant, d.device_code, values)
        return { name: 'Device', params: { plant, device: addDevice(plant, { ...values, device_code: v.Code }) } }
      },
    }
  },
  // A tag belongs to a device. `row` is the tag, or just the device a new one is for.
  tag: (plant, row) => {
    const t = tagsOfPlant(plant)[row?.name]
    const readable = Object.keys(devicesOfPlant(plant)).filter((c) => devicesOfPlant(plant)[c].edge_device)
    const used = new Set(Object.entries(tagsOfPlant(plant)).map(([key, x]) => x.edge_tag ?? key))
    const from = row?.name ? row.edge : null
    const offered = (row?.device ? [row.device] : readable).flatMap((c) => edgeTagsOf(plant, c)).filter((k) => k === from || !used.has(k))
    return {
      title: t ? `Edit ${t.label}` : 'Add tag', save: t ? 'Save' : 'Add', done: t ? 'Tag saved' : 'Tag added', size: '2xl', note: 'Limits are set under Alarm definitions',
      sections: [
        { fields: [
          f('Device', 'combobox', row?.device ?? null, { ...need, placeholder: 'Select a device', options: readable.map((c) => ({ value: c, label: c, description: deviceRowOf(plant, c)?.title })) }),
          f('Edge tag', 'combobox', from, { ...need, placeholder: 'Select a tag', options: offered, description: `What ${sourceOf(plant)} calls it.` }),
          f('Key', 'text', row?.name ?? (row?.device ? `${row.device}.` : ''), { ...need, placeholder: 'P-101.HOURS', disabled: !!t }), f('Name', 'text', t?.label ?? '', { ...need, placeholder: 'Running hours' }),
          f('Unit', 'text', t?.unit ?? '', { placeholder: 'h', description: 'Empty for a signal that is on or off.' }), sel('Decimals', String(t?.decimals ?? 0), ['0', '1', '2', '3']),
        ] },
      ],
      insert: (v) => {
        const key = v.Key.trim()
        saveTag(plant, key, { device: v.Device, edge_tag: v['Edge tag'] === key ? null : v['Edge tag'], label: v.Name, unit: v.Unit, decimals: Number(v.Decimals) })
        return t ? undefined : { name: 'Tag', params: { plant, tag: key } }
      },
    }
  },
  materials: (plant, rows = []) => ({
    title: 'Request materials', save: 'Request', done: 'Material Request sent to ERPNext', size: '2xl', note: 'Makes a Material Request in ERPNext',
    sections: [{ fields: [f('Needed by', 'date', '2026-11-24', need), sel('For warehouse', inERPNext[plant].source, warehouses(plant), need)] }, { label: 'Items', table: { remove: true, columns: [{ key: 'title', label: 'Item', width: 1.6 }, { key: 'left', label: 'Time left', width: '6rem' }, { key: 'ask', label: 'Quantity', width: '10rem', type: 'input' }], rows: rows.map((r) => ({ name: r.name, title: r.title, left: r.left, ask: r.store?.match(/^\d+ \w+ of/) ? r.store.replace(/^\d+/, '4') : r.have })) } }],
    insert: (v) => void requestItems(plant, v.Items.map((r) => r.name)),
  }),
  refill: (plant, row) => ({
    title: `Log a refill of ${row?.title ?? 'an item'}`, save: 'Log refill', done: hasERPNext.value ? 'Refill logged. ERPNext has the stock entry' : 'Refill logged',
    sections: [{ fields: [f('Amount', 'number', 25, { ...need, description: `In ${row?.have.replace(/^[\d,.]+\s*/, '') || 'units'}` }), f('Batch', 'text', '', { placeholder: 'As on the pack', description: `In store: ${row?.store || 'none'}` }), f('Note', 'textarea', '')] }],
    insert: (v) => void logRefill(plant, row.name, { amount: Number(v.Amount), batch: v.Batch }),
  }),
  symbol: () => ({
    title: 'New symbol', done: 'Symbol added', size: '2xl',
    sections: [{ fields: [f('Name', 'text', '', need), sel('Pack', 'General', ['Water and beverage', 'Edible oil', 'Poultry farm', 'Rice milling']), f('SVG', 'textarea', '', { ...need, description: 'Scripts and links are removed when it is saved.' })] }],
    insert: (v) => ({ name: 'Symbol', params: { symbol: addSymbol({ name: v.Name, pack: v.Pack, svg: v.SVG }) } }),
  }),
}
