// In the app this is Frappe's own login: `POST /api/method/login`, then the page's
// boot data says who is signed in. Any password is right in this preview.
import { people, preview } from '@/sample/preview'

const emails = { 'tunde.b@koyo.ng': 'manager', 'adaeze.k@koyo.ng': 'executive', 'ngozi.e@koyo1.ng': 'head', 'musa.a@koyo1.ng': 'supervisor' }
const outside = { 'kemi.e@koyo1.ng': 'kiosk', 'ade.o@koyo.ng': 'no-plant', 'segun.a@koyo.ng': 'planner' }
export const signIn = (email) => {
  const id = emails[email.trim().toLowerCase()]
  if (id) return (preview.person = id) && people[id]
  const to = outside[email.trim().toLowerCase()]
  return to ? { to } : null
}
