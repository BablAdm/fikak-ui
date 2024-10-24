// Component Imports
import CustomRegisterMultiSteps from '@views/pages/auth/custom-auth-multi-steps'

import { getDictionary } from '@/utils/getDictionary'

const RegisterMultiStepsPage = async  ({  params })  => {
  const dictionary = await getDictionary(params.lang)

  return <CustomRegisterMultiSteps dictionary={dictionary} />
}

export default RegisterMultiStepsPage
