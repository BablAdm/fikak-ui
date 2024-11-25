import frappeClient from '../frappeClient'

export const getEligibilityResult = async requestId => {
  try {
    debugger
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.tarabut_api.check_elgibility_status', {
      params: {
        request_id: requestId,
        offset: 0,
        page_size: 4
      }
    })

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getEligibilityRequests = async requestId => {
  try {
    debugger
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.eligibility_request_api.get_eligiblity_request_list',
      {
        params: {
          offset: 0,
          page_size: 4
        }
      }
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
