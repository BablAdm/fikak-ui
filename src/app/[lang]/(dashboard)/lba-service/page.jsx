import LBARequestList from '@views/lba-service/list'

import { getDictionary } from '@/utils/getDictionary'

const LBAServiceList = async ({ params }) => {
  const dictionary = await getDictionary(params.lang)

  return <LBARequestList dictionary={dictionary} locale={params.lang} />
}

export default LBAServiceList
