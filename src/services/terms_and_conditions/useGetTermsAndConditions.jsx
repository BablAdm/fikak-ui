import frappeClient from '../frappeClient'

export const getTermsAndConditions = async (type = null) => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.conditions_api.get_terms_and_conditions', {
      params: {
        type: type
      }
    })

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
