'use client'

// React Imports
import { Fragment, useState } from 'react'

// MUI Imports
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

// Third-party Imports
import classnames from 'classnames'

const ConfirmationDialog = ({
  open,
  setOpen,
  type,
  onConfirm,
  label = null,
  successLabel = null,
  cancelledLabel = null,
  userInput
}) => {
  // States
  const [secondDialog, setSecondDialog] = useState(false)

  // Vars
  const Wrapper = type === 'suspend-account' ? 'div' : Fragment

  const handleSecondDialogClose = () => {
    setSecondDialog(false)
    setOpen(false)
  }

  const handleConfirmation = value => {
    //setUserInput(value)
    setSecondDialog(true)
    setOpen(false)
    onConfirm(value)
  }

  const messages = {
    'delete-account': 'Are you sure you want to deactivate your account?',
    unsubscribe: 'Are you sure to cancel your subscription?',
    'suspend-account': 'Are you sure?',
    'delete-order': 'Are you sure?',
    'delete-customer': 'Are you sure?'
  }

  const resultMessages = {
    'delete-account': {
      success: 'Your account has been deactivated successfully.',
      cancelled: 'Account Deactivation Cancelled!'
    },
    unsubscribe: {
      success: 'Your subscription cancelled successfully.',
      cancelled: 'Unsubscription Cancelled!'
    },
    'suspend-account': {
      success: 'User has been suspended.',
      cancelled: 'Cancelled Suspension :)'
    },
    'delete-order': {
      success: 'Your order deleted successfully.',
      cancelled: 'Order Deletion Cancelled'
    },
    'delete-customer': {
      success: 'Your customer removed successfully.',
      cancelled: 'Customer Deletion Cancelled'
    }
  }

  const message =
    userInput && successLabel
      ? successLabel // Custom success label if provided
      : !userInput && cancelledLabel
        ? cancelledLabel // Custom cancelled label if provided
        : userInput
          ? resultMessages[type]?.success // Default success message
          : resultMessages[type]?.cancelled // Default cancelled message

  return (
    <>
      <Dialog fullWidth maxWidth='xs' open={open} onClose={() => setOpen(false)}>
        <DialogContent className='flex items-center flex-col text-center sm:pbs-16 sm:pbe-6 sm:pli-16'>
          <i className='ri-error-warning-line text-[88px] mbe-6 text-warning' />
          <Wrapper
            {...(type === 'suspend-account' && {
              className: 'flex flex-col items-center gap-2'
            })}
          >
            <Typography variant='h4'>{label ?? messages[type] ?? label}</Typography>
            {type === 'suspend-account' && (
              <Typography color='text.primary'>You won&#39;t be able to revert user!</Typography>
            )}
            {type === 'delete-order' && (
              <Typography color='text.primary'>You won&#39;t be able to revert order!</Typography>
            )}
            {type === 'delete-customer' && (
              <Typography color='text.primary'>You won&#39;t be able to revert customer!</Typography>
            )}
          </Wrapper>
        </DialogContent>
        <DialogActions className='justify-center pbs-0 sm:pbe-16 sm:pli-16'>
          <Button variant='contained' onClick={() => handleConfirmation(true)}>
            {type === 'suspend-account'
              ? 'Yes, Suspend User!'
              : type === 'delete-order'
                ? 'Yes, Delete Order!'
                : type === 'delete-customer'
                  ? 'Yes, Delete Customer!'
                  : 'Yes'}
          </Button>
          <Button
            variant='outlined'
            color='secondary'
            onClick={() => {
              handleConfirmation(false)
            }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Account Dialog */}
      <Dialog open={secondDialog} onClose={handleSecondDialogClose}>
        <DialogContent className='flex items-center flex-col text-center sm:pbs-16 sm:pbe-6 sm:pli-16'>
          <i
            className={classnames('text-[88px] mbe-6', {
              'ri-checkbox-circle-line': userInput,
              'text-success': userInput,
              'ri-close-circle-line': !userInput,
              'text-error': !userInput
            })}
          />
          <Typography variant='h4' className='mbe-2'>
            {userInput
              ? `${type === 'delete-account' ? 'Deactivated' : type === 'unsubscribe' ? 'Unsubscribed' : type === 'delete-order' || 'delete-customer' ? 'Deleted' : 'Suspended!'}`
              : 'Cancelled'}
          </Typography>
          <Typography color='text.primary'>
            <p>{message || 'Invalid action'}</p>
          </Typography>
        </DialogContent>
        <DialogActions className='justify-center pbs-0 sm:pbe-16 sm:pli-16'>
          <Button variant='contained' color='success' onClick={handleSecondDialogClose}>
            Ok
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default ConfirmationDialog
