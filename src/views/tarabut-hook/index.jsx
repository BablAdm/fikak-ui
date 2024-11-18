'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CircularProgress from '@mui/material/CircularProgress'
// MUI Imports
import Alert from '@mui/material/Alert'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

// Component Imports
import { handleTaraboutHook } from '@/services/eligibility-check/useBankAuthorization'

const TarbutHook = ({ intentId, status }) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  const processTarabutHook = async () => {
    try {
      const response = await handleTaraboutHook(intentId, status)

      setData(response)
      setLoading(false)
    } catch (error) {
      console.log(error)
      setData([])
    } finally {
      setLoading(false) // Stop loading after data is fetched or an error occurs
    }
  }

  useEffect(() => {
    processTarabutHook()
  }, [])

  return (
    <Card className='flex flex-col lg:flex-row'>
      <CardContent className='flex-1 pbs-5'>
        <Grid container spacing={6}>
          <Grid item xs={12}>
            <div className='mbe-5'>
              <Typography variant='h4' className='mbe-1'>
                <i class='ri-bank-line text-[28px]'></i> Your Bank Details Authorization
              </Typography>
            </div>
          </Grid>
          <Grid item xs={12}>
            <Typography className='step-title'>
              {' '}
              <i class='ri-shield-keyhole-fill text-[16px]'></i> Finalisation of bank Autorization steps{' '}
            </Typography>
            <br></br>
            <br></br>
          </Grid>
          <Grid item xs={12} hidden={loading == false}>
            <CircularProgress />
            <br></br>
          </Grid>

          <Grid item xs={12} hidden={loading == true}>
            <Alert variant='outlined'>Bank Authorization attributed succefully</Alert>

            <br></br>
            <Alert variant='outlined' severity='info'>
              Your can continue your eligibility check process
            </Alert>
            <br></br>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default TarbutHook
