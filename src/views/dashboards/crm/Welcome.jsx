// MUI Imports
import { cookies } from 'next/headers'

import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

// Third-party Components

const Welcome = ({ dictionary }) => {
  // Hooks

  return (
    <Card className='relative bs-full'>
      <CardContent>
        <div className='flex flex-col items-start gap-2.5'>
          <div className='flex flex-col'>
            <Typography variant='h5'>
              {dictionary['welcome']['welcomeTo']} {dictionary['template']['appName']}
              <span className='font-bold'>{cookies().get('full_name')?.value}!</span>
            </Typography>
            <Typography variant='subtitle1'>{dictionary['welcome']['startJourney']}</Typography>
          </div>
          <Button size='small' variant='contained'>
            {dictionary['welcome']['startJourney']}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default Welcome
