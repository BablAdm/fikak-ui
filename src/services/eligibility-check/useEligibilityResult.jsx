import frappeClient from '../frappeClient'

export const getEligibilityResult = async (requestId, filters, globalFilter, page, size, sorting) => {
  try {
    var response = null,
      order_direction = '',
      order_by = ''

    if (sorting != null && sorting.length > 0) {
      order_direction = sorting[0].desc ? -1 : 1
      order_by = sorting[0].id
    }

    let offset = page * size

    response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.eligibility_request_api.check_elgibility_status',
      {
        params: {
          request_id: requestId,
          offset: offset,
          page_size: size,
          order_direction: order_direction,
          order_by: order_by,
          global_filter: globalFilter,
          request_status_filter: filters.isEligible,
          split_filter: filters.isSplit,
          loan_filter: filters.isLoanBBA
        }
      }
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getEligibilityRequests = async requestId => {
  try {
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
