<script setup>
import { Button, Checkbox, Dialog, TextInput, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'

// Pick and order the tags at the top of a plant page.
const MAX = 6
const open = defineModel('open', { type: Boolean })
const pinned = defineModel('pinned', { type: Array, required: true })
const props = defineProps({ tags: { type: Array, required: true } })

const draft = ref([])
const query = ref('')
watch(open, (now) => now && ((draft.value = [...pinned.value]), (query.value = '')), { immediate: true })

const others = computed(() =>
  props.tags.filter((t) => !draft.value.includes(t.tag) && t.tag.toLowerCase().includes(query.value.trim().toLowerCase())),
)
const move = (i, by) => {
  const next = [...draft.value]
  next.splice(i + by, 0, ...next.splice(i, 1))
  draft.value = next
}
const save = ({ close }) => {
  pinned.value = draft.value
  close()
  toast.success('Pinned tags saved')
}
</script>

<template>
  <Dialog
    v-model:open="open"
    title="Pinned tags"
    :actions="[{ label: 'Save', variant: 'solid', disabled: !draft.length, onClick: save }]"
  >
    <div class="space-y-5">
      <section>
        <div class="flex items-center justify-between text-sm text-ink-gray-5">
          <span>Pinned</span><span>{{ draft.length }} of {{ MAX }}</span>
        </div>
        <div class="mt-1 divide-y divide-outline-gray-1">
          <div v-for="(tag, i) in draft" :key="tag" class="flex h-10 items-center gap-1">
            <span class="min-w-0 flex-1 truncate text-base text-ink-gray-8">{{ tag }}</span>
            <Button variant="ghost" icon="lucide-chevron-up" :label="`Move ${tag} up`" :disabled="i === 0" @click="move(i, -1)" />
            <Button variant="ghost" icon="lucide-chevron-down" :label="`Move ${tag} down`" :disabled="i === draft.length - 1" @click="move(i, 1)" />
            <Button variant="ghost" icon="lucide-x" :label="`Unpin ${tag}`" @click="draft = draft.filter((t) => t !== tag)" />
          </div>
        </div>
      </section>
      <section>
        <TextInput v-model="query" type="search" placeholder="Search tags" aria-label="Search tags">
          <template #prefix><span class="lucide-search size-4 text-ink-gray-5" aria-hidden="true" /></template>
        </TextInput>
        <div class="mt-2 space-y-0.5">
          <Checkbox
            v-for="t in others"
            :key="t.tag"
            padded
            :label="t.tag"
            :model-value="false"
            :disabled="draft.length >= MAX"
            @update:model-value="draft = [...draft, t.tag]"
          />
          <p v-if="!others.length" class="py-4 text-center text-p-sm text-ink-gray-5">No other tags</p>
        </div>
      </section>
    </div>
  </Dialog>
</template>
