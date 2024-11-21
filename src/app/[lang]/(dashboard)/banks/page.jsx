import BanksList from '@views/apps/banks/list'

// Data Imports
//import { getDeedData } from '@/app/server/actions'

/* const getUserData = async () => {

  const res = await fetch(`${process.env.API_URL}/apps/user-list`)

  if (!res.ok) {
    throw new Error('Failed to fetch userData')
  }

  return res.json()
} */
const BankListing = async ({ params }) => {
  // Vars
  // const data = await getDeedData()
  // deedData={data}

  return <BanksList />
}

export default BankListing
