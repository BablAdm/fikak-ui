'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Link from 'next/link'

// MUI Imports
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import useMediaQuery from '@mui/material/useMediaQuery'
import useScrollTrigger from '@mui/material/useScrollTrigger'

// Third-party Imports
import classnames from 'classnames'

// Component Imports
import LanguageDropdown from '@components/layout/shared/LanguageDropdown'
import Logo from '@components/layout/shared/Logo'
import ModeDropdown from '@components/layout/shared/ModeDropdown'
import CustomIconButton from '@core/components/mui/IconButton'
import FrontMenu from './FrontMenu'
// Next Imports
import { useParams } from 'next/navigation'
// Util Imports
import { frontLayoutClasses } from '@layouts/utils/layoutClasses'

// Styles Imports
import styles from './styles.module.css'

// Util Imports
import { getLocalizedUrl } from '@/utils/i18n'

const Header = ({ mode, dictionary }) => {
  // States
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  // Hooks
  const isBelowLgScreen = useMediaQuery(theme => theme.breakpoints.down('lg'))

  // Detect window scroll
  const trigger = useScrollTrigger({
    threshold: 0,
    disableHysteresis: true
  })

  const { lang: locale } = useParams()

  const urlLogin = getLocalizedUrl('login', locale)
  const urlLanding = getLocalizedUrl('landing-page', locale)

  return (
    <header className={classnames(frontLayoutClasses.header, styles.header)}>
      <div className={classnames(frontLayoutClasses.navbar, styles.navbar, { [styles.headerScrolled]: trigger })}>
        <div className={classnames(frontLayoutClasses.navbarContent, styles.navbarContent)}>
          {isBelowLgScreen ? (
            <div className='flex items-center gap-2 sm:gap-4'>
              <IconButton onClick={() => setIsDrawerOpen(true)} className='-mis-2'>
                <i className='ri-menu-line' />
              </IconButton>
              <Link href={urlLanding}>
                <Logo />
              </Link>
              <FrontMenu
                mode={mode}
                dictionary={dictionary}
                isDrawerOpen={isDrawerOpen}
                setIsDrawerOpen={setIsDrawerOpen}
              />
            </div>
          ) : (
            <div className='flex items-center gap-10'>
              <Link href={urlLanding}>
                <Logo />
              </Link>
              <FrontMenu
                mode={mode}
                dictionary={dictionary}
                isDrawerOpen={isDrawerOpen}
                setIsDrawerOpen={setIsDrawerOpen}
              />
            </div>
          )}
          <div className='flex items-center gap-2 sm:gap-4'>
            <LanguageDropdown />
            <ModeDropdown />
            {isBelowLgScreen ? (
              <CustomIconButton component={Link} variant='contained' href={urlLogin} color='primary'>
                <i className='ri-key-2-fill text-xl' />
              </CustomIconButton>
            ) : (
              <Button
                component={Link}
                variant='contained'
                href={urlLogin}
                startIcon={<i className='ri-key-2-fill text-xl' />}
                className='whitespace-nowrap'
                target='_blank'
              >
                {dictionary.login}
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
