import { useMediaQuery } from '@vueuse/core'

// Below `sm` the app swaps DesktopShell for MobileShell.
export const isPhone = useMediaQuery('(max-width: 639px)')
