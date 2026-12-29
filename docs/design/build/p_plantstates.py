"""Plant monitoring states: the same plant page with the state it stands for."""
import re, plantpage
from ui import *
real, A = plantpage.plant_screen, {}
def rec(*a, **k): A[a[0]] = (a, k); return real(*a, **k)
plantpage.plant_screen = rec
import s_industry
def again(name, **ch):
    import inspect
    a, k = A[name]; b = inspect.signature(real).bind(*a, **k); d = dict(b.arguments); d.update(ch); return real(**d)
d, _ = A['Plant D']
svg = re.sub(r'(\d+(?:\.\d)? ?%|1\.4 µg/L) at 05:34', 'no value yet', d[6]).replace('No live data since 05:34', 'Waiting for the first message').replace('Plant D runs on its own box, so screens and kiosks there keep working. Seen from outside, nothing has arrived since 05:34; the gap fills in when the link returns.', 'The first values usually arrive within a minute of the box finding its devices.')
write('PlantConnecting.dc.html', again('Plant D', status=('Connecting', 'blue', '', '', ''), note=alert('blue', 'radio', 'Waiting for the first data from OpsEdge D1', 'Paired 2 min ago. If nothing arrives in 5 minutes, check Devices on the edge box page.', go('Devices and tags', 'Devices.dc.html')),
  pins=[(n, '—', '', 'no value yet', False) for n, *_ in d[5]], mimic_svg=svg, legend_note='no values yet', alarms=[], runway=[(r[0], '—', '0', False) for r in d[9]], shift=[(s[0], '—', 'starts with the first message') for s in d[10]], live='<span class="dot o"></span>Waiting for first data', foot='Edge paired 2 min ago'))
write('PlantDelayed.dc.html', again('Oil mill', live='<span class="dot a"></span>Delayed 1 min 40 s', note=alert('amber', 'clock', 'Values are 1 min 40 s old', 'The edge box is connected but slow, with 1,200 messages waiting. Alarms raised on the box still fire on time.', go('Test connection', 'Devices.dc.html'))))
write('PlantNoLayout.dc.html', again('Rice mill', mimic_svg=empty('layout', 'No layout yet', 'Draw one from the process flow, or start blank.', go('Generate from flow', 'LayoutRice.dc.html', 'layout', 'solid') + go('Start blank', 'LayoutRice.dc.html')), legend_note=''))
