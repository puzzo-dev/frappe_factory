import { toast, useColorScheme, useResolvedColorScheme } from 'frappe-ui'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePreviewMenu } from '@/sample/previewMenu'
import { isPhone } from '@/composables/screen'
import { account } from '@/stores/account'
import { user } from '@/stores/session'

// The page that hosts the one-page preview owns `data-theme`, so there the
// theme is read from it and only written on a click.
function useTheme() {
  if (import.meta.env.MODE !== 'artifact') {
    const { resolvedColorScheme, toggleColorScheme } = useColorScheme()
    return { scheme: resolvedColorScheme, toggle: toggleColorScheme }
  }
  const scheme = useResolvedColorScheme()
  const toggle = () => (document.documentElement.dataset.theme = scheme.value === 'dark' ? 'light' : 'dark')
  return { scheme, toggle }
}

// The account menu, shared by the sidebar header and the phone sheet.
export function useAccountMenu() {
  const router = useRouter()
  const { scheme, toggle } = useTheme()
  const previewMenu = usePreviewMenu()

  // Both lead out of the portal, to pages Frappe already has.
  const leave = (url) => () =>
    import.meta.env.MODE === 'artifact' ? toast.info('That is off in this preview') : window.location.assign(url)

  return computed(() => [
    {
      label: 'Apps',
      icon: 'lucide-layout-grid',
      submenu: [{ label: 'Desk', icon: 'lucide-app-window', onClick: leave('/app') }],
    },
    ...(user.value.edits
      ? [{ label: 'Settings', icon: 'lucide-settings', onClick: () => router.push({ name: 'Settings' }) }]
      : []),
    {
      label: scheme.value === 'dark' ? 'Light theme' : 'Dark theme',
      icon: scheme.value === 'dark' ? 'lucide-sun' : 'lucide-moon',
      onClick: toggle,
    },
    ...(isPhone.value ? [{ label: 'Alarms on this phone', icon: 'lucide-bell', onClick: () => (account.open = 'alarms') }] : []),
    ...(user.value.pin ? [{ label: 'Kiosk PIN', icon: 'lucide-key-round', onClick: () => (account.open = 'pin') }] : []),
    { label: 'Log out', icon: 'lucide-log-out', onClick: () => router.push({ name: 'Login' }) },
    previewMenu.value,
  ])
}
