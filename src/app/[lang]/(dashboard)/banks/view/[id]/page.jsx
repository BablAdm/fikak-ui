import BankDetails from '@views/apps/banks/view'

import { getDictionary } from '@/utils/getDictionary'

const BankAccountView = async ({ params }) => {
  const { id } = params
  const dictionary = await getDictionary(params.lang)

  return <BankDetails bankDetailsId={id} dictionary={dictionary}></BankDetails>
}

export default BankAccountView
