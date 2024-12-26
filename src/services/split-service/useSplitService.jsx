import frappeClient from '../frappeClient'

export const submitEvaluationRequest = async (deedId, evaluationSource = null , paymentType = 'Before Loan') => {
  try {
    const response = await frappeClient.post(
      '/api/method/fikak_app.fikak_api.split_service_api.create_evaluation_request',
      {
        deed_id: deedId,
        evaluation_source: evaluationSource,
        payment_type : paymentType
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

    return response.data.message
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getSplitRequestsList = async (filtersByStatus, globalFilter, page, size, sorting) => {
  try {
    var response = null,
      order_direction = '',
      order_by = ''

    if (sorting != null && sorting.length > 0) {
      order_direction = sorting[0].desc ? -1 : 1
      order_by = sorting[0].id
    }

    let offset = page * size

    response = await frappeClient.get('/api/method/fikak_app.fikak_api.split_service_api.get_split_requests_list', {
      params: {
        offset: offset,
        page_size: size,
        order_direction: order_direction,
        order_by: order_by,
        global_filter: globalFilter,
        filter_by_status: filtersByStatus
      }
    })

    return response.data.message
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const createBankSplitRequest = async (split_service_request_id, deed_id) => {
  try {
    const response = await frappeClient.post(
      '/api/method/fikak_app.fikak_api.split_service_api.create_bank_split_request',
      {
        split_service_request_id: split_service_request_id,
        deed_id: deed_id
      }
    )

    return response.data.message
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const updateBankOfferStatus = async (BankSplitRequestId, BankOfferId, Status) => {
  try {
    const response = await frappeClient.post(
      '/api/method/fikak_app.fikak_api.split_service_api.update_bank_offer_status',
      {
        bank_split_request_id: BankSplitRequestId,
        bank_offer_id: BankOfferId,
        status: Status
      }
    )

    return response.data.message
  } catch (error) {
    console.error('my error', error)
    throw new Error(error)
  }
}

export const getSplitServiceOffers = async (
  splitServiceRequestId,
  filtersByStatus,
  globalFilter,
  page,
  size,
  sorting
) => {
  try {
    var order_direction = '',
      order_by = ''

    if (sorting != null && sorting.length > 0) {
      order_direction = sorting[0].desc ? -1 : 1
      order_by = sorting[0].id
    }

    let offset = page * size

    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.split_service_api.get_split_service_offers',
      {
        params: {
          split_service_request_id: splitServiceRequestId,
          offset: offset,
          page_size: size,
          order_direction: order_direction,
          order_by: order_by,
          global_filter: globalFilter,
          filter_by_status: filtersByStatus
        }
      }
    )

    return response.data.message
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getSplitOffersByDeed = async deedId => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.split_service_api.get_split_service_offers_by_deed',
      {
        params: { deed_id: deedId }
      }
    )

    return response.data.message
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
