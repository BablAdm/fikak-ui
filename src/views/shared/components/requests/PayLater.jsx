'use client' // Required if using Next.js App Router with client-side rendering

import React from 'react'

import { Box, Alert } from '@mui/material'

const PayLater = ({ dictionary }) => {
  return (
    <Box>
      <Alert variant='outlined' severity='warning'>
        {dictionary.split_service.payment.payment_later}
      </Alert>
    </Box>
  )
}

export default PayLater
