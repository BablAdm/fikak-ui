'use client'
// React Imports
import { useState } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'

// Component Imports
import { getBankAuthorization, getIntentStatus } from '@/services/eligibility-check/useBankAuthorization'

// MUI Imports
// Component Imports

const AddBankDetails = ({ dictionary, setRefresh }) => {
  // Vars

  // States

  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)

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
        setRefresh(true)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  return (
    <Card>
      <CardHeader title={dictionary.bank.authorize} className='pbe-4' />
      <Divider />

      <div className='flex p-5 justify-end gap-4'>
        <Button
          disabled={loading}
          onClick={handleBankAuthorization}
          variant='contained'
          className='primary'
          startIcon={<i className='ri-check-line' />}
        >
          {dictionary.bankList.add_new_bank}
        </Button>
        <div hidden={loading == false}>
          <CircularProgress />
        </div>
      </div>
    </Card>
  )
}

export default AddBankDetails
