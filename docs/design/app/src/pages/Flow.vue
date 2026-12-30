<script setup>
import { Alert, Badge, Button, Dialog, Dropdown, FormControl, ScrollArea, Switch, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '@/components/Layouts/AppHeader.vue'
import DetailFields from '@/components/Record/DetailFields.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import PlantDrawing from '@/components/custom/PlantDrawing.vue'
import { isPhone } from '@/composables/screen'
import { isEnd, openFlow, publishFlow, symbolOfAsset } from '@/data/flow'
import { publishedLayout, symbols } from '@/data/hmi'
import { plantById } from '@/data/plants'
import { generateLayout } from '@/hmi/generate'
import { along, deadEnds, validateFlow } from '@/hmi/validate'
import { user } from '@/stores/session'

// The plant's Process Flow: which asset feeds which. It is the logical graph
// with no positions; the drawing here is made from it each time.
const props = defineProps({ plant: { type: String, required: true } })
const router = useRouter()
const opened = computed(() => openFlow(props.plant))
const links = ref([])
const live = ref([])
const version = ref(0)
watch(opened, (o) => ((links.value = o.flow.links), (live.value = JSON.stringify(o.flow.links)), (version.value = o.flow.version)), { immediate: true })
const flow = computed(() => ({ ...opened.value.flow, links: links.value }))
const changed = computed(() => JSON.stringify(links.value) !== live.value)

const symbolOf = computed(() => symbolOfAsset(props.plant))
const drawing = computed(() => generateLayout(flow.value, { symbols, symbolOf: symbolOf.value, title: 'Process flow' }))
const picked = ref(null)
const assets = computed(() => [...new Set(links.value.flatMap((l) => [l.from_asset, l.to_asset]))])
const problems = computed(() => validateFlow(flow.value))
const loose = computed(() => deadEnds(flow.value, isEnd(props.plant)))

const moves = { product: 'Product', water: 'Water', air: 'Air', feed: 'Feed' }
const rows = computed(() => links.value.map((l, i) => ({ ...l, name: String(i), moves: moves[l.medium], back: l.is_return ? 'Return' : '' })))
const columns = [
  { key: 'from_asset', label: 'From', width: 1, phone: true },
  { key: 'to_asset', label: 'Feeds into', width: 1, phone: true },
  { key: 'moves', label: 'What moves', width: 1 },
  { key: 'instrument', label: 'Instrument on the line', width: 1.2 },
  { key: 'back', label: 'Direction', type: 'badge', theme: { Return: 'blue' }, width: '7rem' },
]
const names = (list) => list.join(', ') || 'Nothing'
const sections = computed(() => {
  if (!picked.value) return [
    { label: 'Flow', fields: [{ label: 'Assets', value: assets.value.length }, { label: 'Links', value: links.value.length }, { label: 'Return lines', value: links.value.filter((l) => l.is_return).length || 'None' }, { label: 'Changed by', value: opened.value.info.by, user: true }] },
  ]
  const a = picked.value
  return [
    { label: a, fields: [
      { label: 'Symbol', value: symbols[symbolOf.value(a)]?.symbol_name ?? 'Generic machine' },
      { label: 'Fed by', value: names(links.value.filter((l) => l.to_asset === a).map((l) => l.from_asset)) },
      { label: 'Feeds', value: names(links.value.filter((l) => l.from_asset === a).map((l) => l.to_asset)) },
    ] },
    { label: 'When it stops', fields: [
      { label: 'Starved', value: names(along(flow.value, a)) },
      { label: 'Blocked', value: names(along(flow.value, a, true)) },
    ] },
  ]
})

const can = computed(() => (user.value.edits ? 'edit' : opened.value.info.workflow ? 'propose' : null))
const editing = ref(false)
const draft = ref({})
const openForm = (row = null) => {
  draft.value = row ? { ...links.value[+row.name], row: +row.name } : { from_asset: picked.value ?? '', to_asset: '', medium: links.value[0]?.medium ?? 'product', is_return: false, why: '' }
  editing.value = true
}
const options = computed(() => assets.value.map((a) => ({ label: a, value: a })))
const circle = computed(() => {
  const { from_asset, to_asset, medium, is_return, row } = draft.value
  if (!from_asset || !to_asset) return null
  const next = links.value.filter((l, i) => i !== row)
  return validateFlow({ links: [...next, { from_asset, to_asset, medium, is_return }] })[0]?.text ?? null
})
const save = ({ close }) => {
  const { row, why, is_return, ...link } = draft.value
  close()
  if (can.value === 'propose') return void toast.success('Sent to Ngozi E. for approval')
  const next = { ...link, ...(is_return ? { is_return: true } : {}) }
  links.value = row == null ? [...links.value, next] : links.value.map((l, i) => (i === row ? next : l))
}
const remove = (row) => (links.value = links.value.filter((l, i) => i !== +row.name))
const publish = () => {
  version.value += 1
  publishFlow(props.plant, { ...flow.value, version: version.value })
  live.value = JSON.stringify(links.value)
  toast.success(`Version ${version.value} is live`)
}
const layoutRoute = computed(() => {
  const l = publishedLayout(props.plant)
  return l ? { name: 'Layout', params: { plant: props.plant, layout: l.name } } : { name: 'PlantLayouts', params: { plant: props.plant } }
})
const crumbs = computed(() => [
  ...(user.value.level === 'management' ? [{ label: plantById[props.plant].name, route: { name: 'Plant', params: { plant: props.plant } } }] : []),
  { label: 'Process flow' },
])
const answer = (yes) => toast.success(yes ? 'Approved. It is live as a new version' : 'Sent back to Kemi E.')
</script>

<template>
  <AppHeader :items="crumbs" :back="{ name: 'Plant', params: { plant } }">
    <Badge size="lg" :theme="changed ? 'blue' : 'gray'" :label="changed ? `Draft of version ${version + 1}` : `Published, version ${version}`" />
    <Button v-if="user.edits" label="Open layout" icon-left="lucide-layout-dashboard" :route="layoutRoute" />
    <Button v-if="can" :variant="changed ? 'subtle' : 'solid'" :label="can === 'edit' ? 'Add link' : 'Propose a change'" icon-left="lucide-plus" @click="openForm()" />
    <Button v-if="changed" variant="solid" label="Publish" :disabled="!!problems.length" @click="publish" />
    <template #phone><Button v-if="can" variant="ghost" icon="lucide-plus" :label="can === 'edit' ? 'Add link' : 'Propose a change'" @click="openForm()" /></template>
  </AppHeader>

  <div class="flex min-h-0 flex-1">
    <component :is="isPhone ? 'div' : ScrollArea" class="min-w-0 flex-1">
      <div class="space-y-8 px-3 pb-10 pt-5 sm:px-5">
        <Alert
          v-if="opened.proposal?.state === 'Pending approval'"
          theme="blue"
          :title="`${opened.proposal.by} proposes: ${opened.proposal.change}`"
          :description="opened.proposal.why"
          :dismissible="false"
          :primary-action="user.edits ? { label: 'Approve', onClick: () => answer(true) } : undefined"
          :secondary-action="user.edits ? { label: 'Reject', onClick: () => answer(false) } : undefined"
        />
        <Alert v-else-if="opened.proposal" theme="amber" :title="`${opened.proposal.answer} rejected: ${opened.proposal.change}`" :description="opened.proposal.reason" />
        <Alert v-if="problems.length" theme="red" title="This can’t be published" :description="problems.map((p) => p.text).join('. ')" :dismissible="false" />
        <Alert v-if="loose.length" theme="amber" :title="`${loose.join(', ')} ${loose.length === 1 ? 'feeds' : 'feed'} nothing`" description="A path should end at a filler, a store or a drain. Add the link that is missing." :dismissible="false" />
        <Alert v-if="!can" theme="gray" title="You can look, not change" description="No approval workflow is set up for the process flow, so only the Factory Manager can change it." :dismissible="false" />

        <div class="overflow-x-auto rounded-4 border border-outline-gray-1 p-4">
          <PlantDrawing bare still class="min-w-[720px]" :layout="drawing" :symbols="symbols" :tags="{}" :live="{ tags: {} }" :selected="picked" @item="(id) => (picked = picked === id ? null : id)" />
        </div>

        <section>
          <h2 class="mb-2 flex h-7 items-center text-lg-semibold text-ink-gray-8">Links</h2>
          <RowsTable :columns="columns" :rows="rows" :end="can === 'edit' && !isPhone ? '2rem' : null">
            <template #end="{ row }">
              <Dropdown align="end" :options="[{ label: 'Edit', icon: 'lucide-pencil', onClick: () => openForm(row) }, { label: 'Remove', icon: 'lucide-trash-2', theme: 'red', onClick: () => remove(row) }]">
                <Button variant="ghost" icon="lucide-ellipsis" label="More" />
              </Dropdown>
            </template>
          </RowsTable>
        </section>
      </div>
    </component>
    <aside v-if="!isPhone" class="w-80 shrink-0 border-l border-outline-gray-1">
      <ScrollArea class="h-full">
        <DetailFields class="[&:first-child]:border-t-0" :sections="sections" />
        <p v-if="!picked" class="px-5 pt-1 text-p-base text-ink-gray-5">Select an asset in the drawing to see what feeds it and which machines stop with it.</p>
      </ScrollArea>
    </aside>
  </div>

  <Dialog
    v-model:open="editing"
    :title="can === 'propose' ? 'Propose a change' : draft.row == null ? 'Add link' : 'Edit link'"
    size="lg"
    :actions="[{ label: can === 'propose' ? 'Send for approval' : 'Save', variant: 'solid', disabled: !draft.from_asset || !draft.to_asset || !!circle || (can === 'propose' && !draft.why?.trim()), onClick: save }]"
  >
    <div class="space-y-4">
      <div class="grid gap-4 sm:grid-cols-2">
        <FormControl v-model="draft.from_asset" type="combobox" label="From" :options="options" placeholder="Select an asset" required />
        <FormControl v-model="draft.to_asset" type="combobox" label="Feeds into" :options="options" placeholder="Select an asset" required />
        <FormControl v-model="draft.medium" type="select" label="What moves" :options="Object.entries(moves).map(([value, label]) => ({ value, label }))" />
      </div>
      <Switch v-model="draft.is_return" label="Return line" description="Goes back up the process, like water sent back to the raw tank." />
      <Alert v-if="circle" theme="red" title="This goes round in a circle" :description="circle" :dismissible="false" />
      <FormControl v-if="can === 'propose'" v-model="draft.why" type="textarea" label="Why" required description="Ngozi E. reads this. The live flow stays as it is until it is approved." />
    </div>
  </Dialog>
</template>
