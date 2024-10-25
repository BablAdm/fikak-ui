// frontend/services/auth.js
import Cookies from 'js-cookie'

import frappeClient from '../frappeClient'

// Login function
export const login = async (username, password) => {
  try {
    const response = await frappeClient.post('/api/method/fikak_app.api.custom_login', {
      email: username,
      password: password
    })

    Cookies.set('fikak_session', response.data.message.session_id, { secure: true, path: '/' })
    Cookies.set('csrf_token', response.data.message.csrf_token, { secure: true, path: '/' })

    Cookies.set('full_name', response.data.full_name, { secure: true, path: '/' })
    Cookies.set('token', response.data.message.token, { secure: true, path: '/' })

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

    Cookies.remove('fikak_session')
    Cookies.remove('csrf_token')
    Cookies.remove('full_name')
    Cookies.remove('token')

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
