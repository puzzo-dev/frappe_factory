<script setup>
import { Button, FormControl } from 'frappe-ui'
import { computed } from 'vue'
import { inShort } from '@/hmi/validate'

// Nothing is picked: the layout itself, what's wrong with it, and what changed
// since the version that is live.
const props = defineProps({ editor: { type: Object, required: true }, samples: { type: Array, required: true }, preview: Boolean })
const values = defineModel('values', { type: String })
const canvas = (key, v) => +v >= (key === 'grid' ? 1 : 200) && props.editor.change((l) => (l.canvas[key] = +v), `canvas ${key}`)
const open = (p) => (p.item || p.connection) && props.editor.pick(p.item ? { item: p.item } : { connection: p.connection })
const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`
const counts = computed(() => `${many(props.editor.layout.items.length, 'asset')}, ${many(props.editor.layout.connections.length, 'connection')}`)
</script>

<template>
  <div class="space-y-6 p-4">
    <section class="space-y-3">
      <div>
        <h2 class="text-lg-semibold text-ink-gray-9">Layout</h2>
        <p class="mt-1 text-base text-ink-gray-5">{{ counts }}</p>
      </div>
      <FormControl v-if="!preview" label="Title" :model-value="editor.layout.title" @update:model-value="editor.change((l) => (l.title = $event), 'title')" />
      <div v-if="!preview" class="grid grid-cols-3 gap-2">
        <FormControl v-for="[key, label] in [['width', 'Width'], ['height', 'Height'], ['grid', 'Grid']]" :key="key" type="number" :label="label" :model-value="editor.layout.canvas[key]" @update:model-value="canvas(key, $event)" />
      </div>
      <FormControl v-if="samples.length" v-model="values" type="select" label="Show with" :options="samples.map((s) => ({ label: s.label, value: s.key }))" description="The drawing uses these tag values here. The plant page uses live ones." />
    </section>
    <section>
      <h3 class="flex h-7 items-center text-base-medium text-ink-gray-8">Problems</h3>
      <p v-if="!editor.problems.length" class="flex items-center gap-2 text-base text-ink-gray-7"><span class="lucide-circle-check size-4 text-ink-green-7" aria-hidden="true" />None</p>
      <ul v-else class="space-y-1">
        <li v-for="(p, i) in inShort(editor.problems)" :key="i" class="flex items-start gap-2">
          <span class="mt-0.5 size-4 shrink-0" :class="p.level === 'error' ? 'lucide-circle-x text-ink-red-7' : 'lucide-triangle-alert text-ink-amber-7'" aria-hidden="true" />
          <span class="min-w-0 flex-1 text-p-base text-ink-gray-8">{{ p.text }}</span>
          <Button v-if="(p.item || p.connection) && !preview" variant="ghost" label="Show" class="-mt-1" @click="open(p)" />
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
