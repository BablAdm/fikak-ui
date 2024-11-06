'use client'

import React, { useState, useEffect } from 'react'

import { useParams, useRouter, useSearchParams } from 'next/navigation'

import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'

import { getTermsAndConditions } from '@/services/terms_and_conditions/useGetTermsAndConditions'

import { submitTermsAndConditions } from '@/services/terms_and_conditions/useSubmitTermsAndConditions'

import { getLocalizedUrl } from '@/utils/i18n'

import Loader from '@core/components/loader'

const TermsAndConditions = () => {
  const [termsAndConditions, setTermsAndConditions] = useState({
    name: '',
    title: '',
    conditions: ''
  })

  const [loading, setLoading] = useState(true)

  const searchParams = useSearchParams()
  const router = useRouter()
  const { lang: locale } = useParams()

  useEffect(() => {
    // Fetch questions data on component mount
    const fetchData = async () => {
      const response = await getTermsAndConditions()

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
      await submitTermsAndConditions(termsAndConditions.name)
      setIsSubmitted(true) // Set submission state to true
      const redirectURL = searchParams.get('redirectTo') ?? '/dashboards/main'

      router.replace(getLocalizedUrl(redirectURL, locale))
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
        <Card className='m-6 p-2'>
          <CardContent>
            <Box sx={{ padding: '2rem' }}>
              <Typography variant='h4' gutterBottom>
                {termsAndConditions.title}
              </Typography>
              <Box sx={{ marginBottom: '1.5rem' }}>
                <Typography variant='h6'>{termsAndConditions.title}</Typography>
                <Box sx={{ marginTop: '1rem' }} dangerouslySetInnerHTML={{ __html: termsAndConditions.conditions }} />
              </Box>
              {/* Agreement Form */}
              <Box component='form' onSubmit={handleSubmit} sx={{ marginTop: '2rem' }}>
                <FormControlLabel
                  control={<Checkbox checked={isChecked} onChange={handleCheckboxChange} color='primary' />}
                  label='I agree to the terms and conditions'
                />
                <Box sx={{ marginTop: '1rem' }}>
                  <Button type='submit' variant='contained' color='primary' disabled={!isChecked}>
                    Submit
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
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default TermsAndConditions
