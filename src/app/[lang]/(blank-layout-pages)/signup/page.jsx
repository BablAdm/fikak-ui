// Component Imports
import CustomRegisterMultiSteps from '@views/pages/auth/custom-auth-multi-steps'

import { getDictionary } from '@/utils/getDictionary'
// Server Action Imports
import { getServerMode } from '@core/utils/serverHelpers'

const RegisterMultiStepsPage = async ({ params }) => {
  // Vars
  const mode = getServerMode()
  const dictionary = await getDictionary(params.lang)

  return <CustomRegisterMultiSteps dictionary={dictionary} mode={mode} />
}

export default RegisterMultiStepsPage
