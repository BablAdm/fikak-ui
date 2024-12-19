import { useState } from 'react'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

import DirectionalIcon from '@/components/DirectionalIcon'

import { submitEvaluationRequest } from '@/services/split-service/useSplitService'

const EvaluationStep = ({
  steps,
  activeStep,
  handleNext,
  handlePrev,
  dictionary,
  paramDeedId,
  setIsConditionSubmitted,
  requestStatus,
  isConditionSubmitted,
  splitServiceRequest,
  setSplitServiceRequest,
  setRequestStatus,
  locale
}) => {
  const [isChecked, setIsChecked] = useState(false) // Checkbox state

  if (requestStatus !== false && !isChecked) {
    setIsChecked(true)
  }

  const handleCheckboxChange = event => {
    setIsChecked(event.target.checked)
  }

  const handleProceed = async event => {
    try {
      const response = await submitEvaluationRequest(paramDeedId, 'Split Service Request')

      // console.log('response', response.message.data, response.data)
      setSplitServiceRequest(response.message.data.name)
      setRequestStatus(response.message.data.status)

      handleNext()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <Typography variant='h4' className='mbe-1'>
            <i class='ri-survey-line text-[28px]'></i> {dictionary.split_service.evaluation_title}
          </Typography>
        </div>
      </Grid>

      <Grid item xs={12} md={12}>
        <Grid item xs={12}>
          <Typography variant='body3' className='mbe-1'>
            {dictionary.split_service.evaluation.message}
          </Typography>
        </Grid>
        <Grid item xs={12} mt={4}>
          <FormControlLabel
            control={<Checkbox checked={isChecked} onChange={handleCheckboxChange} color='primary' />}
            label={dictionary.split_service.evaluation.agree}
          />
          <Box mt={2}>
            <Button
              type='submit'
              variant='contained'
              color='primary'
              disabled={!isChecked || requestStatus !== false}
              onClick={handleProceed}
              startIcon={<i className='ri-check-line' />}
            >
              {dictionary.split_service.evaluation.payment_button}
            </Button>
          </Box>
        </Grid>

        <Grid item xs={12} mt={4}>
          <div className='flex items-center justify-between'>
            <Button
              variant='outlined'
              color='secondary'
              disabled={activeStep === 0}
              onClick={handlePrev}
              startIcon={<DirectionalIcon ltrIconClass='ri-arrow-left-line' rtlIconClass='ri-arrow-right-line' />}
            >
              {dictionary.global.previous}
            </Button>
            <Button
              variant='contained'
              color={activeStep === steps.length - 1 ? 'success' : 'primary'}
              onClick={handleNext}
              disabled={!isChecked || requestStatus === false}
              endIcon={
                activeStep === steps.length - 1 ? (
                  <i className='ri-check-line' />
                ) : (
                  <DirectionalIcon ltrIconClass='ri-arrow-right-line' rtlIconClass='ri-arrow-left-line' />
                )
              }
            >
              {dictionary.global.next}
            </Button>
          </div>
        </Grid>
      </Grid>
    </Grid>
  )
}

export default EvaluationStep
