// React Imports
import { useState } from 'react'
// MUI Imports
import Alert from '@mui/material/Alert'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
// Component Imports

// Styled Component Imports

const StepEligibilityResult = ({ activeStep, handleNext, handlePrev, handleDeedCheck, steps }) => {
  // States
  const [date, setDate] = useState(null)

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <Typography variant='h4' className='mbe-1'>
            <i class='ri-map-pin-5-fill text-[28px]'></i> Eligibility Result
          </Typography>
          <br></br>
          <Alert severity='error'>According to the given data You are : NOT ELIGIBLE</Alert>
          <br></br>
          <Alert severity='warning'>According to the given data You are : ELIGIBLE </Alert>
          <br></br>
          <Alert severity='success'>According to the given data You are : FULL ELIGIBLE</Alert>
        </div>
      </Grid>
    </Grid>
  )
}

export default StepEligibilityResult
