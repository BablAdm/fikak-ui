import frappeClient from '../frappeClient'

export const getDeedDetailsData = async deedId => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.integrations_watheq_api.get_deed_data?deed_id=' + deedId
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getUserLastDeed = async status => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.integrations_watheq_api.get_user_last_deed?status=' + status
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
    debugger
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
