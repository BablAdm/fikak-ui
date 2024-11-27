'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
// MUI Imports

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
// Component Imports
import { processPayment } from '@/services/payments/useHyperpay'

import Payment from './payment'
//const Payment = dynamic(() => import('./payment'), { ssr: false })

const HyperpayForm = ({ deedName }) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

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
  // Initialize Hyperpay widget
  const initializeWidget = () => {
    if (!checkoutId || isLoaded) return

    const script = document.createElement('script')
    script.src = `https://eu-test.oppwa.com/v1/paymentWidgets.js?checkoutId=${checkoutId}`

    script.integrity = integrity
    script.async = true
    script.crossOrigin = 'anonymous' // Optional but recommended

    script.onload = () => setIsLoaded(true)

    script.onerror = () => console.error('Failed to load payment widget script')

    document.body.appendChild(script)
  }

  useEffect(() => {
    fetchCheckoutId()
  }, [])

  useEffect(() => {
    if (checkoutId) {
      initializeWidget()
    }
  }, [checkoutId])

  return (
    <Card className='flex flex-col lg:flex-row'>
      <CardContent className='flex-1 pbs-5'>
        <Grid container spacing={6}>
          <Grid item xs={12}>
            <div className='mbe-5'>
              <Typography variant='h4' className='mbe-1'>
                <i className='ri-bank-line text-[28px]'></i> Complete Your Payment
              </Typography>
            </div>
          </Grid>

          <Grid item xs={12} ssr='false'>
            <Payment
              suppressHydrationWarning
              url='https://eu-test.oppwa.com/v1/paymentWidgets.js?checkoutId=EA4CC2F53DF80B3469FFEA2BB12D78AE.uat01-vm-tx04'
              integrity='sha384-Eo+4lyNJrp+xy7vV5sF61acsJxaJAvVaAduj8Ah/cZ5WB05sab4xVT+3zHyHLQlP'
            ></Payment>
            {/* <div>
              <script
                src='https://eu-test.oppwa.com/v1/paymentWidgets.js?checkoutId=76669B935643E3BB22DE99729AF3192A.uat01-vm-tx02'
                integrity='sha384-kKUsy50sLPXlUtSmiGdYOlHWCkbrLfxeggt2lPnnp7t5lOaR0WZY+vYHeMx5oZqm'
                crossOrigin='anonymous'
              ></script>
              <form
                action='/payment-completed' // Specify your callback or success page here
                className='paymentWidgets'
                data-brands='VISA MASTER AMEX'
              ></form>
            </div> */}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default HyperpayForm
