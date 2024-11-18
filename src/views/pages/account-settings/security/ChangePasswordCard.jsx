'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

import { updateUserPassword } from '@/services/user-profile/useUpdatePassword'

const ChangePasswordCard = ({ dictionary }) => {
  // States
  const [isCurrentPasswordShown, setIsCurrentPasswordShown] = useState(false)
  const [isConfirmPasswordShown, setIsConfirmPasswordShown] = useState(false)
  const [isNewPasswordShown, setIsNewPasswordShown] = useState(false)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [errors, setErrors] = useState({
    current_password: '',
    password: '',
    confirm_password: ''
  })

  const handleClickShowCurrentPassword = () => {
    setIsCurrentPasswordShown(!isCurrentPasswordShown)
  }

  const handleChangePassword = async () => {
    let currentPasswordError = ''
    let confirmPasswordError = ''
    let passwordError = ''

    if (currentPassword === '') {
      currentPasswordError = 'Current password is required'
    }

    if (newPassword === '') {
      passwordError = 'New password is required'
    }

    if (confirmPassword === '') {
      confirmPasswordError = 'Confirm password is required'
    }

    if (!validatePassword(newPassword)) {
      passwordError = 'Password must be 8+ characters, with 1 uppercase, 1 lowercase, 1 number, and 1 special character'
    }

    if (newPassword !== confirmPassword) {
      confirmPasswordError = 'Password does not match'
    }

    setErrors({
      current_password: currentPasswordError,
      password: passwordError,
      confirm_password: confirmPasswordError
    })

    if (currentPasswordError || passwordError || confirmPasswordError) {
      return
    }

    try {
      await updateUserPassword(currentPassword, newPassword)
    } catch (error) {
      console.log(error)
    }
  }

  const handleOnChangeConfirmPassword = event => {
    setConfirmPassword(event.target.value)

    if (newPassword !== event.target.value) {
      setErrors({
        ...errors,
        confirm_password: 'Password does not match'
      })
    } else {
      setErrors({
        ...errors,
        confirm_password: '',
        password: ''
      })
    }
  }

  const handleOnChangeNewPassword = event => {
    setNewPassword(event.target.value)

    if (event.target.value !== confirmPassword) {
      setErrors({
        ...errors,
        password: 'Password does not match'
      })
    } else {
      setErrors({
        ...errors,
        password: '',
        confirm_password: ''
      })
    }
  }

  const handleOnchangeCurrentPassword = event => {
    setCurrentPassword(event.target.value)
  }

  const validatePassword = password => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

    return passwordRegex.test(password)
  }

  return (
    <Card>
      <CardHeader title={dictionary['userProfile'].security.changePassword} className='pbe-6' />
      <CardContent>
        <form>
          <Grid container spacing={5}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={dictionary['userProfile'].security.currentPassword}
                error={Boolean(errors.current_password)}
                helperText={errors.current_password}
                value={currentPassword}
                onChange={handleOnchangeCurrentPassword}
                type={isCurrentPasswordShown ? 'text' : 'password'}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        size='small'
                        edge='end'
                        onClick={handleClickShowCurrentPassword}
                        onMouseDown={e => e.preventDefault()}
                      >
                        <i className={isCurrentPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
          </Grid>
          <Grid container className='mbs-0' spacing={5}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={dictionary['userProfile'].security.newPassword}
                value={newPassword}
                error={Boolean(errors.password)}
                helperText={errors.password}
                onChange={handleOnChangeNewPassword}
                type={isNewPasswordShown ? 'text' : 'password'}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        size='small'
                        edge='end'
                        onClick={() => setIsNewPasswordShown(!isNewPasswordShown)}
                        onMouseDown={e => e.preventDefault()}
                      >
                        <i className={isNewPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={dictionary['userProfile'].security.confirmPassword}
                type={isConfirmPasswordShown ? 'text' : 'password'}
                value={confirmPassword}
                error={Boolean(errors.confirm_password)}
                helperText={errors.confirm_password}
                onChange={handleOnChangeConfirmPassword}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        size='small'
                        edge='end'
                        onClick={() => setIsConfirmPasswordShown(!isConfirmPasswordShown)}
                        onMouseDown={e => e.preventDefault()}
                      >
                        <i className={isConfirmPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
            <Grid item xs={12} className='flex flex-col gap-4 pbs-6'>
              <Typography variant='h6' color='text.secondary'>
                {dictionary['userProfile'].security.passwordRequirements}
              </Typography>
              <div className='flex flex-col gap-4'>
                <div className='flex items-center gap-2.5'>
                  <i className='ri-checkbox-blank-circle-fill text-[8px]' />
                  {dictionary['userProfile'].security.condition_1}
                </div>
                <div className='flex items-center gap-2.5'>
                  <i className='ri-checkbox-blank-circle-fill text-[8px]' />
                  {dictionary['userProfile'].security.condition_2}
                </div>
                <div className='flex items-center gap-2.5'>
                  <i className='ri-checkbox-blank-circle-fill text-[8px]' />
                  {dictionary['userProfile'].security.condition_3}
                </div>
              </div>
            </Grid>
            <Grid item xs={12} className='flex gap-4 pbs-6'>
              <Button variant='contained' onClick={handleChangePassword}>
                {dictionary['global'].saveChanges}
              </Button>
              <Button variant='outlined' type='reset' color='secondary'>
                {dictionary['global'].reset}
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}

export default ChangePasswordCard
