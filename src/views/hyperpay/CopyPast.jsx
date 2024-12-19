'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI IMports
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'

// MUI Imports
import Alert from '@mui/material/Alert'

// Component Imports
import DirectionalIcon from '@components/DirectionalIcon'

// Component Imports
import { checkTestMode, getPaymentMethods, processPayment, updatePaymentStatus } from '@/services/payments/useHyperpay'

const CopyPastPayment = ({ deed_id, split_service_request, source, handleNext, setRequestStatus }) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [paymentMethods, setPaymentMethods] = useState('')
  const [callback, setCallback] = useState('')
  const [testMode, setTestMode] = useState(false)

  const baseUrl = `${window.location.origin}`
  const language = typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : null

  const markPaymentAsDone = async () => {
    const response = await updatePaymentStatus(split_service_request, source)

    if (response.status === true) {
      setRequestStatus('Paid')
      handleNext()
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resp = await checkTestMode()

        if (resp.message.test_mode == 1) setTestMode(true)
        else {
          const response = await processPayment(deed_id, split_service_request, source)
          const { id, integrity, callbackUrl } = response.message.data

          if (id) {
            setCallback(baseUrl + '/ar/' + callbackUrl)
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
        }

        setIsLoaded(true)
      } catch (error) {
        console.error('Error fetching checkout ID:', error)
      }
    }

    fetchData()
  }, []) // Empty dependency array ensures this runs only once

  return (
    <div>
      {!testMode &&
        (isLoaded ? (
          <form
            action={callback} // Replace with your actual endpoint
            className='paymentWidgets'
            data-brands={paymentMethods}
          ></form>
        ) : (
          <p>Loading payment widget...</p>
        ))}
      <Grid container spacing={6}>
        <Grid item xs={12} hidden={!testMode}>
          <Alert variant='filled' severity='info'>
            يظهر هذا الزر فقط في وضع الاختبار، يمكنك تجاهل الدفع مباشرةً بالنقر على الزر.
          </Alert>
          <br></br>
          <Grid item xs={12} md={6}></Grid>
          <Grid item xs={12} md={6}>
            <div className='mbe-5'>
              <Button
                variant='outlined'
                color='secondary'
                onClick={markPaymentAsDone}
                startIcon={<DirectionalIcon ltrIconClass='ri-settings-3-line' rtlIconClass='ri-settings-3-line' />}
              >
                {' '}
                تجاوز الدفع
              </Button>
            </div>
          </Grid>
        </Grid>
      </Grid>
      <br></br>
    </div>
  )
}

export default CopyPastPayment
