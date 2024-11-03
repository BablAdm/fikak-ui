// React Imports
import { useState } from 'react'
// MUI Imports
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

// MUI Imports
import TabContext from '@mui/lab/TabContext'
import TabPanel from '@mui/lab/TabPanel'
import Tab from '@mui/material/Tab'
// Component Imports
import CustomTabList from '@core/components/mui/TabList'
// Component Imports
import DirectionalIcon from '@components/DirectionalIcon'

// Vars
const data = [
  {
    title: 'I am the Builder',
    value: 'builder',
    content: 'List property as Builder, list your project and get highest reach.',
    asset: 'ri-home-6-line',
    isSelected: true
  },
  {
    title: 'I am the Owner',
    value: 'owner',
    content: 'Submit property as an Individual. Lease, Rent or Sell at the best price.',
    asset: 'ri-user-3-line'
  },
  {
    title: 'I am the broker',
    value: 'broker',
    content: 'Earn highest commission by listing your clients properties at the best price.',
    asset: 'ri-money-dollar-circle-line'
  }
]

const StepPersonalDetails = ({ activeStep, handleNext, handlePrev, handleDeedCheck, steps, userData }) => {
  // Vars
  const initialSelectedOption = data.filter(item => item.isSelected)[data.filter(item => item.isSelected).length - 1]
    .value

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
            <i class='ri-user-3-line text-[28px]'></i>
            Personal Data
          </Typography>
          <Typography>Your personal information</Typography>
        </div>
      </Grid>
      <Grid item xs={12}>
        <TabContext value={value}>
          <CustomTabList pill='true' onChange={handleChange} aria-label='customized tabs example'>
            <Tab value='1' label='Informations' icon={<i className='ri-account-circle-line' />} iconPosition='start' />
            <Tab value='2' label='Address' icon={<i className='ri-map-pin-2-fill' />} iconPosition='start' />
          </CustomTabList>
          <TabPanel value='1'>
            <Grid container spacing={6}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='first_name'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['first_name']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='last_name'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['last_name']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='second_name'
                  placeholder='second_name'
                  value={userData['person_data']['second_name']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='father_name'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['father_name']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='grand_father_name'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['grand_father_name']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='birth_date'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['birth_date']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='nationality'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['nationality']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='nin'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['nin']}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='gender'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['gender']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='nationality_code'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['nationality_code']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='exp'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['exp']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='phone_number'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['phone_number']}
                />
              </Grid>
            </Grid>
          </TabPanel>
          <TabPanel value='2'>
            <Grid container spacing={6}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='street'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['street']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='city'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['city']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='city'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['region_name']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='city'
                  placeholder='Jon'
                  aria-readonly='true'
                  value={userData['person_data']['additional_number']}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='building_number'
                  placeholder='building_number'
                  aria-readonly='true'
                  value={userData['person_data']['building_number']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='post_code'
                  placeholder='post_code'
                  aria-readonly='true'
                  value={userData['person_data']['post_code']}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label='district'
                  placeholder='district'
                  aria-readonly='true'
                  value={userData['person_data']['district']}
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

export default StepPersonalDetails
