import frappeClient from '../frappeClient'

export const getEligibilityResult = async () => {
  // TODO : Remove this simulated data

  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.tarabut_api.check_elgibility_status')

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
