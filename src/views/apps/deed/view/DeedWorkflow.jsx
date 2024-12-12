// MUI Imports
import MuiTimeline from '@mui/lab/Timeline'
import TimelineConnector from '@mui/lab/TimelineConnector'
import TimelineContent from '@mui/lab/TimelineContent'
import TimelineDot from '@mui/lab/TimelineDot'
import TimelineItem from '@mui/lab/TimelineItem'
import TimelineSeparator from '@mui/lab/TimelineSeparator'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Chip from '@mui/material/Chip'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'
// Component Imports

// Styled Timeline component
const Timeline = styled(MuiTimeline)({
  paddingLeft: 0,
  paddingRight: 0,
  '& .MuiTimelineItem-root': {
    width: '100%',
    '&:before': {
      display: 'none'
    }
  }
})

// TODO : make this status in common vars
// Vars
const requestStatus = {
  PENDING: 'secondary',
  Pending: 'secondary',
  'Not Eligible': 'error',
  'Eligible For Loan': 'success',
  'Eligible For Split': 'info',
  'Not Requested Yet': 'warning',
  Paid: 'success',
  Evaluated: 'success'
}

const DeedWorkflow = ({ deedStatues, dictionary }) => {
  // Get table headers from the keys of the first object in the array
  //const headers = myBankAccounts.length > 0 ? Object.keys(myBankAccounts[0]) : []

  console.log(deedStatues)
  const headers = ['service', 'status', 'submission_date']

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Card>
          <CardHeader title='Deed Activity Timeline' />
          <CardContent>
            <Timeline>
              {deedStatues?.map(row => (
                <TimelineItem>
                  <TimelineSeparator>
                    <TimelineDot color='primary' />
                    <TimelineConnector />
                  </TimelineSeparator>
                  <TimelineContent>
                    <div className='flex flex-wrap items-center justify-between gap-x-2 mbe-2.5'>
                      <Typography className='font-medium' color='text.primary'>
                        {' '}
                        Service :
                        <Chip
                          variant='tonal'
                          label={
                            row.service && row['service'] != ''
                              ? row['service']
                              : dictionary.deedList['no_requested_yet']
                          }
                          size='small'
                          className='capitalize mlb-1'
                        />
                      </Typography>
                      <Typography variant='caption'>{row['submission_date']}</Typography>
                    </div>

                    <Chip
                      variant='tonal'
                      label={dictionary.deedList[row['status']]}
                      size='small'
                      color={requestStatus[row['status']]}
                      className='capitalize'
                    />

                    {/* <div className='flex items-center gap-2.5 is-fit bg-actionHover rounded-lg plb-[5px] pli-2.5'>
                <img height={20} alt='invoice.pdf' src='/images/icons/pdf-document.png' />
                <Typography className='font-medium'>invoices.pdf</Typography>
              </div> */}
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default DeedWorkflow
