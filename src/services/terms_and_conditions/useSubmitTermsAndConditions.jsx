import frappeClient from '../frappeClient'

export const submitTermsAndConditions = async terms_and_conditions => {
  try {
    const response = await frappeClient.post('/api/method/fikak_app.fikak_api.conditions_api.submit_conditions', {
      terms_and_conditions: terms_and_conditions
    })

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
