"""Resources: the three power states, from the same page."""
from ui import *
from p_records import act
import re
B = open(RAW + 'Resources.dc.html').read()
def sub(h, a, b, n=1):
    assert a in h, a[:80]
    return h.replace(a, b) if n == 0 else h.replace(a, b, n)
def put(name, h): open(RAW + name, 'w').write(h); print('wrote', name)
def note(h, a): return sub(h, '<section class="sec" style="gap:16px"><div class="sh"><h2 class="h2">Water</h2>', a + '<section class="sec" style="gap:16px"><div class="sh"><h2 class="h2">Water</h2>')
gen, grd = '78 of 120 kW, diesel 41 h left', 'Off for 1 h 06 min'
RUN, OFF = bd('Running', 'green'), bd('Off', 'gray')
h = sub(B, 'GEN-1, since 07:40', 'GEN-1, stopped at 10:17'); h = sub(h, gen, 'Ran 2 h 32 min, diesel 24%'); h = sub(h, RUN, bd('Stopped', 'gray'), 0)
h = sub(h, 'Utility supply</div>', 'Utility supply, since 10:12</div>'); h = sub(h, grd, '400 V, 49.9 Hz'); h = sub(h, OFF, bd('On', 'green'), 0).replace('1 h 06 min', '2 h 32 min')
h = h.replace('data-ffdef="rsel:anti"', 'data-ffdef="rsel:grid"'); put('ResourcesGrid.dc.html', h)
h = sub(B, 'read from the changeover switch ATS-1', 'not measured at this plant'); h = sub(h, gen, 'No controller link, diesel 41 h left'); h = sub(h, grd, 'No signal')
h = sub(h, RUN, bd('Unknown', 'gray'), 0); h = sub(h, OFF, bd('Unknown', 'gray'), 0)
h = note(h, alert('gray', 'zap', 'Grid and generator cannot be told apart yet', 'No tag has the power source role. Wire the changeover contact to a PLC input, or log changes by hand.', go('Add the tag', 'Devices.dc.html'))); put('ResourcesNotMeasured.dc.html', h)
h = note(B, alert('red', 'fuel', 'Diesel is under its reorder point, 31 h left', '440 L left at 13.7 L/h. MR-0201 for 1,500 L was raised at 06:10 and is waiting for approval.', act('Open MR-0201', 'erp')))
h = sub(h, gen, '78 of 120 kW, <span style="color:var(--ink-red-7)">diesel 31 h left</span>'); h = h.replace('data-ffdef="rsel:anti"', 'data-ffdef="rsel:gen"').replace('28%', '22%').replace('560 of 2,000 L', '440 of 2,000 L').replace('>41 h<', '>31 h<'); put('ResourcesDieselLow.dc.html', h)
