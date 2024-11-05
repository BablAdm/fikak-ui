import frappeClient from '../frappeClient'

export const deactivateUserAccount = async () => {
  try {
    const response = await frappeClient.post('/api/method/fikak_app.fikak_api.user_profile_api.deactivate_user_account')

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
