// What a quantity of each product takes. In the app this is ERPNext's BOM and the
// Work Order's Required Items, read as they are; without ERPNext it is the Factory
// BOM. Everything in it is an Item. Quantities are samples.
import { reactive } from 'vue'

const B = (code, item, unit, materials) => ({ name: `BOM-${code}-001`, code, item, unit, quantity: 1, state: 'Active', materials: materials.map(([name, code, per, uom]) => ({ name, code, per, uom })) })
export const boms = reactive([
  B('PW-50CL', 'Pure water, 50 cl sachet', 'Bag', [
    ['Printed film, 50 cl', 'FILM-50CL', 0.06, 'kg'], ['Outer bag, 20 sachets', 'BAG-20', 1, ''], ['Calcium chloride', 'CACL2-25', 0.001, 'kg'],
    ['Sodium bicarbonate', 'NAHCO3-25', 0.0008, 'kg'], ['Magnesium sulphate', 'MGSO4-25', 0.0004, 'kg'], ['Antiscalant', 'AS-20L', 0.00006, 'L'],
  ]),
  B('BW-75CL', 'Bottled water, 75 cl', 'Bottle', [['Preform, 28 g', 'PRE-28', 1, ''], ['Cap, 28 mm', 'CAP-28', 1, ''], ['Label, 75 cl', 'LBL-75', 1, ''], ['Shrink film', 'SHR-25', 0.0018, 'kg']]),
  B('RSO-BULK', 'Refined soybean oil, bulk', 'Tonne', [['Soybean seed', 'SEED-SOY', 5.35, 't'], ['Bleaching earth', 'EARTH-25', 11, 'kg'], ['Caustic soda', 'NAOH-25', 3.2, 'kg']]),
  B('RSO-1L', 'Refined soybean oil, 1 L', 'Carton', [['Refined soybean oil, bulk', 'RSO-BULK', 0.011, 't'], ['Bottle, 1 L', 'BTL-1L', 12, ''], ['Cap', 'CAP-38', 12, ''], ['Label, 1 L', 'LBL-1L', 12, ''], ['Carton of 12', 'CTN-12', 1, '']]),
  B('RSO-5L', 'Refined soybean oil, 5 L', 'Carton', [['Refined soybean oil, bulk', 'RSO-BULK', 0.0184, 't'], ['Jerrycan, 5 L', 'JC-5L', 4, ''], ['Label, 5 L', 'LBL-5L', 4, ''], ['Carton of 4', 'CTN-4', 1, '']]),
  B('PLG-50', 'Parboiled long grain, 50 kg', 'Bag', [['Paddy, long grain', 'PADDY-LG', 0.0769, 't'], ['Woven bag, 50 kg', 'WB-50', 1, ''], ['Sewing thread', 'THR-1', 0.0012, 'kg']]),
  B('PLG-25', 'Parboiled long grain, 25 kg', 'Bag', [['Paddy, long grain', 'PADDY-LG', 0.0385, 't'], ['Woven bag, 25 kg', 'WB-25', 1, ''], ['Sewing thread', 'THR-1', 0.0009, 'kg']]),
  B('EGG-T30', 'Table eggs, tray of 30', 'Tray', [['Eggs, ungraded', 'EGG-RAW', 30.7, ''], ['Paper tray, 30', 'TRAY-30', 1, '']]),
  B('FEED-LM', 'Layer mash, bulk', 'Tonne', [['Maize', 'MAIZE', 0.56, 't'], ['Soybean meal', 'SBM-44', 0.24, 't'], ['Limestone', 'LIME', 0.09, 't'], ['Wheat bran', 'BRAN', 0.08, 't'], ['Layer premix', 'PREMIX-L', 0.03, 't']]),
])
export const bomOf = (order) => boms.find((b) => (order.bom ? b.name === order.bom : b.code === order.code || b.item === order.item))
const show = (n, uom) => `${n.toLocaleString('en', { maximumFractionDigits: uom === '' ? 0 : n < 10 ? 2 : n < 100 ? 1 : 0 })}${uom && ` ${uom}`}`

// The rows of ERPNext's Work Order Item: required, transferred and consumed.
export function materialsOf(order) {
  const bom = bomOf(order)
  if (!bom) return []
  const over = 1 + ((order.name.charCodeAt(order.name.length - 1) % 4) + 1) / 200 // a little is always lost
  const moved = order.state === 'Completed' ? 1 : order.made ? Math.min(1, Math.ceil((order.made / order.planned) * 3 + 0.4) / 3) : 0
  return bom.materials.map((m) => {
    const needed = m.per * order.planned
    const consumed = Math.min(m.per * order.made * over, needed * Math.max(moved, order.made / order.planned) * over)
    return { name: m.name, code: m.code, needed: show(needed, m.uom), moved: order.state === 'Completed' ? show(needed * over, m.uom) : show(needed * moved, m.uom), used: show(consumed, m.uom), done: Math.min(100, Math.round((consumed / needed) * 100)) }
  })
}

// Without ERPNext: the Items and the BOMs the company keeps here. The sample company
// without it is a rice mill.
const ours = boms.filter((b) => b.code.startsWith('PLG'))
const materials = [...new Map(ours.flatMap((b) => b.materials).map((m) => [m.code, m])).values()]
export const itemRows = [
  ...ours.map((b) => ({ name: b.code, title: b.item, kind: 'Product', unit: b.unit })),
  ...materials.map((m) => ({ name: m.code, title: m.name, kind: 'Raw material', unit: m.uom || 'each' })),
]
const bomRow = (b) => ({ name: b.name, title: b.item, code: b.code, unit: b.unit, materials: b.materials.length, state: b.state })
export const bomRows = ours.map(bomRow)
export function addBom({ item, code, unit, materials: rows }) {
  const name = `BOM-${code}-${String(boms.filter((b) => b.code === code).length + 1).padStart(3, '0')}`
  boms.unshift({ name, code, item, unit, quantity: 1, state: 'Active', materials: rows })
  return bomRow(boms[0])
}
