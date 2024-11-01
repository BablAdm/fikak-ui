// Component Imports
import { getConnectedUserData } from '@/services/eligibility-check/useConnectedUserData'
import CheckoutWizard from '@views/eligibility-check'

const CheckoutPage = async () => {
  const userData = await getConnectedUserData()
  return <CheckoutWizard userData={userData} />
}

export default CheckoutPage
