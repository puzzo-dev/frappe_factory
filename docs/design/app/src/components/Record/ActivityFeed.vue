<script setup>
import { Avatar, Button, Textarea, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { addNote, notes } from '@/data/records'

// Versions, comments and messages of one record, newest first. In the app:
// `frappe.desk.form.load.getdoc`'s docinfo, or CRM's own get_activities. A note is
// `frappe.desk.form.utils.add_comment`.
const props = defineProps({ items: { type: Array, required: true } })
const { path } = useRoute()
const added = computed(() => notes[path] ?? [])
const text = ref('')
const send = () => {
  addNote(path, text.value.trim())
  text.value = ''
  toast.success('Note added')
}
</script>

<template>
  <div class="space-y-5 px-3 py-5 sm:px-5">
    <div class="space-y-2">
      <Textarea v-model="text" placeholder="Add a note" aria-label="Note" :rows="2" />
      <div v-if="text.trim()" class="flex justify-end">
        <Button variant="solid" label="Add note" @click="send" />
      </div>
    </div>
    <ul class="space-y-5">
      <li v-for="(a, i) in [...added, ...props.items]" :key="i" class="flex items-start gap-3">
        <Avatar v-if="a.who" :label="a.who" size="md" class="shrink-0" />
        <span v-else class="flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-gray-2 text-ink-gray-6">
          <span :class="a.icon ?? 'lucide-dot'" class="size-3.5" aria-hidden="true" />
        </span>
        <div class="min-w-0 flex-1 pt-0.5">
          <div class="flex items-start justify-between gap-3 text-base text-ink-gray-6">
            <span><span v-if="a.who" class="text-base-medium text-ink-gray-8">{{ a.who }}</span> {{ a.text }}</span>
            <span class="shrink-0 text-sm text-ink-gray-5">{{ a.at }}</span>
          </div>
          <p v-if="a.note" class="mt-2 rounded-4 bg-surface-gray-1 p-3 text-p-base text-ink-gray-8">{{ a.note }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>
