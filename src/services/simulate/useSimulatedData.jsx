import frappeClient from '../frappeClient'

export const isTestModeActivated = () => {
  // TODO : Add this to global next context
  const TEST_MODE_ACTIVATED = true

  return
}

/**
 * create Bank offer Data used for test only
 */
export const updateBankSimulationData = async (deed_id = null, updated_fields) => {
  try {
    if (isTestModeActivated) {
      const data = {
        deed_id: deed_id,
        data: {
          status: updated_fields.status,
          negociated_due_amount: updated_fields.negociated_due_amount,
          new_mortgage_end_date: updated_fields.end_date_of_new_mortgage,
          mortgage_start_payment_date: updated_fields.mortgage_start_payment_date,
          mortgage_number_months: updated_fields.mortgage_number_months,
          mortgage_duration: 10
        }
      }

      const response = await frappeClient.post(
        'api/method/fikak_app.fikak_api.mode_test_api.insert_split_bank_request_item',
        data
      )

      return response.data
    }

    return {}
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
