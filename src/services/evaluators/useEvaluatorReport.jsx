import frappeClient from '../frappeClient'

export const getEvaluatorReport = async (deed_id, source = null) => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.integrations_evaluator_api.generate_evaluator_report',
      {
        params: {
          deed_id: deed_id,
          source: source
        }
      }
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const simulateEvaluatorWebhook = async (split_service_request, deedEvaluationPrice) => {
  try {
    const response = await frappeClient.post(
      '/api/method/fikak_app.fikak_api.mode_test_api.simulate_evaluator_webhook?response=&split_service_request=' +
        split_service_request +
        '&evaluationPriceTest=' +
        deedEvaluationPrice
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
