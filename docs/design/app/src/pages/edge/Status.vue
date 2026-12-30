<script setup>
import { Alert, Button, toast } from 'frappe-ui'
import { AreaChart, ChartCard, NumberCard } from 'frappe-ui/charts'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import EdgePage from '@/components/Edge/EdgePage.vue'
import Facts from '@/components/Edge/Facts.vue'
import RowsTable from '@/components/Record/RowsTable.vue'
import { edge } from '@/data/edge'

const route = useRoute()
const page = computed(() => edge.status(route.query.state))
const columns = [{ key: 'name', label: 'Service', width: 1 }, { key: 'note', label: 'Doing', width: 2 }, { key: 'state', label: 'Status', type: 'badge', theme: { Running: 'green', Paused: 'amber', 'Trying again': 'amber' }, width: '8rem', phone: true }]
</script>

<template>
  <EdgePage title="Status">
    <template #actions>
      <Button label="Test ERPNext link" icon-left="lucide-activity" @click="toast.success('erp.ivarse.ng answered in 38 ms')" />
      <Button label="Open Koyo 1" icon-left="lucide-external-link" :route="{ name: 'Plant', params: { plant: 'koyo-1' } }" />
    </template>
    <Alert v-if="page.alert" :theme="page.alert.theme" :title="page.alert.title" :description="page.alert.text" :dismissible="false" :primary-action="{ label: page.alert.action, onClick: () => toast.info(page.alert.action) }" />
    <div class="grid grid-cols-2 gap-4 xl:grid-cols-4"><NumberCard v-for="c in page.cards" :key="c.title" v-bind="c" /></div>
    <div class="grid gap-8 xl:grid-cols-[3fr_2fr]">
      <section>
        <h2 class="mb-2 text-lg-semibold text-ink-gray-8">Services</h2>
        <RowsTable :columns="columns" :rows="page.services" />
      </section>
      <section>
        <h2 class="mb-2 text-lg-semibold text-ink-gray-8">This box</h2>
        <Facts :rows="page.box" />
      </section>
    </div>
    <ChartCard class="h-60"><AreaChart title="Values read" subtitle="A minute, last hour" :data="edge.values" x="time" y="value" :x-axis="{ type: 'time' }" :series-config="{ value: { label: 'Values' } }" /></ChartCard>
  </EdgePage>
</template>
