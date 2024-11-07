import frappeClient from '../frappeClient'

export const getTermsAndConditions = async () => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.conditions_api.get_terms_and_conditions')

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
