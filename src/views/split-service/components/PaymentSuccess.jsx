'use client' // Required if using Next.js App Router with client-side rendering

import React from 'react'

import { Box, Alert, Typography } from '@mui/material'

const PaymentSuccess = ({ dictionary }) => {
  return (
    <Box>
      <Alert variant='outlined' severity='success'>
        {dictionary.split_service.payment.payment_success}
      </Alert>
    </Box>
  )
}

export default PaymentSuccess
