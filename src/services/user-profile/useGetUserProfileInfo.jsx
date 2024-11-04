import frappeClient from '../frappeClient'

export const getUserProfileInfo = async () => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.user_profile_api.get_user_profile_data')

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
