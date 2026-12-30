<script setup>
// The box around a log in form, as on Frappe's own log in page.
defineProps({ title: { type: String, required: true }, text: { type: String, default: null }, mark: { type: String, default: 'F' } })
</script>

<template>
  <div class="flex min-h-full flex-col items-center bg-surface-gray-1 px-4 pt-[15vh]">
    <span class="flex size-10 items-center justify-center rounded-6 bg-surface-gray-7 text-lg-semibold text-ink-white" aria-hidden="true">{{ mark }}</span>
    <h1 class="mt-4 text-center text-xl-semibold text-ink-gray-9">{{ title }}</h1>
    <p v-if="text" class="mt-1.5 max-w-sm text-center text-p-base text-ink-gray-6">{{ text }}</p>
    <div class="mt-6 w-full max-w-sm rounded-6 border border-outline-gray-1 bg-surface-base p-6"><slot /></div>
    <div v-if="$slots.after" class="mt-4 max-w-sm text-center text-p-base text-ink-gray-5"><slot name="after" /></div>
  </div>
</template>
