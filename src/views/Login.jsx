'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Link from 'next/link'
import { useParams, useRouter, useSearchParams } from 'next/navigation'

// MUI Imports

import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

// Third-party Imports

import { valibotResolver } from '@hookform/resolvers/valibot'
import classnames from 'classnames'
import { Controller, useForm } from 'react-hook-form'
import { email, minLength, nonEmpty, object, pipe, string } from 'valibot'

// Component Imports
import LanguageDropdown from '@components/layout/shared/LanguageDropdown'
import Logo from '@components/layout/shared/Logo'

// Hook Imports
import { useImageVariant } from '@core/hooks/useImageVariant'
import { useSettings } from '@core/hooks/useSettings'

import Cookies from 'js-cookie'

import { login } from '../services/auth/auth'

// Util Imports
import { getLocalizedUrl } from '@/utils/i18n'

const schema = object({
  email: pipe(string(), minLength(1, 'This field is required'), email('Please enter a valid email address')),
  password: pipe(
    string(),
    nonEmpty('This field is required'),
    minLength(5, 'Password must be at least 5 characters long')
  )
})

const Login = ({ mode, dictionary }) => {
  // States
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [error, setErrorState] = useState(null)

  // Hooks
  const router = useRouter()
  const searchParams = useSearchParams()
  const { lang: locale } = useParams()
  const { settings } = useSettings()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  let sessionId = null

  if (process.env.NEXT_PUBLIC_IS_DEV === '1') {
    sessionId = Cookies.get('fikak_session')
    console.log('fikak_session', sessionId, 'csrf_token', Cookies.get('csrf_token'))
  } else {
    sessionId = Cookies.get('sid')
    console.log('sid', sessionId, 'csrf_token', Cookies.get('csrf_token'))
  }

  if (sessionId) {
    const redirectURL = searchParams.get('redirectTo') ?? '/dashboards/main'

    router.replace(getLocalizedUrl(redirectURL, locale))
  }

  // Vars
  const darkImg = '/images/pages/auth-v2-mask-1-dark.png'
  const lightImg = '/images/pages/auth-v2-mask-1-light.png'
  const darkIllustration = '/images/illustrations/auth/v2-login-dark.png'

  const lightIllustration = '/images/illustrations/characters/v2-login-light.png'

  const borderedDarkIllustration = '/images/illustrations/auth/v2-login-dark-border.png'

  const borderedLightIllustration = '/images/illustrations/auth/v2-login-light-border.png'

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: valibotResolver(schema)
  })

  const handleLogin = async e => {
    e.preventDefault()

    try {
      await login(username, password)
      Cookies.set('lang', locale, { secure: true, path: '/' })

      // On success, redirect to the dashboard
      const redirectURL = searchParams.get('redirectTo') ?? '/dashboards/main'

      router.replace(getLocalizedUrl(redirectURL, locale))
    } catch (err) {
      setErrorState(err.message)
    }
  }

  const authBackground = useImageVariant(mode, lightImg, darkImg)

  const characterIllustration = useImageVariant(
    mode,
    lightIllustration,
    darkIllustration,
    borderedLightIllustration,
    borderedDarkIllustration
  )

  const handleClickShowPassword = () => setIsPasswordShown(show => !show)

  return (
    <div className='flex bs-full justify-center'>
      <div
        className={classnames(
          'flex bs-full items-center justify-center flex-1 min-bs-[100dvh] relative p-6 max-md:hidden',
          {
            'border-ie': settings.skin === 'bordered'
          }
        )}
      >
        <div className='pli-6 max-lg:mbs-40 lg:mbe-24'>
          <img
            src={characterIllustration}
            alt='character-illustration'
            className='max-bs-[673px] max-is-full bs-auto'
          />
        </div>
        <img src={authBackground} className='absolute bottom-[4%] z-[-1] is-full max-md:hidden' />
      </div>
      <div className='flex justify-center items-center bs-full bg-backgroundPaper !min-is-full p-6 md:!min-is-[unset] md:p-12 md:is-[480px]'>
        <div className='absolute block-start-5 sm:block-start-[38px] inline-start-6 sm:inline-start-[38px]'>
          <Logo />
        </div>

        <div className='relative flex flex-col gap-5 is-full sm:is-auto md:is-full sm:max-is-[400px] md:max-is-[unset]'>
          <div>
            <LanguageDropdown />
          </div>
          <div>
            <Typography variant='h4'>{`${dictionary['login'].welcomeTo}  ${dictionary['template'].appName}!👋🏻`}</Typography>
            <Typography>{dictionary['login'].loginToYourAccount}</Typography>
          </div>

          <form noValidate action={() => {}} autoComplete='off' onSubmit={handleLogin} className='flex flex-col gap-5'>
            <Controller
              name='email'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  autoFocus
                  label={dictionary['login'].email}
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  {...(error !== null && {
                    error: true,
                    helperText: error
                  })}
                />
              )}
            />
            <Controller
              name='password'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label={dictionary['login'].password}
                  id='login-password'
                  type={isPasswordShown ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton
                          edge='end'
                          onClick={handleClickShowPassword}
                          onMouseDown={e => e.preventDefault()}
                          aria-label='toggle password visibility'
                        >
                          <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              )}
            />
            <div className='flex justify-between items-center flex-wrap gap-x-3 gap-y-1'>
              <FormControlLabel control={<Checkbox defaultChecked />} label={dictionary['login'].rememberMe} />
              <Typography
                className='text-end'
                color='primary'
                component={Link}
                href={getLocalizedUrl('/forgot-password', locale)}
              >
                {dictionary['login'].forgotPassword}?
              </Typography>
            </div>
            <Button fullWidth variant='contained' type='submit'>
              {dictionary['login'].login}
            </Button>
            <div className='flex justify-center items-center flex-wrap gap-2'>
              <h1>IAM Authentication</h1>
              <div className='pli-6 max-lg:mbs-40'>
                <img
                  src='/images/illustrations/auth/nic.png'
                  alt='character-illustration'
                  className='max-bs-[673px] max-is-full bs-auto'
                />
              </div>
              <p>{dictionary['login'].iam_description}</p>
              <Typography>{dictionary['login'].register}</Typography>
              <Typography component={Link} href={getLocalizedUrl('/signup', locale)} color='primary'>
                {dictionary['login'].signUp}
              </Typography>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
