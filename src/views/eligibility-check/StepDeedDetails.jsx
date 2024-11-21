// React Imports
import { useEffect, useState } from 'react'

// MUI IMports
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

// MUI Imports
import TabContext from '@mui/lab/TabContext'
import TabPanel from '@mui/lab/TabPanel'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import Tab from '@mui/material/Tab'

// MUI Imports
import Fab from '@mui/material/Fab'

// Component Imports
import CustomTabList from '@core/components/mui/TabList'

// MUI Imports

// Component Imports

// Component Imports
import DirectionalIcon from '@components/DirectionalIcon'

import { getDeedDetailsData, getUserLastActiveDeed } from '@/services/eligibility-check/useDeedDetailsData'

const StepDeedDetails = ({ activeStep, handleNext, handlePrev, steps, dictionary }) => {
  const [deedDetails, setDeedDetails] = useState({
    deedDetails: {}
  })

  const [error, setErrorState] = useState(null)

  useEffect(() => {
    const fetchCurrentDeedData = async () => {
      try {
        const deedData = await getUserLastActiveDeed()

        setDeedDetails(deedData.message)
        setDeedId(deedDetails.deed_number)
      } catch (error) {
        console.log(error)
      } finally {
        // setLoading(false) // Stop loading after data is fetched or an error occurs
      }
    }

    fetchCurrentDeedData()
  }, [])

  const validateDeedNumberId = () => {
    const deedIdPattern = /^[12]\d{9}$/ // 1 or 2 followed by 9 digits 660650001902

    if (!deedIdPattern.test(deedId)) {
      if (deedId.length !== 12) {
        return dictionary['error']['deed_number_length_error']
      }
    }

    return null // No error
  }

  const deedCheckClick = e => {
    const error = validateDeedNumberId()

    if (error) {
      setErrorState(error)

      return
    } else {
      setErrorState(null)
    }

    // Fetch questions data on component mount
    const fetchData = async () => {
      const result = await getDeedDetailsData(deedId)

      setDeedDetails(result.message)
    }

    fetchData()
  }

  // States
  const [value, setValue] = useState('1')

  const [deedId, setDeedId] = useState('')

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <div className='mbe-5'>
          <Typography variant='h4' className='mbe-1'>
            <i class='ri-map-pin-5-fill text-[28px]'></i> {dictionary.deed.deedInformation}
          </Typography>
          <Grid item xs={12} md={6}>
            <Typography>{dictionary.deed.enterYourDeed} </Typography>
          </Grid>
        </div>
      </Grid>
      <Grid item xs={12}>
        <Grid container spacing={5}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label={dictionary.deed.deed_number}
              onChange={e => setDeedId(e.target.value)}
              value={deedId}
              aria-readonly='true'
              {...(error !== null && {
                error: true,
                helperText: error
              })}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Fab color='primary' aria-label='edit' onClick={deedCheckClick}>
              <i className='ri-file-search-fill' />
            </Fab>
          </Grid>
        </Grid>
      </Grid>

      <Grid item xs={12} hidden={deedDetails?.deed_number == null}>
        <TabContext value={value}>
          <CustomTabList pill='true' onChange={handleChange} aria-label='customized tabs example'>
            <Tab value='1' label={dictionary.deed.Details} icon={<i className='ri-home-line' />} iconPosition='start' />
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
                  control={<Checkbox defaultChecked={deedDetails?.is_real_estate_constrained} name='color-primary' />}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <FormControlLabel
                  label={dictionary.deed.is_real_estate_halted}
                  control={<Checkbox defaultChecked={deedDetails?.is_real_estate_halted} name='color-primary' />}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <FormControlLabel
                  label={dictionary.deed.is_real_estate_testamented}
                  control={<Checkbox defaultChecked={deedDetails?.is_real_estate_testamented} name='color-primary' />}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <FormControlLabel
                  label={dictionary.deed.is_real_estate_mortgaged}
                  control={<Checkbox defaultChecked={deedDetails?.is_real_estate_mortgaged} name='color-primary' />}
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
        </TabContext>
      </Grid>
      <Grid item xs={12}>
        <div className='flex items-center justify-between'>
          <Button
            variant='outlined'
            color='secondary'
            disabled={activeStep === 0}
            onClick={handlePrev}
            startIcon={<DirectionalIcon ltrIconClass='ri-arrow-left-line' rtlIconClass='ri-arrow-right-line' />}
          >
            {dictionary.global.previous}
          </Button>
          <Button
            variant='contained'
            color={activeStep === steps.length - 1 ? 'success' : 'primary'}
            onClick={handleNext}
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
        </div>
      </Grid>
    </Grid>
  )
}

export default StepDeedDetails
