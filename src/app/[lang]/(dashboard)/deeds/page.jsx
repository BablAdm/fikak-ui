import DeedList from '@views/apps/deed/list'

import { getDictionary } from '@/utils/getDictionary'

// Data Imports
//import { getDeedData } from '@/app/server/actions'

/* const getUserData = async () => {

  const res = await fetch(`${process.env.API_URL}/apps/user-list`)

  if (!res.ok) {
    throw new Error('Failed to fetch userData')
  }

  return res.json()
} */
const DeedListing = async ({ params }) => {
  // Vars
  // const data = await getDeedData()
  // deedData={data}
  const dictionary = await getDictionary(params.lang)

  return <DeedList dictionary={dictionary} locale={params.lang} />
}

export default DeedListing
