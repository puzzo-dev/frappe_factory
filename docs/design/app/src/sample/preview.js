// PREVIEW ONLY. Who is signed in and what state the sample data is in, picked
// from the account menu. Nothing outside `sample/`, `data/` and the session
// store reads this.
import { reactive } from 'vue'

export const people = {
  manager: { name: 'Tunde B.', role: 'Operations Manager', level: 'management', edits: true },
  executive: { name: 'Adaeze K.', role: 'Operations Executive', level: 'management', edits: true },
  head: { name: 'Ngozi E.', role: 'Factory Manager', level: 'plant', plant: 'koyo-1', edits: true },
  supervisor: { name: 'Musa A.', role: 'Floor Supervisor', level: 'plant', plant: 'koyo-1', edits: false, pin: true },
}

export const preview = reactive({ person: 'manager', state: 'live' })
