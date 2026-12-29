"""What page-specific buttons do: row menus, bulk buttons and named actions (data-act)."""
from kit_actions import *
U = lambda m, k='ok': ['toast', m, k, 1]     # a toast with Undo
MENUS = {
 'alarm': [['Open', 'AlarmDetail.dc.html'], ['Acknowledge', [['st', 'Acknowledged', 'gray'], U('$n acknowledged')]], ['Shelve', [['dlg', 'shelve']]], ['Assign', [['dlg', 'assign']]], '-', ['Open trends', 'Trends.dc.html'], ['Edit definition', 'AlarmDefs.dc.html']],
 'shelved': [['Unshelve', [['rm'], U('$n is active again')]], ['Extend by 1 h', [T('$n stays shelved for 1 h more')]], ['Edit definition', 'AlarmDefs.dc.html']],
 'alarmold': [['Open', 'AlarmDetail.dc.html'], ['Open trends at that time', 'Trends.dc.html'], ['Add a note', [['dlg', 'note']]]],
 'stop': [['Split this stop', [['dlg', 'split']]], ['Merge with the stop before', [['rm'], U('Merged with the stop before it')]], ['Open trends', 'Trends.dc.html']],
 'job': [['Assign', [['dlg', 'assign']]], ['Mark as done', [['st', 'Done', 'green'], U('$n marked as done')]], ['Add a note', [['dlg', 'note']]], '-', ['Cancel job', [['rm'], U('$n cancelled')], 'red']],
 'report': [['Open', [T('$n opened with today’s data', 'info')]], ['Schedule', [['dlg', 'schedule']]], ['Duplicate', [T('Copy of $n created')]], '-', ['Delete', [['rm'], U('$n deleted')], 'red']],
 'item': [['Edit', [['dlg', 'edititem']]], '-', ['Remove', [['rm'], U('Item removed')], 'red']],
 'trip': [['Open trends at the trip', 'Trends.dc.html'], ['Assign', [['dlg', 'assign']]], ['Add a note', [['dlg', 'note']]], ['Export as PDF', [T('PDF ready in your downloads')]]],
 'hold': [['Open the trip', 'Trip.dc.html'], ['Print hold labels', [T('Labels for 3 lots sent to the store printer')]], ['Add a note', [['dlg', 'note']]], ['Export as PDF', [T('PDF ready in your downloads')]]],
 'run': [['Open trends', 'Trends.dc.html'], ['Open in ERPNext', [T('WO-0412 opens in ERPNext in a new tab', 'info')]], ['Add a note', [['dlg', 'note']]], ['Export as PDF', [T('PDF ready in your downloads')]]],
 'tag': [['Edit tag', [['dlg', 'edittag']]], ['Open trends', 'Trends.dc.html'], ['Make an alarm definition', 'AlarmDefs.dc.html'], '-', ['Remove', [['rm'], U('$n removed')], 'red']],
 'test': [['Edit test', [['dlg', 'test']]], '-', ['Remove', [['rm'], U('Test removed')], 'red']],
 'hook': [['Edit', [['dlg', 'ship']]], ['Send a test event', [T('Test event sent: 200 in 140 ms')]], '-', ['Remove', [['rm'], U('Webhook removed')], 'red']],
 'user': [['Edit role and plants', [['dlg', 'edituser']]], ['Reset kiosk PIN', [T('PIN cleared. $n sets a new one at the next kiosk sign-in')]], '-', ['Disable', [['st', 'Disabled', 'gray'], U('$n disabled')], 'red']],
 'unitprod': [['Edit', [['dlg', 'unitprod']]], ['Open the item in ERPNext', [T('The item opens in ERPNext in a new tab', 'info')]]],
 'unit': [['Edit', [['dlg', 'unitedit']]], ['See where it is used', [['dlg', 'unitused']]], '-', ['Remove', [['dlg', 'unitused']], 'red']],
 'unitfree': [['Edit', [['dlg', 'unitedit']]], '-', ['Remove', [['rm'], U('$n removed')], 'red']],
 'pinrow': [['Move up', [T('$n moved up')]], ['Go back to template', [T('$n is as in the template again')]], '-', ['Remove', [['rm'], U('$n removed from the page')], 'red']],
 'setup': [['Copy to other plants', [['dlg', 'setupcopy']]], ['Save as a template', [['dlg', 'template']]], '-', ['Go back to template', [['dlg', 'setupreset']], 'red']],
 'setupsame': [['Copy to other plants', [['dlg', 'setupcopy']]], ['Open the template', 'CompanyTemplates.dc.html']],
 'change': [['Copy this to other plants', [['dlg', 'setupcopy']]], ['Go back to template', [['rm'], U('$n is as in the template again')]]],
 'kioskmore': [['Copy to another plant', [['dlg', 'setupcopy']]], ['Reset the tablet', [['dlg', 'resetdev']]], '-', ['Go back to template', [['dlg', 'setupreset']], 'red']],
 'def': [['Edit', [['dlg', 'newdef']]], ['Duplicate', [T('Copy created, switched off')]], '-', ['Delete', [['rm'], U('$n deleted')], 'red']],
}
MENU_OF = {'Devices': 'tag', 'QHTemplate': 'test', 'CompanyAPI': 'hook', 'CompanyUsers': 'user', 'AlarmDefs': 'def'}
BULK = {'Acknowledge': dict(st=['Acknowledged', 'gray'], say='alarms acknowledged'), 'Shelve': dict(tab='Shelved', say='alarms shelved for 1 h'), 'Set reason': dict(tab='Unplanned', say='stops now have a reason'),
        'Mark as done': dict(st=['Done', 'green'], tab='Done', say='jobs marked as done'), 'Assign': dict(say='jobs assigned to Ibrahim K.')}
ACTS = {
 'login': A(['login', 's_email']), 'plantcheck': A(T('No plant is assigned yet', 'info')), 'savekiosk': A(T('Saved. T-02 shows it the next time someone signs in')), 'setupcopy': D('setupcopy'), 'setupreset': D('setupreset'),
 'kfault': D('kfault'), 'kspare': D('kspare'), 'kround': A(T('Round started. 12 points to check')), 'kdead': D('kdead'), 'kweigh': D('kweigh'),
 'ackone': dict(a=[['set', 'alst', ['Acknowledged', 'gray']], ['feed', 'You acknowledged this alarm'], U('Alarm acknowledged')], hide=1), 'ackp': dict(a=[U('Alarm acknowledged')], hide=1),
 'shelve': D('shelve'), 'sample2': G('TripAwaitingRelease.dc.html'), 'qarelease': D('qarelease'), 'closehold': D('closehold'), 'remind': A(T('Bola N. was reminded on WhatsApp')), 'remindqa': A(T('Grace O. was reminded on WhatsApp and on T-06')), 'remindnz': A(T('Ngozi E. was reminded on WhatsApp')), 'kkeep': D('kkeep'), 'devok': D('devok'), 'devno': D('devno'),
 'retrypost': G('HoldClosed.dc.html'), 'retryrun': G('RunDetail.dc.html'), 'endrun': D('endrun'), 'submit': D('submit'), 'erp': A(T('The record opens in ERPNext in a new tab', 'info')),
}
DLG.update({
 'qarelease': dict(t='Release the line?', m='Both samples passed. After your release the Floor Supervisor turns key KS-401 and filling can start.', f=[fl('Kiosk PIN', req=True, ty='password', ph='6 digits')], ok='Release line', a=[['set', 'krel', ['Released 09:20', 'green']], T('Line released. Musa A. can turn key KS-401')]),
 'kkeep': dict(t='Keep the line stopped?', m='Ngozi E. and Musa A. are told on WhatsApp. You can still release it later.', f=[fl('Reason', area=True, req=True)], ok='Keep stopped', red=1, a=[['set', 'krel', ['Kept stopped', 'red']], T('The line stays stopped. Ngozi E. was told')]),
 'devok': dict(t='Approve this deviation?', m='L1 is released before its last lab result is back. You are the second person: Grace O. proposed it.', r=[['Lot', 'L1, 100 bags'], ['Tests', '2 of 3 pass, S-4 at the lab'], ['Proposed by', 'Grace O., 09:40']], f=[fl('Reason', area=True, req=True)], ok='Approve', a=[['set', 'hst', ['Deviation approved', 'green']], ['feed', 'You approved the deviation on L1'], T('Approved. Grace O. can close the hold')]),
 'devno': dict(t='Decline this deviation?', m='L1 stays on hold until S-4 is back. Grace O. sees your reason.', f=[fl('Reason', area=True, req=True)], ok='Decline', red=1, a=[['set', 'hst', ['Deviation declined', 'red']], ['feed', 'You declined the deviation on L1'], T('Declined. L1 stays on hold')]),
 'closehold': dict(t='Close QH-0031?', m='Every lot has a decision. Closing posts the stock moves.', r=[['L1', 'Release, 100 bags'], ['L2', 'Scrap, 156 bags and 14 sachets'], ['L3', 'Reprocess, 2.3 m³']], ok='Close hold', go='HoldClosed.dc.html'),
 'endrun': dict(t='End RUN-0412?', m='Counting stops and the stock posts to ERPNext.', r=[['Good output', '1,743 bags'], ['Rejects', '25 bags, as scrap'], ['Stock entry', 'Manufacture, against WO-0412'], ['Still on hold', '256 bags in QH-0031']], ok='End run', a=[['set', 'runst', ['Ended', 'gray']], T('RUN-0412 ended. 1,743 bags posted to ERPNext')]),
 'runstart': dict(t='Start a run', m='Starts a Job Card in ERPNext and counts from the fillers from now.', f=[fl('Work order', 'WO-0413 · Pure water · 50 cl sachet', ['WO-0413 · Pure water · 50 cl sachet', 'WO-0415 · Pure water · 50 cl sachet']), fl('Plan', '7,200 bags', req=True), fl('Supervisor', 'Bola N.', PEOPLE)], n='Close QH-0031 first. Its 2.3 m³ of water is still in the line.', ok='Start run', dis=1, a=[]),
 'closeshift': dict(t='Close the shift?', ok='Close', a=[]),
})
DLG.update({
 'setupcopy': dict(t='Copy to other plants', m='The other plants keep everything else they changed.', f=[fl('Copy', 'All changes', ['All changes', 'Readings at the top', 'Blocks and numbers', 'Menu', 'Kiosk blocks']), fl('To', 'Plant B and Plant D', ['Plant B and Plant D', 'Plant B', 'Plant D', 'All plants'])], n='Readings a plant does not have are left out and listed for its plant head.', ok='Copy', a=[T('$0 copied to $1. Each plant head was told.')]),
 'setupreset': dict(t='Go back to the template?', m='The page returns to how the template has it.', r=[['Goes back', 'Everything changed here'], ['Stays', 'Records, layouts and alarm definitions'], ['Kept', 'This version, in the history']], ok='Go back to template', a=[T('Back to the template. The earlier version is in the history.')]),
 'reading': dict(t='Add a reading', f=[fl('Tag', 'DP-102 Carbon filter ΔP', ['DP-102 Carbon filter ΔP', 'LT-201 T2 level', 'PT-201 Feed pressure', 'G-1 Diesel level']), fl('Label', ph='Same as the tag')], n='Six readings are pinned. This one replaces the last.', ok='Add', a=[T('$0 added at the top of the page')]),
 'kfault': dict(t='Report a fault', f=[fl('Machine or house', 'EX-1', ['EX-1', 'EX-2', 'EX-3', 'Cooker', 'Deodorizer', 'House H3', 'Egg grader']), fl('What is wrong', 'Noise or vibration', ['Leak', 'Noise or vibration', 'Overheating', 'Won’t start', 'Other']), fl('Note', area=True)], ok='Report fault', a=[T('Fault on $0 reported. A job was opened')]),
 'kspare': dict(t='Request a spare part', f=[fl('Part', 'Worm segment, EX', ['Worm segment, EX', 'Cage bars', 'Ejector nozzle', 'V-belt B62']), fl('Quantity', '1', req=True)], ok='Request', a=[T('$1 × $0 requested from the store')]),
 'kdead': dict(t='Log dead birds', f=[fl('House', 'H3', ['H1', 'H2', 'H3']), fl('Birds', '1', req=True), fl('Cause', 'Heat', ['Heat', 'Illness', 'Injury', 'Not known'])], ok='Save', a=[T('$1 in $0 logged. The flock count is updated')]),
 'kweigh': dict(t='Weigh birds', f=[fl('House', 'H1', ['H1', 'H2', 'H3']), fl('Birds weighed', '20', req=True), fl('Total weight, kg', ph='34.6', req=True)], ok='Save', a=[T('Sample weight for $0 saved')]),
 'unitadd': dict(t='Add a unit', m='For anything this plant counts, packs, weighs or measures out.', f=[fl('Name', req=True, ph='Crate, tray, drum, metre'), fl('Type', 'Pack', ['Counted', 'Pack', 'Weight', 'Volume', 'Length', 'Time']), fl('One of it holds', '12', req=True), fl('Of', 'Bag', ['Sachet', 'Bag', 'Litre', 'm³', 'Kilogram', 'Nothing smaller']), fl('Decimals', '0', ['0', '1', '2', '3']), fl('ERPNext unit', 'Same name, add it if missing', ['Same name, add it if missing', 'Box', 'Nos', 'Kg', 'Litre'])], ok='Add unit', a=[['add', 'UNT', ['$0', '$1', '$2 × $3', '$4', 'Not used', '']], T('$0 added. Pick it on a product to use it.')]),
 'unitedit': dict(t='Edit unit', m='A new size starts with the next run. Finished runs keep the old one.', f=[fl('Name', 'Bag', req=True), fl('One of it holds', '20', req=True), fl('Of', 'Sachet', ['Sachet', 'Litre', 'Kilogram']), fl('Decimals', '0', ['0', '1', '2', '3'])], ok='Save', a=[T('$0 saved. It applies from the next run.')]),
 'unitused': dict(t='Bag is in use', m='It can’t be removed while products and records use it.', r=[['Products', 'Pure water · 50 cl sachet'], ['Kiosks', 'T-02, T-03 and T-06'], ['Open now', 'RUN-0412 and QH-0031'], ['Finished runs', '214, kept as they are']], n='Turn it off to stop offering it for new products. Everything listed here goes on working.', ok='Turn off for new products', a=[T('Bag is off for new products. Nothing in use changed.')]),
 'unitprod': dict(t='How this product is counted', f=[fl('Counted by', 'Pulse counter on the machine', ['Pulse counter on the machine', 'Scale or belt scale', 'Flow meter', 'Tank level', 'Typed in at the kiosk']), fl('One pulse is', '1', req=True), fl('Machine unit', 'Sachet', ['Sachet', 'Bottle', 'Egg', 'Kilogram', 'Litre']), fl('Pack', 'Bag', ['Bag', 'Carton', 'Tray', 'Jerrycan', 'No pack']), fl('Planned in', 'Bag', ['Sachet', 'Bag', 'Carton', 'Tray', 'Kilogram', 'Tonne', 'm³'])], ok='Save', a=[T('Saved. It applies from the next run.')]),
 'quantity': dict(t='Add a quantity', m='For a kind of reading this plant has and the list lacks.', f=[fl('Quantity', 'Humidity', ['Humidity', 'Weight', 'Vibration', 'Light', 'Moisture', 'Air speed', 'Gas concentration']), fl('Shown in', '%', ['%', 'kg', 't', 'mm/s', 'lux', 'm/s', 'ppm']), fl('Decimals', '0', ['0', '1', '2', '3'])], ok='Add quantity', a=[['add', 'UQT', ['$0', '$1', '$2', '0 tags', 'None']], T('$0 added, shown in $1.')]),
})
DLG['request']['f'][0]['o'].append('UV lamp')
HREF_ACT = {k: v['go'] for k, v in ACTS.items() if 'go' in v}
BTN[:0] = [(rx(l), rx(b), v) for l, b, v in [
 ('Add unit', '.*', D('unitadd')), ('Add quantity', '.*', D('quantity')), ('Add a reading', '.*', D('reading')), ('New tablet code', '.*', A(['set', 'tcode', 'T-3PD-77M'], T('New code T-3PD-77M. It works for 24 h'))), ('Finish job', '.*', A(T('MNT-0093 finished. EX-3 is ready to start'))), ('Save round', '.*', A(T('Round saved: H1, H2 and H3'))), ('Checked', '.*', A(T('Noted. The supervisor sees that you checked H3'))), ('Add note', 'AlarmDetail', D('note')), ('Start run', 'Runs|RunStart', D('runstart')), ('Order spare|Request diesel', '.*', D('request')), ('Log replacement', '.*', A(T('Replacement logged. The counter starts again from 0'))), ('Log a refuel', '.*', D('refill')),
 ('Earlier', 'Trends', A(['toast', 'Showing 21 Nov, 16:46 to 00:46', 'info'])), ('Later', 'Trends', A(['toast', 'This is the newest range', 'info'])),
 ('Start job', 'Kiosk.*', A(T('Job started. It is under In progress'))), ('Open in ERPNext', '.*', A(T('The record opens in ERPNext in a new tab', 'info'))),
 ('Clear search', '.*', G('CoAlarms.dc.html')), ('Order', '.*', D('request')), ('Clear', 'Trends', A(['toast', 'Tags cleared from the chart', 'info'])),
]]
LAYOUTS = {}
# ---- phone screens
MENUS.update({
 'alarmm': [['Assign', [['dlg', 'assign']]], ['Add a note', [['dlg', 'note']]], ['Open the trip', 'MTrip.dc.html']], 'tripm': [['Add a note', [['dlg', 'note']]], ['Assign', [['dlg', 'assign']]], ['Open the quality hold', 'MHold.dc.html']],
 'holdm': [['Add a note', [['dlg', 'note']]], ['Print hold labels', [T('Labels for 3 lots sent to the store printer')]], ['Open the trip', 'MTrip.dc.html']], 'runm': [['Add a note', [['dlg', 'note']]], ['Open downtime', 'MDowntime.dc.html']]})
ACTS.update({
 'msample': A(T('Sample 2 saved. Waiting for QA release')), 'mreason': G('MDowntime.dc.html'), 'mskip': G('MDowntime.dc.html'), 'mhand': D('msubmit'), 'mrefill': A(T('Logged: 25 L of antiscalant')), 'mprofile': D('profile'), 'mtheme': A(['theme']), 'mpin': D('mpin'),
 'mapps': M(['Desk', [T('Desk opens in your browser', 'info')]], ['ERPNext', [T('ERPNext opens in your browser', 'info')]], ['CRM', [T('CRM opens in your browser', 'info')]], ['Helpdesk', [T('Helpdesk opens in your browser', 'info')]]), 'mhelp': D('help'), 'mout': D('mout')})
DLG.update({
 'msubmit': dict(t='Submit the handover?', m='Bola N. gets it now. You can no longer edit it.', n='1 stop still has no reason. It goes over as an open item.', ok='Submit', a=[T('Handover sent to Bola N.')]),
 'mpin': dict(t='Change your kiosk PIN', f=[fl('Frappe password', req=True, ty='password'), fl('New PIN', req=True, ty='password', ph='6 digits')], ok='Save PIN', a=[T('PIN changed on every kiosk')]),
 'mout': dict(t='Log out of this phone?', m='You stop getting alarms here until you log in again.', ok='Log out', red=1, a=[T('Logged out', 'info')])})
BTN[:0] = [(rx(l), rx(b), v) for l, b, v in [('Log downtime', 'MDowntime', D('downtime')), ('Request materials', 'M.*', D('request'))]]
SEL[:0] = [(rx('ANTI-2611.*'), ['ANTI-2611 · 2 drums in store', 'ANTI-2608 · 1 drum in store'])]
