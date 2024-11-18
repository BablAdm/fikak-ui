// MUI Imports
import Button from '@mui/material/Button'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
// Component Imports
import OpenDialogOnElementClick from '@components/dialogs/OpenDialogOnElementClickWithParams'
import ServiceDetails from './ServiceDetailsDialog'

// Third-party Imports
import classnames from 'classnames'

const PlanDetails = ({ data, dictionary }) => {
  // Vars
  const buttonProps = {
    variant: 'contained',
    children: dictionary.menuMoreBtn
  }

  return (
    <CardContent
      className={classnames('relative border rounded flex flex-col gap-5 pbs-[3.75rem] ', {
        'border-primary': data?.popularPlan
      })}
    >
      <div className='flex justify-center'>
        <img
          src={data?.imgSrc}
          height={data?.imgHeight}
          width={data?.imgWidth}
          alt={`${data?.title.toLowerCase().replace(' ', '-')}-img`}
        />
      </div>
      <div className='text-center flex flex-col gap-2 ' style={{ minHeight: '11em' }}>
        <Typography variant='h4'>{data?.title}</Typography>
        <Typography>{data?.subtitle}</Typography>
      </div>

      {/* <Button fullWidth color={'success'} variant={'contained'}>
        {dictionary.menuMoreBtn}
      </Button> */}

      <OpenDialogOnElementClick data={data} element={Button} elementProps={buttonProps} dialog={ServiceDetails} />
    </CardContent>
  )
}

export default PlanDetails
