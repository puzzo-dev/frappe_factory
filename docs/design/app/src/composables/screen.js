import { useMediaQuery } from '@vueuse/core'

// frappe-ui's own breakpoints. Use a class (`xl:grid-cols-3`) wherever a class
// can do it; these are for the places where another component is shown.
// Below `sm` the app swaps DesktopShell for MobileShell.
export const isPhone = useMediaQuery('(max-width: 639px)')
// Below `lg`, a tablet: a page and its side panel go under each other.
export const belowLg = useMediaQuery('(max-width: 1023px)')
// Below `xl`, a tablet or a small laptop: the sidebar starts as icons.
export const belowXl = useMediaQuery('(max-width: 1279px)')
