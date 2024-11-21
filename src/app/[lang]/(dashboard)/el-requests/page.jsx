import RequestsList from '@views/apps/requests/list'

// Data Imports
//import { getDeedData } from '@/app/server/actions'

/* const getUserData = async () => {

  const res = await fetch(`${process.env.API_URL}/apps/user-list`)

  if (!res.ok) {
    throw new Error('Failed to fetch userData')
  }

  return res.json()
} */
const ReqListing = async ({ params }) => {
  // Vars
  // const data = await getDeedData()
  // deedData={data}

  return <RequestsList />
}

export default ReqListing
