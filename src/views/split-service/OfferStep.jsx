import { useState } from 'react'

import DirectionalIcon from '@core/components/DirectionalIcon'
import { TabContext, TabPanel } from '@mui/lab'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Tab from '@mui/material/Tab'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'

import CustomTabList from '@core/components/mui/TabList'

import { getLocalizedUrl } from '@/utils/i18n'

import OfferDetails from './components/Offer/OfferDetails'
import OfferSimulation from './components/Offer/OfferSimulation'

const OfferStep = ({
  steps,
  activeStep,
  handleNext,
  handlePrev,
  dictionary,
  paramDeedId,
  setIsConditionSubmitted,
  requestStatus,
  isConditionSubmitted,
  splitServiceRequest,
  setSplitServiceRequest,
  setRequestStatus,
  locale
}) => {
  const [value, setValue] = useState('1')

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <Typography variant='h4' className='mbe-1'>
            <i class='ri-survey-line text-[28px]'></i> {dictionary.split_service.offer_title}
          </Typography>
        </div>
      </Grid>

      <Grid item xs={12} md={12}>
        <TabContext value={value}>
          <CustomTabList pill='true' onChange={handleChange} aria-label='customized tabs example'>
            <Tab
              value='1'
              label={dictionary.split_service.offer.offer_title}
              icon={<i className='ri-home-line' />}
              iconPosition='start'
            />
            <Tab
              value='2'
              label={dictionary.split_service.offer.simulation_title}
              icon={<i className='ri-text-snippet' />}
              iconPosition='start'
            />
          </CustomTabList>
          <TabPanel value='1'>
            <OfferDetails
              activeStep={activeStep}
              handleNext={handleNext}
              handlePrev={handlePrev}
              steps={steps}
              dictionary={dictionary}
              paramDeedId={paramDeedId}
              setIsConditionSubmitted={setIsConditionSubmitted}
              requestStatus={requestStatus}
              isConditionSubmitted={isConditionSubmitted}
              splitServiceRequest={splitServiceRequest}
              setSplitServiceRequest={setSplitServiceRequest}
              setRequestStatus={setRequestStatus}
              locale={locale}
            />
          </TabPanel>
          <TabPanel value='2'>
            <OfferSimulation dictionary={dictionary} paramDeedId={paramDeedId} locale={locale} />
          </TabPanel>
        </TabContext>
      </Grid>

      <Grid item xs={12} mt={4}>
        <div className='flex items-center justify-between'>
          <Button
            variant='outlined'
            color='secondary'
            onClick={handlePrev}
            startIcon={<DirectionalIcon ltrIconClass='ri-arrow-left-line' rtlIconClass='ri-arrow-right-line' />}
          >
            {dictionary.global.previous}
          </Button>
          <Link href={getLocalizedUrl(`/lba-service/details?deed_id=${paramDeedId}`, locale)}>
            <Button
              variant='contained'
              color='primary'
              disabled={requestStatus !== 'Accepted'}
              endIcon={
                activeStep === steps.length - 1 ? (
                  <i className='ri-check-line' />
                ) : (
                  <DirectionalIcon ltrIconClass='ri-arrow-right-line' rtlIconClass='ri-arrow-left-line' />
                )
              }
            >
              {dictionary.global.next}
            </Button>
          </Link>
        </div>
      </Grid>
    </Grid>
  )
}

export default OfferStep
