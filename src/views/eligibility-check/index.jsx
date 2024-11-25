'use client'

// React Imports
import { useEffect, useState } from 'react'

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
import StepperCustomDot from '@components/stepper-dot'

import StepperWrapper from '@core/styles/stepper'

import StepDeedDetails from './StepDeedDetails'
import StepEligibilityResult from './StepEligibilityResult'
import StepPersonalDetails from './StepPersonalDetails'
import StepKYC from './stepKYC'

// Styled Component Imports

import StepBankDetails from './StepBankDetails'

import { getUserLastActiveDeed, updateDeedRequestStep } from '@/services/eligibility-check/useDeedDetailsData'

const getStepContent = (steps, step, handleNext, handlePrev, dictionary) => {
  const Tag =
    step === 0
      ? StepPersonalDetails
      : step === 1
        ? StepKYC
        : step === 2
          ? StepDeedDetails
          : step === 3
            ? StepBankDetails
            : StepEligibilityResult

  return <Tag activeStep={step} handleNext={handleNext} handlePrev={handlePrev} steps={steps} dictionary={dictionary} />
}

// Styled Components
const ConnectorHeight = styled(StepConnector)(() => ({
  '& .MuiStepConnector-line': {
    minHeight: 20
  }
}))

const EligibilityCheck = ({ dictionary }) => {
  // Vars
  const steps = [
    {
      title: dictionary.eligibility.personalTitle,
      subtitle: dictionary.eligibility.personalSubTitle
    },
    {
      title: dictionary.eligibility.kycTitle,
      subtitle: dictionary.eligibility.kycSubTitle
    },
    {
      title: dictionary.eligibility.deedTitle,
      subtitle: dictionary.eligibility.deedSubTitle
    },
    {
      title: dictionary.eligibility.bankTitle,
      subtitle: dictionary.eligibility.bankSubTitle
    },
    {
      title: dictionary.eligibility.statusTitle,
      subtitle: dictionary.eligibility.statusSubTitle
    }
  ]

  // States
  var step = 0

  const [deedDetails, setDeedDetails] = useState({
    deedDetails: {}
  })

  const [activeStep, setActiveStep] = useState(step)

  // Get the last context of user request ( last deed and wizard step)
  useEffect(() => {
    const fetchCurrentDeedData = async () => {
      try {
        //debugger
        const deedData = await getUserLastActiveDeed()

        setDeedDetails(deedData.message)

        if (deedData?.message?.wizard_step) {
          setActiveStep(deedData.message.wizard_step)
        }
      } catch (error) {
        console.log(error)
      } finally {
        // setLoading(false) // Stop loading after data is fetched or an error occurs
      }
    }

    fetchCurrentDeedData()
  }, [])

  const moveDeedRequestToNextStep = async wizard_step => {
    try {
      const deedData = await updateDeedRequestStep(deedDetails.deed_number, wizard_step)
    } catch (error) {
      console.log(error)
    } finally {
      // setLoading(false) // Stop loading after data is fetched or an error occurs
    }
  }

  const handleNext = () => {
    if (activeStep !== steps.length - 1) {
      setActiveStep(activeStep + 1)
    } else {
      alert('Submitted..!!')
    }

    var step = activeStep + 1

    if (step > 2) {
      // Update the deed request setup wizard status after step 2
      moveDeedRequestToNextStep(step)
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

      <CardContent className='flex-1 pbs-5'>
        {getStepContent(steps, activeStep, handleNext, handlePrev, dictionary)}
      </CardContent>
    </Card>
  )
}

export default EligibilityCheck
