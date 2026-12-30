<script setup>
import { Button, ScrollArea, TextInput } from 'frappe-ui'
import { computed, ref } from 'vue'
import SymbolDrawing from '@/components/custom/SymbolDrawing.vue'
import { kinds } from '@/hmi/looks'

// What can go on a layout: the connections first, then the symbol library by
// pack. Click to add, or drag to a place. A connection is picked, then drawn
// from one port to another.
const props = defineProps({ editor: { type: Object, required: true }, symbols: { type: Object, required: true } })
const search = ref('')
const match = (text) => text.toLowerCase().includes(search.value.trim().toLowerCase())
const lines = computed(() => Object.entries(kinds).filter(([, k]) => match(k.label)))
// The packs this layout already uses come first.
const packs = computed(() => {
  const all = Object.values(props.symbols).filter((s) => s.status === 'Published' && s.symbol_code !== 'junction' && match(s.symbol_name))
  const used = new Set(props.editor.layout.items.map((i) => props.symbols[i.symbol]?.pack))
  return [...new Set(all.map((s) => s.pack))]
    .sort((a, b) => used.has(b) - used.has(a) || a.localeCompare(b))
    .map((name) => ({ name, symbols: all.filter((s) => s.pack === name).sort((a, b) => a.symbol_name.localeCompare(b.symbol_name)) }))
})
const center = (code) => props.editor.addSymbol(code, props.editor.layout.canvas.width / 2, props.editor.layout.canvas.height / 2)
</script>

<template>
  <div class="flex h-full flex-col">
    <div class="p-3"><TextInput v-model="search" placeholder="Search symbols" aria-label="Search symbols"><template #prefix><span class="lucide-search size-4 text-ink-gray-5" aria-hidden="true" /></template></TextInput></div>
    <ScrollArea class="min-h-0 flex-1">
      <div class="space-y-4 px-2 pb-6">
        <section v-if="lines.length">
          <h2 class="px-2 pb-1 text-sm text-ink-gray-5">Connections</h2>
          <Button
            v-for="[code, kind] in lines"
            :key="code"
            :variant="editor.tool === code ? 'subtle' : 'ghost'"
            class="w-full !justify-start"
            :label="kind.label"
            :aria-pressed="editor.tool === code"
            @click="editor.tool = editor.tool === code ? null : code"
          >
            <template #prefix><SymbolDrawing :kind="code" class="size-6 shrink-0" /></template>
          </Button>
        </section>
        <section v-for="pack in packs" :key="pack.name">
          <h2 class="px-2 pb-1 text-sm text-ink-gray-5">{{ pack.name }}</h2>
          <Button
            v-for="s in pack.symbols"
            :key="s.symbol_code"
            variant="ghost"
            class="w-full !justify-start"
            :label="s.symbol_name"
            draggable="true"
            @click="center(s.symbol_code)"
            @dragstart="$event.dataTransfer.setData('symbol', s.symbol_code)"
          >
            <template #prefix><SymbolDrawing :symbol="s" class="size-6 shrink-0" /></template>
          </Button>
        </section>
        <p v-if="!lines.length && !packs.length" class="px-2 text-base text-ink-gray-5">No symbol has that name</p>
      </div>
    </ScrollArea>
  </div>
</template>
