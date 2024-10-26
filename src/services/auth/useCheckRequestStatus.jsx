import frappeClient from '../frappeClient'

export const checkRequestStatus = async (national_id, tansaction_id, random) => {
  console.log('tessssssssstttttt 0055', national_id, tansaction_id, random)

  try {
    const response = await frappeClient.post('/api/method/fikak_app.fikak_api.integrations_api.check_request_status', {
      national_id: national_id,
      tansaction_id: tansaction_id,
      random: random
    })

    return response.data
  } catch (error) {
    throw new Error(error.response.data.message.message)
  }
}
