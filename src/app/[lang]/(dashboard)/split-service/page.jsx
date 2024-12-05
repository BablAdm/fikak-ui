import SplitRequestList from '@views/split-service/list'

import { getDictionary } from '@/utils/getDictionary'

const SplitServicePage = async ({ params }) => {
  const dictionary = await getDictionary(params.lang)

  return <SplitRequestList dictionary={dictionary} locale={params.lang} locale={params.lang} />
}

export default SplitServicePage
