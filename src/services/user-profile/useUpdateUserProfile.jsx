import frappeClient from '../frappeClient'

export const updateUserProfileInfo = async user_data => {
  try {
    const response = await frappeClient.post(
      '/api/method/fikak_app.fikak_api.user_profile_api.update_user_profile_data',
      {
        user_data: user_data
      }
    )

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
