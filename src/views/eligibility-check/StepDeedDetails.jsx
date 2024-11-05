// React Imports
import { useEffect, useState } from 'react'

// MUI IMports
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'
// MUI Imports
import TabContext from '@mui/lab/TabContext'
import TabPanel from '@mui/lab/TabPanel'
import Tab from '@mui/material/Tab'
// MUI Imports
import Fab from '@mui/material/Fab'
// Component Imports
import CustomTabList from '@core/components/mui/TabList'

// MUI Imports

// Component Imports

// Component Imports
import DirectionalIcon from '@components/DirectionalIcon'

import { getDeedDetailsData, getUserLastDeed } from '@/services/eligibility-check/useDeedDetailsData'

// Styled Components
const Content = styled(Typography, {
  name: 'MuiCustomInputVertical',
  slot: 'content'
})(({ theme }) => ({
  ...theme.typography.body2,
  textAlign: 'center'
}))

const StepDeedDetails = ({ activeStep, handleNext, handlePrev, steps }) => {
  const [deedDetails, setDeedDetails] = useState({
    deedDetails: {}
  })

  useEffect(() => {
    const fetchCurrentDeedData = async () => {
      try {
        const deedData = await getUserLastDeed('NEW')
        setDeedDetails(deedData.message)
        setDeedId(deedDetails.deed_number)
      } catch (error) {
        console.log(error)
      } finally {
        // setLoading(false) // Stop loading after data is fetched or an error occurs
      }
    }

    fetchCurrentDeedData()
  }, [])

  const validateDeedNumberId = () => {
    const deedIdPattern = /^[12]\d{9}$/ // 1 or 2 followed by 9 digits 660650001902

    if (!deedIdPattern.test(deedId)) {
      if (deedId.length !== 12) {
        return dictionary['error']['id_length_error']
      }
    }

    return null // No error
  }

  const deedCheckClick = e => {
    const error = validateDeedNumberId()

    if (error) {
      setErrorState(error)

      return
    }
    // Fetch questions data on component mount
    const fetchData = async () => {
      const result = await getDeedDetailsData(deedId)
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

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <Typography variant='h4' className='mbe-1'>
            <i class='ri-map-pin-5-fill text-[28px]'></i> Deed Information
          </Typography>
          <Grid item xs={12} md={6}>
            <Typography>Introduce your deed number in order to get details </Typography>
          </Grid>
        </div>
      </Grid>
      <Grid item xs={12}>
        <Grid container spacing={5}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label='Deed Number'
              onChange={e => setDeedId(e.target.value)}
              placeholder='6655332211463'
              value={deedId}
              aria-readonly='true'
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Fab color='primary' aria-label='edit' onClick={deedCheckClick}>
              <i className='ri-file-search-fill' />
            </Fab>
          </Grid>
          {/* <Grid item xs={12} md={6}>
            <Button
              onClick={deedCheckClick}
              variant='contained'
              color='primary'
              endIcon={<i className='ri-check-line' />}
            >
              Check
            </Button>
          </Grid> */}
        </Grid>
      </Grid>

      <Grid item xs={12} hidden={deedDetails['deed_number'] == null}>
        <TabContext value={value}>
          <CustomTabList pill='true' onChange={handleChange} aria-label='customized tabs example'>
            <Tab value='1' label='Détails' icon={<i className='ri-home-line' />} iconPosition='start' />
            <Tab value='2' label='Informations' icon={<i className='ri-information-fill' />} iconPosition='start' />
            <Tab value='3' label='Limits ' icon={<i className='ri-global-line' />} iconPosition='start' />
          </CustomTabList>
          <TabPanel value='1'>
            <Grid item xs={12}>
              <div className='mbe-5'>
                <Typography>Deed Détails Section</Typography>
              </div>
            </Grid>
            <Grid container spacing={6}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Deed Number'
                  placeholder='Deed Number'
                  aria-readonly='true'
                  value={deedDetails?.deed_number}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Deed Serial'
                  placeholder='Deed Serial'
                  aria-readonly='true'
                  value={deedDetails['deed_serial']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Deed Serial'
                  placeholder='Deed Serial'
                  aria-readonly='true'
                  value={deedDetails['deed_date']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Deed Text'
                  placeholder='Deed Text'
                  aria-readonly='true'
                  value={deedDetails['deed_text']}
                />
              </Grid>
              <Grid item xs={12}>
                <div className='mbe-5'>
                  <Typography> court details section</Typography>
                </div>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Deed Source'
                  placeholder='Deed Source'
                  aria-readonly='true'
                  value={deedDetails['deed_source']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Deed City'
                  placeholder='Deed City'
                  aria-readonly='true'
                  value={deedDetails['deed_city']}
                />
              </Grid>
            </Grid>
          </TabPanel>
          <TabPanel value='2'>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                <div className='mbe-5'>
                  <Typography> Informations</Typography>
                </div>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Deed Status'
                  placeholder='Deed Status'
                  aria-readonly='true'
                  value={deedDetails['deed_status']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Deed Area'
                  placeholder='Deed Area'
                  aria-readonly='true'
                  value={deedDetails['deed_area']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Deed Area Text'
                  placeholder='Deed Area Text'
                  aria-readonly='true'
                  value={deedDetails['deed_area_text']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='deedareatext'
                  placeholder='deedareatext'
                  aria-readonly='true'
                  value={deedDetails['deedareatext']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Is Real Estate Constrained'
                  placeholder='Is Real Estate Constrained'
                  aria-readonly='true'
                  value={deedDetails['is_real_estate_constrained']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Is Real Estate Halted'
                  placeholder='Is Real Estate Halted'
                  aria-readonly='true'
                  value={deedDetails['is_real_estate_halted']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Is Real Estate Halted'
                  placeholder='Is Real Estate Halted'
                  aria-readonly='true'
                  value={deedDetails['is_real_estate_halted']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='Is Real Estate Testamented'
                  placeholder='Is Real Estate Testamented'
                  aria-readonly='true'
                  value={deedDetails['is_real_estate_testamented']}
                />
              </Grid>
            </Grid>
          </TabPanel>
          <TabPanel value='3'>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                <div className='mbe-5'>
                  <Typography> Deed Limits Details ( North /South)</Typography>
                </div>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='North Limit Name'
                  placeholder='North Limit Name'
                  aria-readonly='true'
                  value={deedDetails['north_limit_name']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='North Limit Description'
                  placeholder='North Limit Description'
                  aria-readonly='true'
                  value={deedDetails['north_limit_description']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='North Limit Length'
                  placeholder='North Limit Length'
                  aria-readonly='true'
                  value={deedDetails['north_limit_length']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='North Limit Length Char'
                  placeholder='North Limit Length Char'
                  aria-readonly='true'
                  value={deedDetails['north_limit_length_char']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='South Limit Name'
                  placeholder='South Limit Name'
                  aria-readonly='true'
                  value={deedDetails['south_limit_name']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='South Limit Description'
                  placeholder='South Limit Description'
                  aria-readonly='true'
                  value={deedDetails['south_limit_description']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='South Limit Length'
                  placeholder='South Limit Length'
                  aria-readonly='true'
                  value={deedDetails['south_limit_length']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='South Limit Length Char'
                  placeholder='South Limit Length Char'
                  aria-readonly='true'
                  value={deedDetails['south_limit_length_char']}
                />
              </Grid>
              <Grid item xs={12}>
                <div className='mbe-5'>
                  <Typography> Deed Limits Details ( East / Weast)</Typography>
                </div>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='East Limit Name'
                  placeholder='East Limit Name'
                  aria-readonly='true'
                  value={deedDetails['east_limit_name']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='East Limit Description'
                  placeholder='East Limit Description'
                  aria-readonly='true'
                  value={deedDetails['east_limit_description']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='East Limit Length'
                  placeholder='East Limit Length'
                  aria-readonly='true'
                  value={deedDetails['east_limit_length']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='East Limit Length Char'
                  placeholder='East Limit Length Char'
                  aria-readonly='true'
                  value={deedDetails['east_limit_length_char']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='West Limit Name'
                  placeholder='West Limit Name'
                  aria-readonly='true'
                  value={deedDetails['west_limit_name']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='westlimitdescription'
                  placeholder='westlimitdescription'
                  aria-readonly='true'
                  value={deedDetails['west_limit_description']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='West Limit Length'
                  placeholder='West Limit Length'
                  aria-readonly='true'
                  value={deedDetails['west_limit_length']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='West Limit Length Char'
                  placeholder='West Limit Length Char'
                  aria-readonly='true'
                  value={deedDetails['west_limit_length_char']}
                />
              </Grid>
            </Grid>
          </TabPanel>
        </TabContext>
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
            Previous
          </Button>
          <Button
            variant='contained'
            color={activeStep === steps.length - 1 ? 'success' : 'primary'}
            onClick={handleNext}
            endIcon={
              activeStep === steps.length - 1 ? (
                <i className='ri-check-line' />
              ) : (
                <DirectionalIcon ltrIconClass='ri-arrow-right-line' rtlIconClass='ri-arrow-left-line' />
              )
            }
          >
            {activeStep === steps.length - 1 ? 'Submit' : 'Next'}
          </Button>
        </div>
      </Grid>
    </Grid>
  )
}

export default StepDeedDetails
