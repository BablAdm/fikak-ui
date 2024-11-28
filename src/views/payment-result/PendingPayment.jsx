import React from 'react'

import { Grid, Box, Alert } from '@mui/material'

const PendingPayment = () => {
  return (
    <Grid item xs={12}>
      <Box xs={6}>
        <Alert variant='outlined' severity='warning'>
          Your payment is pending. Please wait for the payment to be processed.
        </Alert>
      </Box>
    </Grid>
  )
}

export default PendingPayment
