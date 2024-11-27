'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
// MUI Imports

// Component Imports
import { processPayment } from '@/services/payments/useHyperpay'

const CopyPastPayment = ({ deedName }) => {
  const [checkoutId, setCheckoutId] = useState(null)
  const [integrity, setIntegrity] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [url, setURL] = useState(null)
  // Fetch checkout ID from the Frappe endpoint
  const fetchCheckoutId = async () => {
    try {
      const response = await processPayment(deedName)

      const { id, integrity } = response.message.data

      if (id) {
        setCheckoutId(id)
        setURL('https://eu-test.oppwa.com/v1/paymentWidgets.js?checkoutId=' + id)
      } else {
        console.error('Failed to retrieve checkout ID')
      }
      if (integrity) {
        setIntegrity(integrity)
      } else {
        console.error('Failed to retrieve checkout ID')
      }
    } catch (error) {
      console.error('Error fetching checkout ID:', error)
    }
  }
  // Render Form Copy Past

  const renderPaymentform = (checkoutId, integrity) => {
    if (!checkoutId || isLoaded) return

    console.log('Loading ')
    const script = document.createElement('script')

    script.src = `https://test.oppwa.com/v1/paymentWidgets.js?checkoutId=${checkoutId}`
    script.integrity = integrity
    script.async = true
    script.crossOrigin = 'anonymous' // Optional but recommended

    document.body.appendChild(script)

    const form = document.createElement('form')
    form.action = 'http://localhost:3000/result'
    form.setAttribute('class', 'paymentWidgets')
    form.setAttribute('data-brands', 'VISA MASTER AMEX')
    document.body.appendChild(form)

    script.onload = () => setIsLoaded(true)

    script.onerror = () => console.error('Failed to load payment widget script')
  }

  useEffect(() => {
    fetchCheckoutId()
  }, [])

  useEffect(() => {
    if (checkoutId) {
      renderPaymentform(checkoutId, integrity)
    }
  }, [checkoutId])

  return (
    <div>
      {checkoutId ? (
        isLoaded ? (
          <p>Form Payment Loaded with success</p>
        ) : (
          <p>Loading payment widget...</p>
        )
      ) : (
        <p>Fetching payment details...</p>
      )}
    </div>
  )
}

export default CopyPastPayment
