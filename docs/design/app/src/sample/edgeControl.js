// Turning machines on and off, in OpsEdge only. OpsEdge asks, the PLC decides: it
// can refuse, and interlocks and the emergency stop never pass through here. A
// machine reads On or Off only from its own running tag, never from the command.
//
// In the app: `Device Command` with its statuses, kept on the box and read by
// Frappe Factory for the device's activity, and `Driver.write` on the agent.
//   control.request(action, devices, reason), control.approve(name),
//   control.reject(name), control.halt(run)
// HERE NOTHING IS SWITCHED: the PLC's answers are made up, from `needs` below.
import { computed, reactive, ref } from 'vue'
import { here } from './edge'

// ---- People. Local accounts of the box, so this works without the internet.
export const accounts = [
  { user: 'ngozi.e', name: 'Ngozi E.', job: 'Plant head' },
  { user: 'musa.a', name: 'Musa A.', job: 'Shift supervisor' },
  { user: 'ibrahim.k', name: 'Ibrahim K.', job: 'Plant engineer' },
]
export const session = reactive({ user: 'musa.a' })
export const me = computed(() => accounts.find((a) => a.user === session.user) ?? accounts[2])

// ---- The machines that have an on and off, in the order the plant starts them.
// Sensors, valves and tanks have none. `wait` is a sample value, in seconds.
const M = (code, title, line, more = {}) => ({ code, title, line, on: true, at: '06:02', mode: 'Remote', why: '', allowed: true, inAll: true, wait: 2, needs: [], pending: null, failed: '', ...more })
const trip = { on: false, at: '08:14', mode: 'Tripped', why: 'Interlock IL-01. Key KS-401 resets it after quality releases the water' }
const koyo = () => [
  M('BH-1', 'Borehole pump', 'sachet'), M('P-101', 'Raw water pump', 'sachet'), M('DS-1', 'Antiscalant dosing pump', 'sachet', { needs: ['P-101'] }), M('P-201', 'High pressure pump', 'sachet', { needs: ['P-101', 'DS-1'], wait: 4 }),
  M('UV-301', 'UV unit', 'sachet', { wait: 4 }), M('P-301', 'Transfer pump', 'sachet', { needs: ['UV-301'] }), M('DP-A', 'Mineral dosing pumps', 'sachet', { needs: ['P-301'] }), M('P-401', 'Fill pump', 'sachet', { needs: ['P-301'], ...trip }),
  ...Array.from({ length: 10 }, (_, i) => M(`F${i + 1}`, `Filler ${i + 1}`, 'sachet', { needs: ['P-401'], wait: 1, ...trip, ...(i === 8 && { at: '05:32', mode: 'Locked out', why: 'LOTO-031, held by Ibrahim K. for MNT-0088' }) })),
  M('P-501', 'Recycle pump', 'sachet', { inAll: false, at: '08:15' }), M('GEN-1', 'Generator', 'sachet', { inAll: false, at: '07:40', why: 'The changeover switch starts and stops it with the grid', mode: 'Automatic' }),
]
// The same plant at the start of a shift: everything off, and four that will not start.
const morning = () => koyo().map((m) => ({
  ...m, on: m.code === 'GEN-1', at: '05:48', ...(m.mode === 'Tripped' && { mode: 'Remote', why: '' }),
  ...({ F2: { refuses: 'its guard door is open' }, F4: { stuck: true }, F7: { mode: 'No answer', why: 'It has not answered since 05:51, so nobody can say if it runs' }, 'P-501': { mode: 'Local', why: 'Its switch at the machine is on Local' } })[m.code],
}))
const oil = () => [
  // A line that carries solids starts from its end, so nothing piles up.
  M('DO-1', 'Deodorizer', 'refined', { wait: 4 }), M('BL-1', 'Bleacher', 'refined'), M('NT-1', 'Neutralizer', 'refined'), M('FP-1', 'Filter press', 'refined', { mode: 'Local', why: 'Its switch at the machine is on Local' }),
  M('EX-1', 'Expeller 1', 'refined'), M('EX-2', 'Expeller 2', 'refined'), M('EX-3', 'Expeller 3', 'refined', { on: false, at: '07:41', mode: 'Tripped', why: 'Motor overload. Find the cause, then reset it at the starter' }),
  M('CK-1', 'Cooker', 'refined', { needs: ['EX-1'], wait: 4 }), M('SC-1', 'Screw conveyor', 'refined', { needs: ['CK-1'] }), M('CL-1', 'Pre-cleaner', 'refined', { needs: ['SC-1'] }), M('E-1', 'Bucket elevator 1', 'refined', { needs: ['CL-1'] }),
  M('CT-1', 'Cartoner', 'bottled'), M('LB-1', 'Labeller', 'bottled', { needs: ['CT-1'] }), M('CP-1', 'Capper', 'bottled', { needs: ['LB-1'] }), M('BF-1', 'Bottle filler', 'bottled', { needs: ['CP-1'] }),
  M('BO-1', 'Steam boiler', '', { inAll: false, mode: 'Automatic', why: 'Its own controller keeps the pressure' }),
]
const C = (at, who, action, what, reason, result, note = '', more = {}) => ({ name: `CMD-${more.no}`, at, who, action, what, reason, result, note, approved: '', ...more })
const past = {
  'koyo-1': [C('08:15', 'Musa A.', 'Turn on', 'P-501', 'Water in T5 goes back through the resin', 'Done', 'On in 2 s', { no: 218 }), C('08:14', 'Musa A.', 'Turn on', 'P-401', 'Try the line again', 'Refused by the PLC', 'IL-01 has tripped', { no: 217 }), C('06:02', 'Musa A.', 'Turn on all', '18 machines', 'Start of shift', '17 of 18 done', 'F9: heater under 130 °C', { no: 216 }), C('Yesterday, 21:56', 'Bola N.', 'Turn off all', '18 machines', 'Cleaning', 'Done', '', { no: 215 }), C('Yesterday, 16:41', 'Ngozi E.', 'Turn off', 'F6', 'Seal temperature drifts', 'No confirmation', 'Its running tag stayed on. Stopped by hand at the machine', { no: 214 })],
  'oil-mill': [C('06:04', 'Musa A.', 'Turn on Bottled oil', '4 machines', 'Start of shift', 'Done', '', { no: 88 }), C('06:01', 'Musa A.', 'Turn on Refined oil', '11 machines', 'Start of shift', '10 of 11 done', 'FP-1: its switch is on Local', { no: 87 })],
}
const plants = reactive({})
const make = (key) => {
  const [box, moment] = key.split('/')
  return {
    machines: box === 'oil-mill' ? oil() : moment === 'morning' ? morning() : koyo(),
    lines: box === 'oil-mill' ? [{ code: 'refined', title: 'Refined oil' }, { code: 'bottled', title: 'Bottled oil' }] : [],
    commands: [...(moment === 'approval' ? [C('08:44', 'Musa A.', 'Turn off all', '7 machines', 'Cleaning', 'Waiting for approval', '', { no: 219, approved: 'Nobody yet', ask: { on: false } })] : []), ...past[box].map((c) => ({ ...c }))],
    // Who may switch, and what a command needs, are the box's own settings.
    settings: { on: moment !== 'off', approval: moment === 'approval' ? 'group' : 'none', reverse: true, timeout: 10, rights: { 'ngozi.e': true, 'musa.a': true, 'ibrahim.k': false }, by: 'Ngozi E., 3 Nov' },
    run: null,
  }
}
// `wait` is kept short here, so that a demo does not take minutes.
// PREVIEW ONLY: ?state= opens another moment, which stays from page to page.
export const moments = ['morning', 'off', 'approval']
export const moment = ref('')
export const current = () => {
  const key = `${here.value}/${here.value === 'koyo-1' ? moment.value : ''}`
  plants[key] ??= make(key)
  return plants[key]
}
export const maySwitch = (p) => p.settings.on && p.settings.rights[session.user]

// ---- What a machine shows
export const stateOf = (m) => m.pending ?? (m.failed ? 'No confirmation' : m.mode === 'No answer' || m.mode === 'Tripped' || m.mode === 'Locked out' ? m.mode : m.on ? 'On' : 'Off')
export const themes = { On: 'green', Off: 'gray', Starting: 'blue', Stopping: 'blue', 'No confirmation': 'amber', Tripped: 'red', 'Locked out': 'amber', 'No answer': 'red' }
// Why it can't be switched to `on` from here, or an empty text.
export const blocked = (m, on) => {
  if (!m.allowed) return 'Switching it from here is off, under Control settings'
  if (m.mode === 'Tripped') return on ? m.why : 'It is off already'
  if (m.mode !== 'Remote') return m.why
  return m.on === on && !m.failed ? `It is ${on ? 'on' : 'off'} already` : ''
}

// ---- The path of a command
const wait = (s) => new Promise((done) => setTimeout(done, s * 1000))
let next = 300
const log = (p, values) => {
  p.commands.unshift({ name: `CMD-${next++}`, at: '08:46', who: me.value.name, approved: '', note: '', result: 'Sent', ...values })
  return p.commands[0]
}
// What the PLC answers: nothing, or why it refuses. Made up here.
const refusal = (p, m, on) => {
  const by = (code) => p.machines.find((x) => x.code === code)
  if (on && m.refuses) return m.refuses
  const missing = on && m.needs.find((c) => !by(c).on)
  if (missing) return `${missing} isn’t running`
  const user = !on && p.machines.find((x) => x.needs.includes(m.code) && x.on)
  return user ? `${user.code} still runs and needs it` : ''
}
// One machine: asked, answered, then confirmed by its running tag, or not.
async function turn(p, m, on) {
  m.failed = ''
  m.pending = on ? 'Starting' : 'Stopping'
  await wait(0.4)
  const no = refusal(p, m, on)
  if (no) {
    m.pending = null
    m.said = `The PLC refused at 08:46: ${no}`
    return { result: 'Refused by the PLC', note: no }
  }
  m.said = ''
  await wait(m.stuck ? 1.6 : 0.8)
  m.pending = null
  if (m.stuck) {
    m.failed = `${on ? 'Start' : 'Stop'} was sent, but its running tag did not change in ${p.settings.timeout} s. Look at the machine`
    return { result: 'No confirmation', note: `Its running tag did not change in ${p.settings.timeout} s` }
  }
  m.on = on
  m.at = '08:46'
  return { result: 'Done', note: `${on ? 'On' : 'Off'} in ${m.wait} s` }
}

// Which machines a group command reaches, in order, and which it leaves out.
export function planOf(p, on, line = null) {
  const all = p.machines.filter((m) => (line ? m.line === line : true))
  const ordered = on || !p.settings.reverse ? all : [...all].reverse()
  const out = ordered.filter((m) => !m.inAll || blocked(m, on))
  return { go: ordered.filter((m) => !out.includes(m)), out: out.filter((m) => m.on !== on || m.mode === 'No answer').map((m) => ({ code: m.code, title: m.title, why: m.inAll ? blocked(m, on) : 'Not part of all on and off. Switch it by itself' })) }
}

const needsApproval = (p, group) => p.settings.approval === 'every' || (p.settings.approval === 'group' && group)
// Starts a command, or leaves it waiting for a second person.
export function request(p, { on, code, line, reason }) {
  const group = !code
  const title = line ? p.lines.find((l) => l.code === line).title : 'all'
  const verb = on ? 'Turn on' : 'Turn off'
  const what = group ? `${planOf(p, on, line).go.length} machines` : code
  const command = log(p, { action: group ? `${verb} ${title}` : verb, what, reason, ask: { on, code, line } })
  if (needsApproval(p, group)) {
    Object.assign(command, { result: 'Waiting for approval', approved: 'Nobody yet' })
    return command
  }
  send(p, command)
  return command
}
export function approve(p, command) {
  command.approved = me.value.name
  send(p, command)
}
export const reject = (p, command) => Object.assign(command, { result: 'Not approved', note: `By ${me.value.name}` })

async function send(p, command) {
  const { on, code, line } = command.ask
  command.result = 'Sent'
  if (code) return void Object.assign(command, await turn(p, p.machines.find((m) => m.code === code), on))
  const { go, out } = planOf(p, on, line)
  p.run = { on, title: command.action, total: go.length, at: 0, now: '', done: [], left: out, halted: false, over: false, command: command.name }
  const run = p.run
  for (const m of go) {
    if (run.halted) {
      run.left.push({ code: m.code, title: m.title, why: 'Halted before its turn' })
      continue
    }
    run.now = m.code
    const { result, note } = await turn(p, m, on)
    run.at++
    result === 'Done' ? run.done.push(m.code) : run.left.push({ code: m.code, title: m.title, why: result === 'Done' ? '' : `${result}: ${note}` })
    if (!run.halted) await wait(Math.min(0.6, m.wait * 0.15))
  }
  Object.assign(run, { over: true, now: '' })
  const missed = go.length - run.done.length
  Object.assign(command, { result: run.halted ? `Halted, ${run.done.length} of ${go.length} done` : missed ? `${run.done.length} of ${go.length} done` : 'Done', note: run.left.filter((l) => go.some((m) => m.code === l.code)).map((l) => `${l.code}: ${l.why.replace(/^[^:]+: /, '')}`).slice(0, 2).join('. ') })
}
export const halt = (p) => p.run && (p.run.halted = true)
