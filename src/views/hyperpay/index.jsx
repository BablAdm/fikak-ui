'use client'

// MUI Imports

// MUI Imports

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

// Component Imports

import CopyPastPayment from './CopyPast'

const HyperpayForm = ({ deed_id, split_service_request, handleNext, setRequestStatus }) => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <Typography variant='h4' className='mbe-1'>
            <i className='ri-bank-line text-[28px]'></i> Complete Your Payment
          </Typography>
        </div>
      </Grid>

      <Grid item xs={12} ssr='false'>
        <CopyPastPayment
          handleNext={handleNext}
          deed_id={deed_id}
          setRequestStatus={setRequestStatus}
          split_service_request={split_service_request}
        ></CopyPastPayment>
      </Grid>
    </Grid>
  )
}

export default HyperpayForm
