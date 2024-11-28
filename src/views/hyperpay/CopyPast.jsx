'use client'

// React Imports
import { useEffect, useState } from 'react'

// Component Imports
import { processPayment, getPaymentMethods } from '@/services/payments/useHyperpay'

const CopyPastPayment = ({ deed_id, split_service_request }) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [paymentMethods, setPaymentMethods] = useState('')
  const [callback, setCallback] = useState('')

  const baseUrl = `${window.location.origin}`
  const language = typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : null

  console.log('baseUrl', baseUrl, 'language', language)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await processPayment(deed_id, split_service_request)
        const { id, integrity, callbackUrl } = response.message.data

        console.log('id', id, callbackUrl)

        if (id) {
          setCallback(baseUrl + '/ar/' + callbackUrl)
          console.log('callbackUrl', baseUrl + '/ar/' + callbackUrl)
          const response = await getPaymentMethods()

          const paymentMethods = response.message.data.map(method => method.method_code).join(' ')

          setPaymentMethods(paymentMethods)

          // Dynamically load the payment widget script
          const script = document.createElement('script')

          script.src = 'https://eu-test.oppwa.com/v1/paymentWidgets.js?checkoutId=' + id
          script.integrity = integrity // 'sha384-sOCxMu1sPJDfE1wwvlNLaCBs608/m1DbcWiaqGxEFvjftiWJdP8CwvfOgatwQ+5t'
          script.crossOrigin = 'anonymous'
          script.async = true
          document.body.appendChild(script)
          setIsLoaded(true)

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
          action={callback} // Replace with your actual endpoint
          className='paymentWidgets'
          data-brands={paymentMethods}
        ></form>
      ) : (
        <p>Loading payment widget...</p>
      )}
    </div>
  )
}

export default CopyPastPayment
