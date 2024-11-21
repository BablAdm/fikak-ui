// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import HorizontalWithSubtitle from '@components/card-statistics/HorizontalWithSubtitle'

// Vars
const data = [
  {
    title: 'Deed',
    stats: '10',
    avatarIcon: 'ri-building-4-line',
    avatarColor: 'primary',
    trend: 'positive',
    trendNumber: '29%',
    subtitle: 'Total Deed'
  },
  {
    title: 'Not Eligible',
    stats: '2',
    avatarIcon: 'ri-checkbox-circle-fill',
    avatarColor: 'error',
    trend: 'positive',
    trendNumber: '18%',
    subtitle: 'Last week analytics'
  },
  {
    title: 'Split Mortgage',
    stats: '1',
    avatarIcon: 'ri-pie-chart-2-line',
    avatarColor: 'warning',
    trend: 'negative',
    trendNumber: '14%',
    subtitle: 'Last week analytics'
  },
  {
    title: 'Asset-Backed Loan',
    stats: '7',
    avatarIcon: 'ri-exchange-dollar-line',
    avatarColor: 'success',
    trend: 'positive',
    trendNumber: '42%',
    subtitle: 'Last week analytics'
  }
]

const DeedListCards = () => {
  return (
    <Grid container spacing={6}>
      {data.map((item, i) => (
        <Grid key={i} item xs={12} sm={6} md={3}>
          <HorizontalWithSubtitle {...item} />
        </Grid>
      ))}
    </Grid>
  )
}

export default DeedListCards
