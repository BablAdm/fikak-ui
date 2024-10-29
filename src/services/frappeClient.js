// frontend/services/frappeClient.js
import axios from 'axios'
import Cookies from 'js-cookie'

const frappeClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_FRAPPE_BASE_URL, // Frappe base URL
  withCredentials: true // Send cookies to maintain Frappe session
})

// Add a request interceptor
frappeClient.interceptors.request.use(
  config => {
    console.log('conf method   ', config.method, Cookies.get('csrf_token'))

    if (config.method !== 'get') {
      const csrf_token = Cookies.get('csrf_token')

      if (csrf_token) {
        config.headers['X-Frappe-CSRF-Token'] = csrf_token
      }
    }

    if (process.env.IS_DEV !== 1) {
      if (config.url != '/api/method/fikak_app.api.custom_login') {
        const token = Cookies.get('token')

        if (token) {
          config.headers['Authorization'] = `Bearer ${token}`
        }
      }
    }

    return config
  },
  error => {
    // Handle the error
    return Promise.reject(error)
  }
)

export default frappeClient
