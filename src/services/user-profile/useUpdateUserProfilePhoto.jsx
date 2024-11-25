import frappeClient from '../frappeClient'

export const uploadUserPhoto = async file => {
  const formData = new FormData()

  formData.append('user_photo', file)

  try {
    const response = await frappeClient.post(
      '/api/method/fikak_app.fikak_api.user_profile_api.update_user_photo',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    )

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
