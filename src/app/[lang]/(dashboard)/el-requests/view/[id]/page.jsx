import DeedDetails from '@views/apps/deed/view'

import { getDictionary } from '@/utils/getDictionary'

const DeedView = async ({ params }) => {
  const { id } = params
  const dictionary = await getDictionary(params.lang)
  return <DeedDetails deedNumber={id} dictionary={dictionary}></DeedDetails>
}

export default DeedView
