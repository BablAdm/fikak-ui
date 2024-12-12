import EligibilityCheck from '@views/eligibility-check'

import { getDictionary } from '@/utils/getDictionary'

const MainElgibility = async ({ params }) => {
  const dictionary = await getDictionary(params.lang)

  return <EligibilityCheck dictionary={dictionary} locale={params.lang} />
}

export default MainElgibility
