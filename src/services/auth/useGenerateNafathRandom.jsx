import frappeClient from '../frappeClient'

export const generateNafathRandom = async national_id => {
  try {
    const response = await frappeClient.post(
      '/api/method/fikak_app.fikak_api.integrations_api.generate_nafath_transaction',
      { national_id: national_id }
    )

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
