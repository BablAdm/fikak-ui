'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Link from 'next/link'
import { useParams } from 'next/navigation'

// MUI Imports
import MuiStepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'

// Third-party Imports
import classnames from 'classnames'

// Component Imports
import Logo from '@components/layout/shared/Logo'

import StepperWrapper from '@core/styles/stepper'

import StepperCustomDot from '@components/stepper-dot'

import { useSettings } from '@core/hooks/useSettings'

import DirectionalIcon from '@components/DirectionalIcon'

import { getLocalizedUrl } from '@/utils/i18n'

import StepIdInfo from './StepIdInfo'
import StepIdConfirmation from './StepIdConfirmation'
import StepPersonalInfo from './StepPersonalInfo'

// Hook Imports

// Styled Components
const Stepper = styled(MuiStepper)(({ theme }) => ({
  justifyContent: 'center',
  '& .MuiStep-root': {
    '&:first-of-type': {
      paddingInlineStart: 0
    },
    '&:last-of-type': {
      paddingInlineEnd: 0
    },
    [theme.breakpoints.down('md')]: {
      paddingInline: 0
    }
  }
}))

let nationalId = '',
  random = '',
  transactionId = ''

const getStepContent = (step, handleNext, handlePrev, dictionary) => {
  switch (step) {
    case 0:
      return <StepIdInfo handleNext={handleNext} dictionary={dictionary} />
    case 1:
      return (
        <StepIdConfirmation
          handleNext={handleNext}
          handlePrev={handlePrev}
          transactionId={transactionId}
          nationalId={nationalId}
          random={random}
          dictionary={dictionary}
        />
      )
    case 2:
      return (
        <StepPersonalInfo
          handlePrev={handlePrev}
          nationalId={nationalId}
          random={random}
          transactionId={transactionId}
          dictionary={dictionary}
        />
      )
    default:
      return null
  }
}

const CustomRegisterMultiSteps = ({ dictionary }) => {
  // States
  const [activeStep, setActiveStep] = useState(0)

  // Hooks
  const { settings } = useSettings()
  const { lang: locale } = useParams()

  // Handle Stepper
  const handleNext = (national_id, random_code, transaction_id) => {
    setActiveStep(activeStep + 1)
    random = random_code
    transactionId = transaction_id
    nationalId = national_id
  }

  const handlePrev = () => {
    if (activeStep !== 0) {
      setActiveStep(activeStep - 1)
    }
  }

  const steps = [
    {
      title: dictionary['signup'].identification,
      subtitle: dictionary['signup'].identificationSubTitle
    },
    {
      title: dictionary['signup'].confirmation,
      subtitle: dictionary['signup'].confirmSubTitle
    },
    {
      title: dictionary['signup'].personalInformation,
      subtitle: dictionary['signup'].personalInformationSubTitle
    }
  ]

  return (
    <div className='flex bs-full justify-between items-center'>
      <div
        className={classnames('flex bs-full items-center justify-center is-[450px] max-lg:hidden', {
          'border-ie': settings.skin === 'bordered'
        })}
      >
        <img
          src='/images/illustrations/characters/offers.png'
          alt='multi-steps-character'
          className='mlb-12 bs-auto max-bs-[555px] max-is-full'
        />
      </div>
      <div className='flex flex-1 justify-center items-center bs-full bg-backgroundPaper'>
        <Link
          href={getLocalizedUrl('/', locale)}
          className='absolute block-start-5 sm:block-start-[25px] inline-start-6 sm:inline-start-[25px]'
        >
          <Logo />
        </Link>
        <StepperWrapper className='p-6 sm:p-12 max-is-[740px] mbs-11 sm:mbs-14 lg:mbs-0'>
          <Stepper className='mbe-6 md:mbe-12' activeStep={activeStep}>
            {steps.map((step, index) => {
              return (
                <Step key={index}>
                  <StepLabel StepIconComponent={StepperCustomDot}>
                    <div className='step-label'>
                      <Typography className='step-number'>{`0${index + 1}`}</Typography>
                      <div>
                        <h2>{step.title}</h2>
                      </div>
                    </div>
                  </StepLabel>
                </Step>
              )
            })}
          </Stepper>
          {getStepContent(activeStep, handleNext, handlePrev, dictionary)}

          <Typography className='flex justify-center items-center' color='primary'>
            <Link href='/login' className='flex items-center gap-1.5'>
              <DirectionalIcon
                ltrIconClass='ri-arrow-left-s-line'
                rtlIconClass='ri-arrow-right-s-line'
                className='text-xl'
              />
              <span>{dictionary['forgotPassword'].backToLogin}</span>
            </Link>
          </Typography>
        </StepperWrapper>
      </div>
    </div>
  )
}

export default CustomRegisterMultiSteps
