<script setup>
import { Button, FormControl } from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { kiosksOf } from '@/data/kiosks'

// A shift supervisor opens a tablet for the shift. It then stays on that kiosk,
// full screen, until someone with the same right closes it.
const router = useRouter()
const list = kiosksOf('koyo-1')
const about = { 'koyo-1-t02': 'Fillers F1 to F5. This tablet.', 'koyo-1-t03': 'Fillers F6 to F10', 'koyo-1-t05': 'All machines', 'koyo-1-t06': 'Analysers and held product' }
const kiosk = ref('koyo-1-t02')
const shift = ref('Morning, 06:00 to 14:00')
const run = ref('RUN-0412, WO-0412')
const options = computed(() => list.map((k) => ({ label: k.title, value: k.kiosk_code })))
const as = (...o) => o.map((x) => ({ label: x, value: x }))
</script>

<template>
  <div class="flex min-h-full items-center justify-center p-5">
    <section class="w-full max-w-md">
      <h1 class="text-2xl-semibold text-ink-gray-9">Open a kiosk</h1>
      <p class="mt-1.5 text-p-base text-ink-gray-6">Musa A., shift supervisor at Koyo 1</p>
      <div class="mt-6 space-y-5">
        <FormControl v-model="kiosk" type="select" size="lg" label="Kiosk" :options="options" :description="about[kiosk]" />
        <FormControl v-model="shift" type="select" size="lg" label="Shift" :options="as('Morning, 06:00 to 14:00', 'Afternoon, 14:00 to 22:00', 'Night, 22:00 to 06:00')" />
        <FormControl v-model="run" type="select" size="lg" label="Production run" :options="as('RUN-0412, WO-0412', 'No run')" />
        <Button class="!h-12 w-full" size="lg" variant="solid" label="Open kiosk" @click="router.push({ name: 'Kiosk', params: { kiosk } })" />
        <p class="text-p-base text-ink-gray-5">It opens full screen. Leaving it needs a shift supervisor’s name and PIN.</p>
      </div>
    </section>
  </div>
</template>
