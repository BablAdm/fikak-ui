'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import FormControl from '@mui/material/FormControl'
import Autocomplete from '@mui/material/Autocomplete'

import Loader from '@core/components/loader'

import { getUserProfileInfo } from '@/services/user-profile/useGetUserProfileInfo'

import { getCountryList, getTimeZoneList } from '@/services/general/useGeneralDoctypes'

import { updateUserProfileInfo } from '@/services/user-profile/useUpdateUserProfile'

const AccountAddress = ({ dictionary }) => {
  // States
  const [userData, setUserData] = useState({
    time_zone: '',
    city: '',
    street: '',
    building_number: '',
    district: '',
    additional_number: '',
    country: '',
    post_code: ''
  })

  const [selectedCountry, setSelectedCountry] = useState(null)

  const [selectedTimeZone, setSelectedTimeZone] = useState(null)

  const [countries, setCountries] = useState([])
  const [timezones, setTimezones] = useState([])

  const handleFormChange = (field, value) => {
    setUserData({ ...userData, [field]: value })
  }

  // Handle selection changes
  const handleCountryChange = (event, newValue) => {
    setUserData({ ...userData, country: newValue.country_name })
    setSelectedCountry(newValue)
  }

  const handleTimeZoneChange = (event, newValue) => {
    setUserData({ ...userData, time_zone: newValue })
    setSelectedTimeZone(newValue)
  }

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const countryData = await getCountryList()

        setCountries(countryData.message)

        const timeZoneData = await getTimeZoneList()

        setTimezones(timeZoneData.message.timezones)

        const user_data = await getUserProfileInfo()

        setUserData(user_data.message.data)

        const userCountry = countryData.message.find(country => country.country_name === user_data.message.data.country)

        setSelectedCountry(userCountry || null)

        const userTimeZone = timeZoneData.message.timezones.find(
          timezone => timezone === user_data.message.data.time_zone
        )

        setSelectedTimeZone(userTimeZone || null)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false) // Stop loading after data is fetched or an error occurs
      }
    }

    fetchUserData()
  }, [])

  const handleSubmit = async event => {
    event.preventDefault()

    try {
      console.log(userData)
      await updateUserProfileInfo(userData)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      {/* Use the shared Loader component */}
      <Loader visible={loading} />

      {/* Render the page content when loading is complete */}
      {!loading && (
        <Card>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <Grid container spacing={5}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label={dictionary['userProfile'].address.address}
                    value={userData.street}
                    onChange={e => handleFormChange('street', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label={dictionary['userProfile'].address.state}
                    value={userData.city}
                    onChange={e => handleFormChange('city', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label={dictionary['userProfile'].address.additionalNumber}
                    value={userData.additional_number}
                    onChange={e => handleFormChange('additional_number', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label={dictionary['userProfile'].address.buildingNumber}
                    value={userData.building_number}
                    onChange={e => handleFormChange('building_number', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label={dictionary['userProfile'].address.regionName}
                    value={userData.region_name}
                    onChange={e => handleFormChange('region_name', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label={dictionary['userProfile'].address.district}
                    value={userData.district}
                    onChange={e => handleFormChange('district', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    type='number'
                    label={dictionary['userProfile'].address.postalCode}
                    value={userData.post_code}
                    onChange={e => handleFormChange('post_code', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <Autocomplete
                      options={countries}
                      id='autocomplete-country'
                      value={selectedCountry}
                      onChange={handleCountryChange}
                      getOptionLabel={option => option.country_name || ''}
                      renderInput={params => (
                        <TextField {...params} label={dictionary['userProfile'].profile.country} />
                      )}
                    />
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <Autocomplete
                      options={timezones}
                      id='autocomplete-timezone'
                      value={selectedTimeZone}
                      onChange={handleTimeZoneChange}
                      getOptionLabel={option => option || ''}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label={dictionary['userProfile'].address.timezone}
                          value={userData.country}
                        />
                      )}
                    />
                  </FormControl>
                </Grid>

                <Grid item xs={12} className='flex gap-4 flex-wrap pbs-6'>
                  <Button variant='contained' type='submit'>
                    {dictionary['global'].saveChanges}
                  </Button>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default AccountAddress
