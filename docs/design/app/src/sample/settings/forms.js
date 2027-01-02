// The forms that open from a settings panel. `row` is the row that was picked,
// or nothing for a new one. `read` turns what was filled in back into a row; a
// form with no `read` has `fixes`: the state of the Connector panel it clears.
import { saveLimit } from '@/data/devices'
import { sourceOf, tagsOfPlant, toolOf } from '@/data/hmi'
import { kiosksOf } from '@/data/kiosks'
import { hasERPNext } from '@/stores/session'
import { sampleLists } from '../lists'
import { industryOf, workOf } from './industries'

const f = (label, type, value, extra = {}) => ({ label, type, value, ...extra })
const sel = (label, value, others, extra) => f(label, 'select', value, { options: [...new Set([value, ...others].filter(Boolean))], ...extra })
const read = (row, values) => ({ ...row, ...values })
const limitOf = ([e], kind) => (kind !== 'Check' ? e?.name : e?.low && e.high ? `${e.low} to ${e.high} ${e.unit}`.trim() : e?.high ? `Under ${e.high} ${e.unit}`.trim() : e?.low ? `At least ${e.low} ${e.unit}`.trim() : e?.name) ?? ''
// The plants a person is given decide the level, see stores/session.js.
const opensOn = (role, plants) => (!/Manager|Executive|Supervisor/.test(role) ? 'Kiosk' : /^All|,/.test(plants) ? 'Management' : 'Plant')
// What this plant has to pick from.
const jobsOf = (plant) => sampleLists.positions.filter((p) => p.plant === plant)
const positionsOf = (plant) => jobsOf(plant).map((p) => p.title)
const kioskNames = (plant) => ['None', ...kiosksOf(plant).map((k) => k.title)]
const tagKeys = (plant) => Object.entries(tagsOfPlant(plant)).filter(([, t]) => t.unit).map(([value, t]) => ({ value, label: value, description: t.label }))

export const forms = {
  check: (row, plant) => {
    const positions = positionsOf(plant)
    const kind = row?.kind ?? 'Check'
    const locked = row?.name === 'Lead after a trip'
    const entries = {
      'Fill volume': [['Volume', 'Number', 'ml', '490', '510'], ['Leaks when squeezed', 'Pass or fail', '', '', ''], ['Photo', 'Photo', '', '', '']],
      'Lead after a trip': [['Lead', 'Number', 'µg/L', '', '3']],
      'Egg quality': [['Weight', 'Number', 'g', '53', '73'], ['Shell strength', 'Number', 'kgf', '3', ''], ['Haugh unit', 'Number', '', '72', ''], ['Yolk color', 'Number', '', '10', '14']],
      'Dead birds': [['House', 'Choice', '', '', ''], ['Birds', 'Count', '', '', ''], ['Cause', 'Choice', '', '', ''], ['Photo', 'Photo', '', '', '']],
    }[row?.name] ?? [['Result', kind === 'Check' ? 'Number' : 'Note', '', '', '']]
    return {
      title: row?.name ?? 'New check or record',
      size: '3xl',
      read: (v) => read(row, { name: v.Name, kind: v.Kind, limit: row?.limit ?? limitOf(v['What is written down'], v.Kind), often: v['How often'], who: v.Position, fails: row?.fails ?? (v.Kind === 'Check' ? v['Hold product'] : '') }),
      alert: locked && { theme: 'amber', title: 'This check can only be made stricter', text: 'It is tied to interlock IL-01. Its limit comes from the hold template, Lead trip.' },
      sections: [
        { fields: [f('Name', 'text', row?.name ?? '', { required: true, disabled: locked }), sel('Kind', kind, ['Check', 'Record', 'Round'], { disabled: locked })] },
        { label: 'What is written down', add: !locked && 'Add an entry', table: {
          columns: [{ key: 'name', label: 'Entry', type: 'title', width: 1.6 }, { key: 'as', label: 'Entered as', width: 1.2 }, { key: 'unit', label: 'Unit', width: '4rem', blank: '' }, ...(kind === 'Check' ? [{ key: 'low', label: 'Lowest', type: 'input', width: '5.5rem' }, { key: 'high', label: 'Highest', type: 'input', width: '5.5rem' }] : [])],
          rows: entries.map(([name, as, unit, low, high]) => ({ name, as, unit, low, high })),
        } },
        { label: 'When and who', fields: kind === 'Check'
          ? [f('Samples', 'number', locked ? 2 : row?.name === 'Egg quality' ? 10 : 10), sel('Taken from', locked ? 'SP-1 and T4' : row?.name === 'Egg quality' ? 'Each house' : row && !/filler/.test(row.often) ? 'The line' : 'Each running machine', ['Each batch', 'The line']), sel('How often', locked ? 'After every trip' : row?.often ?? 'Every 2 h', ['Every 2 h', 'Every hour', 'Every 4 h', 'Every shift', 'Once a day']), sel(locked ? 'Time between samples' : 'If the line is stopped', locked ? '10 min' : 'Skip it', locked ? ['15 min', '30 min'] : ['Wait for it']), sel('Position', row?.who ?? positions[0], positions)]
          : [sel('How often', row?.often ?? 'When it happens', ['Every round', 'Every shift', 'From a plan']), sel('Position', row?.who ?? positions[0], positions)] },
        { label: kind === 'Check' ? 'If it fails' : 'After it is saved', fields: kind === 'Check'
          ? [sel('Hold product', locked ? 'The line stays stopped' : row?.name === 'Egg quality' ? 'The eggs of that house' : 'Everything since the last pass', ['This batch', 'Nothing']), sel('Raise an alarm', locked ? 'P1' : 'P3', ['P1', 'P2', 'P3', 'None']), sel('Call', positions.find((p) => /supervisor/i.test(p)), positions)]
          : [sel('Tell somebody', row?.name === 'Dead birds' ? 'Above 10 birds a day' : 'No', ['No', 'Every time']), sel('Who', 'Quality engineer', positions)] },
      ],
    }
  },
  position: (row, plant) => ({
    title: row?.name ?? 'New position',
    size: '3xl',
    read: (v) => {
      const on = v['Checks and records'].filter((r) => r.on), n = (kind) => on.filter((r) => r.kind === kind).length
      const count = (c, one) => c && `${c} ${c === 1 ? one : `${one}s`}`
      return read(row, { name: v.Title, role: v['Frappe role'], after: v['Looks after'], where: v.Kiosk === 'None' ? '' : v.Kiosk, does: [count(n('Check'), 'check'), count(n('Record'), 'record')].filter(Boolean).join(', ') })
    },
    sections: [
      { fields: [f('Title', 'text', row?.name ?? '', { required: true }), sel('Frappe role', row?.role ?? 'Machine Operator', ['Machine Operator', 'Quality Inspector', 'Maintenance Technician', 'Floor Supervisor'], { description: 'Decides the rights. The title does not.' }), f('Looks after', 'text', row?.after ?? '', { wide: true })] },
      { label: 'Checks and records', add: 'Add a check or record', table: {
        columns: [{ key: 'name', label: 'Name', type: 'title', width: 1.4 }, { key: 'kind', label: 'Kind', type: 'badge', theme: { Check: 'blue', Record: 'gray' }, width: '5rem' }, { key: 'often', label: 'How often', width: 1.4 }, { key: 'on', label: 'On', type: 'switch', width: '3rem', align: 'right' }],
        // Every check and record of the plant; the ones this position does are on.
        rows: industryOf(plant).checks.map(([name, kind, , often]) => ({ name, kind, often, on: !!row && [...workOf(plant, row.name).checks, ...workOf(plant, row.name).records].some((c) => c.name === name) })),
      } },
      { label: 'Works on', fields: [sel('Kiosk', row?.where || 'None', kioskNames(plant)), sel('Jobs that reach them', /engineer/i.test(row?.name ?? '') ? 'Calibrations and samples' : 'None', ['All maintenance jobs', 'None'])] },
    ],
  }),
  alarm: (row, plant) => ({
    title: row?.name ?? 'New alarm definition',
    size: '3xl',
    note: toolOf(plant) === 'ThingsBoard' ? 'Saving makes a new version and sends the limit to the device in ThingsBoard, whose alarm rule reads it there.' : `Saving makes a new version and sends it to ${sourceOf(plant)}.`,
    // The limit goes to every tag of the definition, so drawings, trends and tags follow it.
    insert: (v) => (row ? row.side && row.keys : [v.Tag])?.forEach((key) => saveLimit(plant, key, row?.side ?? (v['When the reading is'].startsWith('Under') ? 'lo' : 'hi'), parseFloat(v.Limit))),
    read: (v) => read(row, { name: v.Name, tag: v.Tag, keys: row?.keys ?? [v.Tag], side: row?.side ?? (v['When the reading is'].startsWith('Under') ? 'lo' : 'hi'), limit: `${v['When the reading is'].startsWith('Under') ? 'Under' : 'Above'} ${v.Limit}`, priority: v.Priority, answer: row?.answer ?? { P1: 'Now', P2: '15 min', P3: 'This shift' }[v.Priority] }),
    alert: row?.priority === 'P1' && row.side && { theme: 'amber', title: 'This limit is an interlock in the PLC', text: 'Changing it here changes the alarm, never the trip.' },
    sections: [
      { label: 'When it is raised', fields: [f('Name', 'text', row?.name ?? '', { required: true, wide: true }), row ? f('Tag', 'text', row.tag, { disabled: true }) : f('Tag', 'combobox', null, { required: true, placeholder: 'Select a tag', options: tagKeys(plant) }), sel('When the reading is', /Under/.test(row?.limit ?? '') ? 'Under the limit' : 'Above the limit', ['Above the limit', 'Under the limit']), f('Limit', 'text', (row?.limit ?? '').replace(/^(Above|Under) /, ''), { required: true }), f('Clears after moving back by', 'text', row ? String(+(parseFloat(row.limit.replace(/^\D+/, '')) * 0.04).toPrecision(1)) : ''), f('For at least, seconds', 'number', 10), f('Clear for at least, seconds', 'number', 30)] },
      { label: 'Priority', choices: { value: row?.priority ?? 'P3', options: [{ value: 'P1', label: 'P1', description: 'Act now. Safety, product or a stopped line.' }, { value: 'P2', label: 'P2', description: 'Act within 15 min, or the line may stop.' }, { value: 'P3', label: 'P3', description: 'Act this shift.' }] } },
      { label: 'What the operator reads', fields: [f('Likely cause', 'textarea', /lead/i.test(row?.name ?? '') ? 'The resin is used up, or raw water changed after the borehole restarted.' : ''), f('What to do', 'textarea', /lead/i.test(row?.name ?? '') ? 'Take a sample at SP-1 and call the quality engineer.' : '')] },
      { label: 'Who is told', fields: [sel('First', positionsOf(plant).find((p) => /supervisor/i.test(p)), positionsOf(plant)), sel('If nobody answers', 'Plant head, after 20 min', ['Shift supervisor, after 10 min', 'Nobody']), sel('May be shelved', 'For up to 8 h, with a reason', ['Never', 'For up to 2 h, with a reason'])] },
    ],
  }),
  holdTemplate: (row) => ({
    title: row?.name ?? 'New hold template',
    size: '4xl',
    read: (v) => read(row, { name: v.Name, opens: v['Opens on'], template: row?.template ?? 'Every template', used: row?.used ?? '' }),
    sections: [
      { fields: [f('Name', 'text', row?.name ?? '', { required: true }), sel('Opens on', row?.opens ?? 'By hand', ['Interlock IL-01', 'Alarm rule', 'By hand']), sel('Holds everything since', 'The last check that passed', ['The start of the run', 'The start of the shift']), sel('Starts a new lot where', 'The reading passes its alert limit', ['The filler changes', 'Never']), sel('Counts lots in', 'Bags and loose sachets', ['Sachets']), f('Holds whole tanks', 'text', 'T4, T5')] },
      { label: 'Tests', add: 'Add a test', table: {
        columns: [{ key: 'name', label: 'Test', type: 'title', width: 1.6 }, { key: 'method', label: 'Method', width: 1.2 }, { key: 'samples', label: 'Samples', width: 1.5 }, { key: 'pass', label: 'Passes if', width: 1 }, { key: 'when', label: 'When', width: 1.2 }],
        rows: [['Lead in finished sachets', 'Portable ASV meter', '3 a lot, different fillers', 'Under 5 µg/L', 'Every lot'], ['Lead in finished sachets', 'ICP-MS, outside lab', '1 a hold', 'Under 5 µg/L', 'Within 48 h'], ['Lead at SP-1', 'Portable ASV meter', '2, 10 min apart', 'Under 3 µg/L', 'Before QA release']].map(([name, method, samples, pass, when], i) => ({ id: i, name, method, samples, pass, when })),
      } },
      { label: 'Decisions for a lot', table: {
        columns: [{ key: 'name', label: 'Decision', type: 'title', width: 1 }, { key: 'text', label: 'Allowed', width: 2.4 }, { key: 'on', label: 'Offer it', type: 'switch', width: '4rem', align: 'right' }],
        rows: [['Release', 'Only when every sample of the lot passes', true], ['Release with deviation', 'A plant head who is not the inspector must approve', true], ['Rework', 'Tanks only, back through IX-501', true], ['Scrap', 'Already picked when a sample fails', true]].map(([name, text, on]) => ({ name, text, on })),
      } },
    ],
  }),
  // Only without ERPNext, where the plant keeps its own list of what it makes.
  product: (row, plant) => ({
    title: row ? `Edit ${row.name}` : 'Add product',
    read: (v) => read(row, { name: v.Name, by: v['Counted by'], unit: v['Machine unit'], pack: v.Pack, plan: v['Planned in'] }),
    insert: (v) => {
      const list = industryOf(plant).products
      const now = [v.Name, v['Counted by'], v['Machine unit'], v.Pack, v['Planned in']]
      const at = list.findIndex((p) => p[0] === row?.name)
      at >= 0 ? list.splice(at, 1, now) : list.push(now)
    },
    sections: [{ fields: [f('Name', 'text', row?.name ?? '', { required: true, wide: true, placeholder: 'Parboiled long grain, 10 kg' }), f('Counted by', 'text', row?.by ?? '', { placeholder: 'Bagger B-1, 1 pulse a bag' }), f('Machine unit', 'text', row?.unit ?? '', { required: true, placeholder: 'Bag' }), f('Pack', 'text', row?.pack ?? ''), f('Planned in', 'text', row?.plan ?? '', { required: true, placeholder: 'Bag' })] }],
  }),
  unit: (row) => ({
    title: row ? row.name : 'Add unit',
    read: (v) => read(row, { name: v.Name, kind: v.Type, equals: v.Equals, decimals: Number(v.Decimals), used: row?.used ?? '' }),
    alert: row?.used && { theme: 'amber', title: `${row.name} is used by ${row.used}`, text: 'A new size starts with the next run. Finished runs keep the size they were made with.' },
    sections: [{ fields: [f('Name', 'text', row?.name ?? '', { required: true, placeholder: 'Pack' }), sel('Type', row?.kind ?? 'Pack', ['Counted', 'Pack', 'Volume', 'Weight']), f('Equals', 'text', row?.equals ?? '', { required: true, placeholder: '12 bottles' }), sel('Decimals', String(row?.decimals ?? 0), ['0', '1', '2', '3'])] }],
  }),
  // Only without HRMS: the app's own Factory Shift Type.
  shift: (row) => ({ title: row ? `Edit ${row.name}` : 'Add shift type', read: (v) => read(row, { name: v.Name, start_time: v['Start time'], end_time: v['End time'] }), sections: [{ fields: [f('Name', 'text', row?.name ?? '', { required: true }), f('Start time', 'time', row?.start_time ?? '06:00', { required: true }), f('End time', 'time', row?.end_time ?? '14:00', { required: true, description: 'Earlier than the start is the next day.' })] }] }),
  rejectReason: (row) => ({ title: row ? `Edit ${row.name}` : 'Add reason', read: (v) => read(row, { name: v.Reason }), sections: [{ fields: [f('Reason', 'text', row?.name ?? '', { required: true, wide: true, placeholder: 'Seal leak' })] }] }),
  reason: (row) => ({ title: row?.name ?? 'Add reason', read: (v) => read(row, { name: v.Reason, kind: v.Type, erp: v['ERPNext stop reason'], by: row?.by ?? 'Kiosk' }), sections: [{ fields: [f('Reason', 'text', row?.name ?? '', { required: true, placeholder: 'Waiting for film' }), sel('Type', row?.kind ?? 'Unplanned', ['Planned', 'Unplanned']), ...(hasERPNext.value ? [sel('ERPNext stop reason', row?.erp ?? 'Other', ['Machine malfunction', 'Electricity down', 'Other'])] : [])] }] }),
  person: (row, plant) => ({ title: row?.name ?? 'Add person', read: (v) => read(row, { name: v.User, user: v.User, position: v.Position, role: jobsOf(plant).find((p) => p.title === v.Position)?.role ?? row?.role, kiosks: v.Kiosk === 'None' ? '' : v.Kiosk }), sections: [{ fields: [sel('User', row?.name ?? 'Ade O.', row ? [] : ['Halima S.', 'Femi A.'], { disabled: !!row }), sel('Position', row?.position ?? positionsOf(plant)[0], positionsOf(plant)), sel('Kiosk', row?.kiosks || 'None', kioskNames(plant), { description: 'None for somebody who works on the plant’s pages.' })] }] }),
  invite: (row) => ({ title: row?.name ?? 'Invite user', save: row ? 'Save' : 'Invite', done: row ? 'Saved' : 'Invitation sent', read: (v) => read(row, { name: v.Email ?? v.User, user: v.Email ?? v.User, role: v.Role, position: row?.position ?? '', plants: v.Plant, opens: opensOn(v.Role, v.Plant) }), sections: [{ fields: [f(row ? 'User' : 'Email', row ? 'text' : 'email', row?.name ?? '', { required: true, wide: true, disabled: !!row }), sel('Role', row?.role ?? 'Machine Operator', ['Production Manager', 'Operations Manager', 'Operations Executive', 'Factory Manager', 'Floor Supervisor', 'Quality Inspector', 'Maintenance Technician']), sel('Plant', row?.plants ?? 'Koyo 1', ['Koyo 1', 'All 6', 'Oil mill', 'Plant B', 'Rice mill', 'Poultry farm', 'Plant D'])] }] }),
  webhook: (row) => ({ title: row ? `${row.name} webhook` : 'Add webhook', read: (v) => read(row, { name: v.Record, doc: v.Record, when: v.When, url: v.Address.replace('https://', ''), state: row?.state ?? '' }), sections: [{ fields: [sel('Record', row?.doc ?? 'Production Run', ['Machine Stop', 'Shift Summary', 'Interlock Trip', 'Alarm', 'Production Run']), sel('When', row?.when ?? 'Closed', ['Opened', 'Closed', 'Changed']), f('Address', 'text', row ? `https://${row.url}` : '', { required: true, wide: true, placeholder: 'https://' })] }] }),
  key: () => ({ title: 'Replace key', done: 'The new key works', fixes: 'live', sections: [{ fields: [f('API key', 'text', '', { required: true, wide: true }), f('API secret', 'password', '', { required: true, wide: true, description: 'From the User record on the other site. It is not shown again.' })] }] }),
  template: () => ({ title: 'New process template', read: (v) => ({ name: v.Name, fills: v['Start from'] === 'Blank' ? 'Nothing' : `The same as ${v['Start from']}`, units: 0, alarms: 0, kiosks: 0, ...counts[v['Start from']] }), sections: [{ fields: [f('Name', 'text', '', { required: true, placeholder: 'Bakery' }), sel('Start from', 'Blank', Object.keys(counts), { description: 'Copies its units, alarms, positions, checks and kiosks.' })] }] }),
  quantity: () => ({ title: 'Add quantity', read: (v) => ({ name: v.Quantity, unit: v['Shown in'], decimals: v.Decimals, tags: 0, converted: '', options: { unit: [v['Shown in']], decimals: ['0', '1', '2', '3'] } }), sections: [{ fields: [f('Quantity', 'text', '', { required: true, placeholder: 'Dissolved oxygen' }), f('Shown in', 'text', '', { required: true, placeholder: 'mg/L' }), sel('Decimals', '1', ['0', '1', '2', '3'])] }] }),
  order: () => ({ title: 'Pick another work order', save: 'Send again', done: 'Sent. ERPNext accepted it', fixes: 'live', sections: [{ fields: [sel('Work order', 'WO-0412, Pure water, 50 cl sachet', ['WO-0413, Pure water, 50 cl sachet'], { wide: true, description: 'Stop K1-DT-004417 is posted to this order instead.' })] }] }),
  bucket: () => ({ title: 'Back up to a storage bucket', save: 'Test and save', done: 'The bucket answered. The first backup runs tonight', fixes: 'backup', sections: [{ fields: [f('Bucket', 'text', 's3://koyo-backups/koyo-1', { required: true, wide: true }), f('Access key', 'text', '', { required: true }), f('Secret key', 'password', '', { required: true })] }] }),
}
const counts = { Blank: {}, 'Sachet and bottled water': { units: 6, alarms: 21, kiosks: 3 }, 'Rice milling': { units: 5, alarms: 17, kiosks: 3 }, 'Edible oil': { units: 6, alarms: 19, kiosks: 3 }, 'Poultry farm': { units: 7, alarms: 16, kiosks: 2 } }
