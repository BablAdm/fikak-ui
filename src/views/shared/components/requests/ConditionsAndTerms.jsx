'use client'

import React, { useState, useEffect } from 'react'

import Grid from '@mui/material/Grid'

import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

import Loader from '@core/components/loader'

import DirectionalIcon from '@/components/DirectionalIcon'

import { getTermsAndConditions } from '@/services/terms_and_conditions/useGetTermsAndConditions'

import { submitTermsAndConditions } from '@/services/terms_and_conditions/useSubmitTermsAndConditions'

const ConditionsAndTerms = ({
  steps,
  activeStep,
  handleNext,
  handlePrev,
  dictionary,
  paramDeedId,
  setIsConditionSubmitted,
  isConditionSubmitted,
  terms_source,
  locale
}) => {
  const [termsAndConditions, setTermsAndConditions] = useState({
    name: '',
    title: '',
    conditions: ''
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch questions data on component mount
    const fetchData = async () => {
      const response = await getTermsAndConditions(terms_source)

      setTermsAndConditions(response.message.data)
      setLoading(false)
    }

    fetchData()
  }, [])

  const [isChecked, setIsChecked] = useState(false) // Checkbox state
  const [isSubmitted, setIsSubmitted] = useState(false) // Submission state

  // Handle checkbox toggle
  const handleCheckboxChange = event => {
    setIsChecked(event.target.checked)
  }

  // Handle form submission
  const handleSubmit = async event => {
    event.preventDefault()

    // Perform any submission action here (e.g., sending data to the backend)
    // For now, we just log a success message
    try {
      const response = await submitTermsAndConditions(termsAndConditions.name, paramDeedId)

      setIsConditionSubmitted(true)
      setIsSubmitted(true) // Set submission state to true
      handleNext()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div>
      {/* Use the shared Loader component */}
      <Loader visible={loading} />

      {/* Render the page content when loading is complete */}
      {!loading && (
        <div>
          <Grid item xs={12}>
            <div className='mbe-5'>
              <Typography variant='h4' className='mbe-1'>
                <i className='ri-bank-line text-[28px]'></i> {dictionary.split_service.conditions_title}
              </Typography>
            </div>
          </Grid>
          <Box sx={{ padding: '2rem' }}>
            <Box sx={{ marginBottom: '1.5rem' }}>
              <Box sx={{ marginTop: '1rem' }} dangerouslySetInnerHTML={{ __html: termsAndConditions.conditions }} />
            </Box>
            {/* Agreement Form */}
            <Box component='form' onSubmit={handleSubmit} sx={{ marginTop: '2rem' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={isChecked || isConditionSubmitted}
                    disabled={isConditionSubmitted}
                    onChange={handleCheckboxChange}
                    color='primary'
                  />
                }
                label={dictionary.split_service.agree_to_terms}
              />
              <Box sx={{ marginTop: '1rem' }}>
                <Button type='submit' variant='contained' color='primary' disabled={!isChecked || isConditionSubmitted}>
                  {dictionary.global.submit}
                </Button>
              </Box>
            </Box>

            {/* Success Message */}
            {isSubmitted && (
              <Typography variant='body1' color='success.main' sx={{ marginTop: '1rem' }}>
                Thank you for accepting the terms and conditions!
              </Typography>
            )}
          </Box>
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
                disabled={!isConditionSubmitted}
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
        </div>
      )}
    </div>
  )
}

export default ConditionsAndTerms
