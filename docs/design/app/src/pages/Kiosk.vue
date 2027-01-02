<script setup>
import { Alert, Avatar, Badge, Button, Dialog, Dropdown, FormControl, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import FormDialog from '@/components/FormDialog.vue'
import KioskScreen from '@/components/Kiosk/KioskScreen.vue'
import PinPad from '@/components/Kiosk/PinPad.vue'
import { useKioskWork } from '@/composables/kioskWork'
import { isPhone } from '@/composables/screen'
import { hasBox } from '@/data/hmi'
import { kioskById, kioskLive, peopleOf } from '@/data/kiosks'
import { plantById } from '@/data/plants'
import { crewAt, hoursOf, shiftAt, today } from '@/data/shifts'
import { useKioskSession } from '@/stores/kiosk'

// The tablet at the plant. One person at a time: name, then PIN; a person with
// two positions says which one; then the blocks of that position.
const props = defineProps({ kiosk: { type: String, required: true } })
const route = useRoute()
const router = useRouter()
const profile = computed(() => kioskById(props.kiosk))
const people = computed(() => peopleOf(profile.value))
// The people with this shift come first: HRMS's Shift Assignment, or the app's own.
// The rest are one tap away, since people swap shifts.
const everyone = ref(false)
const now = shiftAt(today('08:46'))
const working = computed(() => crewAt(profile.value.plant, today('08:46')).map((r) => r.employee))
const listed = computed(() => (everyone.value || !people.value.some((p) => working.value.includes(p.name)) ? people.value : people.value.filter((p) => working.value.includes(p.name))))
const live = computed(() => kioskLive(props.kiosk, route.query.state))
const offline = computed(() => route.query.state === 'offline')
const boxed = computed(() => hasBox(profile.value?.plant))
const session = useKioskSession(props.kiosk)

// Signing in
const picked = ref(null)
const pin = ref('')
const password = ref('')
const fresh = ref(null) // the first PIN of a new person, to repeat
const pick = (p) => ((picked.value = p), (pin.value = ''), (password.value = ''), (fresh.value = null), (wrong.value = 0))
const wrong = ref(0)
const locked = computed(() => wrong.value >= 5)
const enter = () => {
  if (picked.value.first && fresh.value === null) return ((fresh.value = pin.value), (pin.value = ''))
  if ((picked.value.first && fresh.value !== pin.value) || pin.value === '000000') return (wrong.value++, (pin.value = ''))
  session.person = picked.value
  session.position = picked.value.positions.length > 1 ? null : picked.value.positions[0]
  picked.value = null
}
const leave = () => {
  session.person = session.position = null
  closing.value = false
}
const choosing = computed(() => session.person && !session.position)
const screen = computed(() => (!session.person ? 'names' : choosing.value ? 'positions' : 'work'))

// Forms
const { form, open, ask, saved, press, reason } = useKioskWork(profile, live, computed(() => session.person?.name), computed(() => session.position))

const idle = ref(false)
const closing = ref(false)
watch(screen, (now) => {
  if (now !== 'work') return
  idle.value = route.query.state === 'idle'
  closing.value = route.query.state === 'closing'
}, { immediate: true })
const menu = computed(() => [
  ...(session.person?.positions.length > 1 ? [{ label: 'Switch position', icon: 'lucide-repeat', onClick: () => (session.position = null) }] : []),
  { label: 'Close this kiosk', icon: 'lucide-power', onClick: () => (closing.value = true) },
  { label: 'Log out', icon: 'lucide-log-out', onClick: leave },
])
const shut = () => ((closing.value = false), leave(), toast.success('Kiosk closed'), router.push({ name: 'KioskOpen' }))
const plant = computed(() => plantById[profile.value?.plant]?.name ?? 'Lagos bakery')
</script>

<template>
  <EmptyState v-if="!profile" icon="lucide-tablet" title="This kiosk doesn’t exist" text="Ask the plant head to add it under Kiosks." />
  <div v-else class="flex h-full flex-col">
    <header class="flex shrink-0 items-center gap-3 border-b border-outline-gray-1 px-3 py-3 sm:px-5">
      <div class="min-w-0 flex-1">
        <h1 class="truncate text-xl-semibold text-ink-gray-9">{{ profile.title }}</h1>
        <p class="mt-1 truncate text-base text-ink-gray-5">{{ plant }}, {{ live.place }}</p>
      </div>
      <Badge size="lg" :theme="offline ? 'amber' : 'green'" :label="!offline ? 'Online' : boxed ? 'Working without internet' : 'Not connected'" />
      <span class="text-xl-semibold tabular-nums text-ink-gray-8">08:46</span>
      <Dropdown v-if="session.person" align="end" :options="menu">
        <Button size="lg" icon-right="lucide-chevron-down" :label="session.position && !isPhone ? `${session.person.name}, ${session.position}` : session.person.name" />
      </Dropdown>
    </header>

    <div class="flex min-h-0 flex-1 flex-col" :class="screen !== 'work' && 'overflow-y-auto'">
      <div v-if="screen === 'names'" class="grid gap-10 p-5 md:grid-cols-[minmax(0,1fr)_24rem]">
        <section>
          <h2 class="text-xl-semibold text-ink-gray-9">Who is working here?</h2>
          <p class="mt-1.5 text-p-base text-ink-gray-6">{{ now.shift }} shift, {{ hoursOf(now.shift) }}. Tap your name, then enter your PIN.</p>
          <ul class="mt-5 space-y-2">
            <li v-for="p in listed" :key="p.name">
              <Button class="!h-16 w-full !justify-start !px-4" size="lg" :variant="picked?.name === p.name ? 'outline' : 'subtle'" :aria-pressed="picked?.name === p.name" @click="pick(p)">
                <template #prefix><Avatar :label="p.name" size="2xl" /></template>
                <span class="flex flex-col items-start gap-1">
                  <span class="text-lg-medium text-ink-gray-8">{{ p.name }}</span>
                  <span class="text-base text-ink-gray-5">{{ p.positions.join(', ') }}</span>
                </span>
                <template v-if="p.first" #suffix><Badge class="ms-auto" theme="amber" label="No PIN yet" size="lg" /></template>
              </Button>
            </li>
          </ul>
          <Button v-if="listed.length < people.length" class="mt-3" size="lg" variant="ghost" icon-left="lucide-users" label="Show people of other shifts" @click="everyone = true" />
          <p class="mt-5 text-p-base text-ink-gray-5">Not in the list? The plant head adds people on this kiosk’s record.</p>
        </section>
        <section v-if="picked">
          <h2 class="text-xl-semibold text-ink-gray-9">{{ picked.name }}</h2>
          <p class="mt-1.5 text-p-base text-ink-gray-6">{{ picked.user }}{{ picked.until ? `, signed in on this kiosk until ${picked.until}` : '' }}</p>
          <Alert v-if="locked" class="mt-5" theme="red" title="Too many wrong PINs" :description="`${picked.name} is locked on every kiosk of this plant until 09:02. A Factory Manager can unlock them sooner in Plant settings.`" :dismissible="false" />
          <template v-else-if="picked.first && !session.checked">
            <div class="mt-5 space-y-4">
              <FormControl label="Frappe user" type="text" size="lg" :model-value="picked.user" disabled />
              <FormControl v-model="password" label="Frappe password" type="password" size="lg" :description="`Asked once every 7 days on this kiosk.${boxed ? ' It is checked at the plant, so it works without the internet.' : ''}`" />
              <Button class="!h-12 w-full" size="lg" variant="solid" label="Next, choose a PIN" :disabled="!password" @click="session.checked = true" />
            </div>
          </template>
          <template v-else>
            <p class="mb-3 mt-5 text-base-medium text-ink-gray-7">{{ picked.first ? (fresh === null ? 'Choose a PIN of 6 digits' : 'Enter the same PIN again') : 'Enter your PIN' }}</p>
            <PinPad v-model="pin" @done="enter" />
            <p v-if="wrong" class="mt-3 text-p-base text-ink-red-4" role="alert">{{ picked.first ? 'The two PINs differ.' : `Wrong PIN. ${5 - wrong} tries left.` }}</p>
            <p v-else class="mt-3 text-p-base text-ink-gray-5">Five wrong PINs lock you out for 15 minutes.</p>
          </template>
        </section>
      </div>

      <div v-else-if="screen === 'positions'" class="p-5">
        <h2 class="text-xl-semibold text-ink-gray-9">What are you working as now?</h2>
        <p class="mt-1.5 text-p-base text-ink-gray-6">You can switch at the top of the screen at any time.</p>
        <div class="mt-5 grid gap-4 md:grid-cols-2">
          <section v-for="p in session.person.positions" :key="p" class="flex flex-col rounded-6 border border-outline-gray-1 p-5">
            <h3 class="text-lg-semibold text-ink-gray-8">{{ p }}</h3>
            <ul class="my-4 divide-y divide-outline-gray-1 border-y border-outline-gray-1">
              <li v-for="b in profile.blocks.filter((x) => x.shown_to.includes(p))" :key="b.id" class="py-3 text-base text-ink-gray-7">{{ b.title }}</li>
            </ul>
            <Button class="!h-12 mt-auto w-full" size="lg" variant="solid" :label="`Work as ${p.toLowerCase()}`" @click="session.position = p" />
          </section>
        </div>
      </div>

      <template v-else>
        <Alert v-if="offline" class="mx-5 mt-5" :theme="boxed ? 'amber' : 'red'" :title="boxed ? 'No internet since 08:43. Everything here still works' : 'No connection since 08:43. What you see is from then'" :description="boxed ? 'Entries are saved at the plant, and alarms still sound. 2 records are sent on when the internet is back.' : 'What you enter is kept on this tablet and sent when the connection is back. Alarms can’t reach this tablet until then.'" :dismissible="false" />
        <KioskScreen class="min-h-0 flex-1" :kiosk="profile" :live="live" :position="session.position" @act="ask" @press="press" @reason="reason" />
      </template>
    </div>

    <FormDialog v-model:open="open" large :form="form" :failing="route.query.state === 'retry'" @saved="saved" />
    <Dialog v-model:open="idle" :title="`Still there, ${session.person?.name.split(' ')[0]}?`" size="md" :actions="[{ label: 'I’m here', variant: 'solid', size: 'lg', onClick: () => (idle = false) }, { label: 'Log out now', size: 'lg', onClick: () => ((idle = false), leave()) }]">
      <p class="text-p-base text-ink-gray-7">Nobody has tapped for 9 minutes. This kiosk logs you out in 28 seconds, so nobody else saves under your name.</p>
    </Dialog>
    <Dialog v-model:open="closing" title="Close this kiosk" size="lg" :actions="[{ label: 'Close kiosk', variant: 'solid', size: 'lg', onClick: shut }, { label: 'Give the reason first', size: 'lg', onClick: () => (closing = false) }]">
      <Alert theme="amber" title="One stop has no reason" description="07:40, all fillers, 3 min. It stays under Downtime as Needs a reason." :dismissible="false" />
      <dl class="mt-5 divide-y divide-outline-gray-1">
        <div v-for="[k, v] in [['Signed in', 'Kemi E. since 06:02, Sani I. 06:10 to 06:40'], ['Stops with a reason', '6 of 7'], ['Rejects logged', '212 sachets'], ['Samples', 'None from this kiosk']]" :key="k" class="flex gap-4 py-2.5 text-p-base">
          <dt class="w-36 shrink-0 text-ink-gray-5">{{ k }}</dt>
          <dd class="text-ink-gray-8">{{ v }}</dd>
        </div>
      </dl>
    </Dialog>
  </div>
</template>
