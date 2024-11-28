'use client' // Required if using Next.js App Router with client-side rendering

import React from 'react'

import { Box, Alert, Typography } from '@mui/material'

const PaymentSuccess = () => {
  return (
    <Box>
      <Alert variant='outlined' severity='success'>
        Thank you for your payment. Your transaction has been completed successfully.
      </Alert>
    </Box>
  )
}

export default PaymentSuccess
