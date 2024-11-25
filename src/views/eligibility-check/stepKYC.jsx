// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import DirectionalIcon from '@components/DirectionalIcon'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

// Component Imports

// Styled Component Imports
import Loader from '@core/components/loader'

import KYCAnswers from './KYC/KYCAnswers'

import KYCQuestions from './KYC/KYCQuestions'

import { getKYCAnswers } from '@/services/kyc/usegetKYCQuestions'

const StepKYC = ({ activeStep, handleNext, handlePrev, steps, dictionary }) => {
  // States

  const [questions, setQuestions] = useState([])
  const [responses, setResponses] = useState({})

  const [kycInfo, setKycInfo] = useState({
    kyc_id: '',
    kyc_submission_id: '',
    kyc_title: ''
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch questions data on component mount
    const fetchData = async () => {
      const result = await getKYCAnswers()

      setKycInfo(prevData => ({
        ...prevData,
        kyc_id: result.message.data.kyc_id,
        kyc_title: result.message.data.kyc_title,
        kyc_submission_id: result.message.data.submission_id
      }))

      setQuestions(result.message.data.questions)
      console.log('responses    ', result.message.data)
      setResponses(result.message.data.answers)
      setLoading(false)
    }

    fetchData()
  }, [])

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <Typography variant='h4' className='mbe-1'>
            <i class='ri-map-pin-5-fill text-[28px]'></i> {dictionary.eligibility.kycTitle}
          </Typography>
          <Loader visible={loading} />

          {/* Render the page content when loading is complete */}
          {!loading &&
            (kycInfo.kyc_submission_id !== null ? (
              <KYCAnswers
                questions={questions}
                responses={responses}
                kyc_id={kycInfo.kyc_id}
                handleMainNext={handleNext}
                handleMainPrev={handlePrev}
                kyc_submission_id={kycInfo.kyc_submission_id}
                dictionary={dictionary}
                kyc_title={kycInfo.kyc_title}
              />
            ) : (
              <KYCQuestions
                handleMainNext={handleNext}
                handleMainPrev={handlePrev}
                questions={questions}
                dictionary={dictionary}
                kyc_id={kycInfo.kyc_id}
                kyc_title={kycInfo.kyc_title}
              />
            ))}
        </div>
      </Grid>
      <Grid item xs={12}>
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
            disabled={kycInfo.kyc_submission_id === null}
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
  )
}

export default StepKYC
