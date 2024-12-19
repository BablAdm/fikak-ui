'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import Button from '@mui/material/Button'
import FormControl from '@mui/material/FormControl'
import FormHelperText from '@mui/material/FormHelperText'

// Third-party Imports
import { useForm, Controller } from 'react-hook-form'

// Component Imports
import ConfirmationDialog from '@components/dialogs/confirmation-dialog'

import Loader from '@core/components/loader'

import { deactivateUserAccount } from '@/services/user-profile/useDeactivateMyAccount'

const AccountDelete = ({ dictionary }) => {
  // States
  const [open, setOpen] = useState(false)
  const [userInput, setUserInput] = useState(false)
  const [secondDialog, setSecondDialog] = useState(false)
  const [isLoading, setIsLoading] = useState(false) // Loading state

  // Hooks
  const {
    control,
    watch,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues: { checkbox: false } })

  // Pass this function to ConfirmationDialog, to call deactivateAccount
  const handleDialogConfirm = async value => {
    setIsLoading(true) // Set loading state

    if (value) {
      const response = await deactivateUserAccount()

      if (response.status) {
        setUserInput(true)
      } else {
        setUserInput(false)
      }
    }

    setIsLoading(false) // Reset loading state
    setSecondDialog(true)
    setOpen(false) // Close the dialog
  }

  // Vars
  const checkboxValue = watch('checkbox')

  const onSubmit = () => {
    setOpen(true)
  }

  if (isLoading) return <Loader visible={isLoading} />

  return (
    <Card>
      <CardHeader title={dictionary['userProfile'].profile.delete} className='pbe-6' />
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormControl error={Boolean(errors.checkbox)} className='is-full mbe-6'>
            <Controller
              name='checkbox'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <FormControlLabel
                  control={<Checkbox {...field} />}
                  label={dictionary['userProfile'].profile.deleteTitle}
                />
              )}
            />
            {errors.checkbox && (
              <FormHelperText error>{dictionary['userProfile'].profile.confirmDelete}</FormHelperText>
            )}
          </FormControl>
          <Button variant='contained' color='error' type='submit' disabled={!checkboxValue}>
            {dictionary['userProfile'].profile.deactivateAccount}
          </Button>
          <ConfirmationDialog
            open={open}
            setOpen={setOpen}
            dictionary={dictionary}
            userInput={userInput}
            type='delete-account'
            secondDialog={secondDialog}
            setSecondDialog={setSecondDialog}
            onConfirm={handleDialogConfirm}
            successLabel=''
            cancelledLabel=''
          />
        </form>
      </CardContent>
    </Card>
  )
}

export default AccountDelete
