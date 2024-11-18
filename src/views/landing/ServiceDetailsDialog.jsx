'use client'

// MUI Imports
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'

// Third-party Imports

// Component Imports

// Config Imports

const ServiceDetails = ({ open, setOpen, data }) => {
  return (
    <Dialog fullWidth open={open} onClose={() => setOpen(false)} maxWidth='md' scroll='body'>
      <DialogTitle variant='h4' className='flex gap-2 flex-col text-center sm:pbs-16 sm:pbe-12 sm:pli-16'>
        {data?.title}
      </DialogTitle>
      <DialogContent className='flex flex-col gap-6 pbs-0 sm:pli-16 sm:pbe-16'>
        <IconButton onClick={() => setOpen(false)} className='absolute block-start-4 inline-end-4'>
          <i className='ri-close-line text-textSecondary' />
        </IconButton>

        <Divider className='mbs-6' />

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
      </DialogContent>
    </Dialog>
  )
}

export default ServiceDetails
