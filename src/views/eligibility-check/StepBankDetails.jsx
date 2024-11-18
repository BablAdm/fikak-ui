// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Grid from '@mui/material/Grid'
import Switch from '@mui/material/Switch'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'

import Alert from '@mui/material/Alert'

import DirectionalIcon from '@components/DirectionalIcon'

import AccountsLists from './AccountsLists'

// MUI Imports
// Component Imports
import {
  getBankAuthorization,
  getIntentStatus,
  getMyBankAccounts
} from '@/services/eligibility-check/useBankAuthorization'

// Component Imports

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

const StepBankDetails = ({ activeStep, handleNext, handlePrev, handleDeedCheck, steps, dictionary }) => {
  // Vars
  const connectedAccountsArr = [
    {
      checked: false,
      title: dictionary.bank.acc_intent,
      logo: '/images/logos/mastercard.png',
      class: 'ri-shield-keyhole-fill text-[30px]',
      subtitle: dictionary.bank.acc_intent_info
    },
    {
      checked: false,
      title: dictionary.bank.acc_details,
      logo: '/images/logos/mastercard.png',
      class: 'ri-id-card-fill text-[30px]',
      subtitle: dictionary.bank.acc_details_info
    },
    {
      checked: false,
      title: dictionary.bank.acc_list,
      logo: '/images/logos/mastercard.png',
      class: 'ri-list-view text-[30px]',
      subtitle: dictionary.bank.acc_list_info
    },
    {
      checked: false,
      title: dictionary.bank.acc_trans,
      subtitle: dictionary.bank.acc_trans_info,
      class: 'ri-history-fill text-[30px]',
      logo: '/images/logos/mastercard.png'
    }
  ]

  // const socket = io('http://fikak.localhost:9000', {
  //   path: '/socket.io'
  // })

  // socket.on('connect', () => {
  //   console.log('Connected to Frappe WebSocket')
  // })

  // // Listen for events broadcast from Frappe
  // socket.on('doc_bank_update', data => {
  //   debugger
  //   const event = JSON.parse(data)
  //   console.log('Document update received:', event)
  // })

  // socket.on('disconnect', () => {
  //   console.log('Disconnected from Frappe WebSocket')
  // })

  // States
  const [nextEnabled, setNextEnabled] = useState(false)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [url, setURL] = useState(null)
  const [myBankAccounts, setMyBankAccounts] = useState([])

  const handleBankAuthorization = e => {
    // Fetch questions data on component mount
    const fetchData = async () => {
      setLoading(true)
      const result = await getBankAuthorization()

      //save the data url and intent ID
      var connectUrl = result.message.data.connectUrl
      var intId = result.message.data.intentId

      window.open(connectUrl, '_blank', 'noopener,noreferrer')

      // setIframeSrc(url)
      window.intentCheckerIntervalID = setInterval(() => {
        checkCurrentIntentStatus(intId)
      }, 8000)
    }

    fetchData()
  }

  // Check the status of current intent
  const checkCurrentIntentStatus = async intentId => {
    try {
      const response = await getIntentStatus(intentId) // Replace with your endpoint
      const request_status = response.message.data.status

      setData(response.message.data.status)

      // Stop polling if the status is 'expired'
      if (request_status !== 'WAITING') {
        setLoading(false)
        clearInterval(window.intentCheckerIntervalID)
      }

      if (request_status === 'SUCCESSFUL') {
        setData(response.message.data.status)
        fetchMyBankAccounts()
        setNextEnabled(true) // Enable the Next button after a successful response
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  const fetchMyBankAccounts = async () => {
    try {
      const response = await getMyBankAccounts()

      setMyBankAccounts(response.message.data)
    } catch (error) {
      console.log(error)
      setMyBankAccounts([])
    } finally {
      // setLoading(false) // Stop loading after data is fetched or an error occurs
    }
  }

  useEffect(() => {
    fetchMyBankAccounts()
  }, [])

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <Typography variant='h4' className='mbe-1'>
            <i class='ri-bank-line text-[28px]'></i> {dictionary.bank.details}
          </Typography>
        </div>
      </Grid>

      <Grid item xs={12} md={7}>
        <Grid hidden={myBankAccounts.length > 0}>
          <Root className='checkbox-only'>
            <Title>
              {' '}
              <i class='ri-shield-keyhole-fill text-[16px]'></i> {dictionary.bank.authorize}
            </Title>
            <br></br>
            {/* {myBankAccounts.length} */}
            <Content> {dictionary.bank.info}</Content> <br></br>
            <Alert variant='outlined' severity='warning'>
              {dictionary.bank.info2}
            </Alert>
            <br></br>
            <Button
              disabled={loading}
              onClick={handleBankAuthorization}
              variant='contained'
              className='primary'
              startIcon={<i className='ri-check-line' />}
            >
              {dictionary.bank.authorize_btn}
            </Button>
            <Grid item xs={12} hidden={loading == false}>
              <Content>
                {' '}
                {dictionary.bank.redirect_msg} {data}{' '}
              </Content>
            </Grid>
            <Grid item xs={12} hidden={loading == false}>
              <CircularProgress />
            </Grid>
          </Root>
        </Grid>
        <Grid hidden={myBankAccounts.length == 0}>
          <Root className='checkbox-only'>
            <Title>
              {' '}
              <i class='ri-shield-keyhole-fill text-[16px]'></i> {dictionary.bank.authorize_ok}
            </Title>

            <br></br>
            <AccountsLists
              dictionary={dictionary}
              hidden={myBankAccounts.length == 0}
              myBankAccounts={myBankAccounts}
            ></AccountsLists>
            <br></br>
            <br></br>
            <Alert variant='outlined'>{dictionary.bank.authorize_msg}</Alert>
          </Root>
        </Grid>
      </Grid>
      <Grid item xs={12} md={5}>
        <Title>{dictionary.bank.authorize_fullaccount}</Title>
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
            <Switch color='success' checked={myBankAccounts.length > 0} disabled />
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
            {dictionary.global.previous}
          </Button>
          <Button
            disabled={myBankAccounts.length == 0}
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
            {dictionary.global.next}
          </Button>
        </div>
      </Grid>
    </Grid>
  )
}

export default StepBankDetails
