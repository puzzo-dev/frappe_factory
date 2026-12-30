import { hasERPNext } from '@/stores/session'

// One definition of the menus. `count` names a number from `useCounts`.
export const managementNav = [
  {
    items: [
      { label: 'Dashboard', icon: 'lucide-gauge', route: { name: 'Dashboard' } },
      { label: 'Plants', icon: 'lucide-factory', route: { name: 'Plants' } },
      { label: 'Kiosks', icon: 'lucide-tablet', route: { name: 'Kiosks' } },
      { label: 'Alarms', icon: 'lucide-bell', route: { name: 'Alarms' }, count: 'alarms' },
      { label: 'Interlock trips', icon: 'lucide-octagon-alert', route: { name: 'Trips' }, count: 'trips' },
      { label: 'Production', icon: 'lucide-play', route: { name: 'Production' } },
      { label: 'Work orders', icon: 'lucide-clipboard-list', route: { name: 'WorkOrders' } },
      { label: 'Downtime', icon: 'lucide-clock', route: { name: 'Downtime' } },
      { label: 'Quality holds', icon: 'lucide-shield', route: { name: 'Holds' }, count: 'holds' },
      { label: 'Maintenance', icon: 'lucide-wrench', route: { name: 'Maintenance' } },
    ],
  },
  {
    label: 'Setup',
    items: [
      { label: 'Positions', icon: 'lucide-contact', route: { name: 'Positions' } },
      { label: 'Interlocks', icon: 'lucide-lock', route: { name: 'Interlocks' } },
      { label: 'Symbol library', icon: 'lucide-shapes', route: { name: 'Symbols' } },
    ],
  },
]

export const plantNav = (plant, edits) => {
  const to = (name) => ({ name, params: { plant } })
  return [
    {
      items: [
        { label: 'Live page', icon: 'lucide-activity', route: to('Plant') },
        { label: 'Plant details', icon: 'lucide-factory', route: to('PlantRecord') },
        { label: 'Kiosks', icon: 'lucide-tablet', route: to('PlantKiosks') },
        { label: 'Alarms', icon: 'lucide-bell', route: to('PlantAlarms'), count: 'alarms' },
        { label: 'Interlock trips', icon: 'lucide-octagon-alert', route: to('PlantTrips'), count: 'trips' },
        { label: 'Quality holds', icon: 'lucide-shield', route: to('PlantHolds'), count: 'holds' },
        { label: 'Resources', icon: 'lucide-droplet', route: to('PlantResources') },
        { label: 'Trends', icon: 'lucide-chart-line', route: to('PlantTrends') },
        { label: 'Shift handover', icon: 'lucide-handshake', route: to('PlantHandover') },
      ],
    },
    {
      label: 'Manufacturing',
      items: [
        { label: 'Production', icon: 'lucide-play', route: to('PlantProduction') },
        { label: 'Work orders', icon: 'lucide-clipboard-list', route: to('PlantWorkOrders') },
        // A Job Card is ERPNext's own record of an operation.
        ...(hasERPNext.value ? [{ label: 'Job cards', icon: 'lucide-id-card', route: to('PlantJobCards') }] : []),
        { label: 'Downtime', icon: 'lucide-clock', route: to('PlantDowntime'), count: 'downtime' },
        { label: 'Maintenance', icon: 'lucide-wrench', route: to('PlantMaintenance') },
      ],
    },
    ...(edits
      ? [
          {
            label: 'Setup',
            items: [
              { label: 'Devices', icon: 'lucide-cpu', route: to('PlantDevices') },
              { label: 'Tags', icon: 'lucide-tag', route: to('PlantTags') },
              { label: 'Interlocks', icon: 'lucide-lock', route: to('PlantInterlocks') },
              { label: 'Process flow', icon: 'lucide-workflow', route: to('PlantFlow') },
              { label: 'Symbol library', icon: 'lucide-shapes', route: to('PlantSymbols') },
              { label: 'Plant settings', icon: 'lucide-settings', route: to('PlantSettings') },
            ],
          },
        ]
      : []),
  ]
}
