'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI IMports
import Link from 'next/link'

import { useParams } from 'next/navigation'

import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

// Next Imports
// MUI Imports
import TabContext from '@mui/lab/TabContext'
import TabPanel from '@mui/lab/TabPanel'
import Tab from '@mui/material/Tab'
// Util Imports
// Util Imports
import DirectionalIcon from '@components/DirectionalIcon'
import CustomTabList from '@core/components/mui/TabList'

import { updateBankSimulationData } from '@/services/simulate/useSimulatedData'
import { getLocalizedUrl } from '@/utils/i18n'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
// React Imports

// MUI Imports

// Component Imports
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

// Component Imports

// MUI Imports

// Component Imports

// Component Imports

//import { getUserLastActiveDeed } from '@/services/eligibility-check/useDeedDetailsData' // getDeedDetailsData,

const DeedTestSimulation = ({ deedDetails, dictionary }) => {
  // Hooks
  const { lang: locale } = useParams()

  // States
  const [value, setValue] = useState('1')

  // States
  const [bankSimulation, setBankSimulation] = useState({})

  const [error, setErrorState] = useState(null)

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  const updateBankSimulation = async () => {
    await updateBankSimulationData(deedDetails.name, bankSimulation)
  }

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
    <Grid item xs={12} hidden={deedDetails?.deed_number == null}>
      <TabContext value={value}>
        <CustomTabList pill='true' onChange={handleChange} aria-label='customized tabs example'>
          <Tab value='1' label='Bank Loan' icon={<i className='ri-bank-line' />} iconPosition='start' />
          <Tab value='2' label='Deed Price' icon={<i className='ri-money-dollar-box-line' />} iconPosition='start' />
          <Tab value='3' label='MOJ Split' icon={<i className='ri-auction-fill' />} iconPosition='start' />
        </CustomTabList>
        <TabPanel value='1'>
          <Grid container>
            <Grid item xs={12}>
              <div className='mbe-5'>
                <Typography>Bank Simulation Data</Typography>
              </div>
            </Grid>
            <Grid xs={12} md={12}>
              <Grid container spacing={6}>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label='Negociation Due Amount'
                    placeholder='Negociation Due Amount'
                    aria-readonly='true'
                    onChange={e =>
                      setBankSimulation({ ...bankSimulation, negociated_due_amount_for_update: e.target.value })
                    }
                    value={bankSimulation?.deed_price}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label='Mortgage Number Month'
                    placeholder='Mortgage Number Month'
                    aria-readonly='true'
                    onChange={e => setBankSimulation({ ...bankSimulation, mortgage_number_months: e.target.value })}
                    value={bankSimulation?.down_price}
                  />
                </Grid>
                <Grid item xs={6}>
                  {/* <AppReactDatepicker
                    selected={bankSimulation.end_date_of_new_mortgage}
                    id='basic-input'
                    onChange={e => setBankSimulation({ ...bankSimulation, end_date_of_new_mortgage: e.target.value })}
                    placeholderText='New Mortgage End Date'
                  /> */}
                  <AppReactDatepicker
                    showYearDropdown
                    showMonthDropdown
                    selected={bankSimulation?.end_date_of_new_mortgage || null} // Ensure a valid date or null
                    placeholderText='MM/DD/YYYY'
                    onChange={date => setBankSimulation({ ...bankSimulation, end_date_of_new_mortgage: date })}
                    customInput={<TextField fullWidth label='New Mortgage End Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>
                <Grid item xs={6}>
                  <AppReactDatepicker
                    showYearDropdown
                    showMonthDropdown
                    selected={bankSimulation?.mortgage_start_payment_date || null} // Ensure a valid date or null
                    placeholderText='MM/DD/YYYY'
                    onChange={date => setBankSimulation({ ...bankSimulation, mortgage_start_payment_date: date })}
                    customInput={<TextField fullWidth label='Mortgage Start Payment Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>
                <Grid item xs={6}>
                  <FormControlLabel
                    label='Create new loan'
                    control={
                      <Checkbox
                        onChange={e => setBankSimulation({ ...bankSimulation, new_loan: e.target.value })}
                        defaultChecked={bankSimulation?.is_real_estate_mortgaged}
                        name='color-primary'
                      />
                    }
                  />
                </Grid>
                <Grid item xs={6}></Grid>
                <Grid item xs={6}>
                  <div className='flex items-center justify-between'>
                    <Button
                      variant='outlined'
                      color='secondary'
                      onClick={updateBankSimulation}
                      startIcon={
                        <DirectionalIcon ltrIconClass='ri-settings-3-line' rtlIconClass='ri-settings-3-line' />
                      }
                    >
                      Simulate Bank Response with Current data
                    </Button>
                  </div>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </TabPanel>
        <TabPanel value='2'>
          <Grid container>
            <Grid item xs={12}>
              <div className='mbe-5'>
                <Typography>Price Simulation Data</Typography>
              </div>
            </Grid>
            <Grid xs={12} md={12}>
              <Grid container spacing={6}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label='Deed price'
                    placeholder='Deed price'
                    aria-readonly='true'
                    value={deedDetails?.deed_price}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label='Down price'
                    placeholder='Down price'
                    aria-readonly='true'
                    value={deedDetails?.down_price}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label='Mortgage Start Payment Date'
                    placeholder='Down price'
                    aria-readonly='true'
                    value={deedDetails?.interest_amount}
                  />
                </Grid>

                <Grid item xs={12}>
                  <div className='flex items-center justify-between'>
                    <Button
                      variant='outlined'
                      color='secondary'
                      startIcon={<DirectionalIcon ltrIconClass='ri-list-view' rtlIconClass='ri-list-view' />}
                    >
                      <Link href={getLocalizedUrl('/deeds/', locale)} className='flex'>
                        Save Simulated Price
                      </Link>
                    </Button>
                  </div>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </TabPanel>

        <TabPanel value='3'>
          <Grid container>
            <Grid item xs={12}>
              <div className='mbe-5'>
                <Typography>MOJ Simulation Data</Typography>
              </div>
            </Grid>
            <Grid xs={12} md={12}>
              <Grid container spacing={6}>
                <Grid item xs={12}>
                  <TextField fullWidth label='Mortgage Id' placeholder='Mortgage Id' aria-readonly='true' value='' />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label='Amount ' placeholder='Amount' aria-readonly='true' value='' />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label='Bank' placeholder='Bank' aria-readonly='true' value='' />
                </Grid>

                <Grid item xs={12}>
                  <div className='flex items-center justify-between'>
                    <Button
                      variant='outlined'
                      color='secondary'
                      startIcon={<DirectionalIcon ltrIconClass='ri-list-view' rtlIconClass='ri-list-view' />}
                    >
                      <Link href={getLocalizedUrl('/deeds/', locale)} className='flex'>
                        Simulate MOJ Response with Current data
                      </Link>
                    </Button>
                  </div>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </TabPanel>
      </TabContext>
    </Grid>
  )
}

export default DeedTestSimulation
