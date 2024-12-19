'use client'

// React Imports
import { useEffect } from 'react'

// MUI IMports

import { useParams } from 'next/navigation'

import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
// MUI Imports
import Alert from '@mui/material/Alert'
//import { getUserLastActiveDeed } from '@/services/eligibility-check/useDeedDetailsData' // getDeedDetailsData,

const DeedPrice = ({ deedDetails, dictionary }) => {
  // Hooks
  const { lang: locale } = useParams()

  useEffect(() => {
    /*
    const fetchCurrentDeedData = async () => {
      try {
        //const result = await getDeedDetailsData(deedNumber)
        const result = await getUserLastActiveDeed()

        setDeedDetails(result.message)
        setDeedId(deedNumber)
      } catch (error) {
        console.log(error)
      } finally {
        // setLoading(false) // Stop loading after data is fetched or an error occurs
      }
    }

    fetchCurrentDeedData()
    */
  }, [deedDetails])

  return (
    <Grid container>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <Typography> {dictionary.deed.mortgage_status} </Typography>
        </div>
      </Grid>
      <Grid xs={12} md={12}>
        <Grid container spacing={6}>
          <Grid item xs={4}>
            <TextField
              fullWidth
              label={dictionary.deed.deed_price}
              placeholder={dictionary.deed.deed_price}
              aria-readonly='true'
              value={deedDetails?.deed_price}
            />
          </Grid>
          <Grid item xs={4}>
            <TextField
              fullWidth
              label={dictionary.deed.down_price}
              placeholder={dictionary.deed.down_price}
              aria-readonly='true'
              value={deedDetails?.down_price}
            />
          </Grid>
          <Grid item xs={4}>
            <TextField
              fullWidth
              label={dictionary.deed.interest_amount}
              placeholder={dictionary.deed.interest_amount}
              aria-readonly='true'
              value={deedDetails?.interest_amount}
            />
          </Grid>
          <Grid item xs={12}>
            <Alert variant='filled' severity='info'>
              {dictionary.deed.todo_evals}
            </Alert>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  )
}

export default DeedPrice
