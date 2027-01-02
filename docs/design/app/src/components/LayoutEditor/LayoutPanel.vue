<script setup>
import { Button, FormControl } from 'frappe-ui'
import { computed } from 'vue'
import { areaMap } from '@/data/hmi'
import { inShort } from '@/hmi/validate'

// Nothing is picked: the layout itself, what's wrong with it, and what changed
// since the version that is live.
const props = defineProps({ editor: { type: Object, required: true }, plant: { type: String, required: true }, samples: { type: Array, required: true }, preview: Boolean })
const values = defineModel('values', { type: String })
const canvas = (key, v) => +v >= (key === 'grid' ? 1 : 200) && props.editor.change((l) => (l.canvas[key] = +v), `canvas ${key}`)
const emit = defineEmits(['addArea'])
const open = (p) => props.editor.pick(p.item ? { item: p.item } : p.connection ? { connection: p.connection } : { area: p.area })
const area = computed(() => areaMap(props.plant)[props.editor.layout.area])
const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`
const exits = computed(() => {
  const n = {}
  for (const e of props.editor.layout.exits) n[`${e.out ? 'to' : 'from'} ${e.title}`] = (n[`${e.out ? 'to' : 'from'} ${e.title}`] ?? 0) + 1
  const text = Object.entries(n).map(([k, c]) => `${many(c, 'connection')} ${k}`).join(', ')
  return text
})
const counts = computed(() => `${many(props.editor.layout.items.length, 'asset')}, ${many(props.editor.layout.connections.length, 'connection')}`)
</script>

<template>
  <div class="space-y-6 p-4">
    <section class="space-y-3">
      <div>
        <h2 class="text-lg-semibold text-ink-gray-9">{{ editor.layout.title }}</h2>
        <p class="mt-1 text-base text-ink-gray-5">{{ counts }}</p>
      </div>
      <dl v-if="area" class="space-y-2 text-base">
        <div class="flex gap-3"><dt class="w-28 shrink-0 text-ink-gray-5">Assigned to</dt><dd class="min-w-0 text-ink-gray-8">{{ area.assigned_to || 'Nobody yet' }}</dd></div>
      </dl>
      <div v-if="!preview" class="grid grid-cols-3 gap-2">
        <FormControl v-for="[key, label] in [['width', 'Width'], ['height', 'Height'], ['grid', 'Grid']]" :key="key" type="number" :label="label" :model-value="editor.layout.canvas[key]" @update:model-value="canvas(key, $event)" />
      </div>
      <FormControl v-if="samples.length" v-model="values" type="select" label="Show with" :options="samples.map((s) => ({ label: s.label, value: s.key }))" description="The drawing uses these tag values here. The plant page uses live ones." />
    </section>
    <section v-if="editor.whole && !preview">
      <div class="flex h-7 items-center justify-between">
        <h3 class="text-base-medium text-ink-gray-8">Areas</h3>
        <Button variant="ghost" label="Add area" icon-left="lucide-plus" @click="emit('addArea')" />
      </div>
      <ul class="mt-1 divide-y divide-outline-gray-1">
        <li v-for="f in editor.layout.frames" :key="f.area" class="flex items-center gap-2 py-1.5">
          <Button variant="ghost" class="min-w-0 flex-1 !justify-start !px-1" :label="f.title" @click="editor.pick({ area: f.area })" />
          <Button :label="`Open ${f.title}`" icon="lucide-zoom-in" variant="ghost" :route="{ name: 'Layout', params: { plant, layout: f.area } }" />
        </li>
      </ul>
    </section>
    <section v-if="editor.layout.exits?.length && !preview">
      <h3 class="flex h-7 items-center text-base-medium text-ink-gray-8">To other areas</h3>
      <p class="text-p-base text-ink-gray-7">{{ exits }}. These are drawn on the whole plant.</p>
      <Button class="mt-2" label="Open the whole plant" icon-left="lucide-zoom-out" :route="{ name: 'Layout', params: { plant, layout: 'plant' } }" />
    </section>
    <section>
      <h3 class="flex h-7 items-center text-base-medium text-ink-gray-8">Problems</h3>
      <p v-if="!editor.problems.length" class="flex items-center gap-2 text-base text-ink-gray-7"><span class="lucide-circle-check size-4 text-ink-green-7" aria-hidden="true" />None</p>
      <ul v-else class="space-y-1">
        <li v-for="(p, i) in inShort(editor.problems)" :key="i" class="flex items-start gap-2">
          <span class="mt-0.5 size-4 shrink-0" :class="p.level === 'error' ? 'lucide-circle-x text-ink-red-7' : 'lucide-triangle-alert text-ink-amber-7'" aria-hidden="true" />
          <span class="min-w-0 flex-1 text-p-base text-ink-gray-8">{{ p.text }}</span>
          <Button v-if="(p.item || p.connection || p.area) && !preview" variant="ghost" label="Show" class="-mt-1" @click="open(p)" />
        </li>
      </ul>
    </section>
    <section>
      <h3 class="flex h-7 items-center text-base-medium text-ink-gray-8">Changes since version {{ editor.base.version }}</h3>
      <p v-if="!editor.changes.length" class="text-base text-ink-gray-5">None</p>
      <dl v-else class="space-y-2 text-base">
        <div v-for="c in editor.changes" :key="c.label" class="flex gap-3">
          <dt class="w-28 shrink-0 text-ink-gray-5">{{ c.label }}</dt>
          <dd class="min-w-0 text-ink-gray-8">{{ c.text }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>
