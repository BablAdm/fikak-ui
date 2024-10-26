import frappeClient from '../frappeClient'

export const getUserData = async national_id => {
  try {
    const response = await frappeClient.post('/api/method/fikak_app.fikak_api.integrations_api.get_user_data', {
      national_id: national_id
    })

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
