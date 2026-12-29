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
 'def': [['Edit', [['dlg', 'newdef']]], ['Duplicate', [T('Copy created, switched off')]], '-', ['Delete', [['rm'], U('$n deleted')], 'red']],
}
MENU_OF = {'Devices': 'tag', 'QHTemplate': 'test', 'CompanyAPI': 'hook', 'CompanyUsers': 'user', 'AlarmDefs': 'def'}
BULK = {'Acknowledge': dict(st=['Acknowledged', 'gray'], say='alarms acknowledged'), 'Shelve': dict(tab='Shelved', say='alarms shelved for 1 h'), 'Set reason': dict(tab='Unplanned', say='stops now have a reason'),
        'Mark as done': dict(st=['Done', 'green'], tab='Done', say='jobs marked as done'), 'Assign': dict(say='jobs assigned to Ibrahim K.')}
ACTS = {
 'ackone': dict(a=[['set', 'alst', ['Acknowledged', 'gray']], ['feed', 'You acknowledged this alarm'], U('Alarm acknowledged')], hide=1), 'ackp': dict(a=[U('Alarm acknowledged')], hide=1),
 'shelve': D('shelve'), 'sample2': G('TripAwaitingRelease.dc.html'), 'qarelease': D('qarelease'), 'closehold': D('closehold'), 'remind': A(T('Bola N. was reminded on WhatsApp')),
 'retrypost': G('HoldClosed.dc.html'), 'retryrun': G('RunDetail.dc.html'), 'endrun': D('endrun'), 'submit': D('submit'), 'erp': A(T('The record opens in ERPNext in a new tab', 'info')),
}
DLG.update({
 'qarelease': dict(t='Release the line?', m='Both samples passed. After your release the Floor Supervisor resets key KS-401 and filling can start.', f=[fl('Kiosk PIN', req=True, ty='password', ph='6 digits')], ok='Release line', go='TripAwaitingReset.dc.html'),
 'closehold': dict(t='Close QH-0031?', m='Every lot has a decision. Closing posts the stock moves.', r=[['L1', 'Release, 100 bags'], ['L2', 'Scrap, 156 bags and 14 sachets'], ['L3', 'Reprocess, 2.3 m³']], ok='Close hold', go='HoldClosed.dc.html'),
 'endrun': dict(t='End RUN-0412?', m='Counting stops and the stock posts to ERPNext.', r=[['Good output', '1,743 bags'], ['Rejects', '25 bags, as scrap'], ['Stock entry', 'Manufacture, against WO-0412'], ['Still on hold', '256 bags in QH-0031']], ok='End run', a=[['set', 'runst', ['Ended', 'gray']], T('RUN-0412 ended. 1,743 bags posted to ERPNext')]),
 'runstart': dict(t='Start a run', m='Starts a Job Card in ERPNext and counts from the fillers from now.', f=[fl('Work order', 'WO-0413 · Pure water · 50 cl sachet', ['WO-0413 · Pure water · 50 cl sachet', 'WO-0415 · Pure water · 50 cl sachet']), fl('Plan', '7,200 bags', req=True), fl('Supervisor', 'Bola N.', PEOPLE)], n='Close QH-0031 first. Its 2.3 m³ of water is still in the line.', ok='Start run', dis=1, a=[]),
 'closeshift': dict(t='Close the shift?', ok='Close', a=[]),
})
DLG['request']['f'][0]['o'].append('UV lamp')
HREF_ACT = {k: v['go'] for k, v in ACTS.items() if 'go' in v}
BTN[:0] = [(rx(l), rx(b), v) for l, b, v in [
 ('Add note', 'AlarmDetail', D('note')), ('Start run', 'Runs|RunStart', D('runstart')), ('Order spare|Request diesel', '.*', D('request')), ('Log replacement', '.*', A(T('Replacement logged. The counter starts again from 0'))), ('Log a refuel', '.*', D('refill')),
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
