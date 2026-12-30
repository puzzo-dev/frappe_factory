<script setup>
import { Button, Dialog, FormControl, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import EdgePage from '@/components/Edge/EdgePage.vue'
import Facts from '@/components/Edge/Facts.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { edge } from '@/data/edge'

// Which plant this box runs, and how it reaches the plant and ERPNext.
const route = useRoute()
const fresh = computed(() => route.query.state === 'unpaired')
const code = ref('')
const asking = ref(false)
const columns = [{ key: 'at', label: 'Lost at', width: 1, phone: true }, { key: 'length', label: 'For', width: '6rem', phone: true }, { key: 'why', label: 'Why', width: 2 }]
</script>

<template>
  <EdgePage title="Pairing and network">
    <template #actions><Button v-if="!fresh" label="Unpair" icon-left="lucide-unlink" @click="asking = true" /></template>
    <div class="grid gap-8 xl:grid-cols-2">
      <section v-if="fresh">
        <h2 class="text-lg-semibold text-ink-gray-8">Set up this box for a plant</h2>
        <p class="mt-1.5 text-p-base text-ink-gray-6">Type the code from the last step of New plant in Frappe Factory. The box then installs that plant, and needs the internet this once.</p>
        <div class="mt-4 flex items-end gap-2">
          <FormControl v-model="code" class="flex-1" type="text" label="Pairing code" placeholder="RM2-4KD-9XT" />
          <Button variant="solid" label="Pair" :disabled="!code" @click="toast.success('Paired with Abuja rice mill')" />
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
      <h2 class="mb-2 text-lg-semibold text-ink-gray-8">When the ERPNext link was lost, last 7 days</h2>
      <RowsTable :columns="columns" :rows="edge.drops" />
    </section>
    <Dialog v-model:open="asking" title="Unpair this box from Koyo 1?" :actions="[{ label: 'Unpair', variant: 'solid', theme: 'red', onClick: () => ((asking = false), toast.success('Unpaired')) }]">
      <p class="text-p-base text-ink-gray-7">Frappe Factory, the kiosks and the readings of Koyo 1 stop on this box. Its records stay on the disk until another plant is paired.</p>
    </Dialog>
  </EdgePage>
</template>
