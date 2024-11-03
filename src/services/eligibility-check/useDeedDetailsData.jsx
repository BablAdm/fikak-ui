import frappeClient from '../frappeClient'

export const getDeedDetailsData = async () => {
  try {
    const response = await frappeClient.get(
      '/api/method/fikak_app.fikak_api.integrations_najiz_api.get_deed_data?deedNumber=660650001902'
    )

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
