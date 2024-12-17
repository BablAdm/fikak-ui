import LBAServicesss from '@views/lba-service/details'

import { getDictionary } from '@/utils/getDictionary'

const MainLBAService = async ({ params }) => {
  const dictionary = await getDictionary(params.lang)

  return <LBAServicesss dictionary={dictionary} locale={params.lang} />
}

export default MainLBAService
