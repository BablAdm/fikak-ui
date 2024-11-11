'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Autocomplete from '@mui/material/Autocomplete'

import Loader from '@core/components/loader'

import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

import { uploadUserPhoto } from '@/services/user-profile/useUpdateUserProfilePhoto'

import { getUserProfileInfo } from '@/services/user-profile/useGetUserProfileInfo'

import { getCountryList } from '@/services/general/useGeneralDoctypes'

import { updateUserProfileInfo } from '@/services/user-profile/useUpdateUserProfile'

const AccountDetails = ({ dictionary }) => {
  // States
  const [userData, setUserData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    user_image: '',
    full_name: '',
    grand_father_name: '',
    english_third_name: '',
    phone_number: '',
    marital_status: '',
    birth_date: '',
    nationality: ''
  })

  const [fileInput, setFileInput] = useState('')
  const [imgSrc, setImgSrc] = useState('/images/avatars/1.png')

  const [selectedCountry, setSelectedCountry] = useState(null)

  const [countries, setCountries] = useState([])

  const handleFormChange = (field, value) => {
    setUserData({ ...userData, [field]: value })
  }

  const handleFileInputChange = async file => {
    const reader = new FileReader()
    const { files } = file.target

    const data = await uploadUserPhoto(files[0])

    setUserData({ ...userData, user_image: data.message.file_url })

    if (files && files.length !== 0) {
      reader.onload = () => setImgSrc(reader.result)
      reader.readAsDataURL(files[0])

      if (reader.result !== null) {
        setFileInput(reader.result)
      }
    }
  }

  // Handle selection changes
  const handleCountryChange = (event, newValue) => {
    setUserData({ ...userData, nationality: newValue.country_name })
    setSelectedCountry(newValue)
  }

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const countryData = await getCountryList()

        setCountries(countryData.message)

        const user_data = await getUserProfileInfo()

        setUserData(user_data.message.data)

        const userCountry = countryData.message.find(
          country => country.country_name === user_data.message.data.nationality
        )

        setSelectedCountry(userCountry || null)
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
          <CardContent className='mbe-5'>
            <div className='flex max-sm:flex-col items-center gap-6'>
              <img
                height={100}
                width={100}
                className='rounded'
                src={userData.user_image ? process.env.NEXT_PUBLIC_FRAPPE_BASE_URL + userData.user_image : imgSrc}
                alt='Profile'
              />
              <div className='flex flex-grow flex-col gap-4'>
                <div className='flex flex-col sm:flex-row gap-4'>
                  <Button component='label' variant='contained' htmlFor='account-settings-upload-image'>
                    {dictionary['userProfile'].profile.upload}
                    <input
                      hidden
                      type='file'
                      value={fileInput}
                      accept='image/png, image/jpeg'
                      onChange={handleFileInputChange}
                      id='account-settings-upload-image'
                    />
                  </Button>
                </div>
                <Typography>{dictionary['userProfile'].profile.allwoedFiles}</Typography>
              </div>
            </div>
          </CardContent>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <Grid container spacing={5}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label={dictionary['userProfile'].profile.firstName}
                    disabled
                    value={userData.first_name}
                    onChange={e => handleFormChange('first_name', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    disabled
                    label={dictionary['userProfile'].profile.lastName}
                    value={userData.last_name}
                    onChange={e => handleFormChange('last_name', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    disabled
                    label={dictionary['userProfile'].profile.fatherName}
                    value={userData.father_name}
                    onChange={e => handleFormChange('father_name', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    disabled
                    label={dictionary['userProfile'].profile.grandFatherName}
                    value={userData.grand_father_name}
                    onChange={e => handleFormChange('grand_father_name', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <AppReactDatepicker
                    showYearDropdown
                    showMonthDropdown
                    disabled
                    value={userData.birth_date}
                    placeholderText='MM/DD/YYYY'
                    customInput={
                      <TextField
                        fullWidth
                        label={dictionary['userProfile'].profile.birthDay}
                        placeholder='MM-DD-YYYY'
                      />
                    }
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <Select
                      label={dictionary['userProfile'].profile.martialStatus}
                      value={userData.gender}
                      onChange={e => handleFormChange('gender', e.target.value)}
                    >
                      <MenuItem value='Male'>{dictionary['global'].genders.male}</MenuItem>
                      <MenuItem value='Female'>{dictionary['global'].genders.female}</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>{dictionary['userProfile'].profile.martialStatus}</InputLabel>
                    <Select
                      value={userData.marital_status}
                      name='marital_status'
                      label={dictionary['userProfile'].profile.martialStatus}
                      onChange={e => handleFormChange('marital_status', e.target.value)}
                    >
                      <MenuItem value='Married'>{dictionary['global'].martialStatuses.married}</MenuItem>
                      <MenuItem value='Widowed'>{dictionary['global'].martialStatuses.widowed}</MenuItem>
                      <MenuItem value='Single'>{dictionary['global'].martialStatuses.single}</MenuItem>
                      <MenuItem value='Divorced'>{dictionary['global'].martialStatuses.divorced}</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label={dictionary['userProfile'].profile.phoneNumber}
                    value={userData.phone_number}
                    placeholder='+966 (234) 567-8901'
                    onChange={e => handleFormChange('phone_number', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label={dictionary['userProfile'].profile.email}
                    value={userData.email}
                    onChange={e => handleFormChange('email', e.target.value)}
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

export default AccountDetails
