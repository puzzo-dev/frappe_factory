// The product lines of each plant. One plant has one line or several: its own
// configuration says which. A line is a `Plant Area` with `area_type` Line (it is in
// erd.md already, and Production Run links to it), with the plant it belongs to and
// the ERPNext Workstations that make it up. ERPNext has no line of its own.
import { reactive } from 'vue'

const L = (code, title, makes, workstations) => ({ code, title, makes, workstations })
export const productLines = reactive({
  'koyo-1': [L('sachet', 'Sachet line', 'Pure water, 50 cl sachet', ['Sachet line', 'Packing table'])],
  'plant-b': [L('bottle', 'Bottle line', 'Bottled water, 75 cl', ['Filler line', 'Labeller'])],
  'plant-d': [L('sachet', 'Sachet line', 'Pure water, 50 cl sachet', ['Sachet line', 'Packing table'])],
  'oil-mill': [L('refined', 'Refined oil', 'Refined soybean oil, bulk', ['Press hall', 'Refinery']), L('bottled', 'Bottled oil', 'Refined soybean oil, 1 L and 5 L', ['Bottling line'])],
  'rice-mill': [L('milling', 'Milling line', 'Parboiled long grain', ['Mill line', 'Bagging scale'])],
  'poultry-farm': [L('eggs', 'Eggs', 'Table eggs, tray of 30', ['Egg room', 'Feed mixer'])],
})
