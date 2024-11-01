import frappeClient from '../frappeClient'

export const submitKYC = async data => {
  try {
    const response = await frappeClient.post('/api/method/fikak_app.fikak_api.kyc_api.submit_kyc_answers', {
      data: data
    })

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
