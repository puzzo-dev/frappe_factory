<script setup>
import { Alert, Button, SettingsBody, SettingsContent, SettingsDialog, SettingsHeader, SettingsNavGroup, SettingsNavItem, SettingsPanel, SettingsRow, SettingsSidebar, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import FormDialog from '@/components/FormDialog.vue'
import { isPhone } from '@/composables/screen'
import { dropPlace, keepPlace, pickPlace, settingsForm, settingsGroups } from '@/data/settings'
import { settings } from '@/stores/settings'
import { openSite } from '@/utils/openSite'
import SettingsChoices from './SettingsChoices.vue'
import SettingsControl from './SettingsControl.vue'
import SettingsTable from './SettingsTable.vue'

// The company's settings and a plant's settings are the same window with other
// panels. A panel is data: sections of rows, a table or a choice.
const router = useRouter()
const groups = computed(() => settingsGroups(settings.plant, settings.state))
const panels = computed(() => groups.value.flatMap((g) => g.panels))
watch(groups, () => { if (!panels.value.some((p) => p.key === settings.tab)) settings.tab = panels.value[0].key }, { immediate: true })

const formOpen = ref(false)
const form = ref(null)
const go = (route) => {
  settings.open = false
  router.push(route)
}
const sections = computed(() => panels.value.find((p) => p.key === settings.tab)?.sections ?? [])
// The names a button can have in `does`, beside a panel and a form.
const acts = {
  shiftTypes: () => Object.assign(settings, { plant: null, tab: 'shifts' }),
  tags: () => go({ name: 'Tags', query: { plant: settings.plant } }),
  sent: () => toast.success('A test went to your own number'),
  tested: () => toast.promise(new Promise((done) => setTimeout(done, 900)), { loading: 'Testing', success: () => ((settings.state = 'live'), 'It answered in 0.4 s'), error: 'No answer' }),
  backup: () => ((settings.state = 'backup'), toast.success('Backed up just now')),
  code: () => ((settings.state = 'site'), toast.success('New code made. It works for 24 hours')),
  keep: () => ((settings.state = 'live'), settings.plant && keepPlace(settings.plant), toast.success('Saved')),
  discard: () => ((settings.state = 'live'), dropPlace(settings.plant)),
}
const press = (does, label = '', row = null) => {
  if (does === 'desk') return openSite(label, '/app')
  if (acts[does]) return acts[does]()
  if (panels.value.some((p) => p.key === does)) return (settings.tab = does)
  form.value = { ...settingsForm(does, row, settings.plant), name: does, row }
  formOpen.value = true
}
// The form was saved: its row goes back in the table it came from, or on top of
// the one that this form adds to.
const saved = (f, values) => {
  if (f.fixes) return (settings.state = settings.state === 'live' ? 'live' : f.fixes)
  const tables = sections.value.map((s) => s.table).filter(Boolean)
  const table = f.row ? tables.find((t) => t.rows.includes(f.row)) : (tables.find((t) => t.edit === f.name) ?? tables[0])
  if (f.row) Object.assign(f.row, f.read(values))
  else table.rows.push(f.read(values))
}
const visible = (panel, { when }) => !when || panel.sections.find((s) => s.label === when[0]).choices.value === when[1]
const choose = (section, value) => {
  if (section.label === 'Where Frappe Factory runs') return pickPlace(settings.plant, { place: value })
  if (section.label === 'Edge tool') return pickPlace(settings.plant, { tool: value })
  section.choices.value = value
  toast.success('Saved')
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
    <SettingsContent class="min-w-0">
      <SettingsPanel v-for="p in panels" :key="p.key" :value="p.key" class="min-w-0">
        <SettingsHeader :title="p.title" :description="p.text" class="max-lg:px-5 max-sm:pt-5">
          <template #actions>
            <Button v-for="a in p.actions" :key="a.label" :variant="a.solid ? 'solid' : 'subtle'" :label="a.label" v-bind="isPhone && a.icon ? { icon: a.icon } : { iconLeft: a.icon || undefined }" @click="press(a.does, a.label)" />
            <Button variant="ghost" icon="lucide-x" label="Close" @click="settings.open = false" />
          </template>
        </SettingsHeader>
        <SettingsBody class="[&_[data-slot=scroll-area-viewport]]:max-lg:px-5">
          <Alert v-if="p.alert" :theme="p.alert.theme" :title="p.alert.title" :description="p.alert.text" :dismissible="false" class="mt-5">
            <template v-if="p.alert.action" #actions><Button variant="outline" :label="p.alert.action" @click="press(p.alert.does, p.alert.action)" /></template>
          </Alert>
          <section v-for="(s, i) in p.sections.filter((x) => visible(p, x))" :key="i" class="mt-6">
            <h3 v-if="s.label" class="mb-1 text-base-medium text-ink-gray-8" :class="(s.table || s.choices) && 'mb-3'">{{ s.label }}</h3>
            <p v-if="s.text" class="mb-3 text-base text-ink-gray-6">{{ s.text }}</p>
            <div v-if="s.rows" class="divide-y divide-outline-gray-1">
              <SettingsRow v-for="r in s.rows" :key="r.title" :title="r.title" :description="r.text || undefined">
                <SettingsControl v-if="r.control" :control="r.control" :label="r.title" @press="press" />
              </SettingsRow>
            </div>
            <SettingsChoices v-if="s.choices" :model-value="s.choices.value" :options="s.choices.options" :label="s.label" @update:model-value="choose(s, $event)" />
            <SettingsTable v-if="s.table" v-model:rows="s.table.rows" :table="s.table" :search="s.search" :filter="s.filter" @edit="(name, row) => press(name, '', row)" />
          </section>
        </SettingsBody>
      </SettingsPanel>
    </SettingsContent>
  </SettingsDialog>
  <FormDialog v-model:open="formOpen" :form="form" @saved="saved" />
</template>
