<script setup>
import { Dialog, FormControl, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'
import { account } from '@/stores/account'

// Two small things a person sets for themselves: the PIN they use on kiosks, and
// how alarms sound on this phone.
const now = ref('')
const pin = ref('')
const again = ref('')
watch(() => account.open, () => (now.value = pin.value = again.value = ''))
const good = computed(() => /^\d{6}$/.test(pin.value) && pin.value === again.value && now.value)
const pinOpen = computed({ get: () => account.open === 'pin', set: (v) => !v && (account.open = null) })
const soundOpen = computed({ get: () => account.open === 'alarms', set: (v) => !v && (account.open = null) })
const sounds = ref({ one: 'always', two: 'shift', three: 'app' })
const options = [{ label: 'Sound, even in silent mode', value: 'always' }, { label: 'Sound during my shift', value: 'shift' }, { label: 'In the app only', value: 'app' }]
// A closed dialog forgets what was not saved.
const kept = ref({ ...sounds.value })
watch(soundOpen, (now) => now && (sounds.value = { ...kept.value }))
const save = (text) => ((account.open = null), toast.success(text))
</script>

<template>
  <Dialog v-model:open="pinOpen" title="Change your kiosk PIN" size="sm" :actions="[{ label: 'Change PIN', variant: 'solid', disabled: !good, onClick: () => save('PIN changed on every kiosk of your plant') }]">
    <div class="space-y-4">
      <FormControl v-model="now" type="password" label="PIN you use now" />
      <FormControl v-model="pin" type="password" label="New PIN" description="6 digits" />
      <FormControl v-model="again" type="password" label="New PIN again" />
    </div>
  </Dialog>
  <Dialog v-model:open="soundOpen" title="Alarms on this phone" size="sm" :actions="[{ label: 'Save', variant: 'solid', onClick: () => ((kept = { ...sounds }), save('Saved for this phone')) }]">
    <div class="space-y-4">
      <FormControl v-model="sounds.one" type="select" label="Priority 1 and trips" :options="options.slice(0, 2)" />
      <FormControl v-model="sounds.two" type="select" label="Priority 2" :options="options" />
      <FormControl v-model="sounds.three" type="select" label="Priority 3" :options="options" />
    </div>
  </Dialog>
</template>
