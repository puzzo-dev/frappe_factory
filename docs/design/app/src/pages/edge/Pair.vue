<script setup>
import { Button, Dialog, FormControl, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import EdgePage from '@/components/Edge/EdgePage.vue'
import Facts from '@/components/Edge/Facts.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { edge } from '@/data/edge'

// Which plant this box reads for, which Frappe Factory may read from it, and its networks.
const route = useRoute()
const fresh = computed(() => route.query.state === 'unpaired')
const code = ref('')
const asking = ref(false)
const router = useRouter()
const pair = () => router.replace({ name: 'EdgePair' }).then(() => toast.success('Paired. Frappe Factory reads from this box now'))
const unpair = () => {
  asking.value = false
  router.replace({ name: 'EdgePair', query: { state: 'unpaired' } }).then(() => toast.success('Unpaired'))
}
const columns = [{ key: 'at', label: 'Lost at', width: 1, phone: true }, { key: 'length', label: 'For', width: '6rem', phone: true }, { key: 'why', label: 'Why', width: 2 }]
</script>

<template>
  <EdgePage title="Pairing and network">
    <template #actions><Button v-if="!fresh" label="Unpair" icon-left="lucide-unlink" @click="asking = true" /></template>
    <div class="grid gap-8 xl:grid-cols-2">
      <section v-if="fresh">
        <h2 class="text-lg-semibold text-ink-gray-8">Set up this box for a plant</h2>
        <p class="mt-1.5 text-p-base text-ink-gray-6">Type the code from Plant settings, Connector, in Frappe Factory. Frappe Factory can then read from this box.</p>
        <div class="mt-4 flex items-end gap-2">
          <FormControl v-model="code" class="flex-1" type="text" label="Pairing code" placeholder="RM2-4KD-9XT" />
          <Button variant="solid" label="Pair" :disabled="!code" @click="pair" />
        </div>
      </section>
      <section v-else>
        <h2 class="mb-2 text-lg-semibold text-ink-gray-8">Pairing</h2>
        <Facts :rows="edge.pairing" />
      </section>
      <section>
        <h2 class="mb-2 text-lg-semibold text-ink-gray-8">Network</h2>
        <Facts :rows="edge.network(!fresh)" />
      </section>
    </div>
    <section v-if="!fresh">
      <h2 class="mb-2 text-lg-semibold text-ink-gray-8">When Frappe Factory did not read, last 7 days</h2>
      <RowsTable :columns="columns" :rows="edge.drops" />
    </section>
    <Dialog v-model:open="asking" :title="`Unpair this box from ${edge.place().plant}?`" :actions="[{ label: 'Unpair', variant: 'solid', theme: 'red', onClick: unpair }]">
      <p class="text-p-base text-ink-gray-7">Frappe Factory stops getting this plant’s readings. What is stored here stays on the disk until another plant is paired.</p>
    </Dialog>
  </EdgePage>
</template>
