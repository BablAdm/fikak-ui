'use client'

// React Imports
import { useEffect, useState } from 'react'

import Image from 'next/image'

import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

// MUI Imports
import Alert from '@mui/material/Alert'

// Component Imports

// Style Imports
import tableStyles from '@core/styles/table.module.css'

import DirectionalIcon from '@/components/DirectionalIcon'
import '@views/shared/styles/print.css'

import { getEvaluatorReport, simulateEvaluatorWebhook } from '@/services/evaluators/useEvaluatorReport'

// Component Imports
import { checkTestMode } from '@/services/payments/useHyperpay'

import formatNumbers from '@/utils/formatNumbers'

import Loader from '@core/components/loader'

// Vars
const EvaluationResultStep = ({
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
  const [reportData, setReportData] = useState({}) //
  const [reportProps, setReportProps] = useState({}) //
  const [deedDetails, setDeedDetails] = useState({}) //
  const [displayReport, setDisplayReport] = useState(false) //
  const [testMode, setTestMode] = useState(false)
  const [deedEvaluationPrice, setDeedEvaluationPrice] = useState(0)
  const [loading, setLoading] = useState(true)

  if (requestStatus !== false && !isChecked) {
    setIsChecked(true)
  }

  const simulateWebhook = async () => {
    setLoading(true)

    await simulateEvaluatorWebhook(splitServiceRequest, deedEvaluationPrice)

    const response = await getEvaluatorReport(paramDeedId, 'Split Service Request')

    if (response.message.report) {
      setReportData(response.message.report)
      setReportProps(response.message.report.report_props)
      setDeedDetails(response.message.report.deed_details)
      setDisplayReport(true)
    }
    setRequestStatus("Offer")

    setLoading(false)
  }

  const generatePDF = () => {
    window.print()
  }

  useEffect(() => {
    // Fetch questions data on component mount
    const fetchData = async () => {
      setLoading(true)
      const response = await getEvaluatorReport(paramDeedId, 'Split Service Request')

      if (response.message.report) {
        setReportData(response.message.report)
        setReportProps(response.message.report.report_props)
        setDeedDetails(response.message.report.deed_details)
        setDisplayReport(true)
      }
      // check the test mode
      const resp = await checkTestMode()

      if (resp.message.test_mode == 1) setTestMode(true)
      setLoading(false)
    }

    fetchData()
  }, []) // Empty dependency array ensures this runs only once

  if (loading) return <Loader visible={loading} />

  return (
    <Grid container spacing={6}>
      {!displayReport && (
        <Grid className='sm:!p-12'>
          <Grid container spacing={6} style={{ width: '100%', borderCollapse: 'collapse' }} className='previewCard'>
            <Grid item xs={12}>
              <div className='flex flex-col'>
                <Typography variant='h5'>
                  {' '}
                  {dictionary.split_service.evaluation_result_step.evaluation_resume}
                </Typography>
              </div>
              <div className='flex flex-col'>
                <Alert style={{ marginTop: '20px' }} severity='warning'>
                  {dictionary.split_service.evaluation_result_step.evaluation_pending}
                </Alert>
              </div>
            </Grid>

            <Grid item xs={12}>
              <Divider className='border-dashed' />
            </Grid>
          </Grid>
          <Grid item xs={12} hidden={!testMode}>
            <Grid item xs={12} style={{ marginTop: '20px' }}>
              <div className='mbe-5'>
                <Typography>{dictionary.simulate.deed_test_price}</Typography>
              </div>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                className='mbe-5'
                label={dictionary.simulate.deed_evaluated_m2}
                placeholder={dictionary.simulate.deed_evaluated_m2}
                onChange={e => setDeedEvaluationPrice(e.target.value)}
                value={deedEvaluationPrice}
              />
            </Grid>
            <Alert variant='filled' severity='info'>
              {dictionary.simulate.deed_evaluation_test_msg}
            </Alert>
            <Button
              hidden={!testMode}
              onClick={simulateWebhook}
              style={{ marginTop: '20px' }}
              variant='outlined'
              color='secondary'
              endIcon={<DirectionalIcon ltrIconClass='ri-settings-3-line' rtlIconClass='ri-arrow-right-line' />}
            >
              {dictionary.simulate.download_deed_evaluation}
            </Button>
          </Grid>
        </Grid>
      )}
      {displayReport && (
        <Grid className='sm:!p-12'>
          <Grid container spacing={6} style={{ width: '100%', borderCollapse: 'collapse' }} className='previewCard'>
            <Grid item xs={12}>
              <div className='p-6 bg-actionHover rounded'>
                <div className='flex justify-between gap-y-4 flex-col sm:flex-row'>
                  <div className='flex flex-col gap-6'>
                    <div className='flex items-center gap-2.5'>
                      <div className='flex items-center min-bs-[24px]'>
                        <Image
                          src='/images/logos/logo-nokhba.png'
                          width='256'
                          height='70'
                          className='hidden md:block'
                          alt='Screenshots of the dashboard project showing desktop version'
                        />
                      </div>
                    </div>
                  </div>
                  <div className='flex flex-col'>
                    <Typography variant='h5'>{`Evaluation Ref :  ${reportData?.name}`}</Typography>
                    <Typography color='text.primary'>info@elite-co.net</Typography>
                    <Typography color='text.primary'>www.elite-co.net</Typography>
                  </div>
                </div>
              </div>
            </Grid>
            <Grid item xs={12}>
              <Grid container spacing={6}>
                <Grid item xs={12} sm={6}>
                  <div className='flex flex-col gap-4'>
                    <Typography className='font-medium' color='text.primary'>
                      {dictionary.split_service.evaluation_result_step.deed_info}:
                    </Typography>
                    <div>
                      <div className='flex items-center gap-4'>
                        <Typography className='min-is-[100px]'>
                          {dictionary.split_service.evaluation_result_step.type} :
                        </Typography>
                        <Typography>{deedDetails.real_estate_type_name}</Typography>
                      </div>
                      <div className='flex items-center gap-4'>
                        <Typography className='min-is-[100px]'>
                          {' '}
                          {dictionary.split_service.evaluation_result_step.adresse} :
                        </Typography>
                        <Typography>{deedDetails.location_description} </Typography>
                      </div>
                      <div className='flex items-center gap-4'>
                        <Typography className='min-is-[100px]'>
                          {dictionary.split_service.evaluation_result_step.area} :
                        </Typography>
                        <Typography>
                          {formatNumbers(locale, deedDetails.area, 'decimal')} {dictionary.global.meter_square}
                        </Typography>
                      </div>
                    </div>
                  </div>
                </Grid>
                <Grid item xs={10} sm={6}>
                  <div className='flex flex-col gap-4'>
                    <Typography className='font-medium' color='text.primary'>
                      {dictionary.split_service.evaluation_result_step.evaluation_resume}:
                    </Typography>
                    <div>
                      <div className='flex items-center gap-4'>
                        <Typography className='min-is-[100px]'>
                          {dictionary.split_service.evaluation_result_step.date} :
                        </Typography>
                        <Typography>{reportData?.date} </Typography>
                      </div>
                      <div className='flex items-center gap-4'>
                        <Typography className='min-is-[100px]'>
                          {dictionary.split_service.evaluation_result_step.total_amount}:
                        </Typography>
                        <Typography> {formatNumbers(locale, reportData?.evaluation_price)}</Typography>
                      </div>
                      <div className='flex items-center gap-4'>
                        <Typography className='min-is-[100px]'>
                          {dictionary.split_service.evaluation_result_step.unit_price} :
                        </Typography>
                        <Typography>
                          {formatNumbers(locale, reportData?.evaluation_price / deedDetails.area)}
                        </Typography>
                      </div>
                    </div>
                  </div>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <div className='flex flex-col gap-4'>
                <Typography className='font-medium' color='text.primary'>
                  {dictionary.split_service.evaluation_result_step.evaluation_properties} :
                </Typography>
                <br></br>
              </div>
              <div className='overflow-x-auto border rounded'>
                <table className={tableStyles.table}>
                  <thead>
                    <tr className='border-be'>
                      <th className='!bg-transparent'>{dictionary.split_service.evaluation_result_step.name}</th>

                      <th className='!bg-transparent'>{dictionary.split_service.evaluation_result_step.value}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(reportProps)
                      .filter(([_, value]) => value !== null) // Filter out null values
                      .slice(0, 10) // Only take the first 10 non-null fields
                      .map(([key, value]) => (
                        <tr key={key}>
                          <td>
                            <Typography color='text.primary'>{key}</Typography>
                          </td>

                          <td>
                            <Typography color='text.primary'>
                              {typeof value === 'object' ? JSON.stringify(value) : value}
                            </Typography>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </Grid>

            <Grid item xs={12}>
              <Divider className='border-dashed' />
            </Grid>
            <Grid item xs={12}>
              <Typography>{dictionary.split_service.evaluation_result_step.note}</Typography>
            </Grid>
          </Grid>
          <Grid item xs={12}>
            <Typography>{dictionary.split_service.evaluation_result_step.print_note}</Typography>
            <Button
              onClick={generatePDF}
              style={{ marginTop: '20px' }}
              variant='outlined'
              color='secondary'
              endIcon={<DirectionalIcon ltrIconClass='ri-printer-fill' rtlIconClass='ri-arrow-right-line' />}
            >
              {dictionary.split_service.evaluation_result_step.print_report}
            </Button>
          </Grid>
        </Grid>
      )}

      <Grid item xs={12} mt={4} hidden={!displayReport}>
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
  )
}

export default EvaluationResultStep
