// Component Imports
import Login from '@views/Login'

// Server Action Imports
import { getServerMode } from '@core/utils/serverHelpers'

import { getDictionary } from '@/utils/getDictionary'

export const metadata = {
  title: 'Login',
  description: 'Login to your account'
}

const LoginPage = async ({ params }) => {
  // Vars
  const mode = getServerMode()

  const dictionary = await getDictionary(params.lang)

  return <Login mode={mode} dictionary={dictionary} />
}

export default LoginPage
