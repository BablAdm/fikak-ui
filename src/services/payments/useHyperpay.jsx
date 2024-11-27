import frappeClient from '../frappeClient'

export const processPayment = async deedName => {
  try {
    const response = await frappeClient.get(
      'api/method/fikak_app.fikak_api.integration_hyperpay_api.initiate_widget_integration_payment',
      {
        params: {
          deed_name: deedName,
          amount: 1000
        }
      }
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const processServerToServerPayment = async deedName => {
  try {
    const response = await frappeClient.get(
      'api/method/fikak_app.fikak_api.integration_hyperpay_api.initiate_widget_integration_payment',
      {
        params: {
          deed_name: deedName,
          amount: 1000
        }
      }
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
