import frappeClient from '../frappeClient'

export const getDeedsStats = async () => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.deeds_api.get_deeds_stats')

    return response.data.message
  } catch (error) {
    throw new Error(error)
  }
}
export const getDeedDetails = async deedId => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.deeds_api.get_deed_details?deed_id=' + deedId
    )

    return response.data.message
  } catch (error) {
    throw new Error(error)
  }
}

export const getDeedList = async (filters, globalFilter, page, size, sorting) => {
  try {
    var response = null,
      order_direction = '',
      order_by = ''

    if (sorting != null && sorting.length > 0) {
      order_direction = sorting[0].desc ? -1 : 1
      order_by = sorting[0].id
    }

    let offset = page * size

    response = await frappeClient.get('/api/method/fikak_app.fikak_api.deeds_api.get_deeds_list', {
      params: {
        offset: offset,
        page_size: size,
        order_direction: order_direction,
        order_by: order_by,
        global_filter: globalFilter,
        request_status_filter: filters.isEligible,
        split_filter: filters.isSplit,
        loan_filter: filters.isLoanBBA,
        service_filter: filters.service,
        mortgage: filters.mortgage
      }
    })

    return response.data.message
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
