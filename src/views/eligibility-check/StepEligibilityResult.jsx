// React Imports
import { useState } from 'react'

// MUI Imports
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
          <Typography>TODO</Typography>
        </div>
      </Grid>
    </Grid>
  )
}

export default StepEligibilityResult
