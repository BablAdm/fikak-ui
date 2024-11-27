import HyperpayForm from '@views/hyperpay'

import { getDictionary } from '@/utils/getDictionary'
// Component Imports

const Hyperpay = async ({ params }) => {
  const dictionary = await getDictionary(params.lang)

  const deedName = '2r8jqb4ip2'

  return <HyperpayForm deedName={deedName} />
}

export default Hyperpay
