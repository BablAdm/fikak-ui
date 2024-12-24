import frappeClient from '../frappeClient'

export const getDeedDetailsData = async (deedId, createRequest) => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.integrations_watheq_api.get_deed_data?deed_id=' +
        deedId +
        '&create_request=' +
        createRequest
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getUserEligibilityCheckSteps = async (deed_id = null, request_id = null) => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.integrations_watheq_api.get_user_eligibility_check_steps',
      {
        params: {
          deed_id: deed_id,
          request_id: request_id
        }
      }
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getDeedsStats = async () => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.deeds_api.get_deeds_stats')

    return response.data.message
  } catch (error) {
    throw new Error(error)
  }
}

export const getUserLastActiveDeed = async (deed_id = null, request_id = null) => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.integrations_watheq_api.get_user_last_active_deed',
      {
        params: {
          deed_id: deed_id,
          request_id: request_id
        }
      }
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const updateDeedRequestStep = async (deed_id, wizard_step) => {
  try {
    const data = {
      deed_id: deed_id,
      updates: {
        wizard_step: wizard_step
      }
    }

    const response = await frappeClient.post(
      '/api/method/fikak_app.fikak_api.integrations_watheq_api.update_deed_doc',
      data
    )

    return response.data
  } catch (error) {
    console.error(error)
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

/**
 * Get deed price data used for test only
 */
export const getEligibilityDeedPriceData = async (deed_id = null, request_id = null) => {
  try {
    const response = await frappeClient.get(
      'api/method/fikak_app.fikak_api.mode_test_api.get_eligibility_request_deed_data',
      {
        params: {
          deed_id: deed_id,
          request_id: request_id
        }
      }
    )

    return response.data
  } catch (error) {
    console.error(error)

    return {}
  }
}

/**
 * Update deed price data used for test only
 */
export const updateEligibilityDeedPriceData = async (deed_id = null, request_id = null, updated_fields) => {
  try {
    const data = {
      deed_id: deed_id,
      request_id: request_id,
      updated_fields: {
        total_interest_payment: updated_fields.total_interest_payment,
        total_principal_payment: updated_fields.total_principal_payment,
        deed_price: updated_fields.deed_price,
        down_price: updated_fields.down_price,
        interest_amount: updated_fields.interest_amount,
        status: 'NEW'
      }
    }

    const response = await frappeClient.post(
      'api/method/fikak_app.fikak_api.mode_test_api.update_eligibility_request_deed_data',
      data
    )

    return response.data
  } catch (error) {
    console.error(error)

    return {}
  }
}
