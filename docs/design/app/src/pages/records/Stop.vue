<script setup>
import { Button, FormControl, Radio, RadioGroup, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import { stopReasons, useRecord } from '@/data/records'

// A stop the PLC saw. Someone says why it stopped; the time comes from the PLC.
const props = defineProps({ plant: { type: String, required: true }, stop: { type: String, required: true } })
const record = useRecord('Stop', props.stop, 'downtime')
const picked = ref(null)
const reason = computed({ get: () => picked.value ?? record.data?.given ?? '', set: (v) => (picked.value = v) })
const note = ref('')
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Downtime', route: { name: 'PlantDowntime', params: { plant } } }" :tabs="[{ key: 'reason', label: 'Reason', icon: 'lucide-tag' }]">
    <template #actions>
      <Button variant="solid" label="Save reason" :disabled="!picked" @click="toast.success('Reason saved')" />
    </template>
    <template #reason="{ doc }">
      <RadioGroup v-model="reason" label="Why did it stop?" :description="doc.hint" class="max-sm:pb-2">
        <div class="mt-1 grid gap-x-6 gap-y-1 sm:grid-cols-2">
          <Radio v-for="r in stopReasons" :key="r" :value="r" :label="r" padded />
        </div>
      </RadioGroup>
      <FormControl v-model="note" type="textarea" label="Note" class="mt-5" />
      <Button variant="solid" label="Save reason" class="mt-4 w-full sm:hidden" :disabled="!picked" @click="toast.success('Reason saved')" />
    </template>
  </RecordPage>
</template>
