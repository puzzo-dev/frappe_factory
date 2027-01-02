import { hasERPNext } from '@/stores/session'

// The one menu, whatever plant you are given: every item is a DocType's list, for
// all the plants you may see. A plant has no menu of its own; its record links to
// these lists. `count` names a number from `useCounts`.
const item = (label, icon, name, count) => ({ label, icon, route: { name }, count })

export const navFor = (user) => [
  { items: [item('Dashboard', 'lucide-gauge', 'Dashboard'), item('Plants', 'lucide-factory', 'Plants')] },
  {
    label: 'Production',
    items: [
      item('Work orders', 'lucide-clipboard-list', 'WorkOrders'),
      // A Job Card is ERPNext's own record of an operation.
      ...(hasERPNext.value ? [item('Job cards', 'lucide-id-card', 'JobCards')] : []),
      item('Production runs', 'lucide-play', 'Production'),
      item('Rejects', 'lucide-package-x', 'Rejects'),
      item('Quality holds', 'lucide-shield', 'Holds', 'holds'),
      item('Shift assignments', 'lucide-calendar-clock', 'ShiftAssignments'),
      // Items and BOMs are ERPNext's too, where it is linked.
      ...(hasERPNext.value ? [] : [item('Items', 'lucide-package', 'Items'), item('BOMs', 'lucide-list-tree', 'Boms')]),
    ],
  },
  {
    label: 'Machines',
    items: [
      item('Alarms', 'lucide-bell', 'Alarms', 'alarms'),
      item('Interlock trips', 'lucide-octagon-alert', 'Trips', 'trips'),
      item('Faults', 'lucide-triangle-alert', 'Faults', 'faults'),
      item('Downtime', 'lucide-clock', 'Downtime', 'downtime'),
      item('Maintenance', 'lucide-wrench', 'Maintenance'),
    ],
  },
  ...(user.edits
    ? [
        {
          label: 'Setup',
          items: [
            item('Devices', 'lucide-cpu', 'Devices'),
            item('Tags', 'lucide-tag', 'Tags'),
            item('Kiosks', 'lucide-tablet', 'Kiosks'),
            item('Positions', 'lucide-contact', 'Positions'),
            item('Interlocks', 'lucide-lock', 'Interlocks'),
            item('Symbol library', 'lucide-shapes', 'Symbols'),
          ],
        },
      ]
    : []),
]
