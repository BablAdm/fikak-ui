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

import { FormControlLabel, Radio, RadioGroup } from '@mui/material'

import LoanProposal from './LoanProposal'

import { getDeedDetails } from '@/services/deeds/useDeedDetailsData' // getDeedDetailsData,
import { updateBankSimulationData } from '@/services/simulate/useSimulatedData'

// React Imports

// MUI Imports

// Component Imports

// Component Imports
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

const SimulateOfferForm = ({ locale, deedDetails, offer, dictionary, service }) => {
  // States
  const [bankSimulation, setBankSimulation] = useState(offer)
  const [testMode, setTestMode] = useState(true)
  const [requestedService, setRequestedService] = useState(service)
  const [selectedPercent, setSelectedPercent] = useState(0)
  const [loanPrice, setLoanPrice] = useState(100)
  const [deedData, setDeedData] = useState(null)
  const [maxUserEquity, setMaxUserEquity] = useState(0)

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

  const buttonProps = {
    variant: 'contained',
    children: 'Upgrade Plan'
  }

  const valuetext = value => {
    return `${value} %`
  }

  const updateBankSimulation = async () => {
    await updateBankSimulationData(deedDetails.name, bankSimulation, requestedService)
  }

  const handleChange = (event, value) => {
    const restrictedValue = value > maxUserEquity ? maxUserEquity : value

    setSelectedPercent(restrictedValue)
  }

  const fetchCurrentDeedData = async () => {
    try {
      debugger
      const result = await getDeedDetails(deedDetails.name)

      //const result = await getUserLastActiveDeed()
      setDeedData(result.data)
      var selected_precent = result.data.split_service_customer_equity * 100
      setMaxUserEquity(selected_precent)
      setSelectedPercent(selected_precent)

      // evaluated price
      var loan_price = result.data.last_evaluator_price * (selected_precent / 100) * 0.7 * (1 - 0.05)

      if (result.data) {
        setLoanPrice(loan_price)

        setBankSimulation({ ...bankSimulation, negociated_due_amount: loan_price })
      }
      //setDeedId(deedNumber)
    } catch (error) {
      console.log(error)
    } finally {
      // setLoading(false) // Stop loading after data is fetched or an error occurs
    }
  }

  useEffect(() => {
    if (deedData == null) fetchCurrentDeedData()
    else {
      var loan_price = deedData.last_evaluator_price * (selectedPercent / 100) * 0.7 * (1 - 0.05)
      setLoanPrice(loan_price)

      setBankSimulation({
        ...bankSimulation,
        bank_equity: selectedPercent,
        negociated_due_amount: loan_price
      })
    }
  }, [offer, service, requestedService, selectedPercent])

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
                  value={requestedService}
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
                  <Grid item xs={12}>
                    <Typography>{dictionary.simulate.bank_equity_percent}</Typography>
                    <Slider
                      onChange={handleChange}
                      marks={marks}
                      // max={maxUserEquity}  Set the maximum value
                      value={selectedPercent}
                      defaultValue={selectedPercent}
                      valueLabelDisplay='Bank Percentage on mortgage'
                      getAriaValueText={valuetext}
                      aria-labelledby='custom-marks-slider'
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <div className='mbe-5'></div>
                  </Grid>
                  <Grid item xs={12}>
                    <div className='mbe-5'>
                      <LoanProposal
                        deedData={deedData}
                        locale={locale}
                        selectedPercent={selectedPercent}
                        loanPrice={loanPrice}
                        dictionary={dictionary}
                      ></LoanProposal>
                    </div>
                  </Grid>
                </Grid>
              )}
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label={dictionary.simulate.negociated_due_amount}
                  aria-readonly='true'
                  onChange={e => setBankSimulation({ ...bankSimulation, negociated_due_amount: e.target.value })}
                  value={bankSimulation?.negociated_due_amount}
                />
              </Grid>
              {requestedService == 'loan' && (
                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    label={dictionary.simulate.bank_equity_percent}
                    aria-readonly='true'
                    onChange={e => setBankSimulation({ ...bankSimulation, bank_equity: e.target.value })}
                    value={bankSimulation?.bank_equity}
                  />
                </Grid>
              )}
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
