// Component Imports
import Landing from '@views/landing/Landing'

// Server Action Imports
import { getServerMode } from '@core/utils/serverHelpers'

import { getDictionary } from '@/utils/getDictionary'

export const metadata = {
  title: 'Login',
  description: 'Login to your account'
}

const LandingPage = async ({ params }) => {
  // Vars
  const mode = getServerMode()

  const dictionary = await getDictionary(params.lang)

  return <Landing mode={mode} dictionary={dictionary} />
}

export default LandingPage
