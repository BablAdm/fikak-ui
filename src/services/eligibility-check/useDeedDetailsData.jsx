import axios from 'axios'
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

export const getDeedList = async (filters, globalFilter, page, size, sorting) => {
  try {
    var response = null,
      order = ''
    if (sorting != null && sorting.length > 0) {
      var dir = sorting[0].desc ? 'desc' : 'asc'
      order = sorting[0].id + '|' + dir
    }

    if (process.env.NEXT_PUBLIC_IS_DEV === '1') {
      const fakeClient = axios.create({
        baseURL: process.env.NEXT_PUBLIC_FAKEAPI_BASE_URL
      })
      /*
      response = await fakeClient.get(
        'deedinquirydata/api/v1/listDeedResult?offsetPage=' + page + '&pageSize=' + size + order + filterApllied
      )
      */

      response = await fakeClient.post('deedinquirydata/api/v1/listDeedResult', {
        offsetPage: page,
        pageSize: size,
        order: order,
        globalFilter: globalFilter,
        statusFilter: filters
      })
    } else {
      response = await frappeClient.post('deedinquirydata/api/v1/listDeedResult', {
        offsetPage: page,
        pageSize: size,
        order: order,
        globalFilter: globalFilter,
        filters: filters
      })
    }

    return response.data
  } catch (error) {
    console.error(error)
    throw new Error(error)
  }
}
