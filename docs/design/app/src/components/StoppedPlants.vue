<script setup>
import { Alert } from 'frappe-ui'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { plantById } from '@/data/plants'
import { useOpenTrips } from '@/data/trips'
import { sees } from '@/stores/session'

// Every plant that an interlock has stopped, one Alert each.
const props = defineProps({ plant: { type: String, default: null } })
const router = useRouter()
const trips = useOpenTrips()
const stopped = computed(() => (trips.data ?? []).filter((t) => sees(t.plant)).filter((t) => !props.plant || t.plant === props.plant))
</script>

<template>
  <div v-if="stopped.length" class="space-y-2">
    <Alert
      v-for="t in stopped"
      :key="t.id"
      theme="red"
      :title="`${plantById[t.plant].name} has been stopped by the lead interlock since ${t.since}`"
      :description="`Recovery is at step ${t.step} of ${t.steps}.`"
      :primary-action="{ label: 'Open trip', onClick: () => router.push({ name: 'Trip', params: { plant: t.plant, trip: t.id } }) }"
    />
  </div>
</template>
