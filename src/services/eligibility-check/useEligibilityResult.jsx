//import frappeClient from '../frappeClient'

export const getEligibilityResult = async () => {
  // TODO : Remove this simulated data
  var response = {
    message: {
      message: 'Success',
      data: {
        split_eligibility: false,
        loan_eligibility: false
      }
    }
  }

  return response
  /*
  try {
    const response = await frappeClient.get('/api/method/fikak_app.fikak_api.tarabut_api.getEligibilityResult')

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }*/
}
