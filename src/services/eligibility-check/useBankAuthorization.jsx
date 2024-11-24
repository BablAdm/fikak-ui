import frappeClient from '../frappeClient'

export const getBankAuthorization = async deedId => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.tarabut_api.create_intent')

    return response.data
  } catch (error) {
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
export const getMyBankAccount = async idBank => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.bank_accounts_api.get_bank_details', {
      params: {
        bank_account_id: idBank
      }
    })

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getIntentStatus = async intentId => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.tarabut_api.get_intent_status?intent_id=' + intentId
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const handleTaraboutHook = async (intentId, status) => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.tarabut_api.handle_tarabut_webhook?intentId=' + intentId + '&status=' + status
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
