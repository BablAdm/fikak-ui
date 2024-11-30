import frappeClient from '../frappeClient'

export const submitEvaluationRequest = async deedId => {
  try {
    const response = await frappeClient.post(
      '/api/method/fikak_app.fikak_api.split_service_api.create_evaluation_request',
      {
        deed_id: deedId
      }
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getSplitServiceStatus = async deedId => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.split_service_api.get_deed_split_service_status',
      {
        params: {
          deed_id: deedId
        }
      }
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getSplitServiceResult = async split_service_request_id => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.split_service_api.get_split_service_result',
      {
        params: {
          split_service_request_id: split_service_request_id
        }
      }
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
