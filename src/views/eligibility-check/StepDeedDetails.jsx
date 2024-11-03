// React Imports
import { useState } from 'react'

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

import { getDeedDetailsData } from '@/services/eligibility-check/useDeedDetailsData'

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

  const validateDeedNumberId = value => {
    const deedIdPattern = /^[12]\d{9}$/ // 1 or 2 followed by 9 digits

    if (!deedIdPattern.test(value)) {
      if (value.length !== 10) {
        return dictionary['error']['id_length_error']
      } else if (value[0] !== '1' && value[0] !== '2') {
        return dictionary['error']['id_start_digit_error']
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

    // TODO : add deed number after
    console.log('Checked 222.....')
    // Fetch questions data on component mount
    const fetchData = async () => {
      const result = await getDeedDetailsData()
      debugger
      setDeedDetails(result.message)
    }
    fetchData()
  }

  // States
  const [value, setValue] = useState('1')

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
            <TextField fullWidth label='deednumber' placeholder='6655332211463' aria-readonly='true' />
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

      <Grid item xs={12} hidden={deedDetails['deednumber'] == null}>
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
                  label='deedserial'
                  placeholder='deedserial'
                  aria-readonly='true'
                  value={deedDetails['deednumber']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='deedserial'
                  placeholder='deedserial'
                  aria-readonly='true'
                  value={deedDetails['deedserial']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='deeddate'
                  placeholder='deeddate'
                  aria-readonly='true'
                  value={deedDetails['deeddate']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='deedtext'
                  placeholder='deedtext'
                  aria-readonly='true'
                  value={deedDetails['deedtext']}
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
                  label='deedsource'
                  placeholder='deedsource'
                  aria-readonly='true'
                  value={deedDetails['deedsource']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='deedcity'
                  placeholder='deedcity'
                  aria-readonly='true'
                  value={deedDetails['deedcity']}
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
                  label='deedstatus'
                  placeholder='deedstatus'
                  aria-readonly='true'
                  value={deedDetails['deedstatus']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='deedarea'
                  placeholder='deedarea'
                  aria-readonly='true'
                  value={deedDetails['deedarea']}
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
                  label='deedareatext'
                  placeholder='deedareatext'
                  aria-readonly='true'
                  value={deedDetails['deedareatext']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='isrealestateconstrained'
                  placeholder='isrealestateconstrained'
                  aria-readonly='true'
                  value={deedDetails['isrealestateconstrained']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='isrealestatehalted'
                  placeholder='isrealestatehalted'
                  aria-readonly='true'
                  value={deedDetails['isrealestatehalted']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='isrealestatemortgaged'
                  placeholder='isrealestatemortgaged'
                  aria-readonly='true'
                  value={deedDetails['isrealestatemortgaged']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='isrealestatetestamented'
                  placeholder='isrealestatetestamented'
                  aria-readonly='true'
                  value={deedDetails['isrealestatetestamented']}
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
                  label='northlimitname'
                  placeholder='northlimitname'
                  aria-readonly='true'
                  value={deedDetails['northlimitname']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='northlimitdescription'
                  placeholder='northlimitdescription'
                  aria-readonly='true'
                  value={deedDetails['northlimitdescription']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='northlimitlength'
                  placeholder='northlimitlength'
                  aria-readonly='true'
                  value={deedDetails['northlimitlength']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='northlimitlengthchar'
                  placeholder='northlimitlengthchar'
                  aria-readonly='true'
                  value={deedDetails['northlimitlengthchar']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='southlimitname'
                  placeholder='southlimitname'
                  aria-readonly='true'
                  value={deedDetails['southlimitname']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='southlimitdescription'
                  placeholder='southlimitdescription'
                  aria-readonly='true'
                  value={deedDetails['southlimitdescription']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='southlimitlength'
                  placeholder='southlimitlength'
                  aria-readonly='true'
                  value={deedDetails['southlimitlength']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='southlimitlengthchar'
                  placeholder='southlimitlengthchar'
                  aria-readonly='true'
                  value={deedDetails['southlimitlengthchar']}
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
                  label='eastlimitname'
                  placeholder='eastlimitname'
                  aria-readonly='true'
                  value={deedDetails['eastlimitname']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='eastlimitdescription'
                  placeholder='eastlimitdescription'
                  aria-readonly='true'
                  value={deedDetails['eastlimitdescription']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='eastlimitlength'
                  placeholder='eastlimitlength'
                  aria-readonly='true'
                  value={deedDetails['eastlimitlength']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='eastlimitlengthchar'
                  placeholder='eastlimitlengthchar'
                  aria-readonly='true'
                  value={deedDetails['eastlimitlengthchar']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='westlimitname'
                  placeholder='westlimitname'
                  aria-readonly='true'
                  value={deedDetails['westlimitname']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='westlimitdescription'
                  placeholder='westlimitdescription'
                  aria-readonly='true'
                  value={deedDetails['westlimitdescription']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='westlimitlength'
                  placeholder='westlimitlength'
                  aria-readonly='true'
                  value={deedDetails['westlimitlength']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='westlimitlengthchar'
                  placeholder='westlimitlengthchar'
                  aria-readonly='true'
                  value={deedDetails['westlimiwestlimitlengthchartlength']}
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
