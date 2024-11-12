// React Imports
import { useEffect, useState } from 'react'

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

import Loader from '@core/components/loader'

import { getConnectedUserData } from '@/services/eligibility-check/useConnectedUserData'

const StepPersonalDetails = ({ activeStep, handleNext, handlePrev, steps, dictionary }) => {
  // Vars

  // States
  const [value, setValue] = useState('1')

  const [loading, setLoading] = useState(true)

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  // States
  const [userData, setUserData] = useState([])

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = await getConnectedUserData()

        setUserData(userData)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false) // Stop loading after data is fetched or an error occurs
      }
    }

    fetchUserData()
  }, [])

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <Typography variant='h4' className='mbe-1'>
            <i class='ri-user-3-line text-[28px]'></i>
            {dictionary.eligibility.personalTitle}
          </Typography>
          <Typography>{dictionary.eligibility.personalSubTitle} </Typography>
        </div>
      </Grid>
      <Grid item xs={12}>
        <div>
          {/* Use the shared Loader component */}
          <Loader visible={loading} />

          {/* Render the page content when loading is complete */}
          {!loading && (
            <TabContext value={value}>
              <CustomTabList pill='true' onChange={handleChange} aria-label='customized tabs example'>
                <Tab
                  value='1'
                  label={dictionary.userProfile.profile.title}
                  icon={<i className='ri-account-circle-line' />}
                  iconPosition='start'
                />
                <Tab
                  value='2'
                  label={dictionary.userProfile.address.title}
                  icon={<i className='ri-map-pin-2-fill' />}
                  iconPosition='start'
                />
              </CustomTabList>
              <TabPanel value='1'>
                <Grid container spacing={6}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.profile.firstName}
                      aria-readonly='true'
                      value={userData?.person_data?.first_name}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.profile.lastName}
                      aria-readonly='true'
                      value={userData?.person_data?.last_name}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.profile.secondName}
                      value={userData?.person_data?.second_name}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.profile.fatherName}
                      aria-readonly='true'
                      value={userData?.person_data?.father_name}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.profile.grandFatherName}
                      aria-readonly='true'
                      value={userData?.person_data?.grand_father_name}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.profile.birthDay}
                      aria-readonly='true'
                      value={userData?.person_data?.birth_date}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.profile.nationality}
                      aria-readonly='true'
                      value={userData?.person_data?.nationality}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.profile.nin}
                      aria-readonly='true'
                      value={userData?.person_data?.nin}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.profile.gender}
                      aria-readonly='true'
                      value={userData?.person_data?.gender}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.profile.phoneNumber}
                      aria-readonly='true'
                      value={userData?.person_data?.phone_number}
                    />
                  </Grid>
                </Grid>
              </TabPanel>
              <TabPanel value='2'>
                <Grid container spacing={6}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.address.address}
                      aria-readonly='true'
                      value={userData?.person_data?.street}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.address.city}
                      aria-readonly='true'
                      value={userData?.person_data?.city}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.address.regionName}
                      aria-readonly='true'
                      value={userData?.person_data?.region_name}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.address.additionalNumber}
                      aria-readonly='true'
                      value={userData?.person_data?.additional_number}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.address.buildingNumber}
                      aria-readonly='true'
                      value={userData?.person_data?.building_number}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.address.postalCode}
                      aria-readonly='true'
                      value={userData?.person_data?.post_code}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label={dictionary.userProfile.address.district}
                      aria-readonly='true'
                      value={userData?.person_data?.district}
                    />
                  </Grid>
                </Grid>
              </TabPanel>
            </TabContext>
          )}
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

export default StepPersonalDetails
