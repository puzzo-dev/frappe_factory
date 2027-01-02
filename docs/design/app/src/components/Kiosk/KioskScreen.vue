<script setup>
import { Alert, Button, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import { areasOn, blocksFor, isAction, kinds } from '@/data/kiosks'
import KioskBlock from './KioskBlock.vue'

// The one renderer of a kiosk: the tablet, the builder and its preview all use
// it. It lays the blocks out and hands every tap to the page.
const props = defineProps({
  kiosk: { type: Object, required: true },
  live: { type: Object, required: true },
  position: { type: String, default: null },
  // The builder shows it smaller, and marks the block being edited.
  still: Boolean,
  selected: { type: String, default: null },
})
const emit = defineEmits(['act', 'press', 'reason'])
const blocks = computed(() => blocksFor(props.kiosk, props.position))
const main = computed(() => blocks.value.filter((b) => !isAction(b)))
const actions = computed(() => blocks.value.filter(isAction))
const message = computed(() => props.live.message)
const span = { quarter: 'col-span-12 md:col-span-3', half: 'col-span-12 md:col-span-6', full: 'col-span-12' }
const mark = (b) => props.selected === b.id && 'rounded-6 ring-2 ring-outline-gray-4 ring-offset-2'
const called = ref([])
const call = (b) => (called.value.push(b.id), toast.success(`${b.settings.calls} called to this kiosk`))
const tap = (b) => (b.kind === 'call' ? call(b) : emit('act', b.settings.form ?? (b.kind === 'round' ? 'round' : 'measure'), b.title))
// A message with nothing to fill in is only marked as seen.
const seen = ref(null)
const ask = (a) => (a.form ? emit('act', a.form, a.row) : (seen.value = message.value.title))
</script>

<template>
  <div class="flex h-full flex-col">
    <div class="grid min-h-0 flex-1 grid-cols-12 content-start gap-4 overflow-y-auto" :class="still ? 'p-4' : 'p-5'">
      <template v-for="b in main" :key="b.id">
        <Alert
          v-if="b.kind === 'message' && b.settings.show === 'banner' && message"
          class="col-span-12"
          :class="mark(b)"
          :theme="message.theme"
          :title="message.title"
          :description="seen === message.title ? `${message.text} Checked at 08:46.` : message.text"
          :dismissible="false"
          :primary-action="message.action && seen !== message.title && { label: message.action.label, onClick: () => ask(message.action) }"
        />
        <KioskBlock v-else-if="!(b.kind === 'message' && b.settings.show === 'banner')" :class="[span[b.width], mark(b)]" :block="b" :data="live[b.id]" :live="live" :plant="kiosk.plant" :areas="b.settings?.area && b.settings.area !== 'mine' ? [b.settings.area] : areasOn(kiosk, position)" :still="still" @act="(form, row) => emit('act', form, row)" @press="emit('press', $event)" @reason="emit('reason', $event)" />
      </template>
    </div>
    <div v-if="actions.length" class="flex shrink-0 flex-wrap gap-3 border-t border-outline-gray-1" :class="still ? 'p-4' : 'p-5'">
      <Button v-for="b in actions" :key="b.id" class="flex-1" :class="[mark(b), !still && '!h-14']" :size="still ? 'md' : 'xl'" :icon-left="kinds[b.kind].icon" :label="called.includes(b.id) ? 'Called at 08:46' : b.title" :disabled="called.includes(b.id)" @click="tap(b)" />
    </div>
  </div>
</template>
