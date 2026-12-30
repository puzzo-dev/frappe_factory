// One definition of the menus. `count` names a number from `useCounts`.
export const managementNav = [
  {
    items: [
      { label: 'Dashboard', icon: 'lucide-gauge', route: { name: 'Dashboard' } },
      { label: 'Plants', icon: 'lucide-factory', route: { name: 'Plants' } },
      { label: 'Alarms', icon: 'lucide-bell', route: { name: 'Alarms' }, count: 'alarms' },
      { label: 'Interlock trips', icon: 'lucide-octagon-alert', route: { name: 'Trips' }, count: 'trips' },
      { label: 'Production', icon: 'lucide-play', route: { name: 'Production' } },
      { label: 'Downtime', icon: 'lucide-clock', route: { name: 'Downtime' } },
      { label: 'Quality holds', icon: 'lucide-shield', route: { name: 'Holds' }, count: 'holds' },
      { label: 'Maintenance', icon: 'lucide-wrench', route: { name: 'Maintenance' } },
    ],
  },
  {
    label: 'Setup',
    items: [
      { label: 'Plant and kiosk setups', icon: 'lucide-list-tree', route: { name: 'Setups' } },
      { label: 'Symbol library', icon: 'lucide-shapes', route: { name: 'Symbols' } },
    ],
  },
]

export const plantNav = (plant, edits) => {
  const to = (name) => ({ name, params: { plant } })
  return [
    {
      items: [
        { label: 'Plant', icon: 'lucide-factory', route: to('Plant') },
        { label: 'Alarms', icon: 'lucide-bell', route: to('PlantAlarms'), count: 'alarms' },
        { label: 'Interlock trips', icon: 'lucide-octagon-alert', route: to('PlantTrips'), count: 'trips' },
        { label: 'Quality holds', icon: 'lucide-shield', route: to('PlantHolds'), count: 'holds' },
        { label: 'Production runs', icon: 'lucide-play', route: to('PlantRuns') },
        { label: 'Downtime', icon: 'lucide-clock', route: to('PlantDowntime'), count: 'downtime' },
        { label: 'Resources', icon: 'lucide-droplet', route: to('PlantResources') },
        { label: 'Trends', icon: 'lucide-chart-line', route: to('PlantTrends') },
        { label: 'Shift handover', icon: 'lucide-clipboard-list', route: to('PlantHandover') },
      ],
    },
    ...(edits
      ? [
          {
            label: 'Setup',
            items: [
              { label: 'Devices and tags', icon: 'lucide-cpu', route: to('PlantDevices') },
              { label: 'Process flow', icon: 'lucide-workflow', route: to('PlantFlow') },
              { label: 'Layouts', icon: 'lucide-layout-dashboard', route: to('PlantLayouts') },
              { label: 'Symbol library', icon: 'lucide-shapes', route: to('PlantSymbols') },
              { label: 'Plant settings', icon: 'lucide-settings', route: to('PlantSettings') },
            ],
          },
        ]
      : []),
  ]
}
