// PREVIEW ONLY. Who is signed in and what state the sample data is in, picked
// from the account menu. Nothing outside `sample/`, `data/` and the session
// store reads this.
import { reactive } from 'vue'

export const people = reactive({
  manager: { name: 'Tunde B.', role: 'Production Manager', edits: true },
  water: { name: 'Bola T.', role: 'Production Manager', as: 'Production Manager, water plants only', plants: ['koyo-1', 'plant-b', 'plant-d'], edits: true },
  executive: { name: 'Adaeze K.', role: 'Operations Executive', edits: true },
  single: { name: 'Sade K.', role: 'Operations Manager', as: 'Operations Manager, one product line', plants: ['koyo-1'], edits: true },
  alone: { name: 'Hauwa M.', role: 'Operations Manager', as: 'Operations Manager, a company without ERPNext', plants: ['rice-mill'], edits: true, erpnext: false },
  head: { name: 'Ngozi E.', role: 'Factory Manager', plants: ['koyo-1'], edits: true },
  supervisor: { name: 'Musa A.', role: 'Floor Supervisor', plants: ['koyo-1'], edits: false, pin: true },
})

export const preview = reactive({ person: 'manager', state: 'live' })
