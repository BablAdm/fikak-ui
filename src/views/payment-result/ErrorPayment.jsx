import React from 'react'

import { Grid, Box, Alert } from '@mui/material'

const ErrorPayment = () => {
  return (
    <Grid item xs={12}>
      <Box xs={6}>
        <Alert variant='outlined' severity='error'>
          Your payment has failed. Please try again.
        </Alert>
      </Box>
    </Grid>
  )
}

export default ErrorPayment
