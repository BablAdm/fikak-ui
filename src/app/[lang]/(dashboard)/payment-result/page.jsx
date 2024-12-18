'use client'

// Next Imports
import { useEffect, useState } from 'react'

// MUI Imports
import { useParams, useRouter, useSearchParams } from 'next/navigation'

import Loader from '@core/components/loader'

import { Button, Card, Container, Grid, Stack } from '@mui/material'

import { getPaymentStatus } from '@/services/payments/useHyperpay'
import { getLocalizedUrl } from '@/utils/i18n'
import ErrorPayment from '@/views/payment-result/ErrorPayment'
import PendingPayment from '@/views/payment-result/PendingPayment'
import SuccessPayment from '@/views/payment-result/SuccessPayment'

const StepConfirmation = () => {
  const searchParams = useSearchParams()
  const [checkoutId, setCheckoutId] = useState(null)
  const [deedId, setDeedId] = useState(null)
  const [source, setSource] = useState(null)
  const [loading, setLoading] = useState(true)
  const [paymentStatus, setPaymentStatus] = useState(null)

  if (!checkoutId && searchParams.get('id') && searchParams.get('resourcePath')) setCheckoutId(searchParams.get('id'))
  if (!deedId && searchParams.get('deed_id')) setDeedId(searchParams.get('deed_id'))
  if (!source && searchParams.get('source')) setSource(searchParams.get('source'))

  const { lang: locale } = useParams()

  const router = useRouter()

  const handleGoToDashboard = () => {
    const redirectURL = '/' + source + '-service/details?deed_id=' + deedId

    router.replace(getLocalizedUrl(redirectURL, locale))
  }

  const handleGoHome = () => {
    router.replace(getLocalizedUrl('/dashboards/main', locale))
  }

  useEffect(() => {
    const fetchPaymentStatus = async () => {
      try {
        if (checkoutId && deedId) {
          const response = await getPaymentStatus(deedId, checkoutId)

          setPaymentStatus(response.message.data.status)

          setLoading(false)
        }
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false) // Stop loading after data is fetched or an error occurs
      }
    }

    fetchPaymentStatus()
  }, [])

  if (loading) return <Loader visible={loading} />
  let Component = null

  if (paymentStatus === 'Paid') {
    Component = <SuccessPayment deedId={deedId} />
  } else if (paymentStatus === 'Pending') {
    Component = <PendingPayment deedId={deedId} />
  } else if (paymentStatus === 'Error') {
    Component = <ErrorPayment deedId={deedId} />
  }

  return (
    <Container maxWidth='lg' style={{ marginTop: '40px' }}>
      <Card
        className='flex items-center flex-col text-center gap-4'
        elevation={3}
        style={{ borderRadius: '12px', overflow: 'hidden', padding: '5%' }}
      >
        <Grid container spacing={6} direction='column' justifyContent='center' alignItems='center'>
          {Component}
        </Grid>
        <Grid item xs={12}>
          <Stack direction='row' spacing={2}>
            <Button variant='contained' color='primary' onClick={handleGoToDashboard}>
              Go to {source} service page
            </Button>
            <Button variant='outlined' color='secondary' onClick={handleGoHome}>
              Back to Home
            </Button>
          </Stack>
        </Grid>
      </Card>
    </Container>
  )
}

export default StepConfirmation
