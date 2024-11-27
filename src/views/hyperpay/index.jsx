'use client'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
// MUI Imports

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
// Component Imports

// import CopyPastPayment from './CopyPast'
import CopyPastPaymentFixed from './CopyPastFixed'
//import dynamic from 'next/dynamic'
//const CopyPastPaymentFixed = dynamic(() => import('./payment'), { ssr: false })
//const Payment = dynamic(() => import('./payment'), { ssr: false })

const HyperpayForm = ({ deedName }) => {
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
            {/* <CopyPastPayment deedName={deedName}></CopyPastPayment> */}
            <CopyPastPaymentFixed id={deedName}></CopyPastPaymentFixed>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default HyperpayForm
