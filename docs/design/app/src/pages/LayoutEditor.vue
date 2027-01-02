<script setup>
import { Alert, Badge, Button, Dialog, Dropdown, Popover, ScrollArea, Textarea, toast } from 'frappe-ui'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import DrawingTabs from '@/components/DrawingTabs.vue'
import EmptyState from '@/components/EmptyState.vue'
import FormDialog from '@/components/FormDialog.vue'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import AssetPanel from '@/components/LayoutEditor/AssetPanel.vue'
import ConnectionPanel from '@/components/LayoutEditor/ConnectionPanel.vue'
import AreaPanel from '@/components/LayoutEditor/AreaPanel.vue'
import LayoutPanel from '@/components/LayoutEditor/LayoutPanel.vue'
import DevicePalette from '@/components/LayoutEditor/DevicePalette.vue'
import LayoutCanvas from '@/components/custom/LayoutCanvas.vue'
import PlantDrawing from '@/components/custom/PlantDrawing.vue'
import { belowLg, isPhone } from '@/composables/screen'
import { listForm, recordForm } from '@/data/forms'
import { areaMap, drawingsOf, plantDocs, samplesOf, symbols, tagsOfPlant, valuesOf } from '@/data/hmi'
import { plantById } from '@/data/plants'
import { evaluate } from '@/hmi/engine'
import { diffLayouts } from '@/hmi/diff'
import { inShort } from '@/hmi/validate'
import { user } from '@/stores/session'
import { useLayoutEditor } from '@/stores/layoutEditor'

// The editor of a plant's drawings. `layout` is `plant` for the whole plant, where
// every area stands with its own drawing in it, or the code of one area, drilled
// down. Both change the same JSON, so an edit in one shows in the other. The drawing
// in the middle is the plant page's own renderer.
const props = defineProps({ plant: { type: String, required: true }, layout: { type: String, required: true } })
const router = useRouter()
const editor = useLayoutEditor(props.plant, areaMap(props.plant)[props.layout] ? props.layout : null)
const drawings = computed(() => drawingsOf(props.plant))
const openDrawing = (key) => router.replace({ name: 'Layout', params: { plant: props.plant, layout: key } })
const samples = computed(() => samplesOf(props.plant))
const values = ref((samples.value.find((s) => s.key.endsWith('.running')) ?? samples.value[0])?.key)
const live = computed(() => valuesOf(values.value))
const preview = ref(false)
const shown = computed(() => evaluate(editor.layout, { symbols, tags: tagsOfPlant(props.plant), live: live.value }))
const list = { name: 'Plant', params: { plant: props.plant }, query: { tab: 'plant', ...(props.layout !== 'plant' && { drawing: props.layout }) } }
const crumbs = computed(() => [
  { label: 'Plants', route: { name: 'Plants' } },
  { label: plantById[props.plant].name, route: list },
  { label: editor.layout.title },
])

// Zoom: 1 is the layout's own size. It stays fitted to the space until someone zooms.
const stage = ref(null)
const zoom = ref(1)
const fitted = ref(true)
const fit = () => {
  const width = stage.value?.getBoundingClientRect().width
  if (width) zoom.value = Math.max(0.3, Math.min(1.6, Math.floor(((width - 48) / editor.layout.canvas.width) * 100) / 100))
}
const size = new ResizeObserver(() => fitted.value && fit())
watch(stage, (el, old) => (old && size.unobserve(old), el && size.observe(el)))
watch(() => editor.layout.canvas.width, () => fitted.value && fit())
onBeforeUnmount(() => size.disconnect())
const scale = (by) => {
  fitted.value = false
  zoom.value = Math.max(0.3, Math.min(2, Math.round((zoom.value + by) * 10) / 10))
}

// JSON in and out
const showing = ref(null) // 'json' | 'import'
const text = computed(() => JSON.stringify(editor.read(), null, 1))
const pasted = ref('')
const wrong = ref('')
const copyJson = async () => {
  await navigator.clipboard?.writeText(text.value)
  toast.success('Layout JSON copied')
}
const importJson = ({ close }) => {
  try {
    const json = JSON.parse(pasted.value)
    if (!Array.isArray(json.assets) || !Array.isArray(json.connections) || !json.canvas) throw new Error('It has no assets, connections or canvas.')
    if (json.assets.some((a) => !a.device)) throw new Error('Every asset names its device.')
    editor.replace(json)
    toast.success('Layout imported into this draft')
    pasted.value = ''
    wrong.value = ''
    close()
  } catch (e) {
    wrong.value = `This isn’t a layout. ${e.message}`
  }
}

// A device that is missing is added here, without leaving the draft.
const adding = ref(false)
const form = computed(() => {
  const f = adding.value && listForm('device', props.plant)
  return f ? { ...f, insert: (v) => void f.insert(v) } : null
})
const area = ref(null)
const editingArea = ref(false)
const askArea = (row) => ((area.value = recordForm('area', plantDocs[props.plant], row)), (editingArea.value = true))
// The new area's frame is on the whole plant; from here it opens in its own editor.
const added = (f, v) => editor.place(v.Code.trim(), editor.layout.canvas.width / 2, editor.layout.canvas.height / 2)

// Publishing
const publishing = ref(false)
// Kept while the window closes, when the draft is already the next version.
const asked = ref({})
const ask = () => {
  asked.value = { version: editor.layout.version, drawings: editor.publishes.map((d) => ({ title: d.title, version: d.version })), base: editor.base.version, changes: editor.changes, errors: editor.errors, others: inShort(editor.problems.filter((p) => p.level !== 'error')) }
  publishing.value = true
}
const publish = ({ close }) => {
  editor.publish(user.value.name)
  close()
  toast.success(asked.value.drawings.length > 1 ? `${asked.value.drawings.map((d) => d.title).join(' and ')} are live` : `${asked.value.drawings[0]?.title ?? 'It'} is live on the plant page and its kiosks`)
}
const conflict = computed(() => (editor.theirs ? { theirs: diffLayouts(editor.base, editor.theirs), mine: editor.changes } : null))
const askConflict = ref(false)
const review = () => (editor.theirs ? (askConflict.value = true) : ask())
const more = computed(() => [
  { group: 'Layout', hideLabel: true, options: [
    // The flow draws one area at a time; the whole plant only arranges them.
    ...(editor.whole ? [{ label: 'Add area', icon: 'lucide-plus', onClick: () => askArea() }] : [{ label: 'Draw from the process flow', icon: 'lucide-workflow', onClick: () => (editor.fromFlow(), toast.success('Drawn from the process flow. Undo brings your drawing back')) }]),
    { label: 'Open the process flow', icon: 'lucide-arrow-up-right', onClick: () => router.push({ name: 'PlantFlow', params: { plant: props.plant } }) },
  ] },
  { group: 'JSON', hideLabel: true, options: [
    { label: 'View JSON', icon: 'lucide-braces', onClick: () => (showing.value = 'json') },
    ...(editor.whole ? [] : [{ label: 'Import JSON', icon: 'lucide-upload', onClick: () => (showing.value = 'import') }]),
  ] },
  { group: 'Draft', hideLabel: true, options: [{ label: 'Discard draft', icon: 'lucide-trash-2', theme: 'red', disabled: !editor.changes.length, onClick: () => editor.discard() }] },
])
</script>

<template>
  <AppHeader :items="crumbs" :back="list">
    <DrawingTabs v-if="!isPhone" :model-value="editor.whole ? 'plant' : layout" :drawings="drawings" class="me-1" @update:model-value="openDrawing" />
    <!-- Below `lg` there is no room for the palette beside the drawing. -->
    <Popover v-if="belowLg && !preview" align="end">
      <template #trigger><Button label="Add to the drawing" icon-left="lucide-plus" /></template>
      <div class="h-96 w-64"><DevicePalette :editor="editor" :symbols="symbols" :plant="plant" @add="adding = true" /></div>
    </Popover>
    <Badge :theme="editor.layout.status === 'Pending approval' ? 'amber' : 'gray'" size="lg" :label="`${editor.layout.status}, version ${editor.layout.version}`" />
    <Button variant="ghost" icon="lucide-undo-2" label="Undo" :disabled="!editor.canUndo || preview" @click="editor.undo()" />
    <Button variant="ghost" icon="lucide-redo-2" label="Redo" :disabled="!editor.canRedo || preview" @click="editor.redo()" />
    <Dropdown :options="more" align="end"><Button variant="ghost" icon="lucide-ellipsis" label="More" /></Dropdown>
    <Button :label="preview ? 'Back to editing' : 'Preview'" :icon-left="preview ? 'lucide-pencil' : 'lucide-eye'" @click="preview = !preview" />
    <Button variant="solid" :label="user.edits ? 'Publish' : 'Send for approval'" :disabled="!editor.changes.length" @click="review" />
  </AppHeader>

  <div v-if="isPhone" class="space-y-4 px-3 py-5">
    <PlantDrawing :layout="editor.layout" :symbols="symbols" :tags="editor.tags" :live="live" />
    <p class="text-p-base text-ink-gray-5">Open this layout on a computer to change it.</p>
  </div>

  <div v-else class="flex min-h-0 flex-1 max-lg:flex-col">
    <aside v-if="!preview && !belowLg" class="w-60 shrink-0 border-r border-outline-gray-1"><DevicePalette :editor="editor" :symbols="symbols" :plant="plant" @add="adding = true" /></aside>
    <main ref="stage" class="relative flex min-h-0 min-w-0 flex-1 flex-col bg-surface-base">
      <div v-if="editor.tool || editor.from" class="absolute inset-x-0 top-3 z-10 flex justify-center">
        <div class="flex items-center gap-3 rounded-4 bg-surface-elevation-2 py-1.5 pe-1.5 ps-3 text-base text-ink-gray-7 shadow-lg">
          {{ editor.from ? 'Select the port it ends at' : 'Select the port it starts from' }}
          <Button label="Cancel" @click="(editor.tool = null), (editor.from = null)" />
        </div>
      </div>
      <EmptyState
        v-if="!editor.layout.items.length && !editor.layout.frames?.length && !preview"
        class="flex-1"
        icon="lucide-layout-dashboard"
        :title="editor.whole ? 'This plant has no area yet' : `${editor.layout.title} is empty`"
        :text="editor.whole ? 'Add the first one, such as power or packing.' : 'Place its devices from the left, or start from the process flow.'"
        :action="editor.whole ? { label: 'Add area', variant: 'solid', onClick: () => askArea() } : { label: 'Draw from the process flow', variant: 'solid', onClick: () => editor.fromFlow() }"
      />
      <ScrollArea v-else class="min-h-0 flex-1" orientation="both">
        <div class="p-6"><LayoutCanvas :editor="editor" :symbols="symbols" :live="live" :zoom="zoom" :readonly="preview" /></div>
      </ScrollArea>
      <div v-if="editor.layout.items.length" class="absolute bottom-3 start-3 flex items-center gap-1 rounded-4 bg-surface-elevation-2 p-1 shadow">
        <Button variant="ghost" icon="lucide-minus" label="Zoom out" @click="scale(-0.1)" />
        <span class="w-11 text-center text-sm tabular-nums text-ink-gray-7">{{ Math.round(zoom * 100) }}%</span>
        <Button variant="ghost" icon="lucide-plus" label="Zoom in" @click="scale(0.1)" />
        <Button variant="ghost" icon="lucide-maximize" label="Fit" @click="(fitted = true), fit()" />
      </div>
    </main>
    <aside class="w-80 shrink-0 border-l border-outline-gray-1 max-lg:h-2/5 max-lg:w-full max-lg:border-l-0 max-lg:border-t">
      <ScrollArea class="h-full">
        <LayoutPanel v-if="preview || (!editor.item && !editor.connection && !editor.frame)" v-model:values="values" :preview="preview" :editor="editor" :plant="plant" :samples="samples" @add-area="askArea()" />
        <AreaPanel v-else-if="editor.frame" :key="editor.frame.area" :editor="editor" :plant="plant" @edit="askArea" />
        <AssetPanel v-else-if="editor.item" :key="editor.item.id" :editor="editor" :symbols="symbols" :plant="plant" />
        <ConnectionPanel v-else :editor="editor" :symbols="symbols" :shown="shown" />
      </ScrollArea>
    </aside>
  </div>

  <FormDialog v-model:open="adding" :form="form" @saved="added" />
  <FormDialog v-model:open="editingArea" :form="area" @saved="editor.reopen()" />

  <Dialog
    v-model:open="publishing"
    :title="asked.drawings?.length > 1 ? `${user.edits ? 'Publish' : 'Send'} ${asked.drawings.length} drawings?` : `${user.edits ? 'Publish' : 'Send'} ${asked.drawings?.[0]?.title ?? ''} version ${asked.version}?`"
    size="lg"
    :actions="[{ label: user.edits ? 'Publish' : 'Send for approval', variant: 'solid', disabled: !!asked.errors?.length, onClick: publish }]"
  >
    <div class="space-y-5">
      <Alert v-if="asked.errors?.length" theme="red" :title="`${asked.errors.length} ${asked.errors.length === 1 ? 'problem' : 'problems'} to fix first`" :description="asked.errors.map((p) => p.text).join('. ')" :dismissible="false" />
      <p class="text-p-base text-ink-gray-7">
        {{ asked.drawings?.length > 1 ? `These drawings changed, and each gets its next version: ${asked.drawings.map((d) => `${d.title} version ${d.version}`).join(', ')}. The versions before are kept and can be restored.` : asked.base ? `It replaces version ${asked.base} on the plant page, the kiosks and phones. Version ${asked.base} is kept and can be restored.` : 'It becomes the first drawing of this area, on the plant page, the kiosks and phones.' }}
      </p>
      <dl class="space-y-2 text-base">
        <div v-for="c in asked.changes" :key="c.label" class="flex gap-4">
          <dt class="w-36 shrink-0 text-ink-gray-5">{{ c.label }}</dt>
          <dd class="min-w-0 text-ink-gray-8">{{ c.text }}</dd>
        </div>
      </dl>
      <div v-if="asked.others?.length">
        <h3 class="text-base-medium text-ink-gray-8">You can publish with these</h3>
        <ul class="mt-2 space-y-1.5 text-p-base text-ink-gray-7">
          <li v-for="p in asked.others" :key="p.text">{{ p.text }}</li>
        </ul>
      </div>
    </div>
  </Dialog>

  <Dialog v-if="conflict" v-model:open="askConflict" title="Someone else published first" size="lg">
    <div class="space-y-5">
      <p class="text-p-base text-ink-gray-7">{{ editor.theirs.published_by }} published version {{ editor.theirs.version }} at {{ editor.theirs.published_at }}. This draft started from version {{ editor.base.version }}.</p>
      <section v-for="[title, rows] in [[`In version ${editor.theirs.version}`, conflict.theirs], ['In your draft', conflict.mine]]" :key="title">
        <h3 class="text-base-medium text-ink-gray-8">{{ title }}</h3>
        <dl class="mt-2 space-y-2 text-base">
          <div v-for="c in rows" :key="c.label" class="flex gap-4">
            <dt class="w-36 shrink-0 text-ink-gray-5">{{ c.label }}</dt>
            <dd class="min-w-0 text-ink-gray-8">{{ c.text }}</dd>
          </div>
        </dl>
      </section>
    </div>
    <template #actions>
      <div class="flex w-full justify-end gap-2">
        <Button :label="`Keep only mine as version ${editor.theirs?.version + 1}`" @click="editor.keepMine(), (askConflict = false), ask()" />
        <Button variant="solid" label="Put mine on top of theirs" @click="editor.merge(), (askConflict = false), ask()" />
      </div>
    </template>
  </Dialog>

  <Dialog :open="showing === 'json'" title="Layout JSON" size="3xl" @update:open="showing = null">
    <Textarea :model-value="text" :rows="22" readonly aria-label="Layout JSON" class="font-mono" />
    <template #actions><div class="flex w-full justify-end"><Button variant="solid" label="Copy" icon-left="lucide-copy" @click="copyJson" /></div></template>
  </Dialog>
  <Dialog
    :open="showing === 'import'"
    title="Import JSON"
    size="2xl"
    :actions="[{ label: 'Import into this draft', variant: 'solid', disabled: !pasted.trim(), onClick: importJson }]"
    @update:open="showing = null"
  >
    <div class="space-y-4">
      <Textarea v-model="pasted" label="Layout JSON" description="It replaces the drawing in this draft. The live version stays as it is." :rows="12" class="font-mono" :error="wrong" />
    </div>
  </Dialog>
</template>
