'use client'

// React Imports
import { useEffect, useState } from 'react'
// Component Imports
import { processPayment } from '@/services/payments/useHyperpay'

const CopyPastPaymentFixed = () => {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const deedName = 'test'
        const response = await processPayment(deedName)
        const { id, integrity } = response.message.data

        if (id) {
          // Dynamically load the payment widget script
          debugger
          const script = document.createElement('script')

          script.src = 'https://eu-test.oppwa.com/v1/paymentWidgets.js?checkoutId=' + id
          script.integrity = integrity // 'sha384-sOCxMu1sPJDfE1wwvlNLaCBs608/m1DbcWiaqGxEFvjftiWJdP8CwvfOgatwQ+5t'
          script.crossOrigin = 'anonymous'
          script.async = true
          document.body.appendChild(script)
          setIsLoaded(true)
          // Clean up the script when the component unmounts
          return () => {
            document.body.removeChild(script)
          }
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
    fetchData()
  }, []) // Empty dependency array ensures this runs only once

  return (
    <div>
      {isLoaded ? (
        <form
          action='http://localhost:3000/' // Replace with your actual endpoint
          className='paymentWidgets'
          data-brands='VISA MASTER AMEX'
        ></form>
      ) : (
        <p>Loading payment widget...</p>
      )}
    </div>
  )
}

export default CopyPastPaymentFixed
