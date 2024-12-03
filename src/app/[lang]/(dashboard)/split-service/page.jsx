import SplitService from '@views/split-service'

import { getDictionary } from '@/utils/getDictionary'

const MainSplitService = async ({ params }) => {
  const dictionary = await getDictionary(params.lang)

  return <SplitService dictionary={dictionary} locale={params.lang} />
}

export default MainSplitService
