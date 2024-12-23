import frappeClient from '../frappeClient'

export const getEvaluationPrice = async () => {
  try {
    const response = await frappeClient.get('api/method/fikak_app.fikak_api.customer_price_api.get_evaluation_price')

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
