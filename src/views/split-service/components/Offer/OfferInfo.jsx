import { Grid, TextField, Typography, Chip, InputLabel, Radio, RadioGroup, FormControlLabel } from '@mui/material'

import formatNumbers from '@/utils/formatNumbers'

const offerStatus = {
  Pending: 'warning',
  'Customer Review': 'warning',
  Negociation: 'info',
  Accepted: 'success',
  Rejected: 'error'
}

const OfferInfo = ({ locale, OfferData, dictionary }) => {
  return (
    <Grid container spacing={4}>
      <Grid item xs={12}>
        <Typography> {dictionary.split_service.offer.offer_dialog.deed_info}</Typography>
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label={dictionary.deed.deed_number}
          value={formatNumbers(locale, OfferData.deed_number, 'int')}
          aria-readonly
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label={dictionary.deed.deed_serial}
          value={formatNumbers(locale, OfferData.deed_serial, 'int')}
          aria-readonly
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label={dictionary.deed.deed_area}
          value={formatNumbers(locale, OfferData.deed_area, 'decimal')}
          aria-readonly
        />
      </Grid>

      <Grid item xs={12}>
        <Typography> {dictionary.split_service.offer.offer_dialog.title}</Typography>
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label={dictionary.offers_list.negociated_due_amount}
          value={formatNumbers(locale, OfferData.negociated_due_amount)}
          aria-readonly
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label={dictionary.offers_list.mortgage_start_payment_date}
          value={OfferData.mortgage_start_payment_date}
          aria-readonly
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label={dictionary.offers_list.mortgage_installement}
          value={formatNumbers(locale, OfferData.mortgage_installement)}
          aria-readonly
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField fullWidth label={dictionary.offers_list.offer_date} value={OfferData.offer_date} aria-readonly />
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label={dictionary.offers_list.mortgage_number_months}
          value={formatNumbers(locale, OfferData.mortgage_number_months, 'decimal')}
          aria-readonly
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label={dictionary.offers_list.new_mortgage_end_date}
          value={OfferData.new_mortgage_end_date}
          aria-readonly
        />
      </Grid>
      <Grid item xs={12} md={2}>
        <InputLabel>{dictionary.offers_list.status}</InputLabel>
        <Chip
          variant='tonal'
          label={OfferData.bank_offer_status}
          color={offerStatus[OfferData.bank_offer_status]}
          size='small'
          className='capitalize'
        />
      </Grid>

      <Grid item xs={12} md={2}>
        <InputLabel>{dictionary.offers_list.type}</InputLabel>
        <RadioGroup row aria-label='sizes' name='sizes' defaultValue={OfferData.type}>
          <FormControlLabel
            value='Update'
            disabled
            control={<Radio size='small' />}
            label={dictionary.split_service.offer.offer_dialog.update}
          />
          <FormControlLabel
            value='Realease And Create New'
            disabled
            control={<Radio />}
            label={dictionary.split_service.offer.offer_dialog.realease}
          />
        </RadioGroup>

        {/* <TextField fullWidth label={dictionary.offers_list.type} value={OfferData.type} aria-readonly /> */}
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label={dictionary.offers_list.mortgage_duration}
          value={formatNumbers(locale, OfferData.mortgage_duration, 'decimal')}
          aria-readonly
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <TextField fullWidth label={dictionary.offers_list.smr_bank_id} value={OfferData.smr_bank_id} aria-readonly />
      </Grid>
    </Grid>
  )
}

export default OfferInfo
