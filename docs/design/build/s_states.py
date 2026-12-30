"""Missing UI states from the 23 Nov review (review-ui-states method).
Each state is its base screen with the change that state makes: a notice, a changed badge, a dialog.
Run after every other builder, because it reads the boards they wrote."""
import re, json, sys
from ff import ic, btn, bd

from where import RAW as P
OUT, FAIL = [], []

def load(n):
    return open(P + n).read()

def sub(h, a, b, count=1):
    if a not in h:
        FAIL.append(a[:90]); return h
    return h.replace(a, b, count) if count else h.replace(a, b)

SKIP = {l.strip() for l in open('skip_states.txt')}
MARK = [0]
def save(name, h, title, flow, desc):
    if name in SKIP:
        del FAIL[MARK[0]:]; return
    if len(FAIL) > MARK[0]: FAIL.append('   ^^ ' + name)
    MARK[0] = len(FAIL)
    h = re.sub(r'<title>[^<]*</title>', f'<title>{title}</title>', h, count=1)
    open(P + name, 'w').write(h)
    OUT.append((name, flow, desc))

def into_body(h, snip):
    """Insert at the top of the page body (shell pages) or the kiosk's scrolling content."""
    for key in ('<div class="body"', '<div style="flex:1;overflow:auto;padding:'):
        i = h.find(key)
        if i >= 0:
            j = h.index('>', i) + 1
            return h[:j] + snip + h[j:]
    FAIL.append('no body in page'); return h

def overlay(h, dialog, back, width=520, top=120):
    i = h.index('<div class="ff"'); j = h.index('>', i) + 1
    ov = (f'<div class="ff" style="position:absolute;inset:0;display:block;min-height:0;background:transparent;z-index:40">'
          f'<a href="{back}" class="overlay" aria-label="Close"></a>'
          f'<div class="dialog" role="dialog" style="left:50%;top:{top}px;transform:translateX(-50%);width:{width}px;display:flex;flex-direction:column">{dialog}</div></div>')
    return h[:j] + ov + h[j:]

TONE = {'red': ('var(--surface-red-2)', 'var(--outline-red-3)', 'var(--ink-red-7)'),
        'amber': ('var(--surface-amber-2)', 'var(--outline-amber-3)', 'var(--ink-amber-8)'),
        'blue': ('var(--surface-blue-2)', 'var(--outline-gray-2)', 'var(--ink-blue-8)'),
        'green': ('var(--surface-green-2)', 'var(--outline-gray-2)', 'var(--ink-green-7)'),
        'gray': ('var(--surface-gray-2)', 'var(--outline-gray-2)', 'var(--ink-gray-7)')}

def notice(tone, icon, title, body, actions='', big=False):
    if not big: import ui; return ui.alert(tone, icon, title, body, actions)
    bg, bc, ink = TONE[tone]
    if not big: bg, bc = 'var(--surface-gray-1)', 'transparent'
    fs = 'font-size:17px' if big else 'font-size:14px'
    act = f'<div style="display:flex;gap:8px;align-items:center;flex-shrink:0">{actions}</div>' if actions else ''
    return (f'<div role="status" style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;background:{bg};border:1px solid {bc}">'
            f'<span style="display:flex;color:{ink}">{ic(icon)}</span><div style="flex:1;display:flex;flex-direction:column;gap:2px;min-width:0">'
            f'<span style="font-weight:600;color:var(--ink-gray-9);{fs}">{title}</span><span style="font-size:{"15px" if big else "13px"};line-height:1.5;color:var(--ink-gray-7)">{body}</span></div>{act}</div>')

def dhead(title, sub_, back):
    return (f'<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:20px 24px 0">'
            f'<div style="display:flex;flex-direction:column;gap:4px"><h2 style="margin:0;font-size:18px;font-weight:600;color:var(--ink-gray-9)">{title}</h2>'
            f'<p class="ps" style="font-size:14px">{sub_}</p></div><a href="{back}" class="btn ghost ico" aria-label="Close">{ic("x")}</a></div>')

def dfoot(note, *btns):
    return (f'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:24px 24px 24px">'
            f'<span class="qs" style="max-width:300px;line-height:1.45">{note}</span><span style="display:flex;gap:8px">{"".join(btns)}</span></div>')

def kv(rows):
    return '<div style="display:flex;flex-direction:column;padding:12px 20px 0">' + ''.join(
        f'<div style="display:grid;grid-template-columns:150px minmax(0,1fr);gap:8px;padding:8px 0;border-bottom:1px solid var(--outline-gray-1);font-size:14px"><span class="qs">{a}</span><span style="color:var(--ink-gray-8)">{b}</span></div>' for a, b in rows) + '</div>'

def a_btn(label, href, kind='', icon=None):
    return f'<a href="{href}" class="btn {kind}">{ic(icon) if icon else ""}{label}</a>'

def kbtn(label, href, solid=False, icon=None):
    return f'<a href="{href}" style="white-space:nowrap" class="kb{" solid" if solid else ""}">{ic(icon) if icon else ""}{label}</a>'

def skeleton_rows(n, cols):
    bar = lambda w: f'<span style="display:block;height:12px;width:{w}%;border-radius:6px;background:var(--surface-gray-2)"></span>'
    return ''.join(f'<div class="lr" style="{cols};min-height:52px;cursor:default">' + ''.join(f'<span>{bar(w)}</span>' for w in (70, 45, 55, 40, 30)[:cols.count("px") + cols.count("fr")]) + '</div>' for _ in range(n))

# ======================================================================= Kiosk session
def balanced(h, start, tag='div'):
    depth = 0
    for m in re.finditer(r'<(/?)' + tag + r'\b[^>]*>', h[start:]):
        depth += -1 if m.group(1) else 1
        if depth == 0: return start + m.end()
    return len(h)

L = load('KioskLogin.dc.html')
RIGHT = '<div style="border-left:1px solid var(--outline-gray-1);background:var(--surface-gray-1);padding:28px 32px'
def right_panel(h, inner):
    i = h.find(RIGHT)
    if i < 0: FAIL.append('kiosk right panel'); return h
    e = balanced(h, i)
    return h[:i] + RIGHT + ';display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center">' + inner + '</div>' + h[e:]

h = right_panel(L, f"""<span class="av" style="width:64px;height:64px;flex:0 0 64px;font-size:20px">KE</span>
<div style="font-size:18px;font-weight:600;color:var(--ink-gray-9)">Kemi E.</div>
{notice('red', 'lock', 'Too many wrong PINs', 'Kemi E. is locked on every kiosk at Koyo 1 for 15 minutes, until 09:02. A Factory Manager can unlock the user early in Plant settings → Kiosks.')}
<button type="button" class="kb solid" style="width:240px" disabled>Sign in</button>""")
save('KioskLocked.dc.html', h, 'Kiosk · locked after wrong PINs', 'Kiosk session', 'Five wrong PINs lock that user on every kiosk at the plant for 15 min.')

def pick_tile(h, a, b):
    h = h.replace('class="ptl on"', 'class="ptl"')
    i = h.rindex('<button', 0, h.index('>' + b + '<')); return h[:i] + h[i:].replace('class="ptl"', 'class="ptl on"', 1)
h = right_panel(L, f"""<span class="av" style="width:64px;height:64px;flex:0 0 64px;font-size:20px">YB</span>
<div style="display:flex;flex-direction:column;gap:2px"><div style="font-size:18px;font-weight:600;color:var(--ink-gray-9)">Yusuf B.</div><div class="qs" style="font-size:14px">First sign-in on this kiosk · step 1 of 2</div></div>
<div style="display:flex;flex-direction:column;gap:12px;width:300px;text-align:left">
<label class="fl"><span class="lab">Frappe user</span><span class="in" style="height:48px;font-size:16px;color:var(--ink-gray-7)">yusuf.b@koyo1.ng</span></label>
<label class="fl"><span class="lab">Frappe password</span><span class="in focus" style="height:48px;font-size:16px">••••••••</span></label></div>
<span class="kb solid" style="width:300px">Next: choose your PIN</span>
<span class="qs" style="font-size:13px;line-height:1.5;max-width:300px">Checked by Frappe Factory on this plant&#39;s own box, so it works without the internet. Your login then lasts 7 days on this kiosk; each sign-in after that is your name and PIN.</span>
{kbtn('Pick another name', 'KioskLogin.dc.html')}""")
h = pick_tile(h, 'Kemi E.', 'Yusuf B.')
save('KioskFirstSignIn.dc.html', h, 'Kiosk · first sign-in: Frappe login, then choose a PIN', 'Kiosk session', 'A user signs in with their Frappe login once every 7 days on the kiosk; their PIN is asked every time.')

K = load('KioskLine.dc.html')
h = overlay(K, f'''<div style="padding:28px 28px 8px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center">
<span style="width:64px;height:64px;border-radius:32px;background:var(--surface-gray-2);display:grid;place-items:center;font-size:24px;font-weight:600;color:var(--ink-gray-9)" class="tab">0:28</span>
<h2 style="margin:0;font-size:24px;font-weight:600;color:var(--ink-gray-9)">Still there, Kemi?</h2>
<p class="ps" style="font-size:16px;max-width:380px">No taps for 9 min 32 s. This kiosk logs you out in 28 seconds so nobody else saves under your name.</p></div>
<div style="display:flex;gap:10px;padding:16px 28px 24px">{kbtn("Log out now", "KioskLogin.dc.html")}<a href="KioskLine.dc.html" class="kb solid" style="flex:1">I'm here</a></div>''', 'KioskLine.dc.html', 460, 220)
save('KioskIdle.dc.html', h, 'Kiosk · idle warning', 'Kiosk session', 'After 9.5 min without a tap the kiosk warns, then logs out at 10 min.')

h = sub(K, '<span class="dot g"></span>Online</span>', '<span class="dot o"></span>Working locally</span>')
h = into_body(h, notice('amber', 'wifi-off', 'No internet since 08:43 · everything here still works', 'Frappe Factory runs on this plant&#39;s own box, so your entries are saved as usual, sign-in works and alarms still sound. Only ERPNext waits: 2 records are sent in order when the internet returns.', big=True))
save('KioskOffline.dc.html', h, 'Kiosk · local mode, no internet', 'Kiosk session', 'Internet down: the kiosk saves to the box at the plant; only records for ERPNext wait.')

R = load('KioskRejects.dc.html')
h = sub(R, '<a href="KioskLine.dc.html" class="kb solid">Save rejects</a>', '<button type="button" class="kb" disabled aria-busy="true" style="cursor:progress">Saving… try 2 of 5</button>')
h = sub(h, 'Saved as Kemi E.', 'Not saved yet · Kemi E.')
h = sub(h, '<div class="kb', notice('amber', 'refresh', 'The plant&#39;s box did not answer', 'Trying again every 10 s. Your 24 sachets stay on this screen until they are saved; you can leave the dialog and they will still be sent.') + '<div class="kb', 1) if False else h
i = h.find('How many');
h = h[:i] + h[i:]
h = sub(h, 'Whole sachets only.', 'Whole sachets only.</span>' + '<div style="margin-top:8px">' + notice('amber', 'refresh', 'The plant&#39;s box did not answer', 'Trying again every 10 s. Nothing is lost: the 24 sachets stay here until they are saved.') + '</div><span>')
save('KioskSaveRetry.dc.html', h, 'Kiosk · save failed, retrying', 'Kiosk session', 'A save that fails keeps the entry and retries; the button shows the attempt.')

save_close = overlay(K, f'''{dhead("Close the Filling hall T-02 kiosk", "Musa A. · Floor Supervisor · ends session KS-0221 for the morning shift", "KioskLine.dc.html")}
{kv([("Log-ins", "Kemi E. 06:02 – now · Sani I. 06:10 – 06:40"), ("Stops given a reason", "6 of 7 · 1 still open (07:40, all fillers)"), ("Rejects logged", "212 sachets on F1 – F5"), ("Samples", "none from this kiosk")])}
<div style="padding:12px 20px 0">{notice("amber", "alert-t", "One stop has no reason", "07:40 · all fillers · 3 min. Give it a reason now or it goes to the handover as an open item.")}</div>
{dfoot("Closing writes every log-in and entry to the shift and logs Kemi E. out.", kbtn("Give the reason", "KioskLine.dc.html"), kbtn("Close kiosk", "KioskLogin.dc.html", True))}''', 'KioskLine.dc.html', 620, 110)
save('KioskClosing.dc.html', save_close, 'Kiosk · closing the session', 'Kiosk session', 'Closing the kiosk session: a supervisor reviews the shift totals and open items.')

def cut(h, marker, tag='div'):
    i = h.find(marker)
    if i < 0: FAIL.append('cut: ' + marker[:60]); return h
    return h[:i] + h[balanced(h, i, tag):]

def on_canvas(h, snip, top=64):
    i = h.find('<div class="grid-bg"'); j = h.index('>', i) + 1
    return h[:j] + f'<div style="position:absolute;left:16px;right:16px;top:{top}px;z-index:5">{snip}</div>' + h[j:]

# ======================================================================= Layout editor
LE = load('LayoutEditor.dc.html')
def blank_canvas(h, inner):
    i = h.find('<div class="grid-bg"'); j = h.index('>', i) + 1
    k = h.find('<div style="position:absolute;left:', j)
    h = h[:k] + h[balanced(h, k):]
    k = h.find('<div aria-label="Minimap"', j)
    if k > 0: h = h[:k] + h[balanced(h, k):]
    return h[:j] + f'<div style="position:absolute;inset:0;display:grid;place-items:center">{inner}</div>' + h[j:]

h = blank_canvas(LE, f"""<div style="display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;max-width:380px">
<span style="width:48px;height:48px;border-radius:12px;border:1px dashed var(--outline-gray-3);display:grid;place-items:center;color:var(--ink-gray-6)">{ic("layout")}</span>
<h2 class="h2">An empty layout</h2><p class="ps" style="font-size:14px">Place symbols from the left and join them port to port, or draw it from Koyo 1's Process Flow: 25 assets are placed and connected for you, then you move them.</p>
<span style="display:flex;gap:8px">{a_btn("Draw from flow", "LayoutFromFlow.dc.html", "solid", "pipe")}{a_btn("Import SVG", "LayoutEditor.dc.html", "", "upload")}</span></div>""")
h = sub(h, '<span class="bd gray ">Draft · v13</span><span class="qs">Live: v12</span>', '<span class="bd gray ">Draft · v1</span><span class="qs">Not published</span>')
h = re.sub(r'<span style="color:var\(--ink-gray-8\)">2 problems</span><span class="qs">[^<]*</span>', '<span style="color:var(--ink-gray-8)">Nothing placed yet</span><span class="qs">0 symbols</span>', h, count=1)
h = sub(h, '<button type="button" class="btn solid">Publish</button>', '<button type="button" class="btn" disabled>Publish</button>')
i = h.index('<aside class="panel"'); j = h.index('>', i) + 1; e = balanced(h, i, 'aside')
h = h[:j] + f'<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:24px;text-align:center"><span style="color:var(--ink-gray-6);display:flex">{ic("pointer")}</span><h3 class="h3">Nothing selected</h3><p class="ps">Place a symbol, then select it to bind its tags and set how it looks.</p></div>' + h[e - 8:]
h = re.sub(r'<div style="position:absolute;left:50%;top:16px;transform:translateX\(-50%\);display:flex;gap:2px.*?</span></div>', '', h, count=1, flags=re.S)
h = re.sub(r'(aria-label="(?:Undo|Redo|Zoom in|Zoom out)")', r'\1 disabled', h).replace('<button type="button" class="btn ghost">Fit</button>', '')
save('LayoutEmpty.dc.html', h, 'Layout editor · empty layout', 'Layout editor', 'A new layout: start from the Process Flow or by dragging symbols.')

h = on_canvas(LE, notice('blue', 'pipe', 'Drawn from Process Flow v4', '25 symbols placed and 26 connections drawn in flow order. Positions are a first pass: move them to match the floor, then Publish. Utilities (G-1) are left out.', a_btn('Undo', 'LayoutEmpty.dc.html', 'ghost')))
save('LayoutFromFlow.dc.html', h, 'Layout editor · drawn from flow', 'Layout editor', 'Generated from the Process Flow; a notice says what was placed and what to check.')

h = cut(LE, '<div style="flex:0 0 15rem;width:15rem;border-right')
h = cut(h, '<aside', 'aside')
h = sub(h, '<span class="bd gray ">Draft · v13</span><span class="qs">Live: v12</span>', '<span class="bd blue ">Preview · draft v13</span>')
h = re.sub(r'<button type="button" class="btn ">(<svg.*?</svg>)?Preview</button>', '<a href="LayoutEditor.dc.html" class="btn">Exit preview</a>', h, count=1, flags=re.S)
h = re.sub(r'<g aria-label="Selected [^"]*">.*?</text>\s*</g>', '<text x="664" y="202" text-anchor="middle" font-size="12" font-weight="500" fill="var(--ink-gray-8)">P-401</text>', h, flags=re.S)
h = re.sub(r'<g><circle cx="606" cy="118" r="8".*?</g>', '', h, flags=re.S)
h = cut(h, '<div aria-label="Minimap"')
h = cut(h, '<div style="position:absolute;left:50%;top:16px;transform:translateX(-50%);display:flex;gap:2px')
h = cut(h, '<div style="position:absolute;left:16px;bottom:20px')
h = re.sub(r'<button type="button" class="btn ghost ico" aria-label="(Undo|Redo)">.*?</button>', '', h, flags=re.S)
h = h.replace('<span style="width:1px;height:20px;background:var(--outline-gray-2);margin:0 4px"></span>', '', 1)
h = h.replace('<span class="sw"></span>Live values', '<span class="sw on"></span>Live values', 1).replace('class="grid-bg" style="', 'style="', 1)
h = re.sub(r'<a href="AssetFlow.dc.html" class="btn">(<svg.*?</svg>)?From flow</a>', '', h, count=1, flags=re.S)
h = re.sub(r'(<div style="position:absolute;)left:-?\d+px;(top:-?\d+px;width:(\d+)px)', lambda m: f'{m.group(1)}left:{(1216 - int(m.group(3))) // 2}px;{m.group(2)}', h, count=1)
h = re.sub(r'<button type="button" class="btn ghost ico" aria-label="Zoom (?:in|out)">.*?</button>', '', h, flags=re.S).replace('<button type="button" class="btn ghost">Fit</button>', '').replace('125%</span>', '</span>', 1)
h = re.sub(r'<text x="664" y="202"[^>]*>P-401</text>', '', h, count=1)
save('LayoutPreview.dc.html', h, 'Layout editor · preview', 'Layout editor', 'Preview shows the draft as operators will see it, with live values, before publishing.')

h = overlay(LE, f"""{dhead('Publish v13?', 'Treatment and filling · Koyo 1 · replaces v12 on the plant screen and the kiosks', 'LayoutEditor.dc.html')}
{kv([('Added', 'XV-402 diverter · bound to PLC-1 ZS-402'), ('Moved', 'P-401 and T4, 40 px right'), ('Connections', '1 new pipe, P-401 to XV-402, already in Process flow v4'), ('Bindings', 'P-401 fault not bound yet'), ('Seen by', 'Plant screen, 3 kiosks, the Plant B copy is not affected')])}
<div style="padding:12px 20px 0">{notice('amber', 'alert-t', '1 problem left', 'P-401 fault has no tag, so a P-401 fault will not show on the layout. You can publish anyway.')}</div>
{dfoot('v12 stays in the history and can be restored.', a_btn('Back to editing', 'LayoutEditor.dc.html', 'ghost'), a_btn('Publish v13', 'LayoutPublished.dc.html', 'solid'))}""", 'LayoutEditor.dc.html', 580, 110)
save('LayoutPublishConfirm.dc.html', h, 'Layout editor · publish', 'Layout editor', 'Publishing shows what changed and any problems left.')

h = sub(LE, '<span class="bd gray ">Draft · v13</span><span class="qs">Live: v12</span>', '<span class="bd green ">Live · v13</span><span class="qs">Published 09:12</span>')
h = on_canvas(h, notice('green', 'check', 'v13 is live', 'Published by Ngozi E. at 09:12. The plant screen and the three kiosks show it from now. v12 is in the history.'))
save('LayoutPublished.dc.html', h, 'Layout editor · published', 'Layout editor', 'Published: the version is live and the previous one is kept.')

h = overlay(LE, f"""{dhead('Someone else published first', 'Bola N. published v13 at 08:40. Your draft started from v12.', 'LayoutEditor.dc.html')}
{kv([('Bola\'s changes', 'Moved T5 and added a label on IX-501'), ('Your changes', 'Added XV-402, moved P-401 and T4'), ('Overlap', 'None: different symbols')])}
{dfoot('Nothing is lost either way.', a_btn('Keep mine as v14', 'LayoutPublishConfirm.dc.html', 'ghost'), a_btn('Merge onto v13', 'LayoutEditor.dc.html', 'solid'))}""", 'LayoutEditor.dc.html', 560, 120)
save('LayoutConflict.dc.html', h, 'Layout editor · published by someone else', 'Layout editor', 'Two people editing: the second publisher merges or saves a new version.')

# ======================================================================= Process flow
def fix_dead_end(h):
    """The failed check: an alert icon, and the picture shows the gap where CF-102 was removed."""
    h = re.sub(r'<g data-n="cf102">.*?</g>', '<g><rect x="432" y="40" width="84" height="36" rx="6" style="fill:none;stroke:var(--ink-red-7);stroke-width:1.25;stroke-dasharray:4 3"/><text x="474" y="62" text-anchor="middle" font-size="12" fill="var(--ink-red-7)">removed</text></g>', h, count=1, flags=re.S)
    h = re.sub(r'<path data-e="(mmf|cf102)[^"]*"[^>]*/>', '', h)
    return re.sub(r'<div class="lr"[^>]*><span class="t1">MMF-101</span>.*?</div>', lambda m: re.sub(r'<span class=chip[^>]*>CF-102</span>', '<span class="bd red">Feeds nothing</span>', m[0]), h, count=1, flags=re.S)

F = load('AssetFlow.dc.html')
PROP = re.search(r'<div class="alert gray" role="status">.*?Approve as v5</button></span></div>', F, re.S).group(0)
MAY = 'You edit directly. Other roles propose changes through the Process Flow workflow.'
h = overlay(sub(sub(F, PROP, ''), MAY, 'Changes you make go to the Factory Manager for approval.'), f"""{dhead('Propose a change to the process flow', 'Kemi E. · Machine Operator · goes to Ngozi E. for approval (Process Flow workflow)', 'AssetFlow.dc.html')}
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding:16px 20px 0">
<label class="fl"><span class="lab">Asset</span><span class="in out"><span class="grow">XV-402 · diverter</span>{ic("chev-d","i s35")}</span></label>
<label class="fl"><span class="lab">Feeds into</span><span class="in out"><span class="grow">F1 – F10, <b>F11</b></span></span></label></div>
<label class="fl" style="padding:14px 20px 0"><span class="lab">Why</span><span class="in out" style="height:64px;align-items:flex-start;padding-top:8px"><span class="grow" style="white-space:normal;line-height:1.45">New filler F11 arrives 1 Dec and takes treated water from XV-402 like the others.</span></span></label>
{dfoot('Until it is approved, v4 stays live and nothing changes on the floor.', a_btn('Cancel', 'AssetFlow.dc.html', 'ghost'), a_btn('Send for approval', 'AssetFlow.dc.html', 'solid'))}""", 'AssetFlow.dc.html', 600, 110)
save('FlowProposing.dc.html', h, 'Process flow · propose a change', 'Process flow', 'Roles below Factory Manager propose a change through the workflow.')

import ui
PA = re.compile(r'<div class="alert gray" role="status">.*?</span></span>.*?</div>(?:</div>)?', re.S)
PROP = re.search(r'<div class="alert gray" role="status">.*?Approve as v5</button></span></div>', F, re.S).group(0)
h = sub(F, PROP, ui.alert('red', 'x', 'Ngozi E. rejected v5 at 09:20', 'F11 will be fed from its own line, not XV-402. v4 stays live.', a_btn('Propose again', 'FlowProposing.dc.html')))
save('FlowRejected.dc.html', h, 'Process flow · proposal rejected', 'Process flow', 'A rejected proposal keeps the reason and leaves the live version unchanged.')

h = sub(F, PROP, ui.alert('gray', 'lock', 'You can view the process flow', 'Your role cannot propose changes at Koyo 1. A Factory Manager can add it to the Process Flow workflow.'))
h = re.sub(r'<a href="LayoutEditor.dc.html" class="btn">(<svg.*?</svg>)?Generate layout</a>', '', h, count=1, flags=re.S)
i = h.index('<label class="fl"><span class="lab">Fed by'); j = h.index('<div style="display:flex;flex-direction:column;gap:6px"><h3 class="h3">Downstream')
h = sub(h[:i] + ui.kv(('Fed by', 'T4 verify'), ('Feeds into', 'XV-402'), ('Carries', 'Treated water'), ('Return link', 'No')) + h[j:], MAY, 'A Factory Manager edits this asset.')
save('FlowReadOnly.dc.html', h, 'Process flow · read only', 'Process flow', 'With no workflow for their role, lower roles can only read the flow.')

h = sub(F, PROP, ui.alert('red', 'alert-c', '1 path ends nowhere', 'MMF-101 feeds nothing since CF-102 was removed. Give it a next asset before v5 can be approved.', '<button type="button" class="btn">Reject</button><button type="button" class="btn solid" disabled>Approve as v5</button>'))
h = sub(h, '25 assets, 26 links, 1 return loop. Every path ends at a filler, the drain or a return.', '24 assets, 24 links, 1 return loop. 1 path ends nowhere.')
h = fix_dead_end(h)
save('FlowDeadEnd.dc.html', h, 'Process flow · a path ends nowhere', 'Process flow', 'Validation blocks approval while any path ends without a filler, drain or return.')

# ======================================================================= Add plant
AP = load('AddPlant.dc.html')
def stepper(cur, done):
    names = ['Details', 'Industry', 'Edge box', 'Layout']
    out = []
    for n, name in enumerate(names, 1):
        if n in done:
            dot = f'<span style="width:22px;height:22px;border-radius:50%;background:var(--surface-gray-10);color:var(--ink-base);display:grid;place-items:center">{ic("check","i s35")}</span>'
            col, w = 'var(--ink-gray-9)', 400
        elif n == cur:
            dot = f'<span style="width:22px;height:22px;border-radius:50%;border:1.5px solid var(--ink-gray-9);display:grid;place-items:center;font-size:12px;font-weight:600">{n}</span>'
            col, w = 'var(--ink-gray-9)', 600
        else:
            dot = f'<span style="width:22px;height:22px;border-radius:50%;background:var(--surface-gray-2);color:var(--ink-gray-6);display:grid;place-items:center;font-size:12px">{n}</span>'
            col, w = 'var(--ink-gray-6)', 400
        out.append(f'<div style="display:flex;align-items:center;gap:8px">{dot}<span style="font-size:14px;font-weight:{w};color:{col}">{name}</span></div>')
    return '<div style="display:flex;align-items:center;gap:12px">' + '<span style="flex:0 0 32px;height:1px;background:var(--outline-gray-2)"></span>'.join(out) + '</div>'

def addplant(name, cur, done, title, sub_, content, back='Back', nxt='Continue', nxt_href='#', desc=''):
    i = AP.index('<div class="body wiz'); j = AP.index('>', i) + 1; e = balanced(AP, i)
    foot = f'<div style="display:flex;justify-content:space-between;padding-top:16px;border-top:1px solid var(--outline-gray-1)"><button type="button" class="btn">{back}</button>{a_btn(nxt, nxt_href, "solid")}</div>'
    body = f'{stepper(cur, done)}<div style="display:flex;flex-direction:column;gap:4px"><h2 style="margin:0;font-size:20px;font-weight:600;color:var(--ink-gray-9)">{title}</h2><p class="ps">{sub_}</p></div>{content}{foot}'
    save(name, AP[:j] + body + AP[e - 6:], 'New plant · ' + title, 'Add plant', desc)

f2 = lambda l, v, req=False: f'<label class="fl"><span class="lab">{l}{" <span style=color:var(--ink-red-7)>*</span>" if req else ""}</span><span class="in out"><span class="grow">{v}</span></span></label>'
s2 = lambda l, v: f2(l, v).replace('</span></span></label>', '</span>' + ic('chev-d', 'i s35') + '</span></label>')
addplant('AddPlantDetails.dc.html', 1, [], 'Name the plant', 'One plant is one factory. Everything else in this wizard can be changed later in Plant settings.',
  '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px">' + f2('Plant name', 'Abuja rice mill', True) + f2('Code', 'RM2', True) + f2('Address', 'Plot 7, Idu Industrial Area, Abuja') + s2('Time zone', 'Africa/Lagos · UTC+01:00') + s2('ERPNext warehouse', 'Abuja · Stores') + s2('Factory Manager', 'Ngozi E.') + '</div>',
  'Cancel', 'Continue', 'AddPlant.dc.html', 'Step 1: the plant\'s name, code, place and warehouse.')

def where_card(t, d, on=False, rec=False):
    tag = f'<span style="margin:-3px 0 -3px 8px;display:inline-flex;vertical-align:middle">{bd("Recommended", "gray")}</span>' if rec else ''
    return f'<label style="display:grid;grid-template-columns:16px minmax(0,1fr);gap:10px;padding:14px;border-radius:12px;border:1px solid {"var(--ink-gray-9)" if on else "var(--outline-gray-2)"};cursor:pointer"><span class="rd{" on" if on else ""}" style="margin-top:2px"></span><span style="display:flex;flex-direction:column;gap:4px"><span style="font-weight:500;color:var(--ink-gray-8)">{t}{tag}</span><span class="qs" style="line-height:1.5">{d}</span></span></label>'
pair_card = f"""<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">
{where_card("On the plant's own box", 'Works without the internet and holds no company accounts. ERPNext stays on another site.', True, True)}
{where_card("On the plant's own box, with ERPNext", 'Both run at the plant. For very poor internet, or a plant that keeps its own stock and accounts.')}
{where_card('On the ERPNext site, with an edge box', 'The box reads machines, sounds alarms and keeps kiosks working. Other screens need the internet.')}</div>
<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px">
<div class="card" style="display:flex;flex-direction:column;gap:12px"><h3 class="h3">Pair the box</h3>
<p class="ps" style="font-size:14px">On the box at the plant, run this, or type the code on its own page:</p>
<div class="inset tab" style="font-size:15px;padding:12px">opsedge pair RM2-4KD-9XT</div>
<span class="qs" style="line-height:1.5">The code works for 24 h. It brings the plant&#39;s name, template and settings, and needs the internet this once.</span></div>
<div class="card" style="display:flex;flex-direction:column;gap:12px"><h3 class="h3">Waiting for the box</h3>
<div style="display:flex;align-items:center;gap:10px"><span class="dot o"></span><span style="font-size:14px;color:var(--ink-gray-8)">Not paired yet</span></div>
<span class="qs" style="line-height:1.5">You can finish the wizard without the box. The plant shows as Never connected until it pairs, and its alarms start once data arrives.</span></div></div>"""
addplant('AddPlantEdge.dc.html', 3, [1, 2], 'Where will Abuja rice mill run?', 'Pick a setup, then pair the box. Pairing also links it to this ERPNext site.', pair_card, 'Back', 'Continue', 'AddPlantLayout.dc.html', 'Step 3: choose where the plant runs, then pair its box with a code.')

lay = f"""<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px">
<div class="card" style="display:flex;flex-direction:column;gap:8px;border:2px solid var(--ink-gray-9)"><h3 class="h3">Use the rice milling starter layout</h3><p class="ps">A milling line with 16 symbols, bound to the template's tag names. Move them to match the floor.</p></div>
<div class="card" style="display:flex;flex-direction:column;gap:8px"><h3 class="h3">Copy from Rice mill</h3><p class="ps">The Kano plant's layout v2. Tags are re-bound by name; anything missing is listed.</p></div>
<div class="card" style="display:flex;flex-direction:column;gap:8px"><h3 class="h3">Start blank</h3><p class="ps">Draw it later from the Process Flow, or by hand.</p></div></div>"""
addplant('AddPlantLayout.dc.html', 4, [1, 2, 3], 'Pick a starting layout', 'The plant screen shows this layout with live values. You can edit it any time.', lay, 'Back', 'Create plant', 'AddPlantDone.dc.html', 'Step 4: the first layout, from the template, another plant or blank.')

nx = lambda t, d, h, l: f'<div style="display:flex;justify-content:space-between;align-items:center;gap:16px;padding:10px 0"><span class="c" style="display:flex;flex-direction:column;gap:3px"><div class="t1">{t}</div><div class="m" style="white-space:normal;line-height:1.45">{d}</div></span>{a_btn(l, h)}</div>'
mk = lambda a, b: f'<div style="display:grid;grid-template-columns:170px minmax(0,1fr);gap:16px;align-items:center;min-height:44px;font-size:14px"><span style="color:var(--ink-gray-6)">{a}</span><span style="color:var(--ink-gray-8)">{b}</span></div>'
done = f"""<div style="display:flex;justify-content:space-between;align-items:center;gap:24px"><div style="display:flex;align-items:center;gap:14px"><span style="width:40px;height:40px;flex:0 0 40px;border-radius:20px;background:var(--surface-green-2);color:var(--ink-green-7);display:grid;place-items:center">{ic("check")}</span><div style="display:flex;flex-direction:column;gap:4px"><h2 class="h2" style="font-size:20px">Abuja rice mill is set up</h2><p class="ps">It shows as Never connected until its box pairs.</p></div></div>{a_btn("Open the plant", "PlantConnecting.dc.html", "solid")}</div>
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px;align-items:start"><section style="display:flex;flex-direction:column;gap:4px"><h3 class="h3">From the rice milling template</h3><div class="divy">{mk("Machines", "16, on the starter layout")}{mk("Tags", "61, waiting for the box")}{mk("Alarm definitions", "18, with cause and action")}{mk("Downtime reasons", "22")}{mk("Positions", "5, with their checks and kiosks")}</div></section>
<section style="display:flex;flex-direction:column;gap:4px"><h3 class="h3">What to do next</h3><div class="divy">{nx("Pair the box", "This also links it to this ERPNext site. To use another one, change it in Plant settings, Connector.", "AddPlantEdge.dc.html", "Show the code")}{nx("Invite people", "Give each person a position and a kiosk.", "SettingsPeople.dc.html", "Invite people")}{nx("Match the layout to the floor", "Move the machines to where they stand.", "LayoutRice.dc.html", "Edit layout")}</div></section></div>"""
i = AP.index('<div class="body wiz'); j = AP.index('>', i) + 1; e = balanced(AP, i)
save('AddPlantDone.dc.html', AP[:j] + stepper(5, [1, 2, 3, 4]) + done + AP[e - 6:], 'New plant · done', 'Add plant', 'Finished: what was created and what happens next.')

# ======================================================================= Plant settings · Connector
C = load('Settings.dc.html'); CL = load('SettingsCloud.dc.html')
PANEL = '<div style="display:flex;flex-direction:column;gap:32px;padding-top:24px">'
def in_panel(h, snip):
    if PANEL not in h: FAIL.append('panel'); return h
    return h.replace(PANEL, PANEL + snip, 1)
OKB = '<span class="bd green "><span class="dot g"></span>Connected</span>'
LINK = 'Last posted 08:45 · 0 records waiting · work orders checked 1 min ago'
WAIT = 'Waiting on the box</span>'
def waiting(h, n):
    i = h.index(WAIT); j = h.index('>0</span>', i); return h[:j] + '>' + n + '</span>' + h[j + 9:]
h = sub(sub(C, OKB, '<span class="bd amber "><span class="dot a"></span>No answer</span>'), LINK, 'Last posted 08:45 · 2 records waiting · tested 08:47')
h = in_panel(waiting(h, '2'), notice('red', 'alert-c', 'ERPNext did not answer the test at 08:47', 'The box is running and can reach the internet, but erp.ivarse.ng did not answer within 10 s. Work at the plant carries on. 2 records wait on the box and are sent when ERPNext answers.', a_btn('What is posted', 'CompanyERPNext.dc.html', 'ghost')))
save('ConnTestFailed.dc.html', h, 'Connector · test failed', 'Connector', 'Test now fails: the message says which side did not answer.')

h = sub(sub(C, OKB, '<span class="bd amber "><span class="dot a"></span>No internet</span>'), LINK, 'Last posted 08:33 · 37 records waiting · trying again every 30 s')
h = in_panel(waiting(h, '37'), notice('amber', 'wifi-off', 'No internet at Koyo 1 since 08:33', 'Screens, kiosks and alarms run from the plant&#39;s own box, so nothing stops here. 37 records wait and go to ERPNext in order when the link returns. New work orders arrive then too.'))
save('ConnERPDown.dc.html', h, 'Connector · no internet, records wait', 'Connector', 'No internet: the plant carries on and records for ERPNext wait on the box.')

h = sub(sub(C, OKB, '<span class="bd red "><span class="dot r"></span>Key refused</span>'), LINK, 'Last posted 08:41 · 5 records waiting · stopped until there is a new key')
h = in_panel(waiting(h, '5'), notice('red', 'lock', 'ERPNext refused Koyo 1&#39;s API key at 08:41', 'The key ending in a4f2 was replaced on ERPNext, or its user was turned off. The plant keeps working and 5 records wait. Make a new key on that ERPNext user and enter it here.', '<button type="button" class="btn solid">Replace key</button>'))
save('ConnKeyRefused.dc.html', h, 'Connector · ERPNext refused the key', 'Connector', 'A refused key stops posting for this plant only; entering a new one sends what waited.')

# The linked ERPNext has no Frappe Factory. That is optional, so the box needs its own offsite backup: Frappe 15's S3 Backup Settings.
# Frappe keeps no last run or failure for S3 (it only emails), so the status here is read from the bucket itself.
import s_settings as SS
def no_factory(backup, note=''):
    h = C
    INST = '<span class="bd green "><span class="dot g"></span>Installed</span>'
    h = sub(h, 'Version 0.9.0 is installed there too. That adds the all-plants pages and a place for backups.', 'Optional. It adds the all-plants pages and a place for backups; whoever runs that site can install it.')
    h = sub(h, INST, SS.KEY('<span class="bd gray ">Not installed</span>' + btn('Check again')))
    a = h.index('<span style="display:block;font-size:14px;font-weight:500;color:var(--ink-gray-8)">Show Koyo 1 on the all-plants pages</span>')
    a = h.rindex('<div style="display:flex;align-items:center;gap:32px;padding:14px 0">', 0, a); e = h.index('</section>', a)
    h = h[:a] + '</div></section>' + SS.section('Backup of this box', backup) + h[e + len('</section>'):]
    return in_panel(h, note) if note else h
S3 = 's3.eu-west-1.amazonaws.com · koyo-1-backup'
def s3_rows(desc, badge, now=True):
    return [SS.row('Newest copy in the bucket', desc, SS.KEY(badge + (btn('Back up now') if now else ''))),
            SS.row('Bucket', 'The box sends to it with its own key. Old copies stay until the bucket&#39;s own rules remove them.', SS.KEY(f'<span class="qs tab" style="color:var(--ink-gray-8)">{S3}</span>' + btn('Edit'))),
            SS.row('How often', 'Runs just after midnight. Weekly runs on Sundays, monthly on the 1st.', SS.pick('Daily')),
            SS.row('Include files', 'Photos and certificates go along with the records. Readings are not part of this backup.', '<span class="sw on"></span>'),
            SS.row('Encrypt the copy', 'Covers the records and files. The site&#39;s settings file goes along unencrypted and holds the key, so keep the bucket private.', '<span class="sw on"></span>'),
            SS.row('If a copy fails', 'Frappe emails the error to this address.', SS.fact('ngozi.e@koyo1.ng'))]
h = no_factory([SS.row('Offsite copy', 'The only copy of Koyo 1&#39;s records is on this box. Frappe can send one to Amazon S3, or to other storage that works the same way.', '<span class="bd amber "><span class="dot a"></span>Not set up</span>')],
               notice('amber', 'alert-t', 'Koyo 1 has no backup outside the plant', 'Frappe Factory isn&#39;t installed on erp.ivarse.ng, so there is no nightly backup there. If this box is lost, records that were not posted to ERPNext are lost with it.', '<button type="button" class="btn solid">Set up backup</button>'))
save('ConnNoFactory.dc.html', h, 'Connector · Frappe Factory not on the ERPNext site, no backup', 'Connector', 'The linked ERPNext has no Frappe Factory, which is optional. Posting works; the box needs a backup of its own.')
h = no_factory(s3_rows('Today at 00:04 · 212 MB · the next one runs tonight', '<span class="bd green "><span class="dot g"></span>Done 00:04</span>'))
save('ConnBackup.dc.html', h, 'Connector · box backed up to S3 storage', 'Connector', 'Without Frappe Factory on ERPNext, Frappe backs the box up to S3 storage each night.')
h = no_factory(s3_rows('Yesterday at 00:04 · 211 MB · nothing arrived last night', '<span class="bd red "><span class="dot r"></span>Failed</span>', False),
               notice('red', 'alert-c', 'Last night&#39;s backup did not reach the bucket', 'The newest copy there is from 21 Nov at 00:04. Records since then are only on this box. Frappe emailed the error to ngozi.e@koyo1.ng, and the next try is tonight.', '<button type="button" class="btn solid">Back up now</button>'))
save('ConnBackupFailed.dc.html', h, 'Connector · backup to S3 storage failed', 'Connector', 'Last night the copy did not arrive: how old the newest one is, and a way to run it now.')

h = sub(CL, OKB, '<span class="bd red "><span class="dot r"></span>Down 14 min</span>')
h = sub(h, 'OpsEdge K1 · v0.4.2 · connected 3 h 12 min · 0 messages waiting', 'OpsEdge K1 · last message 08:33 · the box is buffering, about 8,400 messages waiting')
h = in_panel(h, notice('amber', 'wifi-off', 'The uplink from Koyo 1 is down', 'Since 08:33. Frappe Factory for this plant runs on the ERPNext site, so screens show values from 08:33. The box keeps reading, sounds alarms and holds up to 7 days; kiosks queue what is entered.'))
save('ConnUplinkDown.dc.html', h, 'Connector · on the ERPNext site, uplink down', 'Connector', 'On the ERPNext site, uplink down: the buffer fills on the box and screens say how old the data is.')

h = sub(CL, '<span class="grow tab">K1-7QF-2M9</span>', '<span class="grow tab" style="color:var(--ink-gray-5);text-decoration:line-through">K1-7QF-2M9</span>')
h = in_panel(h, notice('amber', 'clock', 'The pairing code expired', 'K1-7QF-2M9 was made yesterday at 08:12 and was never used. Codes work for 24 h. Make a new one and run opsedge pair on the box.', '<button type="button" class="btn solid">New code</button>'))
save('ConnCodeExpired.dc.html', h, 'Connector · on the ERPNext site, pairing code expired', 'Connector', 'An unused pairing code expires after 24 h; a new one is one click.')

h = sub(C, 'https://koyo1.factory.local</span>', 'https://plant1.koyo.local</span>')
k = h.find('<div class="sdp"'); e = balanced(h, k)
bar = '<div style="position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 20px;border-top:1px solid var(--outline-gray-1);background:var(--surface-base)"><span style="font-size:14px;color:var(--ink-gray-8)">Unsaved: the plant&#39;s address changed. Screens and tablets open the new one after you save.</span><span style="display:flex;gap:8px"><button type="button" class="btn ghost">Discard</button><button type="button" class="btn solid">Save</button></span></div>'
h = h[:e - 6] + bar + h[e - 6:]
save('ConnUnsaved.dc.html', h, 'Connector · unsaved changes', 'Connector', 'A changed field shows a save bar; closing asks before discarding.')

# ======================================================================= Edge box
ES = load('EdgeStatus.dc.html')
h = sub(ES, '>Connected</span><span class="d">for 3 h 12 min</span>', '><span style="color:var(--ink-red-7)">Down</span></span><span class="d">since 08:33, trying every 30 s</span>')
h = sub(h, '>0</span><span class="d">for ERPNext</span>', '>37</span><span class="d">for ERPNext</span>')
h = into_body(h, notice('amber', 'wifi-off', 'Cannot reach erp.ivarse.ng', 'The internet connection at the plant is down. Frappe Factory, the kiosks and alarms run on this box and carry on; records for ERPNext wait here and are sent in order when it connects.', '<button type="button" class="btn">Try GSM backup</button>'))
h = sub(h, 'erp.ivarse.ng · 0 waiting · last posted 08:45', 'Trying erp.ivarse.ng again · 37 waiting')
h = sub(h, '<span class="dot g"></span> ERPNext connected', '<span class="dot r"></span> ERPNext link down')
save('EdgeUplinkDown.dc.html', h, 'Edge box · no link to ERPNext', 'Edge box', 'No internet, seen from the box: records for ERPNext wait, the plant carries on.')

h = sub(ES, '<span style="color:var(--ink-gray-8)">08:46:12 WAT · synced to pool.ntp.org 4 min ago</span><span><span class="bd green ">OK</span>', '<span style="color:var(--ink-gray-8)">08:46:12 WAT · not synced for 3 days · may be 4 min off</span><span><span class="bd red ">Not synced</span>')
h = into_body(h, notice('red', 'clock', 'Posting to ERPNext is paused until the clock is synced', 'A wrong time would put stops and trips in the wrong shift, so records wait on this box. Allow UDP 123 to pool.ntp.org, or set the plant router as the time server.', '<button type="button" class="btn">Set time server</button>'))
h = sub(h, '<span class="dot g"></span> ERPNext connected', '<span class="dot a"></span> Posting paused')
h = sub(h, '>Connected</span><span class="d">for 3 h 12 min</span>', '>Paused</span><span class="d">until the clock is synced</span>')
h = sub(h, '>0</span><span class="d">for ERPNext</span>', '>12</span><span class="d">for ERPNext</span>')
h = sub(h, 'erp.ivarse.ng · 0 waiting · last posted 08:45', 'Paused · 12 waiting')
save('EdgeClockUnsynced.dc.html', h, 'Edge box · clock not synced', 'Edge box', 'With the clock unsynced the box keeps reading but holds back records for ERPNext.')

EP = load('EdgePair.dc.html')
k = EP.find('<div class="body"'); j = EP.index('>', k) + 1; e = balanced(EP, k)
nr = lambda a, b, c: f'<div class="prow" style="grid-template-columns:130px minmax(0,1fr) auto;min-height:44px"><span>{a}</span><span>{b}</span><span style="justify-self:end">{bd(c, "green" if c in ("Up", "Reached") else "gray")}</span></div>'
unp = f"""<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px;align-items:start"><section style="display:flex;flex-direction:column;gap:16px">
<h2 class="h2">Set up this box for a plant</h2><p class="ps" style="font-size:14px;line-height:1.5">Get a code from Frappe Factory → Plants → Add plant, then type it here. The box installs that plant&#39;s Frappe Factory with its template, and runs it from then on without needing the internet.</p>
<label class="fl"><span class="lab">Pairing code</span><span class="in focus" style="height:40px;font-size:16px"><span class="grow tab">RM2-</span></span></label>
<div><button type="button" class="btn solid">Pair</button></div></section>
<section style="display:flex;flex-direction:column;gap:8px"><h2 class="h2">Network</h2><div class="divy">{nr("Plant LAN", "eth0 · 192.168.20.14 by DHCP", "Up")}{nr("PLC network", "eth1 · no cable", "Down")}{nr("Internet", "Needed for this step only", "Reached")}</div></section></div>"""
h = EP[:j] + unp + EP[e - 6:]
h = sub(h, '<span class="dot g"></span> ERPNext connected', '<span class="dot o"></span> Not paired')
h = sub(sub(sub(h, '>OpsEdge K1</span>', '>OpsEdge</span>'), '>Koyo 1 · edge box</span>', '>New box</span>'), '>K1</span>', '>OE</span>')
save('EdgeUnpaired.dc.html', h, 'Edge box · first boot, not paired', 'Edge box', 'First boot: the only job is to enter the pairing code.')

EL = load('EdgeLogs.dc.html')
h = into_body(EL, notice('blue', 'refresh', 'Installing OpsEdge 0.4.3 · step 3 of 4', 'Nothing was waiting for ERPNext, so the update started at 09:00. The agent is back on 0.4.3 and reading; the ERPNext link is restarting now. If any service fails to start, the box goes back to 0.4.2 by itself.'))
h = sub(h, '<button type="button" class="btn solid">Install 0.4.3</button>', '<button type="button" class="btn" disabled aria-busy="true">Installing 0.4.3</button>')
save('EdgeUpdating.dc.html', h, 'Edge box · update installing', 'Edge box', 'An update in progress, with the automatic rollback stated.')

ED = load('EdgeDevices.dc.html')
h = re.sub(r'(<span class=c>DSE-7320 · generator</span>.*?)<span class="bd green "><span class="dot g"></span>Online</span>', r'\1<span class="bd red "><span class="dot r"></span>Offline · 12 min</span>', ED, count=1, flags=re.S)
h = into_body(h, notice('red', 'cpu', 'DSE-7320 generator controller stopped answering', 'Since 08:34 on /dev/ttyUSB0 (id 10): 24 timeouts in a row. EM-1 on the same port still answers, so check the controller end of the RS-485 cable. Its 9 tags show as Bad in Frappe Factory.'))
save('EdgeDeviceOffline.dc.html', h, 'Edge box · device offline', 'Edge box', 'One device stops answering: which port, since when, and what still works.')

SC = load('EdgeScan.dc.html')
k = SC.find('<div class="list">'); e = balanced(SC, k)
h = SC[:k] + ui.empty('search', 'Nothing new answered on 10.0.2.0/24', '254 addresses tried on Modbus TCP and OPC UA. Check the device is on this network, or scan the serial port.') + SC[e:]
h = sub(h, 'Finished 08:40 · 254 addresses · 5 devices · reads only, never writes', 'Finished 08:52 · 254 addresses · 0 devices · reads only, never writes')
h = sub(h, 'eth1 · 10.0.1.0/24', 'eth1 · 10.0.2.0/24')
i = h.index('<section class="sec " style="gap:12px"><div class="sh"><div class="sl"><h2 class="h2">10.0.1.12'); h = h[:i] + h[h.index('</div></main></div>', i):]
save('EdgeScanEmpty.dc.html', h, 'Edge box · scan found nothing', 'Edge box', 'A scan that finds nothing says what it tried and what to check.')

LG = load('EdgeLogin.dc.html')
h = sub(LG, '<a href="EdgeStatus.dc.html" class="btn solid" style="height:36px;justify-content:center;text-decoration:none">Log in</a>',
        notice('red', 'lock', 'Locked for 15 minutes', '5 wrong passwords for ibrahim.k. Try again at 09:02, or reset the password on the box with opsedge user passwd.') + '<button type="button" class="btn solid" style="height:36px" disabled>Log in</button>')
save('EdgeLocked.dc.html', h, 'Edge box · login locked', 'Edge box', 'Local logins lock after five wrong passwords, with the way to reset on the box.')

# ======================================================================= Devices and tags
DV = load('Devices.dc.html')
h = sub(DV, '<h2 class="h2" style="font-size:18px">PLC-1</h2><span class="bd green "><span class="dot g"></span>Online</span>', '<h2 class="h2" style="font-size:18px">PLC-1</h2><span class="bd red "><span class="dot r"></span>Offline · 6 min</span>')
h = into_body(h, notice('red', 'cpu', 'OpsEdge K1 cannot reach PLC-1', 'No reply from 192.168.10.20:502 since 08:40. Its 48 tags show their last values marked Bad; interlocks in the PLC are not affected. The edge page shows the error.', a_btn('Open edge page', 'EdgeDevices.dc.html', 'ghost', 'ext')))
h = re.sub(r'<span class="dot g"></span>Good', '<span class="dot r"></span>Bad', h)
k = h.find('<div class="t1">PLC-1</div>')
save('DevicesOffline.dc.html', h, 'Devices · PLC offline', 'Devices and tags', 'A device that stops answering marks its tags Bad and points to the edge page.')

h = re.sub(r'(AT-302\.COND.*?)<span class="dot g"></span>Good', r'\1<span class="dot r"></span><span style="color:var(--ink-red-7);font-weight:500">Bad · out of range</span>', DV, count=1, flags=re.S)
h = into_body(h, notice('amber', 'alert-t', 'AT-302.COND reads 0, outside 0.5 – 2,000 µS/cm', 'Marked Bad since 08:41, so its alarm definitions are paused and trends show a gap. Usually a loose 4–20 mA loop at the analyser.'))
save('DevicesBadTag.dc.html', h, 'Devices · bad quality tag', 'Devices and tags', 'A value outside the sensor range is marked Bad and pauses its alarms.')

h = into_body(DV, notice('blue', 'search', '2 devices found by OpsEdge K1', 'From the scan at 08:40: 10.0.1.12 (Modbus TCP, registers 40001–40120) and opc.tcp://10.0.1.40:4840 (Siemens S7-1200, 46 nodes). Add them and pick their tags here.', '<button type="button" class="btn">Review 2</button><button type="button" class="btn ghost">Dismiss</button>'))
save('DevicesSuggestions.dc.html', h, 'Devices · scan suggestions', 'Devices and tags', 'Devices the edge box found arrive as suggestions to review.')

rows = [('v41', '22 Nov · 07:58', 'Ngozi E.', 'AT-401 alert 5.0 µg/L, deadband 0.3', 'Applied 07:58:30'), ('v40', '20 Nov · 16:10', 'Ngozi E.', 'Added LT-901 diesel level (MQTT)', 'Applied 16:10:41'),
        ('v39', '18 Nov · 09:02', 'Ibrahim K.', 'DP-102 poll 5 s', 'Applied 09:03:02'), ('v38', '14 Nov · 12:20', 'Ngozi E.', 'IL-01 trip mirror for AT-401', 'Applied 12:20:15')]
tbl = '<div style="padding:12px 20px 0"><div class="list"><div class="lh" style="grid-template-columns:56px 130px 100px minmax(0,1fr) 120px"><span>Version</span><span>Saved</span><span>By</span><span>Change</span><span>On the box</span></div>' + ''.join(f'<div class="lr" style="grid-template-columns:56px 130px 100px minmax(0,1fr) 120px;min-height:44px;cursor:default"><span class="tab">{a}</span><span class="tab qs">{b}</span><span>{c}</span><span class="c qs" style="color:var(--ink-gray-7)">{d}</span><span class="qs">{e}</span></div>' for a, b, c, d, e in rows) + '</div></div>'
h = overlay(DV, dhead('Config versions · OpsEdge K1', 'Every save to devices, tags or alarm definitions makes a version. The box applies each one whole.', 'Devices.dc.html') + tbl + dfoot('Restoring an old version makes it the newest one.', a_btn('Close', 'Devices.dc.html', 'ghost'), '<button type="button" class="btn">Restore v40</button>'), 'Devices.dc.html', 760, 110)
save('DevicesConfigHistory.dc.html', h, 'Devices · config versions', 'Devices and tags', 'The history of config versions sent to the box, with restore.')


if __name__ == '__main__':
    print(len(OUT), 'states'); print('FAILED:', FAIL)
    json.dump(OUT, open('states.json', 'w'))
