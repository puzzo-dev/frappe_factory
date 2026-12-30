<script setup>
import { Breadcrumbs, PageHeader, PageHeaderBackButton, PageHeaderMobile } from 'frappe-ui'
import { isPhone } from '@/composables/screen'

// One header call for both shells: breadcrumbs and actions on a desktop, a
// centred title with a back button on a phone.
defineProps({
  items: { type: Array, required: true },
  back: { type: Object, default: null },
})
</script>

<template>
  <PageHeaderMobile v-if="isPhone" :title="items.at(-1).label">
    <template v-if="back" #prefix><PageHeaderBackButton :fallback-route="back" /></template>
    <template #suffix><slot name="phone" /></template>
  </PageHeaderMobile>
  <PageHeader v-else>
    <Breadcrumbs :items="items" />
    <div class="flex items-center gap-2"><slot /></div>
  </PageHeader>
</template>
