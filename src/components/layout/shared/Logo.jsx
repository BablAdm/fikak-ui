'use client'

// React Imports
import { useEffect, useRef } from 'react'

import Image from 'next/image'

// Third-party Imports
import styled from '@emotion/styled'

// Component Imports

// Config Imports

// Hook Imports
import { useSettings } from '@core/hooks/useSettings'
import useVerticalNav from '@menu/hooks/useVerticalNav'

const LogoText = styled.span`
  font-size: 1.25rem;
  line-height: 1.2;
  font-weight: 600;
  letter-spacing: 0.15px;
  text-transform: capitalize;
  color: var(--mui-palette-text-primary);
  color: ${({ color }) => color ?? 'var(--mui-palette-text-primary)'};
  transition: ${({ transitionDuration }) =>
    `margin-inline-start ${transitionDuration}ms ease-in-out, opacity ${transitionDuration}ms ease-in-out`};

  ${({ isHovered, isCollapsed, isBreakpointReached }) =>
    !isBreakpointReached && isCollapsed && !isHovered
      ? 'opacity: 0; margin-inline-start: 0;'
      : 'opacity: 1; margin-inline-start: 8px;'}
`

const Logo = ({ color }) => {
  // Refs
  const logoTextRef = useRef(null)

  // Hooks
  const { isCollapsed, isHovered, transitionDuration, isBreakpointReached } = useVerticalNav()
  const { settings } = useSettings()

  // Vars
  const { layout } = settings

  useEffect(() => {
    if (layout !== 'collapsed') {
      return
    }

    if (logoTextRef && logoTextRef.current) {
      if (!isBreakpointReached && layout === 'collapsed' && !isHovered) {
        logoTextRef.current?.classList.add('hidden')
      } else {
        logoTextRef.current.classList.remove('hidden')
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered, layout, isBreakpointReached])

  return (
    <div className='flex items-center min-bs-[24px]'>
      {isBreakpointReached}
      {/* <MaterializeLogo /> */}
      {(!isCollapsed || isHovered) && (
        <Image
          src='/images/pages/Logo-wite.png'
          width={isHovered ? 168 : 168}
          height={isHovered ? 70 : 70}
          sx={{
            transition: 'width 0.3s ease, height 0.3s ease',
            marginBottom: '20px'
          }}
          className='hidden md:block'
          alt='Screenshots of the dashboard project showing desktop version'
        />
      )}
      {isCollapsed && !isHovered && (
        <Image
          src='/images/pages/logo-mini.png'
          width='64'
          height='84'
          sx={{
            transition: 'width 0.3s ease, height 0.3s ease',
            marginBottom: '30px'
          }}
          className='hidden md:block'
          alt='Screenshots of the dashboard project showing desktop version'
        />
      )}
      {/* <LogoText
        color={color}
        ref={logoTextRef}
        isHovered={isHovered}
        isCollapsed={layout === 'collapsed'}
        transitionDuration={transitionDuration}
        isBreakpointReached={isBreakpointReached}
      >
        {themeConfig.templateName}
      </LogoText> */}
    </div>
  )
}

export default Logo
