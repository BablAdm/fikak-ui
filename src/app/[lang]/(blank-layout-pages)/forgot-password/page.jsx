// Component Imports
import ForgotPassword from '@views/ForgotPassword'

// Server Action Imports
import { getServerMode } from '@core/utils/serverHelpers'

import { getDictionary } from '@/utils/getDictionary'

export const metadata = {
  title: 'Forgot Password',
  description: 'Forgotten Password to your account'
}

const ForgotPasswordPage = async ({ params }) => {
  // Vars
  const mode = getServerMode()

  const dictionary = await getDictionary(params.lang)

  return <ForgotPassword mode={mode} dictionary={dictionary} />
}

export default ForgotPasswordPage
