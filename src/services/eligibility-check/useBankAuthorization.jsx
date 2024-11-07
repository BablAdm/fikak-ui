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
