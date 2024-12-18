import frappeClient from '../frappeClient'

export const getPaymentMethods = async () => {
  try {
    const response = await frappeClient.get(
      'api/method/fikak_app.fikak_api.integration_hyperpay_api.get_payment_methods'
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getPaymentStatus = async (deedId, checkoutId) => {
  try {
    const response = await frappeClient.get(
      'api/method/fikak_app.fikak_api.integration_hyperpay_api.get_payment_status',
      {
        params: {
          deed_id: deedId,
          checkout_id: checkoutId
        }
      }
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const processPayment = async (deedId, split_service_request, source = null) => {
  try {
    const response = await frappeClient.post(
      'api/method/fikak_app.fikak_api.integration_hyperpay_api.initiate_widget_integration_payment',
      {
        deed_id: deedId,
        request_id: split_service_request,
        source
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

/**
 * Update deed price data used for test only
 */
export const checkTestMode = async () => {
  try {
    const response = await frappeClient.get('api/method/fikak_app.fikak_api.mode_test_api.check_test_mode')

    return response.data
  } catch (error) {
    console.error(error)

    return {}
  }
}

/**
 * Update deed price data used for test only
 */
export const updatePaymentStatus = async (split_service_request, source) => {
  try {
    const response = await frappeClient.post('api/method/fikak_app.fikak_api.mode_test_api.set_evaluation_as_paid', {
      request_id: split_service_request,
      source: source
    })

    return response.data.message
  } catch (error) {
    console.error(error)

    return {}
  }
}
