import axios from 'axios'
import { cookies } from 'next/headers' // Use cookies API for Next.js 13 App Router
// Fetch current user function
export const fetchCurrentUser = async () => {
  try {
    const response = await frappeClient.get('/api/method/frappe.auth.get_logged_user')

    return response.data
  } catch (error) {
    throw new Error('Failed to fetch user')
  }
}

// pages/api/getUserData.js
export const getConnectedUserData = async () => {
  const cookieStore = cookies()
  const token = cookieStore.get('token').value

  const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_FRAPPE_BASE_URL, // Base URL for your Frappe API
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    }
  })

  try {
    const response = await api.get('/api/method/fikak_app.fikak_api.user_data_api.get_user_data')

    if (response.statusText != 'OK') {
      throw new Error('Failed to fetch user data from Frappe')
    }

    return response.data.message
  } catch (error) {
    console.error('Error fetching Frappe user data:', error)
    response.status(500).json({ error: 'Failed to retrieve user data' })
  }
}
