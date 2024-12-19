import frappeClient from '../frappeClient'

export const getLBARequestsList = async (filtersByStatus, globalFilter, page, size, sorting) => {
  try {
    var response = null,
      order_direction = '',
      order_by = ''

    if (sorting != null && sorting.length > 0) {
      order_direction = sorting[0].desc ? -1 : 1
      order_by = sorting[0].id
    }

    let offset = page * size

    response = await frappeClient.get('/api/method/fikak_app.fikak_api.lba_api.get_lba_requests_list', {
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

export const getLbaServiceStatus = async deedId => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.lba_api.get_deed_lba_status', {
      params: {
        deed_id: deedId
      }
    })

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getLbaServiceResult = async lba_service_request_id => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.lba_api.get_lba_service_result', {
      params: {
        lba_service_request_id: lba_service_request_id
      }
    })

    return response.data.message
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const createBankLbaRequest = async (loan_service_request_id, deed_id, offerData) => {
  try {
    const response = await frappeClient.post('/api/method/fikak_app.fikak_api.lba_api.create_bank_lba_request', {
      loan_service_request_id: loan_service_request_id,
      deed_id: deed_id,
      offer_data: offerData
    })

    return response.data.message
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getLbaServiceOffers = async (lbaServiceRequestId, filtersByStatus, globalFilter, page, size, sorting) => {
  try {
    var order_direction = '',
      order_by = ''

    if (sorting != null && sorting.length > 0) {
      order_direction = sorting[0].desc ? -1 : 1
      order_by = sorting[0].id
    }

    let offset = page * size

    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.lba_api.get_lba_service_offers', {
      params: {
        lba_service_request_id: lbaServiceRequestId,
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

export const updateBankOfferStatus = async (BankSplitRequestId, BankOfferId, Status, offerData) => {
  try {
    const response = await frappeClient.post('/api/method/fikak_app.fikak_api.lba_api.update_bank_offer_status', {
      bank_lba_request_id: BankSplitRequestId,
      bank_offer_id: BankOfferId,
      status: Status,
      offer_data: offerData
    })

    return response.data.message
  } catch (error) {
    console.error('my error', error)
    throw new Error(error)
  }
}
