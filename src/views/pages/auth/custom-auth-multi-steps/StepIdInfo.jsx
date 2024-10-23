// React Imports

// MUI Imports
import { useState } from 'react'

import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import DirectionalIcon from '@components/DirectionalIcon'

import { generateNafathRandom } from '@/services/auth/useGenerateNafathRandom'

// Component Imports

const StepIdInfo = ({ handleNext, dictionary }) => {
  const [nationalIdData, setNationalIdData] = useState({
    nationalId: ''
  })

  const [error, setErrorState] = useState(null)

  const validateNationalId = value => {
    const nationalIdPattern = /^[12]\d{9}$/ // 1 or 2 followed by 9 digits

    if (!nationalIdPattern.test(value)) {
      if (value.length !== 10) {
        return dictionary['error']['id_length_error']
      } else if (value[0] !== '1' && value[0] !== '2') {
        return dictionary['error']['id_start_digit_error']
      }
    }

    return null // No error
  }

  const handleGenerateNafathKey = async e => {
    e.preventDefault()
    const error = validateNationalId(nationalIdData.nationalId)

    if (error) {
      setErrorState(error)

      return
    }

    try {
      const response = await generateNafathRandom(nationalIdData.nationalId)

      handleNext(response.message.data.random)
    } catch (err) {
      setErrorState(err.message)
    }
  }

  return (
    <>
      <div className='mbe-5'>
        <Typography variant='h4' className='mbe-1'>
          {dictionary['signup'].identificationSubTitle}
        </Typography>

        <Typography>{dictionary['signup'].identificationSubTitle}</Typography>
      </div>
      <Grid container spacing={5}>
        <Grid item xs={12} sm={12}>
          <TextField
            fullWidth
            label={dictionary['signup']['fields'].nationalId}
            value={nationalIdData.nationalId}
            onChange={e => setNationalIdData({ ...nationalIdData, nationalId: e.target.value })}
            placeholder='0254846854'
            required
            {...(error !== null && {
              error: true,
              helperText: error
            })}
          />
        </Grid>

        <Grid item xs={12} className='flex justify-between'>
          <Button
            disabled
            variant='outlined'
            color='secondary'
            startIcon={<DirectionalIcon ltrIconClass='ri-arrow-left-line' rtlIconClass='ri-arrow-right-line' />}
          >
            {dictionary['global'].previous}
          </Button>
          <Button
            variant='contained'
            onClick={handleGenerateNafathKey}
            endIcon={<DirectionalIcon ltrIconClass='ri-arrow-right-line' rtlIconClass='ri-arrow-left-line' />}
          >
            {dictionary['global'].next}
          </Button>
        </Grid>
      </Grid>
    </>
  )
}

export default StepIdInfo
