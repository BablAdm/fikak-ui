'use client'

import { useEffect, useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

// Third-party Imports
import classnames from 'classnames'

// Component Imports
import CustomAvatar from '@core/components/mui/Avatar'

import Loader from '@core/components/loader'

import { getDeedsStats } from '@/services/eligibility-check/useDeedDetailsData'
import formatNumbers from '@/utils/formatNumbers'

const DeedListCards = ({ dictionary, locale }) => {
  const [loading, setLoading] = useState(true)

  const [deedStats, setDeedStats] = useState({
    all_deeds_number: 0,
    not_eligible: 0,
    eligible_for_loan: 0,
    eligible_for_split: 0,
    pending: 0
  })

  useEffect(() => {
    const fetchDeedStats = async () => {
      try {
        const response = await getDeedsStats()

        setDeedStats(response)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchDeedStats()
  }, [])

  if (loading) return <Loader visible={loading} />

  // Vars
  const data = [
    {
      title: formatNumbers(locale, deedStats.all_deeds_number, 'decimal'),
      subtitle: dictionary.deedStats.all_deeds_number,
      icon: 'ri-building-4-line',
      color: 'primary'
    },
    {
      title: formatNumbers(locale, deedStats.not_eligible, 'decimal'),
      subtitle: dictionary.deedStats.not_eligible,
      icon: 'ri-forbid-line',
      color: 'error'
    },
    {
      title: formatNumbers(locale, deedStats.eligible_for_split, 'decimal'),
      subtitle: dictionary.deedStats.eligible_for_split,
      icon: 'ri-pie-chart-2-line',
      color: 'info'
    },
    {
      title: formatNumbers(locale, deedStats.eligible_for_loan, 'decimal'),
      subtitle: dictionary.deedStats.eligible_for_loan,
      icon: 'ri-exchange-dollar-line',
      color: 'success'
    }
  ]

  return (
    <Card>
      <CardContent>
        <Grid container spacing={6}>
          {data.map((item, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={3}
              key={index}
              className='sm:[&:nth-of-type(odd)>div]:pie-6 sm:[&:nth-of-type(odd)>div]:border-ie md:[&:not(:last-child)>div]:pie-6 md:[&:not(:last-child)>div]:border-ie'
            >
              <div className='flex justify-between'>
                <div className='flex flex-col'>
                  <Typography variant='h4'>{item.title}</Typography>
                  <Typography>{item.subtitle}</Typography>
                </div>
                <CustomAvatar color={item.color} variant='rounded' size={42}>
                  <i className={classnames('text-[26px]', item.icon)} />
                </CustomAvatar>
              </div>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  )
}

export default DeedListCards
