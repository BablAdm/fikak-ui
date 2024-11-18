import frappeClient from '../frappeClient'

export const getUserInfo = async () => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.api.get_user_info')

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
