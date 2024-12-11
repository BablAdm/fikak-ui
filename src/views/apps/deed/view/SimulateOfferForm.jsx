'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
// Next Imports
import DirectionalIcon from '@components/DirectionalIcon'

import { updateBankSimulationData } from '@/services/simulate/useSimulatedData'

import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
// React Imports

// MUI Imports

// Component Imports
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

const SimulateOfferForm = ({ deedDetails, offer, dictionary }) => {
  // States
  const [bankSimulation, setBankSimulation] = useState(offer)
  const [testMode, setTestMode] = useState(true)
  const updateBankSimulation = async () => {
    await updateBankSimulationData(deedDetails.name, bankSimulation)
  }

  useEffect(() => {}, [offer])

  return (
    <Grid container className='mbe-5'>
      <div className='border rounded'>
        <CardContent className='flex flex-col gap-4'>
          <Grid item xs={12}>
            <div>
              <Typography>Simulate bank offer</Typography>
            </div>
          </Grid>

          <Grid xs={12} md={12}>
            <Grid container spacing={6}>
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label='Negociation Due Amount'
                  placeholder='Negociation Due Amount'
                  aria-readonly='true'
                  onChange={e => setBankSimulation({ ...bankSimulation, negociated_due_amount: e.target.value })}
                  value={bankSimulation?.negociated_due_amount}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label='Mortgage Number Month'
                  placeholder='Mortgage Number Month'
                  aria-readonly='true'
                  onChange={e => setBankSimulation({ ...bankSimulation, mortgage_number_months: e.target.value })}
                  value={bankSimulation?.mortgage_number_months}
                />
              </Grid>
              <Grid item xs={4}>
                <AppReactDatepicker
                  showYearDropdown
                  showMonthDropdown
                  selected={bankSimulation?.end_date_of_new_mortgage || null} // Ensure a valid date or null
                  placeholderText='MM/DD/YYYY'
                  onChange={date => setBankSimulation({ ...bankSimulation, end_date_of_new_mortgage: date })}
                  customInput={<TextField fullWidth label='New Mortgage End Date' placeholder='MM-DD-YYYY' />}
                />
              </Grid>
              <Grid item xs={4}>
                <AppReactDatepicker
                  showYearDropdown
                  showMonthDropdown
                  selected={bankSimulation?.mortgage_start_payment_date || null} // Ensure a valid date or null
                  placeholderText='MM/DD/YYYY'
                  onChange={date => setBankSimulation({ ...bankSimulation, mortgage_start_payment_date: date })}
                  customInput={<TextField fullWidth label='Mortgage Start Payment Date' placeholder='MM-DD-YYYY' />}
                />
              </Grid>
              <Grid item xs={4}>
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
              <Grid item xs={4}></Grid>
              <Grid item xs={12} hidden={!testMode}>
                <Alert variant='filled' severity='info'>
                  يظهر هذا الزر فقط في وضع الاختبار، يمكنك تعديل القيمة الاختبارية وإجراء الفحص.
                </Alert>
              </Grid>
              <Grid item xs={6}></Grid>
              <Grid item xs={6} hidden={!testMode}>
                <div className='flex items-center justify-between'>
                  <Button
                    variant='outlined'
                    color='secondary'
                    onClick={updateBankSimulation}
                    startIcon={<DirectionalIcon ltrIconClass='ri-settings-3-line' rtlIconClass='ri-settings-3-line' />}
                  >
                    Send bank offer simulation with Current form data
                  </Button>
                </div>
              </Grid>
            </Grid>
          </Grid>
        </CardContent>
      </div>
    </Grid>
  )
}

export default SimulateOfferForm
