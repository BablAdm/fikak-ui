import frappeClient from '../frappeClient'

export const getBankAuthorization = async deedId => {
  try {
    debugger
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.tarabut_api.create_intent')

    return response.data
  } catch (error) {
    debugger
    console.error(error)
    throw new Error(error)
  }
}

export const getMyBankAccounts = async () => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.tarabut_api.get_my_bank_accounts')

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
