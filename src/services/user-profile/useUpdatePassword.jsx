import frappeClient from '../frappeClient'

export const updateUserPassword = async (old_password, new_password, email = null) => {
  try {
    const response = await frappeClient.post('/api/method/fikak_app.fikak_api.user_profile_api.update_user_password', {
      old_password: old_password,
      new_password: new_password,
      email: email
    })

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
