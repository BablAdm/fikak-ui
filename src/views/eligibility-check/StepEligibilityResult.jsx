// React Imports
import { useEffect, useState } from 'react'
// MUI Imports
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'
// Component Imports
import DirectionalIcon from '@components/DirectionalIcon'

// Component Imports
import { getUserLastActiveDeed } from '@/services/eligibility-check/useDeedDetailsData'

import ResultDeedList from './ResultDeedList'
// Styled Component Imports

const Content = styled(Typography, {
  name: 'MuiCustomInputVertical',
  slot: 'content'
})(({ theme }) => ({
  ...theme.typography.body2,
  textAlign: 'center'
}))

const StepEligibilityResult = ({ activeStep, handleNext, handlePrev, handleDeedCheck, steps, dictionary }) => {
  // States
  // const [eligibilityResult, setEligibilityResult] = useState(null)
  const [loading, setLoading] = useState(true)
  // const [split, setSplit] = useState(false)
  // const [loan, setLoan] = useState(false)
  const [requestId, setRequestID] = useState(null)

  const fetchCurrentDeed = async () => {
    try {
      setLoading(true)
      const deedData = await getUserLastActiveDeed()
      const currentDeed = deedData.message
      const requestId = currentDeed.request_id //'h9cscqkstp'
      setRequestID(requestId)
      //const response = await getEligibilityResult(requestId)
      //var resultData = response.message.data
      //const { split_eligibility, loan_eligibility } = resultData
      //setSplit(split_eligibility)
      //setLoan(loan_eligibility)
      //setEligibilityResult(resultData)
      setLoading(false)
    } catch (error) {
      console.log(error)
      // setEligibilityResult([])
    } finally {
      setLoading(false) // Stop loading after data is fetched or an error occurs
    }
  }

  useEffect(() => {
    fetchCurrentDeed()
  }, [])

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <div className='flex gap-4'>
            <i class='ri-checkbox-circle-fill text-[28px] mt-1'></i>
            <Typography variant='h4' className='mbe-1'>
              {dictionary.elStatus.elresult}
            </Typography>
          </div>
          <br></br>

          <Grid item xs={12} hidden={loading == false}>
            <Content> {dictionary.elStatus.elresultloading} </Content>
            <br></br>
            <Content>
              {' '}
              <CircularProgress />
            </Content>
          </Grid>
          <ResultDeedList requestId={requestId}></ResultDeedList>
          {/*<br></br>
           <Grid item xs={12} hidden={split || loan}>
            <Alert severity='error'> {dictionary.elStatus.notel}</Alert>
          </Grid>
          <Grid item xs={12} hidden={!split}>
            <Alert severity='warning'>{dictionary.elStatus.el}</Alert>
          </Grid>
          <Grid item xs={12} hidden={!loan}>
            <Alert severity='success'>{dictionary.elStatus.fullel} </Alert>
          </Grid> */}
        </div>
      </Grid>
      <Grid item xs={12}>
        {/* Choos Services block */}

        {/* <div className='flex gap-4 items-center '>
          <Button variant='contained' disabled={!split} startIcon={<i className='ri-split-cells-horizontal' />}>
            {dictionary.elStatus.split}
          </Button>
          <Button variant='contained' disabled={!loan} startIcon={<i className='ri-exchange-dollar-line' />}>
            {dictionary.elStatus.loan}
          </Button>
        </div> */}
      </Grid>
      <Grid item xs={10}>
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
        </div>
      </Grid>
    </Grid>
  )
}

export default StepEligibilityResult
