// Next Imports
import dynamic from 'next/dynamic'

// Component Imports
import AccountSettings from '@views/pages/account-settings'

const AccountTab = dynamic(() => import('@views/pages/account-settings/account'))
const SecurityTab = dynamic(() => import('@views/pages/account-settings/security'))
const AddressTab = dynamic(() => import('@views/pages/account-settings/address'))

import { getDictionary } from '@/utils/getDictionary'

// Vars
const tabContentList = dictionary => ({
  account: <AccountTab dictionary={dictionary} />,
  security: <SecurityTab dictionary={dictionary} />,
  address: <AddressTab dictionary={dictionary} />
})

const AccountSettingsPage = async ({ params }) => {
  const dictionary = await getDictionary(params.lang)

  return <AccountSettings tabContentList={tabContentList(dictionary)} dictionary={dictionary} />
}

export default AccountSettingsPage
