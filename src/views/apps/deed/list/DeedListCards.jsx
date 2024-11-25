// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

// Third-party Imports
import classnames from 'classnames'

// Component Imports
import CustomAvatar from '@core/components/mui/Avatar'

// Vars
const data = [
  {
    title: 10,
    subtitle: 'Deed',
    icon: 'ri-building-4-line',
    color: 'primary'
  },
  {
    title: 2,
    subtitle: 'Not Eligible',
    icon: 'ri-forbid-line',
    color: 'error'
  },
  {
    title: 1,
    subtitle: 'Split Mortgage',
    icon: 'ri-pie-chart-2-line',
    color: 'info'
  },
  {
    title: '7',
    subtitle: 'Asset-Backed Loan',
    icon: 'ri-exchange-dollar-line',
    color: 'success'
  }
]

const DeedListCards = () => {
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
