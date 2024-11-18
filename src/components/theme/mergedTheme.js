/*
 * We recommend using the merged theme if you want to override our core theme.
 * This means you can use our core theme and override it with your own customizations.
 * Write your overrides in the userTheme object in this file.
 * The userTheme object is merged with the coreTheme object within this file.
 * Export this file and import it in the `@components/theme/index.tsx` file to use the merged theme.
 */
// MUI Imports
import { Kablammo } from 'next/font/google'

import localFont from 'next/font/local'

import { deepmerge } from '@mui/utils'

// Core Theme Imports
import coreTheme from '@core/theme'

// Next Imports

const montserrat = Kablammo({
  subsets: ['latin'],
  weight: ['400']
})

const gotham = localFont({
  src: [
    { path: '../../fonts/Gotham-Light.otf', weight: '300', style: 'normal' },
    { path: '../../fonts/Gotham-Book.otf', weight: '400', style: 'normal' },
    { path: '../../fonts/Gotham-Medium.otf', weight: '500', style: 'normal' },
    { path: '../../fonts/Gotham-Bold.otf', weight: '700', style: 'normal' },
    { path: '../../fonts/Gotham-Ultra.otf', weight: '800', style: 'normal' }
  ],
  variable: '--font-gotham'
})

const geSS = localFont({
  src: [
    { path: '../../fonts/GE SS Light.otf', weight: '300', style: 'normal' },
    { path: '../../fonts/GE SS Medium.otf', weight: '500', style: 'normal' },
    { path: '../../fonts/GE SS Bold.otf', weight: '700', style: 'normal' }
  ],
  variable: '--font-ge-ss'
})

const mergedTheme = (settings, mode, direction, params) => {
  const userFont = direction === 'ltr' ? gotham : geSS

  const userTheme = {
    // typography: {
    //   fontFamily: userFont //montserrat.style.fontFamily
    // },
    colorSchemes: {
      light: {
        palette: {
          primary: {
            main: '#33CC66',
            light: '#FFCC99',
            dark: '#FFE3CA',
            contrastText: '#FFF'
          },
          secondary: {
            main: '#31cd66',
            light: '#31cd66',
            dark: '#31cd66'
          },
          text: {
            primary: `#3e4d43`,
            secondary: `rgb(var(--mui-mainColorChannels-light) / 0.7)`,
            disabled: `rgb(var(--mui-mainColorChannels-light) / 0.4)`,
            primaryChannel: 'var(--mui-mainColorChannels-light)',
            secondaryChannel: 'var(--mui-mainColorChannels-light)'
          }
        }
      },
      dark: {
        palette: {
          primary: {
            main: '#00cf58',
            light: '#00cf58',
            dark: '#00cf58'
          },
          secondary: {
            main: '#33CC66',
            light: '#33CC66',
            dark: '#33CC66'
          },
          secondary: {
            main: '#31cd66',
            light: '#31cd66',
            dark: '#31cd66'
          }
        }
      }
    }
  }

  return deepmerge(coreTheme(settings, mode, direction), userTheme)
}

export default mergedTheme
