'use client'

import { useParams } from 'next/navigation'

import axios from 'axios'
import Cookies from 'js-cookie'
import { toast } from 'react-toastify'

const frappeClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_FRAPPE_BASE_URL, // Frappe base URL
  withCredentials: true // Send cookies to maintain Frappe session
})

// Add a request interceptor
frappeClient.interceptors.request.use(
  config => {
    // add language header
    config.headers['Accept-Language'] = Cookies.get('lang') || 'en'
    console.log('messsaaage :       ', Cookies.get('lang'))

    if (config.method !== 'get') {
      const csrf_token = Cookies.get('csrf_token')

      if (csrf_token) {
        config.headers['X-Frappe-CSRF-Token'] = csrf_token
      }
    }

    if (process.env.NEXT_PUBLIC_IS_DEV === '1') {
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

// Add a response interceptor
frappeClient.interceptors.response.use(
  response => {
    if (response.config.method !== 'get') {
      // Show a success toast for successful responses
      toast.success(response.data.message.message)
    }

    return response
  },
  error => {
    const { status, config } = error.response

    // Redirect to login if status is 401, only on client-side
    if (config.url !== '/api/method/fikak_app.api.custom_login') {
      if (status === 401 || status === 403 || status === 417) {
        location.replace('/login') // Redirect to the login page
      }
    }

    // Optionally, handle the error response with an error toast
    toast.error(error?.response?.data?.message?.message)
  }
)

export default frappeClient
