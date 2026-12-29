"""What each button, chip, menu and picker does. A button is matched by its label and the screen it is on."""
import re
T = lambda m, k=None: ['toast', m] + ([k] if k else [])
PLANTS = ['Koyo 1', 'Plant B', 'Plant D', 'Oil mill', 'Rice mill', 'Poultry farm']
PEOPLE = ['Ngozi E.', 'Musa A.', 'Bola N.', 'Ibrahim K.', 'Grace O.', 'Kemi E.', 'Sani I.']
REASONS = ['Power dip', 'Generator changeover', 'Jaw jam', 'Film change or splice', 'Seal temperature low', 'Waiting for treated water', 'Waiting for film', 'No operator']
KTAGS = ['PLC-1 · P-401.FLT', 'PLC-1 · P-401.RUN', 'PLC-1 · P-401.HZ', 'PLC-1 · XV-402.ZS', 'PLC-1 · LT-401.LVL', 'PLC-1 · AT-401.LEAD', 'PLC-2 · UV-301.INT', 'MQTT · F1.STATE']

def fl(l, v='', o=None, req=False, area=False, ph='', ty=None):
    d = {'l': l}
    if v: d['v'] = v
    if o: d['o'] = o
    if req: d['req'] = 1
    if area: d['area'] = 1
    if ph: d['ph'] = ph
    if ty: d['ty'] = ty
    return d
# name: title, message, fields, ok label, actions ($0, $1 … are the field values)
DLG = {
 'export': dict(t='Export this list', m='Uses the search and filters you have set.', f=[fl('Format', 'Excel', ['Excel', 'CSV', 'PDF']), fl('Rows', 'As filtered', ['As filtered', 'Everything'])], ok='Export', a=[T('Export started. The $0 file lands in your downloads.')]),
 'shelve': dict(t='Shelve this alarm', m='It keeps recording but does not show or notify until the time runs out.', f=[fl('For', '1 h', ['15 min', '1 h', '4 h', '8 h']), fl('Reason', ph='Why it can wait', req=True)], ok='Shelve', a=[T('Shelved for $0. It is under Shelved until then.')]),
 'note': dict(t='Add a note', f=[fl('Note', area=True, req=True, ph='What did you see or do?')], ok='Add note', a=[T('Note saved to the activity.')]),
 'assign': dict(t='Assign', f=[fl('To', 'Musa A.', PEOPLE)], ok='Assign', a=[T('Assigned to $0, who gets a notification.')]),
 'refill': dict(t='Log a refill', m='Adds to what is on hand and resets the runway.', f=[fl('Amount', '25', req=True), fl('Unit', 'L', ['L', 'kg', 'rolls', 'cartridges']), fl('From batch', ph='Optional')], ok='Log refill', a=[T('Logged: $0 $1 added by $u')]),
 'request': dict(t='Request materials', m='Creates a Material Request in ERPNext for Koyo 1 · Stores.', f=[fl('Item', 'Antiscalant', ['Antiscalant', 'Remineralization A · CaCl₂', 'Remineralization B · NaHCO₃', 'Sachet film 320 mm', 'Diesel']), fl('Quantity', '4', req=True), fl('Needed by', 'Tomorrow', ['Today', 'Tomorrow', 'This week'])], ok='Request', a=[T('Material Request MR-0202 created: $1 × $0.')]),
 'downtime': dict(t='Log downtime', m='For a stop the PLC did not see.', f=[fl('Where', 'F1', ['All fillers'] + [f'F{i}' for i in range(1, 11)]), fl('Started', '08:30', req=True), fl('Minutes', '5', req=True), fl('Reason', 'Power dip', REASONS)], ok='Log it', a=[['add', 'L1', ['$1', '$2 min', '$0', '$3', 'Unplanned', 'By hand', '']], T('Stop logged: $0, $2 min, $3.')]),
 'hold': dict(t='Hold product by hand', m='For a complaint or a failed routine check. A Quality Inspector then decides each lot.', f=[fl('Why', req=True, ph='Customer complaint, failed check…'), fl('Quantity', '20 bags', req=True), fl('Where it is', 'Store bay 3')], ok='Hold product', a=[['add', 'L1', ['QH-0033 · $0', '$1', 'Open', 'Waiting for QA', '']], T('QH-0033 opened. $1 cannot be dispatched until QA decides.')]),
 'job': dict(t='New maintenance job', f=[fl('What needs doing', req=True, ph='EX-3 · check the gearbox oil'), fl('Plant', 'Koyo 1', PLANTS), fl('Kind', 'Planned', ['Planned', 'Preventive', 'Breakdown', 'Condition']), fl('Assign to', 'Ibrahim K.', ['Ibrahim K.', 'Femi A.', 'Amaka F.', 'Chidi O.', 'Sule M.'])], ok='Create job', a=[['add', 'L1', ['$0', '$1', '$2', '$3', 'Open']], T('MNT-0092 created and sent to $3.')]),
 'schedule': dict(t='Schedule this report', f=[fl('Send', 'Every shift end', ['Every shift end', 'Daily · 18:00', 'Weekly · Monday 07:00', 'Monthly · 1st']), fl('By', 'Email', ['Email', 'WhatsApp']), fl('To', 'Factory Managers', ['Factory Managers', 'Floor Supervisors', 'Only me'])], ok='Schedule', a=[T('Scheduled: $0 by $1 to $2.')]),
 'report': dict(t='New report', m='Starts from a built-in report; you can change the columns after.', f=[fl('Name', req=True, ph='Monday downtime review'), fl('Based on', 'Downtime by reason', ['Shift production summary', 'OEE by plant and machine', 'Downtime by reason', 'Alarms and trips'])], ok='Create report', a=[['add', 'L1', ['', '$0', 'Based on $1', 'Not scheduled', '']], T('$0 created.')]),
 'device': dict(t='Add a device', m='OpsEdge K1 reads it. The box checks it answers before it is saved.', f=[fl('Name', req=True, ph='PLC-3'), fl('Protocol', 'Modbus TCP', ['Modbus TCP', 'Modbus RTU', 'OPC UA', 'MQTT']), fl('Address', '192.168.10.23:502', req=True)], ok='Add device', a=[T('$0 added. OpsEdge K1 is testing $2 now.')]),
 'tag': dict(t='Add a tag', f=[fl('Tag', req=True, ph='PT-201.OUT'), fl('Address', 'HR 40151', req=True), fl('Type', 'F32', ['F32', 'U16', 'U32', 'bool']), fl('Measures', 'Pressure', ['Pressure', 'Flow', 'Level', 'Temperature', 'Weight', 'Speed', 'Power', 'Count', 'On or off']), fl('Unit the device sends', 'kPa', ['bar', 'kPa', 'mbar', 'psi', 'm³/h', 'L/min', '%', '°C', '°F', 'kg', 't', 'Hz', 'rpm', 'kW', 'pulses'])], ok='Add tag', a=[['add', 'TAGS', ['$0', '$1 · $2', '$4', '2 s · ±0.01', '—', 'Waiting', '', '']], T('$0 added. It is shown in the plant’s unit for $3.')]),
 'importtags': dict(t='Import tags', m='CSV with tag, address, type, unit, poll and deadband.', f=[fl('File', 'koyo1-tags.csv'), fl('If a tag exists', 'Update it', ['Update it', 'Skip it'])], ok='Import', a=[T('14 tags read: 11 new, 3 updated, 0 problems.')]),
 'importpid': dict(t='Import from P&ID', m='Reads assets and links from a drawing. You check them before anything changes.', f=[fl('File', 'koyo1-pid-rev3.dxf'), fl('Match assets by', 'Tag number', ['Tag number', 'Name'])], ok='Read drawing', a=[T('26 links found, 1 new: CF-201 → P-201. Opened as a proposal.')]),
 'reject': dict(t='Reject this proposal?', m='v4 stays live. Kemi E. sees your reason.', f=[fl('Reason', area=True, req=True)], ok='Reject', red=1, go='FlowRejected.dc.html'),
 'approve': dict(t='Approve as v5?', m='XV-402 also feeds F11 from now on. Generated layouts, stop tracing and hold tracing use v5.', ok='Approve', a=[['set', 'flow', ['Approved', 'green']], ['set', 'flowt', 'Kemi E. proposed v5 · Approved by you just now'], ['set', 'flowb', False], T('v5 is live.')]),
 'sample': dict(t='Add a sample', f=[fl('Lot', 'L1', ['L1', 'L2', 'L3']), fl('Taken from', 'F8 · 08:02', req=True), fl('Test', 'Lead, ASV meter', ['Lead, ASV meter', 'Lead, ICP-MS lab', 'Conductivity']), fl('Result', '2.2 µg/L', req=True)], ok='Add sample', a=[['add', 'SMP', ['S-5', '$1', '$2 · $0', '$3', 'Recorded']], T('S-5 recorded on $0: $3.')]),
 'item': dict(t='Add an item for the next shift', f=[fl('What', req=True, ph='Check the T5 recycle pump'), fl('Who', 'Bola N.', PEOPLE), fl('By', 'Today 16:00', ['Before restart', 'Today 16:00', 'End of shift'])], ok='Add item', a=[['add', 'HO', ['$0', '$1', '$2']], T('Added. $1 gets a ToDo when you submit.')]),
 'submit': dict(t='Submit the handover?', m='Bola N. gets it now. You can no longer edit it; the four items become ToDos.', ok='Submit', go='HandoverSubmitted.dc.html'),
 'invite': dict(t='Invite a user', f=[fl('Email', req=True, ph='name@koyo.ng', ty='email'), fl('Role', 'Machine Operator', ['Operations Manager', 'Operations Executive', 'Factory Manager', 'Floor Supervisor', 'Storekeeper', 'Quality Inspector', 'Maintenance Technician', 'Machine Operator']), fl('Plants', 'Koyo 1', ['All plants'] + PLANTS)], ok='Send invite', a=[T('Invite sent to $0 as $1.')]),
 'webhook': dict(t='Add a webhook', f=[fl('Document', 'Interlock Trip', ['Shift Summary', 'Machine Stop', 'Interlock Trip', 'Alarm', 'Quality Hold']), fl('When', 'when opened', ['when opened', 'when closed']), fl('URL', 'https://', req=True)], ok='Add webhook', a=[['add', 'HOOK', ['$0', '$1', '$2', 'Not sent yet', '']], T('Webhook added for $0. A test event was sent.')]),
 'kiosk': dict(t='New kiosk', f=[fl('Name', req=True, ph='Packing T-07'), fl('Plant', 'Koyo 1', PLANTS), fl('Start from', 'Line', ['Line', 'Maintenance and engineers', 'Quality', 'Poultry houses', 'Blank'])], ok='Create kiosk', a=[['add', 'KIO', ['$0 · $1 · $2', '0 users']], T('$0 created. Assign users, then open it on the tablet.')]),
 'adduser': dict(t='Assign a user to this kiosk', f=[fl('Frappe user', 'Ade O.', ['Ade O.', 'Funmi T.', 'Ibrahim K.', 'Bola N.'])], ok='Assign', a=[['add', 'KU', ['$0', 'Filling operator', '', 'No PIN yet', '']], T('$0 can use this kiosk and sets a PIN at the first sign-in.')]),
 'resetdev': dict(t='Reset this device?', m='T-02 stops opening the kiosk until a Floor Supervisor registers a tablet again.', ok='Reset device', red=1, a=[T('Device reset. Register a tablet again in Kiosks.')]),
 'template': dict(t='New process template', f=[fl('Name', req=True, ph='Fruit juice'), fl('Start from', 'Sachet and bottled water', ['Sachet and bottled water', 'Rice milling', 'Edible oil', 'Poultry farm', 'Start blank'])], ok='Create', a=[T('$0 created from $1.')]),
 'disable': dict(t='Unlink ERPNext?', m='Runs, stops and holds keep working in Frappe Factory. Nothing more posts to ERPNext until you link it again.', ok='Unlink', red=1, a=[['set', 'erp', ['Not linked', 'gray']], T('ERPNext unlinked.', 'info')]),
 'testmsg': dict(t='Send a test message', f=[fl('To', '+234 803 000 0000', req=True)], ok='Send', a=[T('Test message sent. Delivered in 2 s.')]),
 'restore': dict(t='Restore v40?', m='It becomes v42 and OpsEdge K1 applies it whole. v41 stays in the list.', ok='Restore', a=[T('v42 sent to OpsEdge K1 and applied.')]),
 'test': dict(t='Add a test', f=[fl('Test', 'Conductivity in finished sachets', req=True), fl('Method', 'Bench meter', ['Portable ASV meter', 'ICP-MS, outside lab', 'Bench meter']), fl('Samples', '2 per lot'), fl('Pass if', 'Under 220 µS/cm', req=True)], ok='Add test', a=[['add', 'QT', ['$0', '$1', '$2', '$3', 'Every lot', '']], T('Test added to QHT-003.')]),
 'push': dict(t='Push QHT-003 to 3 plants?', m="Koyo 1, Plant B and Plant D get this version as a proposal. Each plant's Factory Manager accepts it.", ok='Push', a=[T('Sent to 3 plants for approval.')]),
 'person': dict(t='Add a person to Koyo 1', f=[fl('Person', 'Ade O.', ['Ade O.', 'Halima S.', 'Chidi O.']), fl('Position', 'Filling operator', ['Filling operator', 'Quality engineer', 'Plant engineer', 'Shift supervisor', 'Storekeeper'])], n='The Frappe role comes with the position. Management can change it.', ok='Add', a=[['add', 'PPL', ['$0', '$1', 'From the position', '', '']], T('$0 added as $1.')]),
 'reason': dict(t='Add a downtime reason', f=[fl('Reason', req=True, ph='Label roll empty'), fl('Group', 'Mechanical', ['Power', 'Mechanical', 'Waiting', 'Quality']), fl('Counts as', 'Unplanned', ['Unplanned', 'Planned'])], ok='Add reason', a=[['add', 'RSN', ['$0', '$1', '$2', '']], T('$0 added. Kiosks show it at once.')]),
 'shift': dict(t='Add a shift', f=[fl('Name', req=True, ph='Weekend day'), fl('Starts', '08:00', req=True), fl('Ends', '16:00', req=True)], ok='Add shift', a=[['add', 'SHF', ['$0', '$1 – $2', 'Weekends', '']], T('$0 added, $1 to $2.')]),
 'workorder': dict(t='Resend with another work order', f=[fl('Work order', 'WO-0413 · Pure water · 50 cl sachet', ['WO-0413 · Pure water · 50 cl sachet', 'WO-0415 · Pure water · 50 cl sachet'])], ok='Resend', a=[T('Resent on $0 and accepted.')]),
 'importsvg': dict(t='Import an SVG symbol', m='Scripts, event handlers and outside links are removed on upload.', f=[fl('File', 'labeller.svg'), fl('Name', 'Labeller', req=True), fl('Pack', 'Your company', ['Your company'])], ok='Import', a=[T('$1 imported. Set its ports and states next.')]),
 'symbol': dict(t='New symbol', f=[fl('Name', req=True, ph='Palletiser'), fl('Start from', 'Generic machine', ['Generic machine', 'Conveyor', 'Vertical tank'])], ok='Create', a=[T('$0 created in Your company.')]),
 'view': dict(t='Save this view', f=[fl('Name', req=True, ph='Lead and polishing'), fl('Who sees it', 'Everyone at Koyo 1', ['Everyone at Koyo 1', 'Only me'])], ok='Save view', a=[T('$0 saved. It is under Saved views.')]),
 'newdef': dict(t='New alarm definition', f=[fl('Name', req=True, ph='T1 level low'), fl('Tag', 'LT-101 · PLC-1', ['LT-101 · PLC-1', 'LT-201 · PLC-1', 'PT-201 · PLC-1', 'AT-302.COND · PLC-1']), fl('Raise when', 'Goes below', ['Goes above', 'Goes below', 'Leaves a band', 'Is off for']), fl('Limit, in the unit shown', '20 %', req=True), fl('Priority', 'P3', ['P1', 'P2', 'P3'])], ok='Create', a=[['add', 'L1', ['$0', '$4', '$2 $3', '30 s · 1', 'Supervisor', '', 'On']], T('$0 created and on.')]),
 'importdef': dict(t='Import alarm definitions', f=[fl('From', 'Sachet water template', ['Sachet water template', 'CSV file', 'Plant B'])], ok='Import', a=[T('18 definitions read, 2 new. They start switched off.')]),
 'pair': dict(t='Pair this box again?', m='Use this when the box moves to another plant or was replaced. Koyo 1’s records stay on it.', f=[fl('Pairing code', req=True, ph='K1-7QF-2M9')], ok='Pair', a=[T('Paired with Koyo 1. 0 records waiting.')]),
 'unpair': dict(t='Unpair this box?', m='Koyo 1’s screens and kiosks stop, because they run on this box. Its records stay on the disk until a new code is entered.', ok='Unpair', red=1, go='EdgeUnpaired.dc.html'),
 'newkey': dict(t='Replace the ERPNext key', m='Make the new key on the ERPNext user for Koyo 1. Other plants keep theirs.', f=[fl('API key', req=True), fl('API secret', req=True, ty='password')], ok='Save and test', a=[['set', 'nt1', False], T('ERPNext accepted the new key. Koyo 1 is posting again.')]),
 's3': dict(t='Set up a backup of this box', m='To Amazon S3 or storage that works the same way. The bucket is checked when you save.', f=[fl('Storage address', 'https://s3.eu-west-1.amazonaws.com', req=True), fl('Bucket', ph='koyo-1-backup', req=True), fl('Access key ID', req=True), fl('Access key secret', req=True, ty='password'), fl('How often', 'Daily', ['Daily', 'Weekly', 'Monthly']), fl('Email if a copy fails', 'ngozi.e@koyo1.ng', req=True, ty='email')], ok='Save', go='ConnBackup.dc.html'),
 's3edit': dict(t='Edit the backup', m='The bucket is checked when you save.', f=[fl('Storage address', 'https://s3.eu-west-1.amazonaws.com', req=True), fl('Bucket', 'koyo-1-backup', req=True), fl('Access key ID', req=True), fl('Access key secret', req=True, ty='password'), fl('How often', 'Daily', ['Daily', 'Weekly', 'Monthly']), fl('Email if a copy fails', 'ngozi.e@koyo1.ng', req=True, ty='email')], ok='Save', a=[T('Saved. The box can reach the bucket $1.')]),
 'network': dict(t='Edit network', f=[fl('eth0', 'DHCP', ['DHCP', 'Fixed address']), fl('eth1', '10.0.1.2/24', req=True), fl('DNS', '1.1.1.1')], ok='Apply', a=[T('Network applied. The box answers on the same address.')]),
 'reboot': dict(t='Reboot the box?', m='Koyo 1’s screens, kiosks and readings stop for about 2 minutes. PLC interlocks are not affected.', ok='Reboot', red=1, a=[T('Rebooting. The box is back when this page answers.', 'info')]),
 'restartall': dict(t='Restart all services?', m='Screens and readings pause for a few seconds. Records waiting for ERPNext are kept.', ok='Restart', a=[T('All 9 services restarted and running.')]),
 'relnotes': dict(t='OpsEdge 0.4.3', m='Faster restart after a power cut. Sparkplug B birth messages are sent again after a broker change. Posts to ERPNext again sooner after a long outage.', x='Close'),
 'ntp': dict(t='Set the time server', f=[fl('Server', '192.168.10.1', req=True)], ok='Set', a=[T('Synced to $0. The 12 waiting records are going out.')]),
 'help': dict(t='Help and docs', r=[['User guide', 'Docs → Operating a plant'], ['Set up a plant', 'Docs → Plants and sites'], ['Ask your Factory Manager', 'Ngozi E. · ngozi.e@koyo1.ng']], m='The full guide opens in Desk under Frappe Factory → Docs.', x='Close'),
 'about': dict(t='About Frappe Factory', r=[['Version', '0.9.0 on Frappe 15'], ['ERPNext site', 'erp.ivarse.ng · ERPNext 15.42 and all plants'], ['Koyo 1', 'koyo1.factory.local'], ['Edge', 'OpsEdge 0.4.2'], ['Kiosk app', 'OpsKiosk 0.3.1']], x='Close'),
 'profile': dict(t='Profile', f=[fl('Name', 'Tunde B.', req=True), fl('Email', 'ngozi.e@koyo1.ng', ty='email'), fl('Phone for alarms', '+234 803 000 0001'), fl('Language', 'English', ['English', 'Hausa', 'Yoruba', 'Igbo', 'French'])], ok='Save', a=[T('Profile saved.')]),
 'supervisor': dict(t='Call a supervisor?', m='Musa A. gets a WhatsApp message and the kiosk siren light blinks until someone answers.', ok='Call', a=[T('Musa A. was called at 08:47.')]),
 'finish': dict(t='Finish MNT-0088', m='Counts and result go on the job and on F9.', f=[fl('Sachets tested', '40', req=True), fl('Result', 'Passed', ['Passed', 'Failed']), fl('Note', area=True)], ok='Finish job', a=[['set', 'j88', ['Done', 'green']], T('MNT-0088 finished: $0 sachets, $1. F9 is ready for the next start.')]),
 'more': dict(t='Edit pinned tags', x='Close'),
 'problems': dict(t='Problems in this draft', m='You can publish with problems; they show on the live layout as missing states.', x='Close'),
 'discard': dict(t='Discard changes?', m='The screen goes back to the last saved version.', ok='Discard', red=1, a=[T('Changes discarded.', 'info')]),
 'ship': dict(t='Edit webhook', f=[fl('URL', 'https://sap-bridge.ivarse.ng/hooks/shift', req=True), fl('When', 'when closed', ['when opened', 'when closed'])], ok='Save', a=[T('Webhook saved.')]),
 'edituser': dict(t='Edit user', f=[fl('Role', 'Machine Operator', ['Operations Manager', 'Operations Executive', 'Factory Manager', 'Floor Supervisor', 'Storekeeper', 'Quality Inspector', 'Maintenance Technician', 'Machine Operator']), fl('Plants', 'Koyo 1', ['All plants'] + PLANTS)], ok='Save', a=[T('User saved: $0, $1.')]),
 'edititem': dict(t='Edit item', f=[fl('Who', 'Bola N.', PEOPLE), fl('By', 'Today 16:00', ['Before restart', 'Today 16:00', 'End of shift'])], ok='Save', a=[T('Item saved for $0.')]),
 'split': dict(t='Split this stop', m='Gives each part its own reason.', f=[fl('Split at', '07:42', req=True), fl('Second reason', 'Waiting for treated water', REASONS)], ok='Split', a=[T('Stop split at $0.')]),
 'edittag': dict(t='Edit tag', f=[fl('Unit the device sends', 'bar', ['bar', 'kPa', 'mbar', 'psi']), fl('Show in', 'Plant unit, bar', ['Plant unit, bar', 'kPa', 'mbar', 'psi']), fl('Poll', '2 s', ['1 s', '2 s', '5 s', '10 s']), fl('Deadband', '0.05', req=True)], ok='Save', a=[T('Saved as config v42 and sent to OpsEdge K1.')]),
}
A = lambda *a: {'a': list(a)}
D = lambda n: A(['dlg', n])
M = lambda *i: {'mn': [list(x) for x in i]}
G = lambda h: {'go': h}
EXPORT = M(['Excel', [T('Excel file ready in your downloads.')]], ['CSV', [T('CSV file ready in your downloads.')]], ['PDF', [T('PDF ready in your downloads.')]])
CALL = D('supervisor')
def rx(p): return re.compile(p + '$')
# (label, screens, what it does), first match wins
BTN = [(rx(l), rx(b), v) for l, b, v in [
 ('Export|Export CSV', '.*', EXPORT),
 ('Filter', 'Alarms.*', M(['Not acknowledged only', [['set', '@F', 'unack']]], ['Interlocks only', [['set', '@F', 'interlock']]], ['Clear filters', [['clear', 'L1']]])),
 ('Open on plant screen', '.*', G('Main.dc.html')),
 ('Shelve', '.*', D('shelve')),
 ('More actions', 'Alarms.*', M(['Add a note', [['dlg', 'note']]], ['Assign', [['dlg', 'assign']]], ['Open trends', 'Trends.dc.html'], ['Open the definition', 'AlarmDefs.dc.html'])),
 ('Schedule', '.*', D('schedule')), ('New report', '.*', D('report')),
 ('Work order|Open in ERPNext', '.*', A(T('Opens the record in ERPNext, in a new tab.', 'info'))),
 ('End run', '.*', G('RunEndConfirm.dc.html')), ('Start run', 'Runs', G('RunStart.dc.html')),
 ('Retry posting', '.*', A(['set', 'runst', ['Ended · posted', 'green']], ['set', 'nt1', False], T('Posted: Manufacture Stock Entry SE-1188 for 1,743 bags.'))),
 ('Log downtime', '.*', D('downtime')), ('Hold product', '.*', D('hold')), ('New job', '.*', D('job')),
 ('Load more', '.*', A(T('All 19 records are loaded.'), ['set', 'lm', False])),
 ('Import tags', '.*', D('importtags')), ('Add device', '.*', D('device')), ('Add tag', '.*', D('tag')),
 ('Test connection', 'Devices.*', A(T('PLC-1 answered in 12 ms. 48 of 48 tags read.'))),
 ('Review 2', '.*', D('device')), ('Dismiss', '.*', A(['set', 'nt1', False], T('Suggestions dismissed. They stay on the edge page.', 'info'))),
 ('Restore v40', '.*', D('restore')),
 ('More', 'Devices.*', M(['Edit device', [['dlg', 'device']]], ['Config versions', 'DevicesConfigHistory.dc.html'], ['Open edge page', 'EdgeDevices.dc.html'], ['Disable device', [T('PLC-1 disabled. Its tags show as Bad until you turn it on.', 'info')], 'red'])),
 ('More', 'Hold.*|QualityHold', M(['Add a note', [['dlg', 'note']]], ['Open the template', 'QHTemplate.dc.html'], ['Print hold labels', [T('Labels for 2 pallets and 1 crate sent to the store printer.')]])),
 ('More', 'Trip.*', M(['Add a note', [['dlg', 'note']]], ['Open trends at the trip', 'Trends.dc.html'], ['Assign', [['dlg', 'assign']]])),
 ('More', 'Layout.*', M(['Duplicate', [T('Copy placed next to the original.')]], ['Bring to front', [T('Moved to the front of its layer.')]], ['Replace symbol', 'Symbols.dc.html'])),
 ('More', 'Symbols', M(['Rename', [['dlg', 'symbol']]], ['See where it is used', 'LayoutRice.dc.html'], ['Version history', [T('v1 is the only version of this symbol.', 'info')]])),
 ('Undo', 'Layout.*', A(['undo'])), ('Redo', 'Layout.*', A(['redo'])), ('Zoom out', 'Layout.*', A(['zoom', -0.25])), ('Zoom in', 'Layout.*', A(['zoom', 0.25])), ('Fit', 'Layout.*', A(['fit'])),
 ('Publish', 'Layout(?!Editor|Conflict|Preview|FromFlow|Published|PublishConfirm).*', A(['set', 'lyst', ['Live', 'green']], ['set', 'lyls', 'Published just now'], T('Published. The plant screen shows it from now.'))),
 ('Publish', 'Layout.*', G('LayoutPublishConfirm.dc.html')),
 ('Preview', 'Layout(?!Editor|Conflict|FromFlow|Published|PublishConfirm|Empty).*', A(T('Live values are on. The plant page shows the published version.', 'info'))),
 ('Preview', 'Layout.*', G('LayoutPreview.dc.html')),
 ('Show', 'Layout.*', D('problems')),
 ('Set up backup', 'ConnNoFactory', D('s3')), ('Edit', 'ConnBackup.*', D('s3edit')), ('Back up now', 'ConnBackup.*', A(T('Backup queued. It shows here once the copy is in the bucket.', 'info'))),
 ('Check again', 'Conn(NoFactory|Backup).*', A(T('Frappe Factory still isn\'t on erp.ivarse.ng.', 'info'))),
 ('New code', '.*', A(['set', 'pcode', 'K1-3HD-8WZ'], ['set', 'nt1', False], T('New code K1-3HD-8WZ. It works for 24 h.'))),
 ('Test now', 'Conn(TestFailed|ERPDown)', A(['set', 'nt1', False], T('ERPNext answered in 340 ms. The waiting records are going out.'))), ('Test now', '(Settings|SettingsSyncProblem|ConnUnsaved|ConnNoFactory|ConnBackup|ConnBackupFailed)', A(T('The box answered in 12 ms and ERPNext in 340 ms.'))), ('Test now', 'ConnKeyRefused', A(T('ERPNext answered but refused the key. Enter a new one.', 'info'))), ('Test now', 'SettingsPlantSite', A(T('The box answered in 12 ms and head office in 210 ms.'))), ('Replace key', '.*', D('newkey')), ('Check again', 'ConnNoFactory', A(T('Still not installed on erp.ivarse.ng. Posting works as before.', 'info'))), ('Test now', '.*', A(T('Round trip in 340 ms. Broker, box and site all answer.'))),
 ('Reset', '(Conn|Settings).*', A(T('New credentials made and sent to OpsEdge K1. It reconnected in 4 s.'))),
 ('Save', 'ConnUnsaved', A(['set', 'savebar', False], T('Saved. Tablets move to the new address on their next screen.'))), ('Discard', 'ConnUnsaved', G('Settings.dc.html')),
 ('Save', 'AlarmDefs', A(T('Saved as config v42 and sent to OpsEdge K1.'))), ('Save', 'QHTemplate', A(T('QHT-003 saved. Push it to the plants when you are ready.'))), ('Discard', '.*', D('discard')),
 ('New definition', '.*', D('newdef')), ('Import', 'AlarmDefs', D('importdef')), ('Import', '.*', A(T('Template file read: 1 new template.'))),
 ('Import from P&(amp;)?ID', '.*', D('importpid')), ('Reject', '.*', D('reject')), ('Approve as v5', '.*', D('approve')),
 ('Add sample', '.*', D('sample')), ('browse', '.*', A(['set', 'cert', 'icpms-result-0847.pdf · 214 KB'], T('Certificate attached.'))),
 ('Save result', '.*', G('TripAwaitingRelease.dc.html')),
 ('Add item', '.*', D('item')), ('Submit handover', '.*', D('submit')),
 ('Request materials|Request', '.*', D('request')), ('Log a refill', '.*', D('refill')),
 ('Test ERPNext link', '.*', A(T('ERPNext answered in 340 ms.'))), ('Restart all', '.*', D('restartall')), ('Try GSM backup', '.*', A(T('GSM is up. Sending 37 waiting records.'))),
 ('Set time server', '.*', D('ntp')), ('Pair again', '.*', D('pair')), ('Unpair', '.*', D('unpair')), ('Edit network', '.*', D('network')), ('Pair', 'EdgeUnpaired', G('EdgeStatus.dc.html')),
 ('Reload config', '.*', A(T('Config v41 loaded again. 6 devices, 132 tags.'))), ('Download logs', '.*', A(T('opsedge-k1-logs.zip is in your downloads.'))),
 ('Install 0.4.3', '.*', G('EdgeUpdating.dc.html')), ('Release notes', '.*', D('relnotes')), ('Restart agent', '.*', A(T('Agent restarted in 3 s.'))), ('Restart ERPNext link', '.*', A(T('ERPNext link restarted. 0 records waiting.'))), ('Reboot box', '.*', D('reboot')),
 ('Scan again', 'EdgeScanEmpty', G('EdgeScan.dc.html')), ('Scan again', '.*', A(T('Scanned 254 addresses: the same 5 devices answered.'))),
 ('Send to Frappe Factory', 'EdgeScanEmpty', A(T('Nothing to send: the scan found no new device.', 'info'))), ('Send to Frappe Factory', '.*', A(T('2 devices sent. Review them in Devices and tags.'))),
 ('Verify connection', 'CompanyERPNext', A(T('ERPNext 15.42 answered. The key has all 3 roles.'))), ('Verify connection', '.*', A(T('ThingsBoard answered in 180 ms.'))),
 ('Disable', '.*', D('disable')), ('Update', '.*', A(T('ERPNext settings saved.'))),
 ('Upload', '.*', A(T('Logo uploaded.'))), ('Remove', '.*', A(T('Logo removed. The app shows FF again.', 'info'))),
 ('New kiosk', '.*', D('kiosk')), ('Add user', '.*', D('adduser')), ('Reset device', '.*', D('resetdev')),
 ('New template', '.*', D('template')), ('Duplicate', '.*', A(T('Copied as Sachet and bottled water (copy).'))), ('Invite user', '.*', D('invite')), ('Add webhook', '.*', D('webhook')), ('Send test message', '.*', D('testmsg')),
 ('Add test', '.*', D('test')), ('Push to 3 plants', '.*', D('push')), ('Add person', '.*', D('person')), ('Add reason', '.*', D('reason')), ('Add shift', '.*', D('shift')),
 ('Open the record', '.*', G('RunDetail.dc.html')), ('Pick another work order and resend', '.*', D('workorder')),
 ('Import SVG', '.*', D('importsvg')), ('New symbol', '.*', D('symbol')), ('Duplicate to edit', '.*', A(T('Copy made in Your company. The built-in symbol stays as it is.'))), ('Download', '.*', A(T('husker.svg is in your downloads.'))),
 ('Save view', '.*', D('view')), ('Clear', 'Trends', A(['set', '@cb', False])),
 ('Try again', '.*', G('CoAlarms.dc.html')), ('Clear search', '.*', G('CoAlarms.dc.html')),
 ('Cancel', 'AddPlant.*', G('Plants.dc.html')), ('Cancel', 'PinnedTags', G('Main.dc.html')),
 ('Back', 'AddPlant', G('AddPlantDetails.dc.html')), ('Back', 'AddPlantEdge', G('AddPlant.dc.html')), ('Back', 'AddPlantLayout', G('AddPlantEdge.dc.html')), ('Continue', 'AddPlant', G('AddPlantEdge.dc.html')),
 ('Call supervisor', '.*', CALL), ('Add note', 'Kiosk.*', D('note')), ('Finish and test', '.*', D('finish')),
 ('Save reason', '.*', A(['set', 'kask', False], ['set', 'kdone', True], T('Saved: 07:40 · all fillers. Thank you, Kemi.'))), ('Skip for now', '.*', A(['set', 'kask', False], T('Skipped. It goes to the handover without a reason.', 'info'))),
 ('Add a photo', '.*', A(['set', 'photo', 'Photo added'], T('Photo added to the report.'))), ('Photo of the meter', '.*', A(['set', 'photo', 'Photo added'], T('Photo added to the sample.'))),
 ('Add a part', '.*', A(['set', 'part2', True], T('Pick the second part.', 'info'))),
 ('Saving.*', '.*', A(['set', 'nt1', False], T('Saved on try 3: 24 rejects on F2.'))),
 ('Next: choose your PIN', '.*', G('KioskPin.dc.html')),
 ('Acknowledge', '.*', A(T('Acknowledged by you at 08:47.'))),
]]
def action(board, label):
    for l, b, v in BTN:
        if l.match(label) and b.match(board): return v
# options for a picker, by its value or its label
SEL = [(rx(p), o) for p, o in [
 ('Daily', ['Daily', 'Weekly', 'Monthly']),
 ('.*Pick a reason|Power dip', REASONS), ('Choose a cause', ['Borehole sediment after a pump restart', 'Carbon filter exhausted', 'Dosing fault', 'Analyser drift', 'Not known yet']),
 ('Pick a tag', KTAGS), ('Choose|Scrap|Release|Reprocess via IX-501', ['Release', 'Release with deviation', 'Rework', 'Reprocess via IX-501', 'Scrap']),
 (r'\d+ (s)', ['1 s', '2 s', '5 s', '10 s']), (r'\d+ min', ['2 min', '5 min', '10 min', '15 min', '30 min', '1 h']), (r'\d+ (days|years)|Forever', ['7 days', '30 days', '90 days', '2 years', '5 years', '7 years', 'Forever']),
 ('Treated water', ['Raw water', 'Permeate', 'Treated water', 'Concentrate', 'Recovered water']), ('No', ['No', 'Yes, it returns upstream']),
 ('SP-1.*', ['SP-1 · after UV', 'SP-2 · T4 outlet', 'Filler F1 – F10']), ('Portable ASV meter', ['Portable ASV meter', 'ICP-MS, outside lab']), ('Musa A.|Bola N.|Ngozi E.', PEOPLE),
 ('Africa/Lagos.*', ['Africa/Lagos · UTC+01:00', 'Africa/Accra · UTC+00:00', 'Africa/Nairobi · UTC+03:00', 'Europe/London · UTC+00:00']),
 ('/dev/tty.*', ['/dev/ttyUSB0 · 9600 8N1', '/dev/ttyUSB0 · 19200 8E1', '/dev/ttyS1 · 9600 8N1']), ('eth1.*', ['eth1 · 10.0.1.0/24', 'eth1 · 10.0.2.0/24', 'eth0 · 192.168.10.0/24']),
 ('AT-401.LEAD.*', ['AT-401.LEAD · PLC-1', 'AT-301.PH · PLC-1', 'AT-302.COND · PLC-1', 'AT-303.TURB · PLC-1', 'LT-401.LVL · PLC-1']), ('Goes above', ['Goes above', 'Goes below', 'Leaves a band', 'Is off for']),
 ('Koyo Industries Ltd', ['Koyo Industries Ltd', 'Koyo Farms Ltd']), ('Finished Goods - KIL', ['Finished Goods - KIL', 'Stores - KIL', 'Work In Progress - KIL']), ('22 Nov.*', ['22 Nov 2026 · 1,234.50', '22/11/2026 · 1.234,50', '2026-11-22 · 1 234.50']),
 ('Metric', ['Metric', 'US customary']), (r'3 × 8 h', ['3 × 8 h', '2 × 12 h', '1 × 8 h']), ('Koyo 1', PLANTS), ('Line · filling.*', ['Line · filling and packing', 'Maintenance', 'Quality']),
 ('22:00 – 06:00', ['Off', '21:00 – 06:00', '22:00 – 06:00', '23:00 – 05:00']), ('XV-402 · diverter', ['XV-402 · diverter', 'P-401 · fill pump', 'T4 · verify']),
 ('Morning.*', ['Morning · 06:00 – 14:00', 'Afternoon · 14:00 – 22:00', 'Night · 22:00 – 06:00']), ('RUN-0412.*', ['RUN-0412 · from WO-0412', 'No run · log only']),
 ('Interlock IL-01.*', ['Interlock IL-01 Lead high-high', 'Interlock IL-02 Turbidity high', 'Interlock IL-03 UV intensity low', 'By hand only']), ('Last passing.*', ['Last passing check before the fault', '30 min before the fault', 'Start of the run']),
 ('The checkpoint.*', ['The checkpoint crosses its alert limit', 'The filler changes', 'Do not split']), ('Sachets, shown.*', ['Sachets, shown as bags of 20 + loose sachets', 'Bags of 20']),
 ('WO-0413.*', ['WO-0413 · Pure water · 50 cl sachet', 'WO-0415 · Pure water · 50 cl sachet']), ('Sachet water', ['Sachet water', 'Bottled water', 'Edible oil', 'Rice milling', 'Poultry farm']), ('Koyo 1 · Stores', ['Koyo 1 · Stores', 'Koyo 1 · Finished goods']), ('Abuja · Stores', ['Abuja · Stores', 'Abuja · Finished goods']),
 ('Bag · 20 sachets', ['Bag · 20 sachets', 'Sachet']), ('From the symbol library', ['From the symbol library', 'Outline', 'Filled']), ('Below', ['Below', 'Above', 'Left', 'Right']), ('Equipment', ['Equipment', 'Instruments', 'Background']),
 ('Main - KIL', ['Main - KIL', 'Koyo 1 - KIL', 'Rice mill - KIL']),
 (r'(P-401|EX-3|RO-1|AT-401|H3|W-2|ATS-1) · .*', None),
]]
def options(v):
    for p, o in SEL:
        if p.match(v): return ([v] if o is None or v not in o and not v.startswith(('Pick', 'Choose')) else []) + (o or [])
CHIP = {'Priority': (['All', 'P1', 'P2', 'P3'], {'P1': 'priority 1', 'P2': 'priority 2', 'P3': 'priority 3'}), 'Area': (['All', 'Pretreatment', 'Polishing', 'Verification', 'Utilities', 'Filling'], None),
 'Plant': (['All 6'] + PLANTS, None), 'Plants': (['All 6'] + PLANTS, None), 'Interlocked': (['Any', 'Yes'], {'Yes': 'il-0'}), 'Quality': (['Any', 'Good', 'Bad'], None), 'Service': (['All', 'agent', 'erpnext', 'alarms', 'store'], None), 'Level': (['All', 'Info', 'Warning', 'Error'], None),
 'Role': (['All', 'Operations Manager', 'Operations Executive', 'Factory Manager', 'Floor Supervisor', 'Quality Inspector', 'Maintenance Technician', 'Machine Operator'], None), 'Device': (['All', 'PLC-1', 'AT-401', 'DSE-7320', 'EM-1'], None), 'Pack': (['All 5', 'Rice milling', 'Edible oil', 'Poultry farm', 'General', 'Water and beverage'], None),
 'Resolution': (['1 min', '5 min', '15 min', '1 h'], None)}
ROWMENU = {
 'Devices': [['Edit tag', [['dlg', 'edittag']]], ['Open trends', 'Trends.dc.html'], ['Make an alarm definition', 'AlarmDefs.dc.html']],
 'Downtime': [['Split this stop', [['dlg', 'split']]], ['Merge with the stop before', [T('Merged with the stop before it.')]], ['Open trends', 'Trends.dc.html']],
 'Handover': [['Edit', [['dlg', 'edititem']]], ['Open the ToDo', [T('The ToDo is made when you submit.', 'info')]]],
 'QHTemplate': [['Edit test', [['dlg', 'test']]], ['Remove', '@off', 'red']],
 'CompanyAPI': [['Edit', [['dlg', 'ship']]], ['Send a test event', [T('Test event sent: 200 in 140 ms.')]], ['Remove', '@off', 'red']],
 'CompanyUsers': [['Edit role and plants', [['dlg', 'edituser']]], ['Reset kiosk PIN', [T('PIN cleared. A new one is set at the next kiosk sign-in.')]], ['Disable', '@off', 'red']],
}
