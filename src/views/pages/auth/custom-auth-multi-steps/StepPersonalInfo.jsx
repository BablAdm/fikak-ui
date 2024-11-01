// MUI Imports
import { useState, useEffect } from 'react'

import { useParams, useRouter, useSearchParams } from 'next/navigation'

import Alert from '@mui/material/Alert'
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

import { updateUserInfo } from '@/services/auth/useUpdateUserInfo'

import { getLocalizedUrl } from '@/utils/i18n'

import { login } from '@/services/auth/auth'

const StepPersonalInfo = ({ handlePrev, handleNext, dictionary, nationalId, random, transactionId }) => {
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
    post_code: '',
    nationality: '',
    password: '',
    income_range: 0,
    confirm_password: ''
  })

  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    martial_status: '',
    password: '',
    income_source: '',
    income_source: '',
    submit_error: ''
  })

  const handleChange = e => {
    const { name, value } = e.target

    setUserData(prevData => ({ ...prevData, [name]: value }))
    setErrors(prevErrors => ({ ...prevErrors, [name]: '' })) // Clear error on change
  }

  const [countries, setCountries] = useState([])
  const [passwordError, setPasswordError] = useState('')

  useEffect(() => {
    const fetchCountries = async () => {
      const countryData = await getCountryList()
      const userData = await getUserData(nationalId, random, transactionId)

      setUserData(userData.message)

      setCountries(countryData.message)
    }

    fetchCountries()
  }, [])

  // Email format validation
  const validateEmail = email => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    return emailRegex.test(email)
  }

  // Strong password validation
  const validatePassword = password => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

    return passwordRegex.test(password)
  }

  const searchParams = useSearchParams()
  const router = useRouter()
  const { lang: locale } = useParams()

  const handleSubmit = async () => {
    // Check for required fields
    const newErrors = {}

    if (!userData.password) newErrors.password = 'Password is required'
    if (!userData.email) newErrors.email = 'Email is required'

    if (!userData.phone) newErrors.phone = 'Phone is required'
    if (!userData.income_source) newErrors.income_source = 'Income source is required'
    if (!userData.income_range) newErrors.income_range = 'Income range is required'
    if (!userData.martial_status) newErrors.martial_status = 'Marital status is required'

    if (!validateEmail(userData.email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (!validatePassword(userData.password)) {
      newErrors.password =
        'Password must be 8+ characters, with 1 uppercase, 1 lowercase, 1 number, and 1 special character'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    const userDataObject = {
      password: userData.password,
      martial_status: userData.martial_status,
      phone_number: userData.phone,
      email: userData.email,
      income_source: userData.income_source,
      income_range: userData.income_range
    }

    if (userData.confirm_password !== userData.password) {
      setPasswordError('Passwords do not match')
    } else {
      setPasswordError('')
    }

    try {
      await updateUserInfo(nationalId, transactionId, random, userDataObject)
      await login(nationalId, userData.password)

      handleNext(nationalId, random, transactionId)

      // On success, redirect to the dashboard
      // const redirectURL = searchParams.get('redirectTo') ?? '/dashboards/main'

      // router.replace(getLocalizedUrl(redirectURL, locale))
    } catch (error) {
      newErrors.submit_error = error.message
      setErrors(newErrors)
    }
  }

  const handleConfirmPasswordChange = e => {
    const confirmValue = e.target.value

    setUserData({ ...userData, confirm_password: confirmValue })

    // Check if password and confirm password match
    if (userData.password && confirmValue !== userData.password) {
      setPasswordError('Passwords do not match')
    } else {
      setPasswordError('')
    }
  }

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
          <TextField disabled fullWidth value={nationalId} label={dictionary['signup']['fields'].nationalId} />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            disabled
            fullWidth
            value={userData.first_name}
            onchange={e => setUserData({ ...userData, first_name: e.target.value })}
            label={dictionary['signup']['fields'].firstName}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            disabled
            value={userData.last_name}
            fullWidth
            onchange={e => setUserData({ ...userData, last_name: e.target.value })}
            label={dictionary['signup']['fields'].lastName}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            value={userData.email}
            label={dictionary['signup']['fields'].email}
            error={Boolean(errors.email)}
            name='email'
            onChange={handleChange}
            helperText={errors.email}
            type='email'
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>{dictionary['signup']['fields'].martialStatus}</InputLabel>
            <Select
              value={userData.martial_status}
              error={Boolean(errors.martial_status)}
              name='martial_status'
              onChange={handleChange}
              helperText={errors.martial_status}
              label={dictionary['signup']['fields'].martialStatus}
            >
              <MenuItem value=''></MenuItem>
              <MenuItem value='Married'>{dictionary['signup']['fields'].martialStatusDropdown['married']}</MenuItem>
              <MenuItem value='Widowed'>{dictionary['signup']['fields'].martialStatusDropdown['widowed']}</MenuItem>
              <MenuItem value='Single'>{dictionary['signup']['fields'].martialStatusDropdown['single']}</MenuItem>
              <MenuItem value='Divorced'>{dictionary['signup']['fields'].martialStatusDropdown['divorced']}</MenuItem>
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
            error={Boolean(errors.phone)}
            name='phone'
            onChange={handleChange}
            helperText={errors.phone}
            label={dictionary['signup']['fields'].phoneNumber}
            placeholder='123-456-7890'
            InputProps={{
              startAdornment: <InputAdornment position='start'> (+966)</InputAdornment>
            }}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            error={Boolean(errors.income_range)}
            name='income_range'
            onChange={handleChange}
            value={userData.income_range}
            helperText={errors.income_range}
            fullWidth
            label={dictionary['signup']['fields'].incomeRange}
            type='number'
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>{dictionary['signup']['fields'].incomeSource}</InputLabel>
            <Select
              value={userData.income_source}
              error={Boolean(errors.income_source)}
              name='income_source'
              onChange={handleChange}
              helperText={errors.income_source}
              label='Income Source'
            >
              <MenuItem value=''></MenuItem>
              <MenuItem value='Salary'>{dictionary['signup']['fields'].incomeSourceDropdown['salary']}</MenuItem>
              <MenuItem value='Freelancer'>
                {dictionary['signup']['fields'].incomeSourceDropdown['freelancer']}
              </MenuItem>
              <MenuItem value='Business'>{dictionary['signup']['fields'].incomeSourceDropdown['business']}</MenuItem>
              <MenuItem value='Investment'>
                {dictionary['signup']['fields'].incomeSourceDropdown['investment']}
              </MenuItem>
              <MenuItem value='Other'>{dictionary['signup']['fields'].incomeSourceDropdown['other']}</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label={dictionary['signup']['fields'].password}
            type='password'
            error={Boolean(errors.password)}
            name='password'
            onChange={handleChange}
            helperText={errors.password}
            value={userData.password}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            onChange={handleConfirmPasswordChange}
            helperText={passwordError}
            error={Boolean(passwordError)}
            value={userData.confirm_password}
            fullWidth
            label={dictionary['signup']['fields'].confirmPassword}
            type='password'
          />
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
            <Select value={userData.nationality} label={dictionary['signup']['fields'].nationality}>
              {countries.length > 0 ? (
                countries.map(country => <MenuItem value={country.name}>{country.country_name}</MenuItem>)
              ) : (
                <MenuItem value=''>Loading...</MenuItem>
              )}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={12}>
          {errors.submit_error && <Alert severity='error'>{errors.submit_error}</Alert>}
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
            onClick={handleSubmit}
            endIcon={<DirectionalIcon ltrIconClass='ri-arrow-right-line' rtlIconClass='ri-arrow-left-line' />}
          >
            {dictionary['global'].next}
          </Button>
        </Grid>
      </Grid>
    </>
  )
}

export default StepPersonalInfo
