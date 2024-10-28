'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Link from 'next/link'
import { useParams } from 'next/navigation'

// MUI Imports
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import MuiStepper from '@mui/material/Stepper'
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

import StepIdConfirmation from './StepIdConfirmation'
import StepIdInfo from './StepIdInfo'
import StepPersonalInfo from './StepPersonalInfo'

// Hook Imports
import { useImageVariant } from '@core/hooks/useImageVariant'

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

const CustomRegisterMultiSteps = ({ dictionary, mode }) => {
  // Vars
  // Vars
  const darkImg = '/images/pages/auth-v2-mask-1-dark.png'
  const lightImg = '/images/pages/auth-v2-mask-1-light.png'
  const darkIllustration = '/images/illustrations/auth/v2-login-dark.png'

  const lightIllustration = '/images/illustrations/characters/v2-login-light.png'

  const borderedDarkIllustration = '/images/illustrations/auth/v2-login-dark-border.png'

  const borderedLightIllustration = '/images/illustrations/auth/v2-login-light-border.png'
  const characterIllustration = useImageVariant(
    mode,
    lightIllustration,
    darkIllustration,
    borderedLightIllustration,
    borderedDarkIllustration
  )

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
    <div className='flex bs-full justify-center'>
      <div
        className={classnames(
          'flex bs-full items-center justify-center flex-1 min-bs-[100dvh] relative p-6 max-md:hidden',
          {
            'border-ie': settings.skin === 'bordered'
          }
        )}
      >
        <div className='pli-6 max-lg:mbs-40 lg:mbe-24'>
          <img
            src={characterIllustration}
            alt='character-illustration'
            className='max-bs-[650px] max-is-full bs-auto'
          />
        </div>
      </div>
      <div className='flex justify-center items-center bg-backgroundPaper !min-is-full p-6 md:!min-is-[unset] md:p-12 '>
        <Link
          href={getLocalizedUrl('/', locale)}
          className='absolute block-start-5 sm:block-start-[38px] inline-start-6 sm:inline-start-[38px]'
        >
          <Logo />
        </Link>

        <div className='flex flex-col is-full sm:is-auto md:is-full sm:max-is-[400px] md:max-is-[unset] mbs-11 sm:mbs-14 md:mbs-0'>
          <div>
            <StepperWrapper className='p-6 sm:p-12 max-is-[600px] mbs-11 sm:mbs-14 lg:mbs-0'>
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
            <div className='flex justify-center items-center flex-wrap gap-2 max-is-[500px]'>
              <h1>IAM Authentication</h1>
              <div className='pli-6 max-lg:mbs-40'>
                <img
                  src='/images/illustrations/auth/nic.png'
                  alt='character-illustration'
                  className='max-bs-[673px] max-is-full bs-auto'
                />
              </div>
              <p>{dictionary['login'].iam_description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomRegisterMultiSteps
