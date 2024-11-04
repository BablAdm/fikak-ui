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
