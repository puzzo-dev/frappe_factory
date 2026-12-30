<script setup>
import { Button, FormControl, Radio, RadioGroup, toast } from 'frappe-ui'
import { computed, ref } from 'vue'
import RecordPage from '@/components/Record/RecordPage.vue'
import { reasonsOf, useRecord } from '@/data/records'
import { user } from '@/stores/session'

// A stop the readings showed. Someone says why; the time comes with the reading.
const props = defineProps({ plant: { type: String, required: true }, stop: { type: String, required: true } })
const record = useRecord('Stop', props.stop, 'downtime')
const picked = ref(null)
const reason = computed({ get: () => picked.value ?? record.data?.given ?? '', set: (v) => (picked.value = v) })
const note = ref('')
// In the app: setValue on the Machine Stop.
const save = () => {
  record.save({ given: picked.value, status: [record.data.status[0] === 'Stopped' ? 'Stopped' : 'Over', record.data.status[0] === 'Stopped' ? 'red' : 'gray'], sections: record.fields({ Reason: picked.value }) }, { text: `gave the reason, ${picked.value.toLowerCase()}`, note: note.value.trim() || null, icon: 'lucide-tag' }, { reason: picked.value, by: user.value.name, ...(record.data.status[0] === 'Stopped' ? {} : { state: 'Over' }) })
  picked.value = null
  note.value = ''
  toast.success('Reason saved')
}
</script>

<template>
  <RecordPage :resource="record" :plant="plant" :parent="{ label: 'Downtime', route: { name: 'PlantDowntime', params: { plant } } }" :tabs="[{ key: 'reason', label: 'Reason', icon: 'lucide-tag' }]">
    <template #actions>
      <Button variant="solid" label="Save reason" :disabled="!picked" @click="save" />
    </template>
    <template #reason="{ doc }">
      <RadioGroup v-model="reason" label="Why did it stop?" :description="doc.hint" class="max-sm:pb-2">
        <div class="mt-1 grid gap-x-6 gap-y-1 sm:grid-cols-2">
          <Radio v-for="r in reasonsOf(plant)" :key="r" :value="r" :label="r" padded />
        </div>
      </RadioGroup>
      <FormControl v-model="note" type="textarea" label="Note" class="mt-5" />
      <Button variant="solid" label="Save reason" class="mt-4 w-full sm:hidden" :disabled="!picked" @click="save" />
    </template>
  </RecordPage>
</template>
