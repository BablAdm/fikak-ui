// MUI Imports
import { useState, useEffect } from 'react'

import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import InputAdornment from '@mui/material/InputAdornment'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'

import MenuItem from '@mui/material/MenuItem'

import DirectionalIcon from '@components/DirectionalIcon'

import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

import { getCountryList } from '@/services/general/useGetCountries'

import { getUserData } from '@/services/auth/useGetUserData'

const StepPersonalInfo = ({ handlePrev, dictionary, nationalId, random, transactionId }) => {
  const [userData, setUserData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    martial_status: '',
    birth_date: '',
    country: '',
    city: '',
    street: '',
    post_code: ''
  })

  const [countries, setCountries] = useState([])

  useEffect(() => {
    const fetchCountries = async () => {
      const countryData = await getCountryList()
      const userData = await getUserData(nationalId, random, transactionId)

      setUserData(userData.message)

      console.log('userData    :  ', userData.message)

      setCountries(countryData.message)
    }

    fetchCountries()
  }, [])

  return (
    <>
      <div className='mbs-12 md:mbs-12 mbe-12'>
        <Typography variant='h4' className='mbe-1'>
          {dictionary['signup'].personalInformation}
        </Typography>
        <Typography>{dictionary['signup'].personalInformationSubTitle}</Typography>
      </div>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={12}>
          <TextField disabled fullWidth value={nationalId} label={dictionary['signup']['fields'].firstName} />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField disabled fullWidth value={userData.first_name} label={dictionary['signup']['fields'].firstName} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField disabled value={userData.last_name} fullWidth label={dictionary['signup']['fields'].lastName} />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField required fullWidth label={dictionary['signup']['fields'].email} type='email' />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>{dictionary['signup']['fields'].martialStatus}</InputLabel>
            <Select disabled label={dictionary['signup']['fields'].martialStatus}>
              <MenuItem value='Married'>Married</MenuItem>
              <MenuItem value='Single'>Single</MenuItem>
              <MenuItem value='Divorced'>Divorced</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <AppReactDatepicker
            showYearDropdown
            showMonthDropdown
            disabled
            value={userData.birth_date}
            placeholderText='MM/DD/YYYY'
            customInput={
              <TextField fullWidth label={dictionary['signup']['fields'].birthDay} placeholder='MM-DD-YYYY' />
            }
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            type='number'
            label={dictionary['signup']['fields'].phoneNumber}
            placeholder='123-456-7890'
            InputProps={{
              startAdornment: <InputAdornment position='start'> (+966)</InputAdornment>
            }}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField fullWidth label={dictionary['signup']['fields'].incomeRange} type='number' />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>{dictionary['signup']['fields'].incomeSource}</InputLabel>
            <Select label='Income Source'>
              <MenuItem value='Salary'>Salary</MenuItem>
              <MenuItem value='Freelancer'>Freelancer</MenuItem>
              <MenuItem value='Business'>Business</MenuItem>
              <MenuItem value='Investment'>Investment</MenuItem>
              <MenuItem value='Other'>Other</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField fullWidth label={dictionary['signup']['fields'].password} type='password' />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField fullWidth label={dictionary['signup']['fields'].confirmPassword} type='password' />
        </Grid>

        <Grid item xs={12}>
          <TextField
            value={userData.street}
            fullWidth
            label={dictionary['signup']['fields'].address}
            placeholder='1456, Liberty Street'
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            value={userData.post_code}
            fullWidth
            type='number'
            label={dictionary['signup']['fields'].pinCode}
            placeholder='689421'
          />
        </Grid>

        <Grid item xs={12} sm={4}>
          <TextField
            value={userData.city}
            fullWidth
            label={dictionary['signup']['fields'].city}
            placeholder='Al Riyadh'
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <FormControl fullWidth>
            <InputLabel>Nationality</InputLabel>
            <Select label={dictionary['signup']['fields'].nationality}>
              {countries.length > 0 ? (
                countries.map(country => <MenuItem value={country.name}>{country.country_name}</MenuItem>)
              ) : (
                <MenuItem value=''>Loading...</MenuItem>
              )}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} className='flex justify-between'>
          <Button
            variant='outlined'
            color='secondary'
            disabled
            onClick={handlePrev}
            startIcon={<DirectionalIcon ltrIconClass='ri-arrow-left-line' rtlIconClass='ri-arrow-right-line' />}
          >
            {dictionary['global'].previous}
          </Button>
          <Button
            variant='contained'
            color='success'
            onClick={() => alert('Submitted..!!')}
            endIcon={<i className='ri-check-line' />}
          >
            {dictionary['global'].submit}
          </Button>
        </Grid>
      </Grid>
    </>
  )
}

export default StepPersonalInfo
