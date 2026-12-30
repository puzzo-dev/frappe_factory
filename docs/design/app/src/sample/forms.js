import { inERPNext, lines, sampleLists } from './lists'
import { stopReasons } from './recordPages'
import { plantById, plants } from './plants'

const f = (label, type, value, more = {}) => ({ label, type, value, ...more })
const sel = (label, value, others = [], more) => f(label, 'select', value, { options: [...new Set([value, ...others].filter(Boolean))], ...more })
const need = { required: true }
const where = (plant) => (plant ? [] : [sel('Plant', plants[0].name, plants.map((p) => p.name), need)])
const machines = { 'koyo-1': ['All fillers', ...Array.from({ length: 10 }, (_, i) => `F${i + 1}`)] }
// A plant's own warehouses come first; ERPNext still allows another.
const warehouses = (plant) => Object.values(inERPNext[plant]).slice(2)

export const listForms = {
  // A run starts from an open Work Order of this plant, on one of its workstations.
  run: (plant, order) => {
    const at = inERPNext[plant]
    const open = sampleLists.workOrders.filter((o) => o.plant === plant && ['Not Started', 'In Process'].includes(o.state))
    const name = (o) => `${o.name}, ${o.item}`
    const first = order ?? open.find((o) => o.state === 'Not Started') ?? open[0]
    return {
      title: `Start a run at ${plantById[plant].name}`, save: 'Start run', done: 'The run has started', size: '2xl',
      sections: [
        { fields: [sel('Work order', first ? name(first) : '', open.map(name), { ...need, wide: true }), sel('Workstation', lines[plant][0], lines[plant], need), sel('Shift', 'Morning', ['Afternoon', 'Night'], need), sel('Supervisor', 'Musa A.', ['Bola N.', 'Ibrahim K.'], need), f('Planned output', 'number', first?.planned ?? '', { description: first ? `In ${first.unit}` : '' })] },
        { label: 'Warehouses', fields: [sel('Takes materials from', at.source, warehouses(plant)), sel('In progress', at.wip, warehouses(plant)), sel('Posts finished goods to', at.finished, warehouses(plant)), sel('Posts rejects to', at.scrap, warehouses(plant))] },
      ],
    }
  },
  workOrder: (plant) => {
    const at = inERPNext[plant]
    const mine = sampleLists.workOrders.filter((o) => o.plant === plant)
    return {
      title: `New work order at ${plantById[plant].name}`, save: 'Create', done: 'Work order created in ERPNext', size: '2xl',
      sections: [
        { fields: [sel('Item to make', mine[0].item, mine.map((o) => o.item), { ...need, wide: true }), f('Quantity', 'number', mine[0].planned, { ...need, description: `In ${mine[0].unit}` }), sel('BOM', `BOM-${mine[0].code}-001`, [], need), f('Planned start', 'datetime-local', '2026-11-24T06:00', need), f('Planned end', 'datetime-local', '2026-11-24T22:00')] },
        { label: 'Plant', fields: [f('Company', 'text', at.company, { disabled: true }), f('Plant floor', 'text', at.floor, { disabled: true }), sel('Source warehouse', at.source, warehouses(plant)), sel('Work in progress warehouse', at.wip, warehouses(plant)), sel('Finished goods warehouse', at.finished, warehouses(plant), need), sel('Scrap warehouse', at.scrap, warehouses(plant))] },
      ],
    }
  },
  hold: () => ({ title: 'Hold product', save: 'Hold', done: 'The product is on hold', size: '2xl', sections: [{ fields: [f('Reason', 'text', '', { ...need, wide: true, placeholder: 'Seals leak on F4' }), sel('Hold template', 'Seal failure', ['Lead trip, sachet water', 'Turbidity trip']), sel('Run', 'RUN-0412', ['RUN-0411', 'RUN-0410']), f('Made from', 'datetime-local', '2026-11-22T06:00', need), f('Made until', 'datetime-local', '2026-11-22T08:14', need), sel('Inspector', 'Grace O.', ['Musa A.'])] }] }),
  downtime: (plant) => ({ title: 'Log downtime', done: 'Downtime logged', sections: [{ fields: [...where(plant), sel('Machine', (machines[plant] ?? lines[plant] ?? ['Line'])[0], machines[plant] ?? lines[plant], need), sel('Reason', stopReasons[0], stopReasons, need), f('Stopped at', 'datetime-local', '2026-11-22T08:20', need), f('Started again at', 'datetime-local', '', { description: 'Leave empty if it is still stopped' }), f('Note', 'textarea', '')] }] }),
  job: (plant) => ({ title: 'New maintenance job', save: 'Create', done: 'Job created', size: '2xl', sections: [{ fields: [f('Job', 'text', '', { ...need, wide: true, placeholder: 'Backwash the carbon filter' }), ...where(plant), f('Machine', 'text', '', need), sel('Kind', 'Planned', ['Breakdown', 'Condition', 'Preventive']), sel('Assigned to', 'Ibrahim K.', ['Chidi O.', 'Femi A.']), f('Start', 'date', '2026-11-23'), f('Due', 'date', '2026-11-24', need), f('Notes', 'textarea', '')] }] }),
  device: () => ({ title: 'Add device', save: 'Test and add', done: 'The device answered and was added', size: '2xl', sections: [{ fields: [f('Name', 'text', '', { ...need, placeholder: 'Filler PLC F11' }), f('What it runs', 'text', ''), sel('Protocol', 'Modbus TCP', ['Modbus RTU', 'MQTT', 'OPC UA'], need), f('Address', 'text', '', { ...need, placeholder: '192.168.10.41:502' }), f('Unit ID', 'number', 1), sel('Read every', '1 s', ['500 ms', '5 s', '10 s'])] }] }),
  tag: () => ({ title: 'Add tag', done: 'Tag added', size: '2xl', sections: [{ fields: [f('Code', 'text', '', { ...need, placeholder: 'PT-204' }), f('Name', 'text', '', need), sel('Device', 'RO skid PLC', ['Filler PLC F1', 'Analyser hub']), f('Register', 'text', '', { ...need, placeholder: '40012' }), sel('Quantity', 'Pressure', ['Flow', 'Level', 'Temperature', 'Concentration']), sel('Unit the device sends', 'bar', ['kPa', 'psi'])] }] }),
  materials: (plant, rows = []) => ({ title: 'Request materials', save: 'Request', done: 'Material Request sent to ERPNext', size: '2xl', note: 'Makes a Material Request in ERPNext', sections: [{ fields: [f('Needed by', 'date', '2026-11-24', need), sel('For warehouse', inERPNext[plant].source, warehouses(plant), need)] }, { label: 'Items', table: { columns: [{ key: 'title', label: 'Item', width: 1.6 }, { key: 'left', label: 'Time left', width: '6rem' }, { key: 'ask', label: 'Quantity', width: '10rem', type: 'input' }], rows: rows.map((r) => ({ name: r.name, title: r.title, left: r.left, ask: r.store?.replace(/^\d+/, '4') || '4' })) } }] }),
  refill: (plant, row) => ({ title: `Log a refill of ${row?.title ?? 'an item'}`, save: 'Log refill', done: 'Refill logged. ERPNext has the stock entry', sections: [{ fields: [f('Amount', 'number', 25, { ...need, description: 'In litres, as on the drum' }), sel('From batch', 'ANTI-2611, 2 drums in store', ['ANTI-2609, 0 in store'], need), f('Note', 'textarea', '')] }] }),
  layout: () => ({ title: 'New layout', done: 'Layout created', save: 'Create', sections: [{ fields: [f('Title', 'text', '', { ...need, placeholder: 'Treatment and filling' }), sel('Area', 'Process', ['Utilities']), sel('Start from', 'The process flow', ['An empty layout', 'The plant’s template'])] }] }),
  symbol: () => ({ title: 'New symbol', done: 'Symbol added', size: '2xl', sections: [{ fields: [f('Name', 'text', '', need), sel('Pack', 'General', ['Connections', 'Water and beverage', 'Edible oil', 'Poultry farm', 'Rice milling']), f('SVG', 'textarea', '', { ...need, description: 'Scripts and links are removed when it is saved.' })] }] }),
}
