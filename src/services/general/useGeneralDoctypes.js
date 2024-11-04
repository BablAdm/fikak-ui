import frappeClient from '../frappeClient'

export const getCountryList = async () => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.api.get_country_list')

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}

export const getTimeZoneList = async () => {
  try {
    const response = await frappeClient.get('/api/method/fikak_app.api.get_timezones')

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
