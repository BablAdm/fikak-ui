// MUI Imports
import { useState, useEffect } from 'react'

import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/system'
import CircularProgress from '@mui/material/CircularProgress'

import Box from '@mui/material/Box'

// Component Imports
import DirectionalIcon from '@components/DirectionalIcon'

import CustomTimer from './CustomTimer'

import { checkRequestStatus } from '@/services/auth/useCheckRequestStatus'

const SmallTextField = styled(TextField)({
  width: '50px', // Small width for two characters
  textAlign: 'center', // Center text inside
  '& .MuiInputBase-input': {
    textAlign: 'center',
    fontWeight: 'bold' // Center the text
  },
  '& .MuiInputBase-input:hover': {
    color: 'white' // Change text color to white on hover
  },
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: 'green' // Set the border color to green
    },

    '&:hover fieldset': {
      borderColor: 'darkgreen' // Darker green on hover
    },
    '&.Mui-focused fieldset': {
      borderColor: 'green' // Keep green border on focus
    }
  }
})

const StepIdConfirmation = ({ handleNext, handlePrev, dictionary, random, transactionId, nationalId }) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [nextEnabled, setNextEnabled] = useState(false)

  const getStatusColor = () => {
    switch (data) {
      case 'COMPLETED':
        return 'green'
      case 'EXPIRED':
        return 'orange'
      case 'REJECTED':
        return 'red'
      default:
        return 'black'
    }
  }

  const nextStep = async e => {
    e.preventDefault()
    handleNext(nationalId, random, transactionId)
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await checkRequestStatus(nationalId, transactionId, random) // Replace with your endpoint
        const request_status = response.message.data.status

        // Stop polling if the status is 'expired'
        if (request_status !== 'WAITING') {
          setData(response.message.data.status)
          setLoading(false)
          clearInterval(intervalId)
        }

        if (request_status === 'COMPLETED') {
          setNextEnabled(true) // Enable the Next button after a successful response
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    // Fetch data every 3 seconds
    const intervalId = setInterval(fetchData, 8000)

    // Initial fetch on mount
    fetchData()

    // Clear the interval on component unmount
    return () => clearInterval(intervalId)
  }, [])

  return (
    <>
      <div className='mbe-5'>
        <Typography variant='h4' className='mbe-1'>
          {dictionary['signup'].validateMessage}
        </Typography>
      </div>
      <Grid container spacing={2} justifyContent='center' alignItems='center'>
        <Grid item>
          <SmallTextField
            variant='outlined'
            disabled
            bold
            value={random}
            inputProps={{
              maxLength: 2 // Limit input to two characters
            }}
          />
        </Grid>

        <Grid item>
          {loading ? (
            <CircularProgress /> // Show a loading spinner if data is being fetched
          ) : (
            <Box
              style={{
                padding: '10px',
                borderRadius: '5px',
                border: `2px solid ${getStatusColor()}`,
                display: 'inline-block',
                backgroundColor: getStatusColor(),
                color: 'white'
              }}
            >
              <Typography variant='body1'>Status: {data}</Typography>
            </Box>
          )}
        </Grid>
        <Grid xs={12} item>
          <CustomTimer dictionary={dictionary} />
        </Grid>

        <Grid item xs={12} className='flex justify-between'>
          <Button
            variant='outlined'
            color='secondary'
            onClick={handlePrev}
            disabled
            startIcon={<DirectionalIcon ltrIconClass='ri-arrow-left-line' rtlIconClass='ri-arrow-right-line' />}
          >
            {dictionary['global'].previous}
          </Button>
          <Button
            variant='contained'
            onClick={nextStep}
            disabled={!nextEnabled}
            endIcon={<DirectionalIcon ltrIconClass='ri-arrow-right-line' rtlIconClass='ri-arrow-left-line' />}
          >
            {dictionary['global'].next}
          </Button>
        </Grid>
      </Grid>
    </>
  )
}

export default StepIdConfirmation
