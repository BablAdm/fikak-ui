import { useState } from 'react'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

import DirectionalIcon from '@/components/DirectionalIcon'

import { submitEvaluationRequest } from '@/services/split-service/useSplitService'

import CustomInputHorizontal from '@core/components/custom-inputs/Horizontal'
import { styled } from '@mui/material/styles'


// Styled Components
const Title = styled(Typography, {
  name: 'MuiCustomInputVertical',
  slot: 'title'
})(({ theme }) => ({
  fontWeight: theme.typography.fontWeightMedium,
  color: 'var(--mui-palette-text-primary) !important'
}))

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
  requestInfo,
  locale
}) => {

  
const customInputData = [
  {
    title: (
      <Title component='div' className='flex items-center gap-1'>
        <i className='ri-money-dollar-circle-line text-xl' />
        <Typography color='text.primary' className='font-medium'>
        {dictionary.split_service.evaluation.pay_now}
          
        </Typography>
      </Title>
    ),
    content: dictionary.split_service.evaluation.pay_later_subtitle,
    value: 'Before Loan',
    isSelected: true
  },
  {
    title: (
      <Title component='div' className='flex items-center gap-1'>
        <i className='ri-time-line text-xl' />
        <Typography color='text.primary' className='font-medium'>
          {dictionary.split_service.evaluation.pay_later}
        </Typography>
      </Title>
    ),
    content: dictionary.split_service.evaluation.pay_later_subtitle,
    value: 'After Loan'
  }
]


  const initialSelected = requestInfo.payment_type ? requestInfo.payment_type :  customInputData?.find(item => item.isSelected)?.value || ''


  const [isChecked, setIsChecked] = useState(false) // Checkbox state

  const [selected, setSelected] = useState(initialSelected)

  const handleChange = prop => {
    if (['Before Loan', 'After Loan'].includes(requestInfo.payment_type)) {
      return
    }

    if (typeof prop === 'string') {
      setSelected(prop)
    } else {
      setSelected(prop.target.value)
    }
  }

  if (requestStatus !== false && !isChecked) {
    setIsChecked(true)
  }

  const handleCheckboxChange = event => {
    setIsChecked(event.target.checked)
  }

  const handleProceed = async event => {
    try {
      const response = await submitEvaluationRequest(paramDeedId, 'Split Service Request' , selected)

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

      {customInputData.map((item, index) => (
              <Grid item xs={12} sm={4} key={index}>
                <CustomInputHorizontal
                  key={index}
                  type='radio'
                  name='paymentType'
                  selected={selected}
                  disabled={['Before Loan', 'After Loan'].includes(requestInfo.payment_type)}
                  data={item}
                  handleChange={handleChange}
                />
              </Grid>
            ))}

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
