'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Slider from '@mui/material/Slider'
import Switch from '@mui/material/Switch'
import FormControlLabel from '@mui/material/FormControlLabel'
import Alert from '@mui/material/Alert'

import formatNumbers from '@/utils/formatNumbers'

// Component Imports
const initialOfferData = {
  negociatedAmount: '',
  equity: 0
}

const CustomerNegociation = ({
  locale,
  dictionary,
  setMaxValue,
  handleSubmitCustomerOffer,
  open,
  setOpen,
  maxValue
}) => {
  // States
  const [offerData, setOfferData] = useState(initialOfferData)
  const [isChecked, setIsChecked] = useState(false) // Checkbox state

  useEffect(() => {
    setOfferData(initialOfferData)
  }, [open])

  const valuetext = value => {
    if (!isNaN(value)) {
      if (value != offerData.equity && value != null) {
        setOfferData({
          equity: value,
          negociatedAmount: 0
        })
      }

      return `${value}°C`
    }
  }

  const onChangeSilder = e => {
    const newMaxLoan = (e.target.value / 100) * maxValue.currentMakrketPrice

    setOfferData({ equity: e.target.value, negociatedAmount: 0 })
    setMaxValue({ ...maxValue, maxLoan: newMaxLoan })
  }

  return (
    <Dialog
      open={open}
      maxWidth='md'
      scroll='body'
      onClose={() => {
        setOpen(false)
      }}
    >
      <DialogTitle variant='h3' className='flex gap-2 flex-col text-center sm:pbs-16 sm:pbe-6 sm:pli-16'>
        {dictionary.loan_service.negociation_title}
        <Typography variant='body1' className='text-textSecondary'>
          {dictionary.loan_service.negociation_sub_title}
        </Typography>
      </DialogTitle>
      <form onSubmit={e => e.preventDefault()}>
        <DialogContent className='pbs-0 sm:pbe-6 sm:pli-16'>
          <IconButton onClick={() => setOpen(false)} className='absolute block-start-4 inline-end-4'>
            <i className='ri-close-line text-textSecondary' />
          </IconButton>
          <Grid container spacing={5}>
            <Grid item xs={12} sm={12}>
              <Typography className='font-medium' color='text.primary'>
                {dictionary.loan_service.your_equity}
              </Typography>
              <Slider
                step={1}
                defaultValue={maxValue.maxEquity}
                valueLabelDisplay='auto'
                max={maxValue.maxEquity} // Maximum value
                onChange={onChangeSilder}
                getAriaValueText={valuetext}
                aria-labelledby='small-steps-slider'
              />
            </Grid>

            <Grid item xs={12} sm={12}>
              <Alert variant='outlined' severity='success'>
                {dictionary.loan_service.offer} <strong>{formatNumbers(locale, maxValue.maxLoan)}</strong>
              </Alert>
            </Grid>

            <Grid item xs={12} sm={12}>
              <TextField
                fullWidth
                label={dictionary.loan_service.requested_loan_amount}
                name='loan_amount'
                variant='outlined'
                value={offerData?.negociatedAmount}
                type='number'
                onChange={e => {
                  // Ensure the value does not exceed the max limit
                  const newMax = maxValue.maxLoan // Replace with your desired max value
                  const newValue = Math.min(e.target.value, newMax)

                  setOfferData({ ...offerData, negociatedAmount: newValue })
                }}
              />
            </Grid>
            <Grid item xs={12} className='sm:pbs-6'>
              <FormControlLabel
                control={
                  <Switch
                    checked={isChecked}
                    onChange={e => {
                      setIsChecked(e.target.checked)
                    }}
                  />
                }
                label={dictionary.loan_service.confirm}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions className='justify-center pbs-0 sm:pbe-16 sm:pli-16'>
          <Button
            disabled={!isChecked}
            variant='contained'
            onClick={() => handleSubmitCustomerOffer(offerData)}
            type='submit'
          >
            {dictionary.global.submit}
          </Button>
          <Button
            variant='outlined'
            color='secondary'
            onClick={() => {
              setOpen(false)
            }}
            type='reset'
          >
            {dictionary.global.cancel}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default CustomerNegociation
