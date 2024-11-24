'use client'
// React Imports
import { useEffect, useState } from 'react'

// MUI IMports
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

// Next Imports
import Link from 'next/link'
import { useParams } from 'next/navigation'

// MUI Imports

// Util Imports
import { getLocalizedUrl } from '@/utils/i18n'

// Component Imports

// MUI Imports

// Component Imports

// Component Imports
import DirectionalIcon from '@components/DirectionalIcon'

import { getMyBankAccount } from '@/services/eligibility-check/useBankAuthorization'

const BankDetails = ({ bankDetailsId, dictionary }) => {
  // Hooks
  const { lang: locale } = useParams()

  const [bankDetails, setBankDetails] = useState({
    bankDetails: {}
  })
  const [bankId, setBankId] = useState(bankDetailsId)

  // Fetch data from the server
  const fetchData = async () => {
    try {
      // setIsLoading(true)
      debugger
      const response = await getMyBankAccount(bankId)

      const { data, meta } = response.message

      console.log('data', response)

      setBankDetails(data)
      // setTotal(meta.total_items) // Update total results
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      //setIsLoading(false)
    }
  }

  // Fetch data when the component mounts or pagination changes
  useEffect(() => {
    fetchData()
  }, [])

  return (
    <Card>
      <CardContent className=''>
        <Grid container spacing={6}>
          <Grid item xs={12}>
            <div className='mbe-5'>
              <Typography variant='h4' className='mbe-1'>
                <i class='ri-bank-line text-[28px]'></i> {dictionary.bank.details}
              </Typography>
            </div>
          </Grid>

          <Grid item xs={12} hidden={bankDetails?.bank_provider == null}>
            <Grid container spacing={6}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={dictionary.bank.account_holder_name}
                  placeholder={dictionary.bank.account_holder_name}
                  aria-readonly='true'
                  value={bankDetails?.account_holder_name}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={dictionary.bank.account_description}
                  placeholder={dictionary.bank.account_description}
                  aria-readonly='true'
                  value={bankDetails?.account_description}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={dictionary.bank.account_id}
                  placeholder={dictionary.bank.account_id}
                  aria-readonly='true'
                  value={bankDetails?.account_id}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={dictionary.bank.account_product_type}
                  placeholder={dictionary.bank.account_product_type}
                  aria-readonly='true'
                  value={bankDetails?.account_product_type}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={dictionary.bank.bank_provider}
                  placeholder={dictionary.bank.bank_provider}
                  aria-readonly='true'
                  value={bankDetails?.bank_provider}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={dictionary.bank.last_updated_date_time}
                  placeholder={dictionary.bank.last_updated_date_time}
                  aria-readonly='true'
                  value={bankDetails?.last_updated_date_time}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={dictionary.bank.last_balances_update_datetime}
                  placeholder={dictionary.bank.last_balances_update_datetime}
                  aria-readonly='true'
                  value={bankDetails?.last_balances_update_datetime}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={dictionary.bank.last_account_update_date_time}
                  placeholder={dictionary.bank.last_account_update_date_time}
                  aria-readonly='true'
                  value={bankDetails?.last_account_update_date_time}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12}>
            <div className='flex items-center justify-between'>
              <Button
                variant='outlined'
                color='secondary'
                startIcon={<DirectionalIcon ltrIconClass='ri-list-view' rtlIconClass='ri-list-view' />}
              >
                <Link href={getLocalizedUrl('/banks/', locale)} className='flex'>
                  {dictionary.global.previous}
                </Link>
              </Button>
            </div>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default BankDetails
