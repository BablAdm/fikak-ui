// React Imports
import { useState } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Switch from '@mui/material/Switch'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'
// Component Imports

// Component Imports
import DirectionalIcon from '@components/DirectionalIcon'

// Vars
const connectedAccountsArr = [
  {
    checked: false,
    title: 'Acount Intent',
    logo: '/images/logos/mastercard.png',
    class: 'ri-shield-keyhole-fill text-[30px]',
    subtitle: 'Specify the Purpose of Your Account Access'
  },
  {
    checked: false,
    title: 'Acount details',
    logo: '/images/logos/mastercard.png',
    class: 'ri-id-card-fill text-[30px]',
    subtitle: 'View and Manage Key Account Information'
  },
  {
    checked: false,
    title: 'Account list',
    logo: '/images/logos/mastercard.png',
    class: 'ri-list-view text-[30px]',
    subtitle: 'Browse All Linked Accounts at a Glance'
  },
  {
    checked: false,
    title: 'Account Transactions',
    subtitle: 'Review Your Recent Account Activity',
    class: 'ri-history-fill text-[30px]',
    logo: '/images/logos/mastercard.png'
  }
]
const Root = styled('div', {
  name: 'MuiCustomInputVertical',
  slot: 'root'
})(({ theme }) => ({
  display: 'flex',
  blockSize: '100%',
  cursor: 'pointer',
  position: 'relative',
  alignItems: 'center',
  gap: theme.spacing(3),
  flexDirection: 'column',
  padding: theme.spacing(4),
  borderRadius: 'var(--mui-shape-borderRadius)',
  border: '1px solid var(--mui-palette-customColors-inputBorder)',
  color: 'var(--mui-palette-text-primary)',
  transition: theme.transitions.create(['border-color'], { duration: theme.transitions.duration.shorter }),
  '&:hover': {
    borderColor: 'var(--mui-palette-action-active)'
  },
  '&.active': {
    borderColor: 'var(--mui-palette-primary-main)',
    '& > svg, & > i': {
      color: 'var(--mui-palette-primary-main) !important'
    }
  },
  '&.radio-only .MuiRadio-root': {
    marginBlockStart: theme.spacing(-2)
  },
  '&.checkbox-only .MuiCheckbox-root': {
    marginBlockStart: theme.spacing(-2)
  }
}))

const Title = styled(Typography, {
  name: 'MuiCustomInputVertical',
  slot: 'title'
})(({ theme }) => ({
  fontWeight: theme.typography.fontWeightMedium,
  color: 'var(--mui-palette-text-primary) !important'
}))

const Content = styled(Typography, {
  name: 'MuiCustomInputVertical',
  slot: 'content'
})(({ theme }) => ({
  ...theme.typography.body2,
  textAlign: 'center'
}))
const StepBankDetails = ({ activeStep, handleNext, handlePrev, handleDeedCheck, steps }) => {
  // States
  const [date, setDate] = useState(null)

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <Typography variant='h4' className='mbe-1'>
            <i class='ri-bank-line text-[28px]'></i> Bank Details
          </Typography>
        </div>
      </Grid>

      <Grid item xs={12} md={6}>
        <Grid>
          <Root className='checkbox-only'>
            <Title>
              {' '}
              <i class='ri-shield-keyhole-fill text-[16px]'></i> Authorize Access to Your Bank Account
            </Title>
            <br></br>
            <Content>To proceed with this process please provide full access to your bank account.</Content>{' '}
            <Content>This access is necessary to complete the required steps securely and efficiently</Content>
            <br></br>
            <Button variant='contained' className='primary' endIcon={<i className='ri-check-line' />}>
              Continue with Account Access
            </Button>
          </Root>
        </Grid>
      </Grid>
      <Grid item xs={12} md={6}>
        <Title>Full account access is necessary to complete this step securely</Title>
        <br></br>
        {connectedAccountsArr.map((item, index) => (
          <div key={index} className='flex items-center justify-between gap-4 mlb-4'>
            <div className='flex flex-grow items-center gap-5'>
              {/* <img height={36} width={60} src={item.logo} alt={item.title} /> */}
              <i class={item.class}></i>
              <div className='flex-grow'>
                <Typography className='font-medium' color='text.primary'>
                  {item.title}
                </Typography>
                <Typography variant='body2'>{item.subtitle}</Typography>
              </div>
            </div>
            <Switch defaultChecked={item.checked} />
          </div>
        ))}
      </Grid>
      <Grid item xs={10}>
        <div className='flex items-center justify-between'>
          <Button
            variant='outlined'
            color='secondary'
            disabled={activeStep === 0}
            onClick={handlePrev}
            startIcon={<DirectionalIcon ltrIconClass='ri-arrow-left-line' rtlIconClass='ri-arrow-right-line' />}
          >
            Previous
          </Button>
          <Button
            variant='contained'
            color={activeStep === steps.length - 1 ? 'success' : 'primary'}
            onClick={handleNext}
            endIcon={
              activeStep === steps.length - 1 ? (
                <i className='ri-check-line' />
              ) : (
                <DirectionalIcon ltrIconClass='ri-arrow-right-line' rtlIconClass='ri-arrow-left-line' />
              )
            }
          >
            {activeStep === steps.length - 1 ? 'Submit' : 'Next'}
          </Button>
        </div>
      </Grid>
    </Grid>
  )
}

export default StepBankDetails
