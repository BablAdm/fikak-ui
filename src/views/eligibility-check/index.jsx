'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Step from '@mui/material/Step'
import StepConnector from '@mui/material/StepConnector'
import StepLabel from '@mui/material/StepLabel'
import Stepper from '@mui/material/Stepper'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'

// Component Imports
import StepBankDetails from './StepBankDetails'
import StepDeedDetails from './StepDeedDetails'
import StepEligibilityRequest from './StepEligibilityRequest'
import StepEligibilityResult from './StepEligibilityResult'
import StepPersonalDetails from './StepPersonalDetails'

// Styled Component Imports
import StepperCustomDot from '@components/stepper-dot'
import StepperWrapper from '@core/styles/stepper'

// Vars
const steps = [
  {
    title: 'Personal Details',
    subtitle: 'Your Name/Email'
  },
  {
    title: 'Deed Information',
    subtitle: 'Your deed ID'
  },
  {
    title: 'Bank Information',
    subtitle: 'Your Bank Id'
  },
  {
    title: 'Submit Request',
    subtitle: 'Submit Eligibility Check Request'
  },
  {
    title: 'Eligibility Status',
    subtitle: 'Your Eligibility check status'
  }
]

const getStepContent = (step, handleNext, handlePrev, userData) => {
  const Tag =
    step === 0
      ? StepPersonalDetails
      : step === 1
        ? StepDeedDetails
        : step === 2
          ? StepBankDetails
          : step === 3
            ? StepEligibilityRequest
            : StepEligibilityResult

  return <Tag activeStep={step} userData={userData} handleNext={handleNext} handlePrev={handlePrev} steps={steps} />
}

// Styled Components
const ConnectorHeight = styled(StepConnector)(() => ({
  '& .MuiStepConnector-line': {
    minHeight: 20
  }
}))

const PropertyListingWizard = ({ userData }) => {
  console.log(userData)
  // const [userData, setUserData] = useState(null)

  // useEffect(() => {
  //   async function getUserData() {
  //     const res = await fetchCurrentUser()
  //     const data = await res.json()
  //     setUserData(data)
  //   }

  //   getUserData()
  // }, [])

  // States
  const [activeStep, setActiveStep] = useState(0)

  const handleNext = () => {
    if (activeStep !== steps.length - 1) {
      setActiveStep(activeStep + 1)
    } else {
      alert('Submitted..!!')
    }
  }

  const handlePrev = () => {
    if (activeStep !== 0) {
      setActiveStep(activeStep - 1)
    }
  }

  return (
    <Card className='flex flex-col lg:flex-row'>
      <CardContent className='max-lg:border-be lg:border-ie lg:min-is-[300px]'>
        <StepperWrapper className='bs-full'>
          <Stepper activeStep={activeStep} connector={<ConnectorHeight />} orientation='vertical'>
            {steps.map((step, index) => {
              return (
                <Step key={index} onClick={() => setActiveStep(index)}>
                  <StepLabel className='p-0' StepIconComponent={StepperCustomDot}>
                    <div className='step-label cursor-pointer'>
                      <Typography className='step-number'>{`0${index + 1}`}</Typography>
                      <div>
                        <Typography className='step-title'>{step.title}</Typography>
                        <Typography className='step-subtitle'>{step.subtitle}</Typography>
                      </div>
                    </div>
                  </StepLabel>
                </Step>
              )
            })}
          </Stepper>
        </StepperWrapper>
      </CardContent>

      <CardContent className='flex-1 pbs-5'>{getStepContent(activeStep, handleNext, handlePrev, userData)}</CardContent>
    </Card>
  )
}

export default PropertyListingWizard
