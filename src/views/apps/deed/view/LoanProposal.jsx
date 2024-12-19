'use client'

// React Imports

// MUI Imports
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
// Next Imports

import formatNumbers from '@/utils/formatNumbers'
// React Imports

// MUI Imports
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import LinearProgress from '@mui/material/LinearProgress'

const LoanProposal = ({ locale, deedData, loanPrice, selectedPercent, dictionary }) => {
  return (
    <Card className='border-2 border-primary rounded'>
      <CardContent className='flex flex-col gap-6'>
        <div className='flex justify-between'>
          <Typography color='text.primary'>
            {' '}
            {dictionary.simulate.last_evaluated_price}{' '}
            <Chip
              label={formatNumbers(locale, deedData?.last_evaluator_price)}
              variant='tonal'
              color='primary'
              className='capitalize'
            />{' '}
          </Typography>

          <div className='flex items-baseline'>
            <Typography component='span'>
              <i class='MuiTab-iconWrapper ri-user-2-fill'></i> {dictionary.simulate.customer_equity}{' '}
              <Chip
                label={deedData?.split_service_customer_equity * 100 + ' %'}
                variant='tonal'
                color='primary'
                className='capitalize'
              />
            </Typography>
          </div>
          <div className='flex items-baseline'>
            <Typography component='span'>
              {dictionary.simulate.associated_loan} {'  '}
              <Chip
                label={formatNumbers(locale, deedData?.split_service_max_loan)}
                variant='tonal'
                color='primary'
                className='capitalize'
              />
            </Typography>
          </div>
        </div>
        <div className='flex flex-col gap-2'>
          <div className='flex items-center gap-2'>
            <Typography component='span'>{dictionary.simulate.loan_according_to_percent} : </Typography>
            <Typography component='span' variant='h4' color='primary'>
              {formatNumbers(locale, loanPrice)}
            </Typography>
          </div>
        </div>
        <div className='flex flex-col gap-1'>
          <div className='flex items-center justify-between'>
            <Typography color='text.primary' className='font-medium'>
              <i class='MuiTab-iconWrapper ri-bank-line'></i> {dictionary.simulate.bank_equity_percent}
            </Typography>
          </div>
          <LinearProgress variant='determinate' value={selectedPercent} />
          <Typography variant='body2'>
            {dictionary.simulate.selected_bank_equity_percent} : {selectedPercent} %
          </Typography>
        </div>
      </CardContent>
    </Card>
  )
}

export default LoanProposal
