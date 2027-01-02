<script setup>
import { Badge, Button, Skeleton } from 'frappe-ui'
import { ref, shallowRef } from 'vue'
import FormDialog from '@/components/FormDialog.vue'
import { listForm } from '@/data/forms'

// What links to a record, as the Connections of an ERPNext form: a link opens the
// DocType's own list with this record in its filter, and the plus starts a new one
// with this record filled in. `groups` comes from data/connections.js.
const props = defineProps({ groups: { type: Array, default: null }, plant: { type: String, required: true } })
const form = shallowRef(null)
const open = ref(false)
const create = (item) => {
  form.value = listForm(item.form, props.plant, item.row)
  open.value = true
}
</script>

<template>
  <div>
    <div v-if="!groups" class="grid gap-6 sm:grid-cols-2 xl:grid-cols-4" aria-busy="true"><Skeleton v-for="i in 4" :key="i" class="h-32 rounded-4" /></div>
    <div v-else class="grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
      <section v-for="group in groups" :key="group.label">
        <h2 class="flex h-7 items-center text-base-medium text-ink-gray-8">{{ group.label }}</h2>
        <ul class="mt-1.5 space-y-1">
          <li v-for="item in group.items" :key="item.label" class="flex items-center gap-1">
            <Button variant="ghost" class="-ms-2" :label="item.label" :icon-left="item.icon" :route="item.route">
              <template v-if="item.count" #suffix><Badge :label="String(item.count)" /></template>
            </Button>
            <Button v-if="item.form" variant="ghost" icon="lucide-plus" :label="`New: ${item.label}`" @click="create(item)" />
          </li>
        </ul>
      </section>
    </div>
  <FormDialog v-model:open="open" :form="form" />
  </div>
</template>
