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
import Slider from '@mui/material/Slider'

import { updateBankSimulationData } from '@/services/simulate/useSimulatedData'
import { FormControlLabel, Radio, RadioGroup } from '@mui/material'

// React Imports

// MUI Imports

// Component Imports
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

const SimulateOfferForm = ({ deedDetails, offer, dictionary, service }) => {
  // States
  const [bankSimulation, setBankSimulation] = useState(offer)
  const [testMode, setTestMode] = useState(true)
  const [requestedService, setRequestedService] = useState(service)
  const marks = [
    {
      value: 20,
      label: '20%'
    },
    {
      value: 40,
      label: '40%'
    },
    {
      value: 60,
      label: '60%'
    },
    {
      value: 80,
      label: '80%'
    },
    {
      value: 100,
      label: '100%'
    }
  ]

  const valuetext = value => {
    return `${value}°C`
  }
  const updateBankSimulation = async () => {
    debugger
    await updateBankSimulationData(deedDetails.name, bankSimulation, requestedService)
  }

  useEffect(() => {}, [offer, service, requestedService])

  return (
    <Grid container className='mbe-5'>
      <div className='border rounded'>
        <CardContent className='flex flex-col gap-4'>
          <Grid item xs={12}>
            <div>
              <Typography>{dictionary.simulate.bank_offer}</Typography>
            </div>
          </Grid>

          <Grid xs={12} md={12}>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                <RadioGroup
                  onChange={e => setRequestedService(e.target.value)}
                  row
                  aria-label={dictionary.simulate.loan_offer}
                  name='service'
                  defaultValue='split'
                >
                  <FormControlLabel
                    value='split'
                    control={<Radio size='small' />}
                    label={dictionary.simulate.split_offer}
                  />
                  <FormControlLabel value='loan' control={<Radio />} label={dictionary.simulate.loan_offer} />
                </RadioGroup>
              </Grid>
              {requestedService == 'loan' && (
                <Grid item xs={12}>
                  <Typography>{dictionary.simulate.bank_equity_percent}</Typography>
                  <Slider
                    step={10}
                    onChange={e => setBankSimulation({ ...bankSimulation, bank_equity_percent: e.target.value })}
                    marks={marks}
                    defaultValue={80}
                    valueLabelDisplay='Bank Percentage on mortgage'
                    getAriaValueText={valuetext}
                    aria-labelledby='custom-marks-slider'
                  />
                </Grid>
              )}
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label={dictionary.simulate.negociated_due_amount}
                  placeholder={dictionary.simulate.negociated_due_amount}
                  aria-readonly='true'
                  onChange={e => setBankSimulation({ ...bankSimulation, negociated_due_amount: e.target.value })}
                  value={bankSimulation?.negociated_due_amount}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label={dictionary.simulate.mortgage_number_months}
                  placeholder={dictionary.simulate.mortgage_number_months}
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
                  customInput={
                    <TextField
                      fullWidth
                      label={dictionary.simulate.end_date_of_new_mortgage}
                      placeholder='MM-DD-YYYY'
                    />
                  }
                />
              </Grid>
              <Grid item xs={4}>
                <AppReactDatepicker
                  showYearDropdown
                  showMonthDropdown
                  selected={bankSimulation?.mortgage_start_payment_date || null} // Ensure a valid date or null
                  placeholderText='MM/DD/YYYY'
                  onChange={date => setBankSimulation({ ...bankSimulation, mortgage_start_payment_date: date })}
                  customInput={
                    <TextField
                      fullWidth
                      label={dictionary.simulate.mortgage_start_payment_date}
                      placeholder='MM-DD-YYYY'
                    />
                  }
                />
              </Grid>

              {requestedService == 'split' && (
                <Grid item xs={8}>
                  <RadioGroup
                    row
                    aria-label={dictionary.simulate.new_loan}
                    name='update'
                    defaultValue='0'
                    onChange={e => setBankSimulation({ ...bankSimulation, new_loan: e.target.value })}
                  >
                    <FormControlLabel
                      value='0'
                      control={<Radio size='small' />}
                      label={dictionary.simulate.update_mortgage}
                    />
                    <FormControlLabel value='1' control={<Radio />} label={dictionary.simulate.create_mortgage} />
                  </RadioGroup>
                </Grid>
              )}
              <Grid item xs={12} hidden={!testMode}>
                <Alert variant='filled' severity='info'>
                  {dictionary.simulate.info_test}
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
                    {dictionary.simulate.send_bank_offer}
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
