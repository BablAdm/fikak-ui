import frappeClient from '../frappeClient'

export const updateUserInfo = async (national_id, transaction_id, random, user_data) => {
  try {
    const response = await frappeClient.post('/api/method/fikak_app.fikak_api.integrations_api.upate_customer_data', {
      national_id: national_id,
      transaction_id: transaction_id,
      random: random,
      user_data: user_data
    })

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
