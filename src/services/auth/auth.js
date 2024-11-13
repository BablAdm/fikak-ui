// frontend/services/auth.js
import Cookies from 'js-cookie'

import frappeClient from '../frappeClient'

// Login function
export const login = async (username, password) => {
  try {
    const response = await frappeClient.post('/api/method/fikak_app.api.custom_login', {
      is_dev: process.env.NEXT_PUBLIC_IS_DEV,
      email: username,
      password: password
    })

    if (process.env.NEXT_PUBLIC_IS_DEV === '1') {
      Cookies.set('fikak_session', response.data.message.session_id, { secure: true, path: '/' })
      Cookies.set('token', response.data.message.token, { secure: true, path: '/' })
    } else {
      Cookies.set('csrf_token', response.data.message.csrf_token, { secure: true, path: '/' })
    }

    return response.data
  } catch (error) {
    // console.log('error 1 ', error.response.data.message.message)
    throw new Error(error.response ? error.response.data.message.message : 'Login failed')
  }
}

// Logout function
export const logout = async () => {
  try {
    const response = await frappeClient.get('/api/method/logout')

    if (process.env.NEXT_PUBLIC_IS_DEV === '1') {
      Cookies.remove('fikak_session')
      Cookies.remove('token')
    }

    Cookies.remove('csrf_token')

    return response.data
  } catch (error) {
    throw new Error('Logout failed')
  }
}

// Fetch current user function
export const fetchCurrentUser = async () => {
  try {
    const response = await frappeClient.get('/api/method/frappe.auth.get_logged_user')

    return response.data
  } catch (error) {
    throw new Error('Failed to fetch user')
  }
}
