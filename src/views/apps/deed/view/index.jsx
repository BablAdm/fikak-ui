'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI IMports
import Link from 'next/link'

import { useParams } from 'next/navigation'

import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

// Next Imports

// MUI Imports
import TabContext from '@mui/lab/TabContext'
import TabPanel from '@mui/lab/TabPanel'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import Tab from '@mui/material/Tab'

// Util Imports
import CustomTabList from '@core/components/mui/TabList'

import DirectionalIcon from '@components/DirectionalIcon'

import { getLocalizedUrl } from '@/utils/i18n'

import DeedPrice from './DeedPrice'
import DeedTestSimulation from './DeedTestSimulation'

import { getDeedDetails } from '@/services/deeds/useDeedDetailsData' // getDeedDetailsData,

import DeedBankOffers from './DeedBankOffers'
import DeedWorkflow from './DeedWorkflow'

const DeedDetails = ({ deedNumber, dictionary }) => {
  // Hooks
  const { lang: locale } = useParams()

  const [deedDetails, setDeedDetails] = useState({
    deedDetails: {}
  })

  // States
  const [value, setValue] = useState('1')

  const [error, setErrorState] = useState(null)

  useEffect(() => {
    const fetchCurrentDeedData = async () => {
      try {
        const result = await getDeedDetails(deedNumber)

        //const result = await getUserLastActiveDeed()

        setDeedDetails(result.data)
        setDeedId(deedNumber)
      } catch (error) {
        console.log(error)
      } finally {
        // setLoading(false) // Stop loading after data is fetched or an error occurs
      }
    }

    fetchCurrentDeedData()
  }, [])

  const [deedId, setDeedId] = useState('')

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Card>
          <CardContent className=''>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                <div className='mbe-5'>
                  <Typography variant='h4' className='mbe-1'>
                    <i class='ri-map-pin-5-fill text-[28px]'></i> {dictionary.deed.deedInformation}
                  </Typography>
                </div>
              </Grid>

              <Grid item xs={12} hidden={deedDetails?.deed_number == null}>
                <TabContext value={value}>
                  <CustomTabList pill='true' onChange={handleChange} aria-label='customized tabs example'>
                    <Tab
                      value='1'
                      label={dictionary.deed.Details}
                      icon={<i className='ri-home-line' />}
                      iconPosition='start'
                    />
                    <Tab
                      value='2'
                      label={dictionary.deed.Informations}
                      icon={<i className='ri-information-fill' />}
                      iconPosition='start'
                    />
                    <Tab
                      value='3'
                      label={dictionary.deed.Limits}
                      icon={<i className='ri-global-line' />}
                      iconPosition='start'
                    />
                    <Tab
                      value='4'
                      label={dictionary.deed.prices}
                      icon={<i className='ri-money-dollar-box-line' />}
                      iconPosition='start'
                    />
                    <Tab
                      value='5'
                      label={dictionary.deed.bankoffers}
                      icon={<i className='ri-bank-line' />}
                      iconPosition='start'
                    />
                    <Tab
                      value='6'
                      label={dictionary.deed.mortgageRegistration}
                      icon={<i className='ri-auction-fill' />}
                      iconPosition='start'
                    />
                  </CustomTabList>
                  <TabPanel value='1'>
                    <Grid item xs={12}>
                      <div className='mbe-5'>
                        <Typography> {dictionary.deed.detailSection}</Typography>
                      </div>
                    </Grid>
                    <Grid container spacing={6}>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.deed_number}
                          placeholder={dictionary.deed.deed_number}
                          aria-readonly='true'
                          value={deedDetails?.deed_number}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.deed_serial}
                          placeholder={dictionary.deed.deed_serial}
                          aria-readonly='true'
                          value={deedDetails?.deed_serial}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.deed_date}
                          placeholder={dictionary.deed.deed_date}
                          aria-readonly='true'
                          value={deedDetails?.deed_date}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.detailSection}
                          placeholder={dictionary.deed.detailSection}
                          aria-readonly='true'
                          value={deedDetails?.deed_text}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <div className='mbe-5'>
                          <Typography>{dictionary.deed.courtDetailsSection}</Typography>
                        </div>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.deed_source}
                          placeholder={dictionary.deed.deed_source}
                          aria-readonly='true'
                          value={deedDetails?.deed_source}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.deed_city}
                          placeholder={dictionary.deed.deed_city}
                          aria-readonly='true'
                          value={deedDetails?.deed_city}
                        />
                      </Grid>
                    </Grid>
                  </TabPanel>
                  <TabPanel value='2'>
                    <Grid container spacing={4}>
                      <Grid item xs={12}>
                        <div className='mbe-5'>
                          <Typography> {dictionary.deed.Informations}</Typography>
                        </div>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.deed_status}
                          placeholder={dictionary.deed.deed_status}
                          aria-readonly='true'
                          value={deedDetails?.deed_status}
                        />
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.deed_area}
                          placeholder={dictionary.deed.deed_area}
                          aria-readonly='true'
                          value={deedDetails?.deed_area}
                        />
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.deed_area_text}
                          placeholder={dictionary.deed.deed_area_text}
                          aria-readonly='true'
                          value={deedDetails?.deed_area_text}
                        />
                      </Grid>

                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          label={dictionary.deed.is_real_estate_constrained}
                          control={
                            <Checkbox defaultChecked={deedDetails?.is_real_estate_constrained} name='color-primary' />
                          }
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          label={dictionary.deed.is_real_estate_halted}
                          control={
                            <Checkbox defaultChecked={deedDetails?.is_real_estate_halted} name='color-primary' />
                          }
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          label={dictionary.deed.is_real_estate_testamented}
                          control={
                            <Checkbox defaultChecked={deedDetails?.is_real_estate_testamented} name='color-primary' />
                          }
                        />
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControlLabel
                          label={dictionary.deed.is_real_estate_mortgaged}
                          control={
                            <Checkbox defaultChecked={deedDetails?.is_real_estate_mortgaged} name='color-primary' />
                          }
                        />
                      </Grid>
                    </Grid>
                  </TabPanel>
                  <TabPanel value='3'>
                    <Grid container spacing={6}>
                      <Grid item xs={12}>
                        <div className='mbe-5'>
                          <Typography> {dictionary.deed.deed_limite_sections_ns}</Typography>
                        </div>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.north_limit_name}
                          placeholder={dictionary.deed.north_limit_name}
                          aria-readonly='true'
                          value={deedDetails?.north_limit_name}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.north_limit_description}
                          placeholder={dictionary.deed.north_limit_description}
                          aria-readonly='true'
                          value={deedDetails?.north_limit_description}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.north_limit_length}
                          placeholder={dictionary.deed.north_limit_length}
                          aria-readonly='true'
                          value={deedDetails?.north_limit_length}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.north_limit_length_char}
                          placeholder={dictionary.deed.north_limit_length_char}
                          aria-readonly='true'
                          value={deedDetails?.north_limit_length_char}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.south_limit_name}
                          placeholder={dictionary.deed.south_limit_name}
                          aria-readonly='true'
                          value={deedDetails?.south_limit_name}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.south_limit_description}
                          placeholder={dictionary.deed.south_limit_description}
                          aria-readonly='true'
                          value={deedDetails?.south_limit_description}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.south_limit_length}
                          placeholder={dictionary.deed.south_limit_length}
                          aria-readonly='true'
                          value={deedDetails?.south_limit_length}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.south_limit_length_char}
                          placeholder={dictionary.deed.south_limit_length_char}
                          aria-readonly='true'
                          value={deedDetails?.south_limit_length_char}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <div className='mbe-5'>
                          <Typography> {dictionary.deed.deed_limite_sections_ew}</Typography>
                        </div>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.east_limit_name}
                          placeholder={dictionary.deed.east_limit_name}
                          aria-readonly='true'
                          value={deedDetails?.east_limit_name}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.east_limit_description}
                          placeholder={dictionary.deed.east_limit_description}
                          aria-readonly='true'
                          value={deedDetails?.east_limit_description}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.east_limit_length}
                          placeholder={dictionary.deed.east_limit_length}
                          aria-readonly='true'
                          value={deedDetails?.east_limit_length}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.east_limit_length_char}
                          placeholder={dictionary.deed.east_limit_length_char}
                          aria-readonly='true'
                          value={deedDetails?.east_limit_length_char}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.west_limit_name}
                          placeholder={dictionary.deed.west_limit_name}
                          aria-readonly='true'
                          value={deedDetails?.west_limit_name}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.west_limit_description}
                          placeholder={dictionary.deed.west_limit_description}
                          aria-readonly='true'
                          value={deedDetails?.west_limit_description}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.west_limit_length}
                          placeholder={dictionary.deed.west_limit_length}
                          aria-readonly='true'
                          value={deedDetails?.west_limit_length}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label={dictionary.deed.west_limit_length_char}
                          placeholder={dictionary.deed.west_limit_length_char}
                          aria-readonly='true'
                          value={deedDetails?.west_limit_length_char}
                        />
                      </Grid>
                    </Grid>
                  </TabPanel>
                  <TabPanel value='4'>
                    <DeedPrice deedDetails={deedDetails} dictionary={dictionary} />
                  </TabPanel>
                  <TabPanel value='5'>
                    <DeedBankOffers deedDetails={deedDetails} dictionary={dictionary} />
                  </TabPanel>
                  <TabPanel value='6'>
                    <DeedTestSimulation deedDetails={deedDetails} dictionary={dictionary} />
                  </TabPanel>
                </TabContext>
              </Grid>
              <Grid item xs={12}>
                <div className='flex items-center justify-between'>
                  <Button
                    variant='outlined'
                    color='secondary'
                    startIcon={<DirectionalIcon ltrIconClass='ri-list-view' rtlIconClass='ri-list-view' />}
                  >
                    <Link href={getLocalizedUrl('/deeds/', locale)} className='flex'>
                      {dictionary.global.previous}
                    </Link>
                  </Button>
                </div>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <DeedWorkflow dictionary={dictionary} deedStatues={deedDetails?.statuses} />
        </div>
      </Grid>
    </Grid>
  )
}

export default DeedDetails
