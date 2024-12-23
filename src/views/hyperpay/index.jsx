'use client'

// MUI Imports

// MUI Imports

import Grid from '@mui/material/Grid'

// Component Imports

import CopyPastPayment from './CopyPast'

const HyperpayForm = ({
  deed_id,
  split_service_request,
  source,
  handleNext,
  setRequestStatus,
  dictionary,
  evaluationPrice
}) => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12} ssr='false'>
        <CopyPastPayment
          handleNext={handleNext}
          deed_id={deed_id}
          setRequestStatus={setRequestStatus}
          source={source}
          split_service_request={split_service_request}
          dictionary={dictionary}
          evaluationPrice={evaluationPrice}
        ></CopyPastPayment>
      </Grid>
    </Grid>
  )
}

export default HyperpayForm
