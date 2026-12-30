<script setup>
import { Alert, Badge, Button, ScrollArea, toast } from 'frappe-ui'
import { Stepper } from 'frappe-ui/experimental'
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import FormSections from '@/components/FormSections.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import PlantDrawing from '@/components/custom/PlantDrawing.vue'
import { isPhone } from '@/composables/screen'
import { layouts, symbols, tagsOfPlant } from '@/data/hmi'
import { newPlant, templates } from '@/data/newPlant'

// A new plant in steps. A template fills the plant in; a type of factory that has
// none gets four more steps, and can be kept as a template at the end.
const route = useRoute()
const router = useRouter()
const type = computed(() => (route.query.type === 'blank' ? 'blank' : 'template'))
const plant = computed(() => newPlant(type.value))
const steps = computed(() => plant.value.steps)
const at = computed(() => (route.query.step === 'done' ? steps.value.length : Math.max(0, steps.value.findIndex((s) => s.value === route.query.step))))
const step = computed(() => steps.value[at.value])
const go = (i) => router.push({ name: 'AddPlant', query: { ...(type.value === 'blank' ? { type: 'blank' } : {}), step: i >= steps.value.length ? 'done' : steps.value[i].value } })

const values = ref({})
watch(type, () => (values.value = Object.fromEntries(steps.value.flatMap((s) => s.sections ?? []).flatMap((s) => s.fields ?? []).map((x) => [x.label, x.value]))), { immediate: true })
const missing = computed(() => (step.value?.sections ?? []).flatMap((s) => s.fields ?? []).some((x) => x.required && !String(values.value[x.label] ?? '').trim()))

const chosen = ref(null)
watch(step, () => (chosen.value = step.value?.sections?.[0]?.choices?.value ?? null), { immediate: true })
const template = computed(() => step.value?.value === 'industry' && templates.find((t) => t.id === chosen.value))
const next = () => {
  if (step.value.value === 'industry' && (chosen.value === 'blank') !== (type.value === 'blank')) return router.push({ name: 'AddPlant', query: chosen.value === 'blank' ? { type: 'blank', step: 'positions' } : { step: 'box' } })
  if (at.value === steps.value.length - 1) toast.success(`${plant.value.name} is set up`)
  go(at.value + 1)
}
const drawing = computed(() => (step.value?.layout && ['starter', 'copy'].includes(chosen.value) ? layouts[step.value.layout] : null))
const columns = [{ key: 'name', label: 'Part', width: '10rem', phone: true }, { key: 'value', label: 'How many', width: 1, phone: true }]
const nextStep = (n) => (n.to ? go(steps.value.findIndex((s) => s.value === n.to)) : toast.info(`${n.label} opens once the plant is created`))
const crumbs = computed(() => [{ label: 'Plants', route: { name: 'Plants' } }, { label: step.value ? 'New plant' : plant.value.name }])
</script>

<template>
  <AppHeader :items="crumbs" :back="{ name: 'Plants' }">
    <Button v-if="step" label="Finish later" :route="{ name: 'Plants' }" />
    <Button v-else variant="solid" label="Open the plant" :route="{ name: 'Plants' }" />
  </AppHeader>
  <div class="shrink-0 overflow-x-auto border-b border-outline-gray-1 px-3 py-4 sm:px-5">
    <Stepper :class="isPhone && 'w-max'" :steps="steps.map(({ value, label }) => ({ value, label }))" :model-value="step?.value ?? null" :completed="!step" />
  </div>
  <component :is="isPhone ? 'div' : ScrollArea" class="min-h-0 flex-1">
    <div v-if="step" class="px-3 pb-10 pt-6 sm:px-5">
      <h1 class="text-xl-semibold text-ink-gray-9">{{ step.title }}</h1>
      <p class="mt-1.5 text-p-base text-ink-gray-6">{{ step.text }}</p>
      <div class="mt-6 grid gap-8" :class="(template || step.pair) && 'xl:grid-cols-2'">
        <FormSections v-if="step.sections" v-model:values="values" :sections="step.sections" @choose="chosen = $event" />
        <section v-if="template">
          <h2 class="mb-2 text-lg-semibold text-ink-gray-8">{{ template.name }} sets up</h2>
          <dl class="divide-y divide-outline-gray-1">
            <div v-for="r in template.sets" :key="r.name" class="flex gap-4 py-2.5 text-p-base">
              <dt class="w-32 shrink-0 text-ink-gray-5">{{ r.name }}</dt>
              <dd class="min-w-0 text-ink-gray-8">{{ r.value }}</dd>
            </div>
          </dl>
        </section>
        <section v-if="step.pair">
          <h2 class="text-lg-semibold text-ink-gray-8">Pair the box</h2>
          <p class="mt-1.5 text-p-base text-ink-gray-6">Run this on the box at the plant, or type the code on its own page. The code works for 24 hours.</p>
          <div class="mt-4 flex items-center justify-between gap-4 rounded-4 bg-surface-gray-2 px-3 py-2">
            <p class="font-mono text-base text-ink-gray-8">{{ step.pair }}</p>
            <Button icon-left="lucide-copy" label="Copy" @click="toast.success('Copied')" />
          </div>
          <div class="mt-4 flex items-center gap-2"><Badge theme="amber" label="Waiting for the box" /><span class="text-base text-ink-gray-6">Not paired yet</span></div>
          <Alert class="mt-6" theme="blue" title="You can finish without the box" description="The plant shows as never connected until it pairs, and its alarms start once data arrives." :dismissible="false" />
        </section>
        <section v-if="drawing">
          <PlantDrawing :layout="drawing" :symbols="symbols" :tags="tagsOfPlant('rice-mill')" :live="{ tags: {}, alarms: {} }" />
        </section>
        <div v-if="step.kiosks" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <section v-for="k in step.kiosks" :key="k.name" class="rounded-6 border border-outline-gray-1 p-4">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <h2 class="text-base-medium text-ink-gray-8">{{ k.title }}</h2>
                <p class="mt-1 text-p-sm text-ink-gray-5">{{ k.positions }}</p>
              </div>
              <Button label="Edit" :route="{ name: 'NewPlantKiosk', params: { kiosk: `lagos-bakery-${k.name}` } }" />
            </div>
            <ul class="mt-4 divide-y divide-outline-gray-1 border-t border-outline-gray-1">
              <li v-for="b in k.blocks" :key="b" class="py-2 text-base text-ink-gray-7">{{ b }}</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
    <div v-else class="px-3 pb-10 pt-6 sm:px-5">
      <h1 class="text-xl-semibold text-ink-gray-9">{{ plant.name }} is set up</h1>
      <p class="mt-1.5 text-p-base text-ink-gray-6">It shows as never connected until its box pairs.</p>
      <div class="mt-6 grid gap-8 xl:grid-cols-2">
        <section>
          <h2 class="mb-2 text-lg-semibold text-ink-gray-8">What it has</h2>
          <RowsTable :columns="columns" :rows="plant.made.map(([name, value]) => ({ name, value }))" />
        </section>
        <section>
          <h2 class="mb-2 text-lg-semibold text-ink-gray-8">What to do next</h2>
          <ul class="divide-y divide-outline-gray-1">
            <li v-for="n in plant.next" :key="n.title" class="flex items-center justify-between gap-4 py-3">
              <div>
                <h3 class="text-base-medium text-ink-gray-8">{{ n.title }}</h3>
                <p class="mt-1 text-p-base text-ink-gray-6">{{ n.text }}</p>
              </div>
              <Button :label="n.label" @click="nextStep(n)" />
            </li>
          </ul>
        </section>
      </div>
    </div>
  </component>
  <div v-if="step" class="flex shrink-0 items-center justify-between border-t border-outline-gray-1 px-3 py-3 sm:px-5">
    <Button label="Back" :disabled="!at" @click="go(at - 1)" />
    <Button variant="solid" :label="at === steps.length - 1 ? 'Create plant' : 'Continue'" :disabled="missing" @click="next" />
  </div>
</template>
