// The forms that open from a settings panel. `row` is the row that was picked,
// or nothing for a new one.
const f = (label, type, value, extra = {}) => ({ label, type, value, ...extra })
const sel = (label, value, others, extra) => f(label, 'select', value, { options: [...new Set([value, ...others].filter(Boolean))], ...extra })
const positions = ['Quality engineer', 'Filling operator', 'Plant engineer', 'Shift supervisor']

export const forms = {
  check: (row) => {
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
      alert: locked && { theme: 'amber', title: 'This check can only be made stricter', text: 'It is tied to interlock IL-01. Its limit comes from the hold template, Lead trip.' },
      sections: [
        { fields: [f('Name', 'text', row?.name ?? '', { required: true, disabled: locked }), sel('Kind', kind, ['Check', 'Record', 'Round'], { disabled: locked })] },
        { label: 'What is written down', add: !locked && 'Add an entry', table: {
          columns: [{ key: 'name', label: 'Entry', type: 'title', width: 1.6 }, { key: 'as', label: 'Entered as', width: 1.2 }, { key: 'unit', label: 'Unit', width: '4rem', blank: '' }, ...(kind === 'Check' ? [{ key: 'low', label: 'Lowest', type: 'input', width: '5.5rem' }, { key: 'high', label: 'Highest', type: 'input', width: '5.5rem' }] : [])],
          rows: entries.map(([name, as, unit, low, high]) => ({ name, as, unit, low, high })),
        } },
        { label: 'When and who', fields: kind === 'Check'
          ? [f('Samples', 'number', locked ? 2 : row?.name === 'Egg quality' ? 10 : 10), sel('Taken from', locked ? 'SP-1 and T4' : row?.name === 'Egg quality' ? 'Each house' : 'Each running filler', ['Each batch', 'The line']), sel('How often', locked ? 'After every trip' : row?.name === 'Egg quality' ? 'Once a day' : 'Every 2 h', ['Every hour', 'Every 4 h', 'Every shift', 'Once a day']), sel(locked ? 'Time between samples' : 'If the line is stopped', locked ? '10 min' : 'Skip it', locked ? ['15 min', '30 min'] : ['Wait for it']), sel('Position', row?.who ?? positions[0], positions)]
          : [sel('How often', row?.often ?? 'When it happens', ['Every round', 'Every shift', 'From a plan']), sel('Position', row?.who ?? positions[0], positions)] },
        { label: kind === 'Check' ? 'If it fails' : 'After it is saved', fields: kind === 'Check'
          ? [sel('Hold product', locked ? 'The line stays stopped' : row?.name === 'Egg quality' ? 'The eggs of that house' : 'Everything since the last pass', ['This batch', 'Nothing']), sel('Raise an alarm', locked ? 'P1' : 'P3', ['P1', 'P2', 'P3', 'None']), sel('Call', locked ? 'Shift supervisor' : 'Filling operator', positions)]
          : [sel('Tell somebody', row?.name === 'Dead birds' ? 'Above 10 birds a day' : 'No', ['No', 'Every time']), sel('Who', 'Quality engineer', positions)] },
      ],
    }
  },
  position: (row) => ({
    title: row?.name ?? 'New position',
    size: '3xl',
    sections: [
      { fields: [f('Title', 'text', row?.name ?? '', { required: true }), sel('Frappe role', row?.role ?? 'Machine Operator', ['Machine Operator', 'Quality Inspector', 'Maintenance Technician', 'Floor Supervisor', 'Storekeeper'], { description: 'Decides the rights. The title does not.' }), f('Looks after', 'text', row?.after ?? '', { wide: true })] },
      { label: 'Checks and records', add: 'Add a check or record', table: {
        columns: [{ key: 'name', label: 'Name', type: 'title', width: 1.4 }, { key: 'kind', label: 'Kind', type: 'badge', theme: { Check: 'blue', Record: 'gray' }, width: '5rem' }, { key: 'often', label: 'How often', width: 1.4 }, { key: 'on', label: 'On', type: 'switch', width: '3rem', align: 'right' }],
        rows: (/House|Bird|egg/i.test(row?.after ?? '')
          ? [['Egg quality', 'Check', '10 eggs a house, every day'], ['Drinking water', 'Check', '1 a house, every day'], ['Feed batch', 'Check', '1 a batch, before use'], ['House swab', 'Check', '4 swabs before a flock'], ['Vaccination', 'Record', 'From the flock plan'], ['Dead bird examination', 'Record', 'When it happens']]
          : [['Lead at SP-1', 'Check', '1 sample every 2 h'], ['Lead after a trip', 'Check', '2 samples, 10 min apart'], ['Fill volume', 'Check', '10 a filler, every 2 h'], ['Seal and leak', 'Check', '10 a filler, every 4 h'], ['Coliform plate', 'Check', '2 sachets a day'], ['Customer complaint', 'Record', 'When it happens']]
        ).map(([name, kind, often]) => ({ name, kind, often, on: true })),
      } },
      { label: 'Works on', fields: [sel('Kiosk', row?.where ?? 'Filling hall T-02', ['Filling hall T-02', 'Quality lab T-06', 'Maintenance T-05']), sel('Jobs that reach them', /engineer/i.test(row?.name ?? '') ? 'Calibrations and samples' : 'None', ['All maintenance jobs', 'None'])] },
    ],
  }),
  alarm: (row) => ({
    title: row?.name ?? 'New alarm definition',
    size: '3xl',
    note: 'Saving makes a new version and sends it to the edge box.',
    alert: row?.answer === 'Trips the line' && { theme: 'amber', title: 'This limit is an interlock in the PLC', text: 'Changing it here changes the alarm, never the trip.' },
    sections: [
      { label: 'When it is raised', fields: [f('Name', 'text', row?.name ?? '', { required: true, wide: true }), f('Tag', 'text', row?.tag ?? '', { required: true }), sel('When the reading is', /Under/.test(row?.limit ?? '') ? 'Under the limit' : 'Above the limit', ['Above the limit', 'Under the limit']), f('Limit', 'text', (row?.limit ?? '').replace(/^(Above|Under) /, ''), { required: true }), f('Clears after moving back by', 'text', row ? '0.3' : ''), f('For at least, seconds', 'number', 10), f('Clear for at least, seconds', 'number', 30)] },
      { label: 'Priority', choices: { value: row?.priority ?? 'P3', options: [{ value: 'P1', label: 'P1', description: 'Act now. Safety, product or a stopped line.' }, { value: 'P2', label: 'P2', description: 'Act within 15 min, or the line may stop.' }, { value: 'P3', label: 'P3', description: 'Act this shift.' }] } },
      { label: 'What the operator reads', fields: [f('Likely cause', 'textarea', 'The resin is used up, or raw water changed after the borehole restarted.'), f('What to do', 'textarea', 'Take a sample at SP-1 and call the quality engineer.')] },
      { label: 'Who is told', fields: [sel('First', 'Shift supervisor', positions), sel('If nobody answers', 'Plant head, after 20 min', ['Shift supervisor, after 10 min', 'Nobody']), sel('May be shelved', 'For up to 8 h, with a reason', ['Never', 'For up to 2 h, with a reason'])] },
    ],
  }),
  holdTemplate: (row) => ({
    title: row?.name ?? 'New hold template',
    size: '4xl',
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
  kiosk: (row) => ({
    title: row?.name ?? 'New kiosk',
    size: '3xl',
    sections: [
      { fields: [f('Name', 'text', row?.name ?? '', { required: true }), sel('Started from', row?.from ?? 'Line', ['Line', 'Quality', 'Maintenance', 'Houses', 'Blank']), sel('Runs on', row?.runs ?? 'OpsKiosk', ['OpsKiosk', 'Cloud site'], { description: 'OpsKiosk runs at the plant and works without the internet.' }), f('Machines on screen', 'text', 'F1 to F5')] },
      { label: 'Who can sign in', add: 'Add a user', table: {
        columns: [{ key: 'user', label: 'User', type: 'user', width: 1.2 }, { key: 'position', label: 'Position', width: 1.4 }, { key: 'pin', label: 'PIN', type: 'badge', theme: { Set: 'green', 'Not yet': 'amber' }, width: '6rem' }],
        rows: [['Kemi E.', 'Filling operator', 'Set'], ['Sani I.', 'Filling operator', 'Set'], ['Yusuf B.', 'Filling operator', 'Not yet'], ['Grace O.', 'Quality engineer', 'Set'], ['Musa A.', 'Shift supervisor', 'Set']].map(([user, position, pin]) => ({ name: user, user, position, pin })),
      } },
      { label: 'What people can do here', table: {
        columns: [{ key: 'name', label: 'Action', type: 'title', width: 1.2 }, { key: 'role', label: 'Also needs the role', width: 1.4 }, { key: 'on', label: 'On', type: 'switch', width: '3rem', align: 'right' }],
        rows: [['Give stop reasons', 'Machine Operator', true], ['Log rejects', 'Machine Operator', true], ['Record samples', 'Quality Inspector', true], ['Start and end runs', 'Floor Supervisor', false], ['Close the kiosk', 'Floor Supervisor', true]].map(([name, role, on]) => ({ name, role, on })),
      } },
    ],
  }),
  unit: (row) => ({
    title: row ? row.name : 'Add unit',
    alert: row?.used && { theme: 'amber', title: `${row.name} is used by ${row.used}`, text: 'A new size starts with the next run. Finished runs keep the size they were made with.' },
    sections: [{ fields: [f('Name', 'text', row?.name ?? '', { required: true, placeholder: 'Pack' }), sel('Type', row?.kind ?? 'Pack', ['Counted', 'Pack', 'Volume', 'Weight']), f('Equals', 'text', row?.equals ?? '', { required: true, placeholder: '12 bottles' }), sel('Decimals', String(row?.decimals ?? 0), ['0', '1', '2', '3'])] }],
  }),
  shift: (row) => ({ title: row ? `${row.name} shift` : 'Add shift', sections: [{ fields: [f('Name', 'text', row?.name ?? '', { required: true }), f('Starts', 'time', row?.starts ?? '06:00'), f('Ends', 'time', row?.ends ?? '14:00'), sel('Supervisor this week', row?.user ?? 'Musa A.', ['Musa A.', 'Bola N.', 'Ibrahim K.'])] }] }),
  reason: () => ({ title: 'Add reason', sections: [{ fields: [f('Reason', 'text', '', { required: true, placeholder: 'Waiting for film' }), sel('Type', 'Unplanned', ['Planned', 'Unplanned']), sel('ERPNext stop reason', 'Other', ['Machine malfunction', 'Electricity down', 'Other'])] }] }),
  person: () => ({ title: 'Add person', sections: [{ fields: [sel('User', 'Ade O.', ['Halima S.', 'Femi A.']), sel('Position', 'Filling operator', positions), sel('Kiosk', 'Filling hall T-02', ['Filling hall T-03', 'Quality lab T-06', 'None'])] }] }),
  invite: () => ({ title: 'Invite user', sections: [{ fields: [f('Email', 'email', '', { required: true, wide: true }), sel('Role', 'Machine Operator', ['Operations Manager', 'Operations Executive', 'Factory Manager', 'Floor Supervisor', 'Quality Inspector', 'Maintenance Technician', 'Storekeeper']), sel('Plant', 'Koyo 1', ['Every plant', 'Oil mill', 'Plant B', 'Rice mill', 'Poultry farm', 'Plant D'])] }] }),
  webhook: () => ({ title: 'Add webhook', sections: [{ fields: [sel('Record', 'Machine Stop', ['Shift Summary', 'Interlock Trip', 'Alarm', 'Production Run']), sel('When', 'Closed', ['Opened', 'Changed']), f('Address', 'text', '', { required: true, wide: true, placeholder: 'https://' })] }] }),
  key: () => ({ title: 'Replace key', sections: [{ fields: [f('API key', 'text', '', { required: true, wide: true }), f('API secret', 'password', '', { required: true, wide: true, description: 'From the User record on the other site. It is not shown again.' })] }] }),
}
