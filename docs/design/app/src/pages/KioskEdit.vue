<script setup>
import { Avatar, Badge, Button, Dialog, Dropdown, FormControl, ScrollArea, Textarea, toast } from 'frappe-ui'
import Draggable from 'vuedraggable'
import { computed, ref, toRaw } from 'vue'
import { useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import BlockPanel from '@/components/Kiosk/BlockPanel.vue'
import FormDialog from '@/components/FormDialog.vue'
import KioskScreen from '@/components/Kiosk/KioskScreen.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import { useKioskWork } from '@/composables/kioskWork'
import { isPhone } from '@/composables/screen'
import { blocksFor, kinds, kioskById, kioskLive, kiosks } from '@/data/kiosks'
import { plantById } from '@/data/plants'
import { user } from '@/stores/session'

// The builder of a Kiosk's screen. It edits the JSON field `blocks`; the tablet in the
// middle is drawn by the kiosk's own renderer. Twelve kinds of block fit any
// factory, and a block never gives a right.
const props = defineProps({ plant: { type: String, default: null }, kiosk: { type: String, required: true } })
const router = useRouter()
const saved = computed(() => kioskById(props.kiosk))
const copy = (x) => JSON.parse(JSON.stringify(toRaw(x)))
const draft = ref(saved.value && copy(saved.value))
const live = computed(() => kioskLive(props.kiosk))
const dirty = computed(() => JSON.stringify(draft.value) !== JSON.stringify(saved.value))
const picked = ref(draft.value?.blocks[1]?.id ?? null)
const block = computed(() => draft.value.blocks.find((b) => b.id === picked.value))
const preview = ref(false)
const { form, open, ask, saved: done, press } = useKioskWork(draft, live, computed(() => position.value?.people[0] ?? as.value))
const as = ref(draft.value?.manages[0].position)
const position = computed(() => draft.value.manages.find((m) => m.position === as.value))
const roles = { 'Filling operator': 'Machine Operator', 'House attendant': 'Machine Operator', 'Bottling operator': 'Machine Operator', 'Oven operator': 'Machine Operator', 'Quality engineer': 'Quality Inspector', 'Shift supervisor': 'Floor Supervisor' }
const role = computed(() => roles[as.value] ?? 'Maintenance Technician')
const hidden = computed(() => {
  const seen = blocksFor(draft.value, as.value)
  return draft.value.blocks.filter((b) => !seen.includes(b))
})

const add = (kind) => {
  const same = draft.value.blocks.filter((b) => b.kind === kind).length
  const id = `${kind}-${same + 1}-${draft.value.blocks.length}`
  const start = { machines: { items: [] }, readings: { tags: [] }, count: { items: [], unit: '' }, round: { points: [] }, stops: { reasons: [] }, record: { form: 'fault' }, call: { calls: 'Shift supervisor' }, message: { show: 'list' } }
  const one = { id, kind, title: kinds[kind].label, width: ['record', 'call'].includes(kind) ? 'quarter' : 'half', shown_to: [], settings: start[kind] ?? {} }
  // Buttons go last, the rest goes above them.
  const at = draft.value.blocks.findIndex((b) => b.width === 'quarter')
  draft.value.blocks.splice(one.width === 'quarter' || at < 0 ? draft.value.blocks.length : at, 0, one)
  picked.value = id
}
const options = Object.entries(kinds).map(([kind, k]) => ({ label: k.label, icon: k.icon, description: k.text, onClick: () => add(kind) }))
const remove = () => {
  draft.value.blocks = draft.value.blocks.filter((b) => b.id !== picked.value)
  picked.value = null
}
const save = () => {
  kiosks[props.kiosk] = copy(draft.value)
  toast.success('Saved. The tablet changes when nobody is typing on it')
}
const json = ref(false)
const text = computed(() => JSON.stringify(draft.value, null, 1))
const more = computed(() => [
  { label: 'View JSON', icon: 'lucide-braces', onClick: () => (json.value = true) },
  { label: 'Discard changes', icon: 'lucide-undo-2', disabled: !dirty.value, onClick: () => (draft.value = copy(saved.value)) },
])
const back = computed(() => (props.plant ? { name: 'KioskRecord', params: { plant: props.plant, kiosk: props.kiosk } } : { name: 'AddPlant', query: { type: 'blank', step: 'kiosks' } }))
const crumbs = computed(() => [
  ...(!props.plant ? [{ label: 'New plant', route: back.value }] : user.value.level === 'management' ? [{ label: plantById[props.plant].name, route: { name: 'Plant', params: { plant: props.plant } } }] : []),
  { label: 'Kiosks', route: props.plant ? { name: 'PlantKiosks', params: { plant: props.plant } } : back.value },
  { label: saved.value?.title ?? props.kiosk, route: props.plant ? back.value : undefined },
  ...(props.plant ? [{ label: 'Screen' }] : []),
])
</script>

<template>
  <AppHeader :items="crumbs" :back="back">
    <Badge v-if="dirty" theme="amber" size="lg" label="Not saved" />
    <Dropdown :options="more" align="end"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
    <Button :label="preview ? 'Back to editing' : 'Preview'" :icon-left="preview ? 'lucide-pencil' : 'lucide-eye'" @click="preview = !preview" />
    <Button v-if="plant" label="Open the kiosk" icon-left="lucide-external-link" @click="router.push({ name: 'Kiosk', params: { kiosk } })" />
    <Button variant="solid" label="Save" :disabled="!dirty" @click="save" />
  </AppHeader>
  <EmptyState v-if="!draft" icon="lucide-tablet" title="This kiosk doesn’t exist" text="Add it from the Kiosks list." />
  <p v-else-if="isPhone" class="px-3 py-5 text-p-base text-ink-gray-5">Open this kiosk on a computer to change it.</p>
  <div v-else class="flex min-h-0 flex-1 max-lg:flex-col">
    <aside v-if="!preview" class="flex w-60 shrink-0 flex-col border-r border-outline-gray-1 max-lg:w-full max-lg:border-b max-lg:border-r-0">
      <div class="flex h-12 shrink-0 items-center justify-between ps-4 pe-2">
        <h2 class="text-base-medium text-ink-gray-8">On this kiosk</h2>
        <Dropdown :options="options" align="end"><Button variant="ghost" icon="lucide-plus" label="Add a block" /></Dropdown>
      </div>
      <ScrollArea class="min-h-0 flex-1">
        <Draggable v-model="draft.blocks" item-key="id" handle="[data-grip]" class="px-2 pb-6 max-lg:grid max-lg:grid-cols-3 max-lg:pb-2">
          <template #item="{ element: b }">
            <Button class="w-full !justify-start" :variant="picked === b.id ? 'subtle' : 'ghost'" :label="b.title" :aria-pressed="picked === b.id" @click="picked = b.id">
              <template #prefix><span data-grip :class="kinds[b.kind].icon" class="size-4 shrink-0 cursor-grab text-ink-gray-5" aria-hidden="true" /></template>
            </Button>
          </template>
        </Draggable>
      </ScrollArea>
    </aside>
    <main class="min-h-0 min-w-0 flex-1 bg-surface-gray-1">
      <ScrollArea class="h-full">
        <div class="p-6">
          <div class="overflow-hidden rounded-6 border border-outline-gray-2 bg-surface-base">
            <div class="flex items-center justify-between gap-3 border-b border-outline-gray-1 px-4 py-3">
              <h2 class="truncate text-base-medium text-ink-gray-8">{{ draft.title }}{{ preview ? `, ${as.toLowerCase()}` : '' }}</h2>
              <span class="text-base tabular-nums text-ink-gray-6">08:46</span>
            </div>
            <KioskScreen :kiosk="draft" :live="live" :position="preview ? as : null" :selected="preview ? null : picked" still :inert="!preview" @act="ask" @press="press" />
          </div>
        </div>
      </ScrollArea>
    </main>
    <aside class="w-80 shrink-0 border-l border-outline-gray-1 max-lg:h-2/5 max-lg:w-full max-lg:border-l-0 max-lg:border-t">
      <ScrollArea class="h-full">
        <div v-if="preview" class="space-y-6 p-4">
          <FormControl v-model="as" type="select" label="See it as" :options="draft.manages.map((m) => ({ label: m.position, value: m.position }))" />
          <section>
            <h3 class="text-base-medium text-ink-gray-8">People</h3>
            <ul v-if="position.people.length" class="mt-3 space-y-2">
              <li v-for="n in position.people" :key="n" class="flex items-center gap-2 text-base text-ink-gray-7"><Avatar :label="n" size="sm" />{{ n }}</li>
            </ul>
            <p v-else class="mt-2 text-p-base text-ink-gray-5">Added when you invite people</p>
          </section>
          <section>
            <h3 class="text-base-medium text-ink-gray-8">Not shown to them</h3>
            <p class="mt-2 text-p-base text-ink-gray-7">{{ hidden.length ? hidden.map((b) => b.title).join(', ') : 'They see every block' }}</p>
          </section>
          <section>
            <h3 class="text-base-medium text-ink-gray-8">Rights</h3>
            <p class="mt-2 text-p-base text-ink-gray-7">From the Frappe role {{ role }}. A block never gives a right.</p>
          </section>
        </div>
        <BlockPanel v-else-if="block" :key="picked" :block="block" :kiosk="draft" @remove="remove" />
        <div v-else class="space-y-6 p-4">
          <FormControl v-model="draft.title" type="text" label="Kiosk" />
          <section>
            <h3 class="text-base-medium text-ink-gray-8">Positions</h3>
            <dl class="mt-3 space-y-3">
              <div v-for="p in draft.manages" :key="p.position">
                <dt class="text-base text-ink-gray-8">{{ p.position }}</dt>
                <dd class="mt-1 text-base text-ink-gray-5">{{ p.people.join(', ') || 'Added when you invite people' }}</dd>
              </div>
            </dl>
          </section>
        </div>
      </ScrollArea>
    </aside>
  </div>
  <FormDialog v-model:open="open" :form="form" @saved="done" />
  <Dialog v-model:open="json" title="This kiosk as JSON" size="3xl"><Textarea :model-value="text" :rows="22" readonly aria-label="Kiosk JSON" class="font-mono" /></Dialog>
</template>
