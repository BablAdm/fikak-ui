import frappeClient from '../frappeClient'

export const getKYCQuestions = async () => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.kyc_api.get_kyc_questions')

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getKYCAnswers = async () => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.kyc_api.get_kyc_answers')

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
