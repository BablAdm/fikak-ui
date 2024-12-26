'use client'

// React Imports
import { useEffect, useState } from 'react'

import { useSearchParams } from 'next/navigation'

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

import ConditionsAndTerms from '@views/shared/components/requests/ConditionsAndTerms'

import PaymentStep from './PaymentStep'
import SplitServiceResult from './SplitServiceResult'
import EvaluationStep from './EvaluationStep'
import OfferStep from './OfferStep'

// Styled Component Imports

import EvaluationResultStep from './EvaluationResultStep'

import { getLbaServiceStatus } from '@/services/lba-service/useLBAService'

const getStepContent = (
  steps,
  step,
  handleNext,
  handlePrev,
  dictionary,
  deedId,
  setIsConditionSubmitted,
  requestStatus,
  isConditionSubmitted,
  splitServiceRequest,
  setSplitServiceRequest,
  setRequestStatus,
  locale,
  requestInfo
) => {
  const Tag =
    step === 0
      ? ConditionsAndTerms
      : step === 1
        ? EvaluationStep
        : step === 2
          ? PaymentStep
          : step === 3
            ? EvaluationResultStep
              : OfferStep

  return (
    <Tag
      activeStep={step}
      handleNext={handleNext}
      handlePrev={handlePrev}
      steps={steps}
      dictionary={dictionary}
      paramDeedId={deedId}
      setIsConditionSubmitted={setIsConditionSubmitted}
      requestStatus={requestStatus}
      isConditionSubmitted={isConditionSubmitted}
      splitServiceRequest={splitServiceRequest}
      setSplitServiceRequest={setSplitServiceRequest}
      setRequestStatus={setRequestStatus}
      locale={locale}
      terms_source='Asset-Backed Loan'
      lbaServiceRequest={splitServiceRequest}
      requestInfo={requestInfo}
    />
  )
}

// Styled Components
const ConnectorHeight = styled(StepConnector)(() => ({
  '& .MuiStepConnector-line': {
    minHeight: 20
  }
}))

const LBAService = ({ dictionary, locale }) => {
  // Vars
  const steps = [
    {
      title: dictionary.split_service.conditions_title,
      subtitle: dictionary.split_service.conditions_sub_title
    },
    {
      title: dictionary.split_service.evaluation_title,
      subtitle: dictionary.split_service.evaluation_sub_title
    },
    {
      title: dictionary.split_service.payment_title,
      subtitle: dictionary.split_service.payment_sub_title
    },
    {
      title: dictionary.split_service.evaluation_result,
      subtitle: dictionary.split_service.evaluation_result_sub_title
    },
    // {
    //   title: dictionary.loan_service.loan_result_title,
    //   subtitle: dictionary.loan_service.loan_result_sub_title
    // },
    {
      title: dictionary.split_service.offer_title,
      subtitle: dictionary.split_service.offer_sub_title
    }
  ]

  const stepByStatus = {
    false: 0,
    Pending: 0,
    'Waiting For Payment': 2,
    Paid: 3,
    "Pay Later" : 2,
    'Waiting For Evaluation': 3,
    Evaluated: 3,
    'Eligible For Split': 4,
    'Eligible For Loan': 4,
    'Not Eligible': 4,
    Offer: 4,
    Accepted: 4,
    Rejected: 4
  }

  // States
  var step = 0

  const [activeStep, setActiveStep] = useState(step)
  const [isConditionSubmitted, setIsConditionSubmitted] = useState(false)
  const [deedId, setDeedId] = useState(null)
  const [requestStatus, setRequestStatus] = useState(false)
  const [splitServiceRequest, setSplitServiceRequest] = useState(null)
  const [lbaServiceRequest, setLbaServiceRequest] = useState(null)
  const searchParams = useSearchParams()

  const [requestInfo , setRequestInfo] = useState({})


  if (!deedId && searchParams.get('deed_id')) setDeedId(searchParams.get('deed_id'))

  // Get the last context of user request ( last deed and wizard step)
  useEffect(() => {
    const fetchCurrentDeedData = async () => {
      try {
        const response = await getLbaServiceStatus(deedId)
        const status = response.message.data
        const currentStep = stepByStatus[status.lba_service_status]
        setRequestInfo({
          payment_type: response.message.data.payment_type,
          split_service_status : response.message.data.split_service_status,
          evaluation_status : response.message.data.evaluation_request_status,
          is_paid : response.message.data.is_paid
        })

        if (currentStep > 0) {
          setIsConditionSubmitted(true)
        }
        setLbaServiceRequest(status.lba_service_request)
        setActiveStep(currentStep)
        setRequestStatus(status.lba_service_status)
        setSplitServiceRequest(status.lba_service_request)
      } catch (error) {
        console.log(error)
      } finally {
        // setLoading(false) // Stop loading after data is fetched or an error occurs
      }
    }

    fetchCurrentDeedData()
  }, [ requestStatus])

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

  const handleSetActiveStep = step => {
    if (!isConditionSubmitted) {
      setActiveStep(0)

      return
    }

    if (step > 1 && requestStatus === false) {
      return
    }

    if (stepByStatus[requestStatus] < step) {
      return
    }

    // if (!['Paid' , 'Offer', 'Evaluated', 'Accepted', 'Rejected'].includes(requestStatus) && step > 2) {
    //   return
    // }

    // if (step > 2 && !['Offer', 'Evaluated', 'Accepted', 'Rejected'].includes(requestStatus)) {
    //   return
    // }

    setActiveStep(step)
  }

  return (
    <Card className='flex flex-col lg:flex-row'>
      <CardContent className='max-lg:border-be lg:border-ie lg:min-is-[300px]'>
        <StepperWrapper className='bs-full'>
          <Stepper activeStep={activeStep} connector={<ConnectorHeight />} orientation='vertical'>
            {steps.map((step, index) => {
              return (
                <Step key={index} onClick={() => handleSetActiveStep(index)}>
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
        {getStepContent(
          steps,
          activeStep,
          handleNext,
          handlePrev,
          dictionary,
          deedId,
          setIsConditionSubmitted,
          requestStatus,
          isConditionSubmitted,
          splitServiceRequest,
          setSplitServiceRequest,
          setRequestStatus,
          locale,
          requestInfo
        )}
      </CardContent>
    </Card>
  )
}

export default LBAService
