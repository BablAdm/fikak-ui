import frappeClient from '../frappeClient'

export const getEvaluatorReport = async deed_id => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.integrations_evaluator_api.generate_evaluator_report?deed_id=' + deed_id
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
