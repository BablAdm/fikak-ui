'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI IMports

import { useParams } from 'next/navigation'

import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

// Next Imports
// MUI Imports
// Util Imports
// Util Imports

import { updateBankSimulationData } from '@/services/simulate/useSimulatedData'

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

const MortgageRegistration = ({ deedDetails, dictionary }) => {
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
    const fetchCurrentDeedData = async () => {
      try {
        //const result = await getDeedDetailsData(deedNumber)
        const result = await getSplitOffersByDeed()

        setBankSimulation(result.message)
      } catch (error) {
        console.log(error)
      } finally {
        // setLoading(false) // Stop loading after data is fetched or an error occurs
      }
    }

    fetchCurrentDeedData()
  }, [deedDetails])

  return (
    <Grid item xs={12} hidden={deedDetails?.deed_number == null}>
      <Grid container>
        <Grid item xs={12}>
          <div className='mbe-5'>
            <Typography>Congratulation Your new mortgage is registred succefully</Typography>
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
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  )
}

export default MortgageRegistration
