<script setup>
import { Button, ErrorMessage, FormControl, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import LoginBox from '@/components/LoginBox.vue'
import { signIn } from '@/data/login'
import { lineCount } from '@/data/productLines'
import { homeFor } from '@/stores/session'
import { openSite } from '@/utils/openSite'

// Frappe's own session, so one login for Desk and the portal. After it, each
// person lands on their level: all plants, their plant, or a word that their
// work is on the kiosk.
const route = useRoute()
const router = useRouter()
const email = ref('')
const password = ref('')
const wrong = ref('')
const at = computed(() => route.query.to)
const submit = () => {
  wrong.value = ''
  const who = signIn(email.value, password.value)
  if (!who) return (wrong.value = 'Invalid login credentials')
  router.push(who.to ? { name: 'Login', query: { to: who.to } } : homeFor())
}
const again = () => toast.info('No plant yet')
</script>

<template>
  <LoginBox v-if="at === 'kiosk'" title="Your work is on the kiosk" text="Filling operators work on the tablets at the plant, not in a browser.">
    <dl class="divide-y divide-outline-gray-1 text-p-base">
      <div v-for="[k, v] in [['Signed in as', 'Kemi E.'], ['Position', 'Filling operator'], ['Plant', 'Koyo 1'], ['Kiosk', 'Filling hall T-02']]" :key="k" class="flex gap-4 py-2.5 first:pt-0">
        <dt class="w-28 shrink-0 text-ink-gray-5">{{ k }}</dt>
        <dd class="text-ink-gray-8">{{ v }}</dd>
      </div>
    </dl>
    <Button class="mt-4 w-full" label="Back to log in" @click="router.push({ name: 'Login' })" />
    <template #after>On the tablet, tap your name and enter your PIN.</template>
  </LoginBox>
  <LoginBox v-else-if="at === 'no-plant'" title="You have no plant yet" text="Management assigns a plant before anything opens. They were told when you signed in.">
    <dl class="divide-y divide-outline-gray-1 text-p-base">
      <div v-for="[k, v] in [['Signed in as', 'Ade O.'], ['Role', 'Factory Manager'], ['Can assign you', 'Tunde B., Adaeze K.']]" :key="k" class="flex gap-4 py-2.5 first:pt-0">
        <dt class="w-28 shrink-0 text-ink-gray-5">{{ k }}</dt>
        <dd class="text-ink-gray-8">{{ v }}</dd>
      </div>
    </dl>
    <div class="mt-4 flex gap-2">
      <Button class="flex-1" label="Log out" @click="router.push({ name: 'Login' })" />
      <Button class="flex-1" variant="solid" label="Check again" @click="again" />
    </div>
  </LoginBox>
  <LoginBox v-else-if="at === 'planner'" title="Your planning is in ERPNext" :text="`This company runs ${lineCount()} product lines, so its production managers run the plants here.`">
    <dl class="divide-y divide-outline-gray-1 text-p-base">
      <div v-for="[k, v] in [['Signed in as', 'Segun A.'], ['Role', 'Operations Manager'], ['Runs the plants', 'Tunde B., Bola T.']]" :key="k" class="flex gap-4 py-2.5 first:pt-0">
        <dt class="w-32 shrink-0 text-ink-gray-5">{{ k }}</dt>
        <dd class="text-ink-gray-8">{{ v }}</dd>
      </div>
    </dl>
    <div class="mt-4 flex gap-2">
      <Button class="flex-1" label="Log out" @click="router.push({ name: 'Login' })" />
      <Button class="flex-1" variant="solid" label="Open ERPNext" icon-left="lucide-external-link" @click="openSite('Manufacturing', '/app/manufacturing')" />
    </div>
    <template #after>ERPNext’s reports there read what Frappe Factory records.</template>
  </LoginBox>
  <LoginBox v-else title="Log in to Frappe Factory">
    <form class="space-y-4" @submit.prevent="submit">
      <FormControl v-model="email" type="email" label="Email" placeholder="you@company.com" autocomplete="email" required />
      <FormControl v-model="password" type="password" label="Password" autocomplete="current-password" required />
      <ErrorMessage :message="wrong" />
      <Button class="w-full" variant="solid" type="submit" label="Log in" :disabled="!email || !password" />
    </form>
  </LoginBox>
</template>
