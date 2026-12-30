<script setup>
import { Avatar, BottomSheet, Button, Dropdown } from 'frappe-ui'
import { user } from '@/stores/session'
import { useAccountMenu } from './accountMenu'

const open = defineModel('open', { type: Boolean })
const menu = useAccountMenu()
</script>

<template>
  <BottomSheet v-model:open="open" title="You">
    <div class="space-y-4 px-4 pb-6">
      <div class="flex items-center gap-3">
        <Avatar :label="user.name" size="2xl" />
        <div>
          <div class="text-lg-medium text-ink-gray-8">{{ user.name }}</div>
          <div class="mt-1.5 text-md text-ink-gray-5">{{ user.role }}</div>
        </div>
      </div>
      <Dropdown :options="menu" match-trigger-width side="top">
        <Button class="w-full" size="lg" label="Account and preview" icon-right="lucide-chevron-up" />
      </Dropdown>
    </div>
  </BottomSheet>
</template>
