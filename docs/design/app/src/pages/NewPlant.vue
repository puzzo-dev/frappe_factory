<script setup>
import { pageOf } from '@/utils/pageOf'
import { Alert, Button, ScrollArea, toast } from 'frappe-ui'
import { Stepper } from 'frappe-ui/experimental'
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import FormSections from '@/components/FormSections.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import PlantDrawing from '@/components/custom/PlantDrawing.vue'
import { isPhone } from '@/composables/screen'
import { areasOf, devicesOfPlant, plantDocs, sourceOf, symbols } from '@/data/hmi'
import { kiosksOf } from '@/data/kiosks'
import { createPlant, draftDrawing, draftLines, newPlant, startAgain, templates, wrongCodes } from '@/data/newPlant'
import { hasERPNext } from '@/stores/session'
import { isMissing } from '@/utils/form'

// A new plant in steps. A template fills the plant in; a type of factory that has
// none gets four more steps, and can be kept as a template at the end. The draft is
// kept until the plant is created, so it can be left and opened again.
const route = useRoute()
const router = useRouter()
const type = computed(() => (route.query.type === 'blank' ? 'blank' : 'template'))
const draft = computed(() => newPlant(type.value))
const steps = computed(() => draft.value.steps)
const done = computed(() => route.query.step === 'done')
const at = computed(() => (done.value ? steps.value.length : Math.max(0, steps.value.findIndex((s) => s.value === route.query.step))))
const lines = computed(() => draftLines(draft.value))
// With several lines, each device says which one it is for.
const step = computed(() => {
  const s = steps.value[at.value]
  if (s?.value !== 'devices' || lines.value.length < 2) return s
  const options = ['All lines', ...lines.value.map((l) => l.title)]
  return { ...s, sections: s.sections.map((x) => ({ ...x, table: { ...x.table, columns: [...x.table.columns, { key: 'line', label: 'Product line', type: 'select', options, width: 1.1 }] } })) }
})
watch(step, (s) => {
  if (s?.value !== 'devices' || lines.value.length < 2) return
  const options = ['All lines', ...lines.value.map((l) => l.title)]
  for (const r of draft.value.values.devices.Devices) Object.assign(r, { line: options.includes(r.line) ? r.line : 'All lines', options: { ...r.options, line: options } })
}, { immediate: true })
const name = computed(() => draft.value.values.details['Plant name'] || 'the plant')
const go = (value, kind = type.value) => router.push({ name: 'AddPlant', query: { ...(kind === 'blank' ? { type: 'blank' } : {}), step: value } })

const values = computed({ get: () => draft.value.values[step.value.value], set: (v) => (draft.value.values[step.value.value] = v) })
const chosen = computed(() => values.value?.['part 0'])
const template = computed(() => step.value?.value === 'industry' && templates.find((t) => t.id === chosen.value))
const wrong = computed(() => (step.value?.value === 'devices' ? wrongCodes(draft.value) : null))
const missing = computed(() => isMissing(step.value?.sections, values.value ?? {}) || !!wrong.value)
const drawing = computed(() => {
  if (step.value?.value !== 'layout' || chosen.value !== 'place') return null
  return draftDrawing(draft.value)
})

watch([step, draft], () => (draft.value.step = step.value?.value ?? null), { immediate: true })
// The last page shows the plant as it was made.
const made = computed(() => plantDocs[draft.value.id])
watch(done, (now) => now && !made.value && createPlant(draft.value), { immediate: true })
const next = () => {
  if (step.value.value === 'industry') {
    const other = chosen.value === 'blank' ? 'blank' : 'template'
    if (other !== type.value) {
      // What was typed so far goes along to the other set of steps.
      const to = newPlant(other)
      to.values.details = { ...draft.value.values.details }
      to.values.industry = { ...values.value }
      values.value = { 'part 0': draft.value.pick }
      return go(other === 'blank' ? 'positions' : 'box', other)
    }
  }
  if (at.value < steps.value.length - 1) return go(steps.value[at.value + 1].value)
  createPlant(draft.value)
  toast.success(`${name.value} is set up`)
  go('done')
}
const later = () => {
  toast.info(`${name.value} is kept as a draft. New plant opens it where you left`)
  router.push({ name: 'Plants' })
}

const columns = [{ key: 'name', label: 'Part', width: '10rem', phone: true }, { key: 'value', label: 'How many', width: 1, phone: true }]
const has = computed(() => {
  const from = templates.find((t) => t.id === draft.value.values.industry['part 0']) ?? { sets: [] }
  const setBy = (part) => from.sets.find((s) => s.name === part)?.value
  const areas = areasOf(draft.value.id)
  const placed = areas.reduce((n, a) => n + a.layout.assets.length, 0)
  return [
    ...(lines.value.length > 1 ? [['Product lines', lines.value.map((l) => l.title).join(', ')]] : []),
    ['Devices', `${Object.keys(devicesOfPlant(draft.value.id)).length}${hasERPNext.value ? ', each on an ERPNext asset' : ''}`],
    ['Areas', `${areas.map((a) => a.area_name).join(', ')}, each with its own drawing`],
    ['Layout', placed ? `${placed} devices placed, no connections yet` : 'Nothing drawn yet'],
    ['Tags', `None yet. They come from ${sourceOf(draft.value.id)}`],
    ...(draft.value.blank
      ? [['Positions', `${draft.value.values.positions.Positions.length}, in your own titles`], ['Checks and records', draft.value.values.checks['Checks and records'].length], ['Template', `${draft.value.values.template['Template name']}, ${draft.value.values.template['Who can use it'].toLowerCase()}`]]
      : ['Alarm definitions', 'Downtime reasons', 'Positions'].map((p) => [p, setBy(p)])),
    ['Kiosks', kiosksOf(draft.value.id).length],
  ].map(([part, value]) => ({ name: part, value }))
})
const to = (name, params, query) => pageOf(name, draft.value.id, params, query)
const nexts = computed(() => [
  { title: `Connect ${sourceOf(draft.value.id)}`, text: 'Its readings start then.', label: 'Open connector', route: to('PlantSettings', null, { tab: 'connector' }) },
  { title: 'Link what reads each device', text: `Pick on each one what ${sourceOf(draft.value.id)} calls it, then the tags you want.`, label: 'Open devices', route: to('Devices') },
  ...(draft.value.values.layout['part 0'] === 'flow'
    ? [{ title: 'Draw the process flow', text: 'Say which device feeds which. The layout is drawn from it.', label: 'Open the flow', route: to('PlantFlow') }]
    : [{ title: 'Match the layout to the floor', text: 'Move the devices to where they stand and connect them.', label: 'Edit layout', route: to('Layout', { layout: 'plant' }) }]),
  { title: 'Give each area to somebody', text: 'Pick the position that looks after it. Its alarms and faults go there first.', label: 'Open the plant', route: to('Plant', null, { tab: 'areas' }) },
  { title: 'Invite people', text: 'Give each person a position and a kiosk.', label: 'Open people', route: to('PlantSettings', null, { tab: 'people' }) },
])
const open = () => {
  const route = to('Plant', null, { tab: 'details' })
  startAgain(type.value)
  router.push(route)
}
const crumbs = computed(() => [{ label: 'Plants', route: { name: 'Plants' } }, { label: done.value ? name.value : 'New plant' }])
</script>

<template>
  <AppHeader :items="crumbs" :back="{ name: 'Plants' }">
    <Button v-if="step" label="Finish later" @click="later" />
    <Button v-else variant="solid" label="Open the plant" @click="open" />
  </AppHeader>
  <div class="shrink-0 overflow-x-auto border-b border-outline-gray-1 px-3 py-4 sm:px-5">
    <Stepper :class="isPhone && 'w-max'" :steps="steps.map(({ value, label }) => ({ value, label }))" :model-value="step?.value ?? null" :completed="!step" />
  </div>
  <component :is="isPhone ? 'div' : ScrollArea" class="min-h-0 flex-1">
    <div v-if="step" class="px-3 pb-10 pt-6 sm:px-5">
      <h1 class="text-xl-semibold text-ink-gray-9">{{ step.title }}</h1>
      <p class="mt-1.5 text-p-base text-ink-gray-6">{{ step.text }}</p>
      <div class="mt-6 grid gap-8" :class="template && 'xl:grid-cols-2'">
        <FormSections v-if="step.sections" v-model:values="values" :sections="step.sections" />
        <Alert v-if="wrong" theme="red" :title="wrong" :dismissible="false" />
        <section v-if="template">
          <h2 class="mb-2 text-lg-semibold text-ink-gray-8">{{ template.name }} sets up</h2>
          <dl class="divide-y divide-outline-gray-1">
            <div v-for="r in template.sets" :key="r.name" class="flex gap-4 py-2.5 text-p-base">
              <dt class="w-32 shrink-0 text-ink-gray-5">{{ r.name }}</dt>
              <dd class="min-w-0 text-ink-gray-8">{{ r.value }}</dd>
            </div>
          </dl>
        </section>
        <section v-if="drawing">
          <PlantDrawing :layout="drawing" :symbols="symbols" :tags="{}" :live="{ tags: {}, alarms: {} }" />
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
    <div v-else-if="made" class="px-3 pb-10 pt-6 sm:px-5">
      <h1 class="text-xl-semibold text-ink-gray-9">{{ name }} is set up</h1>
      <p class="mt-1.5 text-p-base text-ink-gray-6">It waits for its first data from {{ sourceOf(draft.id) }}.</p>
      <div class="mt-6 grid gap-8 xl:grid-cols-2">
        <section>
          <h2 class="mb-2 text-lg-semibold text-ink-gray-8">What it has</h2>
          <RowsTable :columns="columns" :rows="has" />
        </section>
        <section>
          <h2 class="mb-2 text-lg-semibold text-ink-gray-8">What to do next</h2>
          <ul class="divide-y divide-outline-gray-1">
            <li v-for="n in nexts" :key="n.title" class="flex items-center justify-between gap-4 py-3">
              <div>
                <h3 class="text-base-medium text-ink-gray-8">{{ n.title }}</h3>
                <p class="mt-1 text-p-base text-ink-gray-6">{{ n.text }}</p>
              </div>
              <Button :label="n.label" :route="n.route" @click="n.onClick?.()" />
            </li>
          </ul>
        </section>
      </div>
    </div>
  </component>
  <div v-if="step" class="flex shrink-0 items-center justify-between border-t border-outline-gray-1 px-3 py-3 sm:px-5">
    <Button label="Back" :disabled="!at" @click="go(steps[at - 1].value)" />
    <Button variant="solid" :label="at === steps.length - 1 ? 'Create plant' : 'Continue'" :disabled="missing" @click="next" />
  </div>
</template>
