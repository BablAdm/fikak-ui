'use client'

import Link from 'next/link'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'

const SuccessPayment = ({ deedId }) => {
  return (
    <div>
      <Grid item xs={12}>
        <Box xs={6}>
          <Alert variant='outlined' severity='success'>
            Thank you for your payment. Your transaction has been completed successfully.
          </Alert>
        </Box>
      </Grid>
      <Grid item xs={12} mt={4}>
        <div className='flex items-center flex-col text-center gap-4'>
          <Typography variant='h4'>Thank You! 😇</Typography>
          <Typography>
            Your order for the evaluation of the deed <span className='font-medium text-textPrimary'>{deedId} </span>{' '}
            has been placed!
          </Typography>
          <div>
            <Typography>
              We sent an email to <span className='font-medium text-textPrimary'>your email </span> with your order
              confirmation and receipt.
            </Typography>
            <Typography>
              If the email hasn&#39;t arrived within two minutes, please check your spam folder to see if the email was
              routed there.
            </Typography>
          </div>
        </div>
      </Grid>
    </div>
  )
}

export default SuccessPayment
