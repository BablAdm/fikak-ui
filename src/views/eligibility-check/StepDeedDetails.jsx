// React Imports
import { useEffect, useState } from 'react'

// MUI IMports
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

// MUI Imports
import Loader from '@core/components/loader'
import TabContext from '@mui/lab/TabContext'
import TabPanel from '@mui/lab/TabPanel'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import Tab from '@mui/material/Tab'

// MUI Imports
import Fab from '@mui/material/Fab'

// Component Imports
import CustomTabList from '@core/components/mui/TabList'

// MUI Imports
import Alert from '@mui/material/Alert'

// Component Imports

// Component Imports
import DirectionalIcon from '@components/DirectionalIcon'

import {
  getDeedDetailsData,
  getEligibilityDeedPriceData,
  getUserLastActiveDeed,
  updateEligibilityDeedPriceData
} from '@/services/eligibility-check/useDeedDetailsData'

const StepDeedDetails = ({
  activeStep,
  handleNext,
  handlePrev,
  steps,
  dictionary,
  paramDeedId,
  paramRequestId,
  locale
}) => {
  const [deedDetails, setDeedDetails] = useState({
    deedDetails: {}
  })

  const [deedConfigInfo, setDeedConfigInfo] = useState({})
  const [viewDeedData, setViewDeedData] = useState(true)
  const [createRequest, setCreateRequest] = useState(1)
  const [error, setErrorState] = useState(null)
  const [loading, setLoading] = useState(true)
  const [testMode, setTestMode] = useState(false)
  const [requestId, setRequestId] = useState(paramRequestId)

  const updateDeedPriceSettings = async () => {
    await updateEligibilityDeedPriceData(deedDetails.name, requestId, deedConfigInfo)
  }

  useEffect(() => {
    const fetchCurrentDeedData = async () => {
      try {
        const deedData = await getUserLastActiveDeed(paramDeedId, paramRequestId)

        if (!requestId) {
          setRequestId(deedData.message.request_id)
        }

        if (paramRequestId && deedData.message.number_of_deeds > 1) {
          setViewDeedData(false)
        } else {
          if (deedDetails && deedDetails.deed_number != null) {
            setCreateRequest(0)
          }

          setDeedDetails(deedData.message)
          setDeedId(deedData.message.deed_number)

          const configInfo = await getEligibilityDeedPriceData(deedData.message.name, paramRequestId)

          if (configInfo && configInfo.message && configInfo.message.deed_name) {
            setTestMode(true)
            setDeedConfigInfo(configInfo.message)
          }
        }
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false) // Stop loading after data is fetched or an error occurs
      }
    }

    fetchCurrentDeedData()
  }, [])

  const validateDeedNumberId = () => {
    const deedIdPattern = /^[12]\d{9}$/ // 1 or 2 followed by 9 digits 660650001902

    if (!deedIdPattern.test(deedId)) {
      if (deedId.length !== 12) {
        return dictionary['error']['deed_number_length_error']
      }
    }

    return null // No error
  }

  const deedCheckClick = e => {
    const error = validateDeedNumberId()

    if (error) {
      setErrorState(error)

      return
    } else {
      setErrorState(null)
    }

    // Fetch questions data on component mount
    const fetchData = async () => {
      // TODO : We should check case activeRequest exist and user change the deedId
      // TODO : in this cas we should create a new request
      // TODO : in the backend we should check if active request by current deed exist
      const result = await getDeedDetailsData(deedId, createRequest)

      setDeedDetails(result.message)
    }

    fetchData()
  }

  // States
  const [value, setValue] = useState('1')

  const [deedId, setDeedId] = useState('')

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  if (loading) return <Loader visible={loading} />

  return (
    <Grid container spacing={6}>
      {!viewDeedData && (
        <Grid item xs={12}>
          <div className='mbe-5'>
            <Typography variant='h4' className='mbe-1'>
              <i class='ri-map-pin-5-fill text-[28px]'></i> {dictionary.deed.deedInformation}
            </Typography>
            <Grid item xs={12} md={12}>
              <Alert variant='filled' severity='success'>
                يرجى الذهاب إلى نتيجة الأهلية لمشاهدة جميع الصكوك المطلوبة
              </Alert>
            </Grid>
          </div>
        </Grid>
      )}
      {viewDeedData && (
        <Grid item>
          <Grid item xs={12}>
            <div className='mbe-5'>
              <Typography variant='h4' className='mbe-1'>
                <i class='ri-map-pin-5-fill text-[28px]'></i> {dictionary.deed.deedInformation}
              </Typography>
              <Grid item xs={12} md={6}>
                <Typography>{dictionary.deed.enterYourDeed} </Typography>
              </Grid>
            </div>
          </Grid>

          <Grid item xs={12}>
            <Grid container spacing={5}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={dictionary.deed.deed_number}
                  onChange={e => setDeedId(e.target.value)}
                  value={deedId}
                  disabled={paramDeedId}
                  aria-readonly='true'
                  {...(error !== null && {
                    error: true,
                    helperText: error
                  })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Fab color='primary' aria-label='edit' onClick={deedCheckClick}>
                  <i className='ri-file-search-fill' />
                </Fab>
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={12} hidden={deedDetails?.deed_number == null} className='mt-4'>
            <TabContext value={value}>
              <CustomTabList pill='true' onChange={handleChange} aria-label='customized tabs example'>
                <Tab
                  value='1'
                  label={dictionary.deed.Details}
                  icon={<i className='ri-home-line' />}
                  iconPosition='start'
                />
                <Tab
                  value='2'
                  label={dictionary.deed.Informations}
                  icon={<i className='ri-information-fill' />}
                  iconPosition='start'
                />
                <Tab
                  value='3'
                  label={dictionary.deed.Limits}
                  icon={<i className='ri-global-line' />}
                  iconPosition='start'
                />

                <Tab
                  value='4'
                  label={dictionary.deed.mortgage_status}
                  icon={<i className='ri-settings-3-line' />}
                  iconPosition='start'
                />
              </CustomTabList>
              <TabPanel value='1'>
                <Grid item xs={12}>
                  <div className='mbe-5'>
                    <Typography> {dictionary.deed.detailSection}</Typography>
                  </div>
                </Grid>
                <Grid container spacing={6}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.deed_number}
                      placeholder={dictionary.deed.deed_number}
                      aria-readonly='true'
                      value={deedDetails?.deed_number}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.deed_serial}
                      placeholder={dictionary.deed.deed_serial}
                      aria-readonly='true'
                      value={deedDetails?.deed_serial}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.deed_date}
                      placeholder={dictionary.deed.deed_date}
                      aria-readonly='true'
                      value={deedDetails?.deed_date}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.detailSection}
                      placeholder={dictionary.deed.detailSection}
                      aria-readonly='true'
                      value={deedDetails?.deed_text}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <div className='mbe-5'>
                      <Typography>{dictionary.deed.courtDetailsSection}</Typography>
                    </div>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.deed_source}
                      placeholder={dictionary.deed.deed_source}
                      aria-readonly='true'
                      value={deedDetails?.deed_source}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.deed_city}
                      placeholder={dictionary.deed.deed_city}
                      aria-readonly='true'
                      value={deedDetails?.deed_city}
                    />
                  </Grid>
                </Grid>
              </TabPanel>
              <TabPanel value='2'>
                <Grid container spacing={4}>
                  <Grid item xs={12}>
                    <div className='mbe-5'>
                      <Typography> {dictionary.deed.Informations}</Typography>
                    </div>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.deed_status}
                      placeholder={dictionary.deed.deed_status}
                      aria-readonly='true'
                      value={deedDetails?.deed_status}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.deed_area}
                      placeholder={dictionary.deed.deed_area}
                      aria-readonly='true'
                      value={deedDetails?.deed_area}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <FormControlLabel
                      label={dictionary.deed.is_real_estate_constrained}
                      disabled
                      control={
                        <Checkbox defaultChecked={deedDetails?.is_real_estate_constrained} name='color-primary' />
                      }
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <FormControlLabel
                      label={dictionary.deed.is_real_estate_halted}
                      disabled
                      control={<Checkbox defaultChecked={deedDetails?.is_real_estate_halted} name='color-primary' />}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <FormControlLabel
                      label={dictionary.deed.is_real_estate_testamented}
                      disabled
                      control={
                        <Checkbox defaultChecked={deedDetails?.is_real_estate_testamented} name='color-primary' />
                      }
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <FormControlLabel
                      label={dictionary.deed.is_real_estate_mortgaged}
                      disabled
                      control={<Checkbox defaultChecked={deedDetails?.is_real_estate_mortgaged} name='color-primary' />}
                    />
                  </Grid>
                </Grid>
              </TabPanel>
              <TabPanel value='3'>
                <Grid container spacing={6}>
                  <Grid item xs={12}>
                    <div className='mbe-5'>
                      <Typography> {dictionary.deed.deed_limite_sections_ns}</Typography>
                    </div>
                  </Grid>

                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.north_limit_description}
                      placeholder={dictionary.deed.north_limit_description}
                      aria-readonly='true'
                      value={deedDetails?.north_limit_description}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.north_limit_length}
                      placeholder={dictionary.deed.north_limit_length}
                      aria-readonly='true'
                      value={deedDetails?.north_limit_length}
                    />
                  </Grid>

                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.south_limit_description}
                      placeholder={dictionary.deed.south_limit_description}
                      aria-readonly='true'
                      value={deedDetails?.south_limit_description}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.south_limit_length}
                      placeholder={dictionary.deed.south_limit_length}
                      aria-readonly='true'
                      value={deedDetails?.south_limit_length}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <div className='mbe-5'>
                      <Typography> {dictionary.deed.deed_limite_sections_ew}</Typography>
                    </div>
                  </Grid>

                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.east_limit_description}
                      placeholder={dictionary.deed.east_limit_description}
                      aria-readonly='true'
                      value={deedDetails?.east_limit_description}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.east_limit_length}
                      placeholder={dictionary.deed.east_limit_length}
                      aria-readonly='true'
                      value={deedDetails?.east_limit_length}
                    />
                  </Grid>

                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.west_limit_description}
                      placeholder={dictionary.deed.west_limit_description}
                      aria-readonly='true'
                      value={deedDetails?.west_limit_description}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.west_limit_length}
                      placeholder={dictionary.deed.west_limit_length}
                      aria-readonly='true'
                      value={deedDetails?.west_limit_length}
                    />
                  </Grid>
                </Grid>
              </TabPanel>
              <TabPanel value='4'>
                <Grid item xs={12}>
                  <div className='mbe-5'>
                    <Typography> {dictionary.deed.payment_status}</Typography>
                  </div>
                </Grid>
                <Grid container spacing={6}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.total_interset_payment}
                      placeholder={dictionary.deed.total_interset_payment}
                      onChange={e => setDeedConfigInfo({ ...deedConfigInfo, total_interest_payment: e.target.value })}
                      value={deedConfigInfo?.total_interest_payment}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.total_payment}
                      placeholder={dictionary.deed.total_payment}
                      onChange={e => setDeedConfigInfo({ ...deedConfigInfo, total_principal_payment: e.target.value })}
                      value={deedConfigInfo?.total_principal_payment}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <div className='mbe-5'>
                      <Typography> {dictionary.deed.first_deed_price} </Typography>
                    </div>
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.deed_price}
                      placeholder={dictionary.deed.deed_price}
                      onChange={e => setDeedConfigInfo({ ...deedConfigInfo, deed_price: e.target.value })}
                      value={deedConfigInfo?.deed_price}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.interest_amount}
                      placeholder={dictionary.deed.interest_amount}
                      onChange={e => setDeedConfigInfo({ ...deedConfigInfo, interest_amount: e.target.value })}
                      value={deedConfigInfo?.interest_amount}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      label={dictionary.deed.down_price}
                      placeholder={dictionary.deed.down_price}
                      onChange={e => setDeedConfigInfo({ ...deedConfigInfo, down_price: e.target.value })}
                      value={deedConfigInfo?.down_price}
                    />
                  </Grid>
                  <Grid item xs={12} hidden={!testMode}>
                    <Alert variant='filled' severity='info'>
                      {dictionary.deed.test_message_pricing}
                    </Alert>
                  </Grid>
                  <Grid item xs={12} md={6}></Grid>
                  <Grid item xs={12} md={6}>
                    <div className='mbe-5'>
                      <Button
                        hidden={!testMode}
                        variant='outlined'
                        color='secondary'
                        onClick={updateDeedPriceSettings}
                        startIcon={
                          <DirectionalIcon ltrIconClass='ri-settings-3-line' rtlIconClass='ri-settings-3-line' />
                        }
                      >
                        {' '}
                        حفظ حالة الرهن العقاري
                      </Button>
                    </div>
                  </Grid>
                </Grid>
              </TabPanel>
            </TabContext>
          </Grid>
        </Grid>
      )}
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
            disabled={deedDetails?.deed_number == null}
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

export default StepDeedDetails
