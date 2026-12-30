<script setup>
import { Alert, Button, SettingsBody, SettingsContent, SettingsDialog, SettingsHeader, SettingsNavGroup, SettingsNavItem, SettingsPanel, SettingsRow, SettingsSidebar, toast } from 'frappe-ui'
import { computed, ref, shallowRef, watch } from 'vue'
import { useRouter } from 'vue-router'
import FormDialog from '@/components/FormDialog.vue'
import { settingsForm, settingsGroups } from '@/data/settings'
import { settings } from '@/stores/settings'
import SettingsChoices from './SettingsChoices.vue'
import SettingsControl from './SettingsControl.vue'
import SettingsTable from './SettingsTable.vue'

// The company's settings and a plant's settings are the same window with other
// panels. A panel is data: sections of rows, a table or a choice.
const router = useRouter()
const groups = computed(() => settingsGroups(settings.plant, settings.state))
const panels = computed(() => groups.value.flatMap((g) => g.panels))
watch(groups, () => { if (!panels.value.some((p) => p.key === settings.tab)) settings.tab = panels.value[0].key }, { immediate: true })

const values = ref({})
watch(groups, () => (values.value = Object.fromEntries(panels.value.flatMap((p) => p.sections.flatMap((s) => (s.rows ?? []).map((r) => [`${p.key}/${r.title}`, r.control?.value]))))), { immediate: true })

const formOpen = ref(false)
const form = shallowRef(null)
const go = (route) => {
  settings.open = false
  router.push(route)
}
const messages = { desk: 'Opens in Desk', saved: 'Saved', tested: 'It answered in 0.4 s', template: 'Back to the template' }
const press = (does, row = null) => {
  if (does === 'tags') return go({ name: 'PlantTags', params: { plant: settings.plant } })
  if (does === 'builder') return go({ name: 'KioskBuilder', params: { plant: settings.plant, kiosk: row.name.toLowerCase().replaceAll(' ', '-') } })
  if (panels.value.some((p) => p.key === does)) return (settings.tab = does)
  if (messages[does]) return toast.success(messages[does])
  form.value = settingsForm(does, row)
  formOpen.value = true
}
</script>

<template>
  <SettingsDialog v-model:open="settings.open" v-model:tab="settings.tab" size="7xl" :keyboard-shortcut="false">
    <template #title>Settings</template>
    <SettingsSidebar>
      <SettingsNavGroup v-for="g in groups" :key="g.label" :label="g.label">
        <SettingsNavItem v-for="p in g.panels" :key="p.key" :value="p.key">
          <template #prefix><span :class="p.icon" class="size-4" aria-hidden="true" /></template>
          {{ p.label }}
        </SettingsNavItem>
      </SettingsNavGroup>
    </SettingsSidebar>
    <SettingsContent>
      <SettingsPanel v-for="p in panels" :key="p.key" :value="p.key">
        <SettingsHeader :title="p.title" :description="p.text">
          <template #actions>
            <Button v-for="a in p.actions" :key="a.label" :variant="a.solid ? 'solid' : 'subtle'" :label="a.label" :icon-left="a.icon || undefined" @click="press(a.does)" />
            <Button variant="ghost" icon="lucide-x" label="Close" @click="settings.open = false" />
          </template>
        </SettingsHeader>
        <SettingsBody>
          <Alert v-if="p.alert" :theme="p.alert.theme" :title="p.alert.title" :description="p.alert.text" :dismissible="false" class="mt-5">
            <template v-if="p.alert.action" #actions><Button variant="outline" :label="p.alert.action" @click="toast.success('Started')" /></template>
          </Alert>
          <section v-for="(s, i) in p.sections" :key="i" class="mt-6">
            <h3 v-if="s.label" class="mb-1 text-base-medium text-ink-gray-8" :class="(s.table || s.choices) && 'mb-3'">{{ s.label }}</h3>
            <p v-if="s.text" class="mb-3 text-base text-ink-gray-6">{{ s.text }}</p>
            <div v-if="s.rows" class="divide-y divide-outline-gray-1">
              <SettingsRow v-for="r in s.rows" :key="r.title" :title="r.title" :description="r.text || undefined">
                <SettingsControl v-if="r.control" v-model="values[`${p.key}/${r.title}`]" :control="r.control" :label="r.title" @press="press" />
              </SettingsRow>
            </div>
            <SettingsChoices v-if="s.choices" :choices="s.choices" :label="s.label" />
            <SettingsTable v-if="s.table" :table="s.table" :search="s.search" :filter="s.filter" @edit="press" />
          </section>
        </SettingsBody>
      </SettingsPanel>
    </SettingsContent>
  </SettingsDialog>
  <FormDialog v-model:open="formOpen" :form="form" />
</template>
