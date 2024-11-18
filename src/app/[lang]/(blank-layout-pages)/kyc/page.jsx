'use client'

import React, { useState, useEffect } from 'react'

import {
  Container,
  Typography,
  RadioGroup,
  Radio,
  FormControl,
  FormControlLabel,
  FormLabel,
  Checkbox,
  FormGroup,
  Button,
  Box,
  Card,
  CardContent,
  TextField,
  LinearProgress
} from '@mui/material'

import { getKYCQuestions } from '@/services/kyc/usegetKYCQuestions'

import { submitKYC } from '@/services/kyc/useSubmitKYC'

const KYCPage = () => {
  const [questions, setQuestions] = useState([])
  const [responses, setResponses] = useState({})

  const [kycInfo, setKycInfo] = useState({
    kyc_id: '',
    kyc_title: ''
  })

  useEffect(() => {
    // Fetch questions data on component mount
    const fetchData = async () => {
      const result = await getKYCQuestions()

      setKycInfo(prevData => ({
        ...prevData,
        kyc_id: result.message.data.kyc_id,
        kyc_title: result.message.data.kyc_title
      }))

      setQuestions(result.message.data.questions)
    }

    fetchData()
  }, [])

  // Handle single choice response
  const handleSingleChoiceChange = (questionId, answer) => {
    setResponses(prev => ({ ...prev, [questionId]: answer }))
  }

  // Handle multiple choice response
  const handleMultipleChoiceChange = (questionId, answer, checked) => {
    setResponses(prev => {
      const currentAnswers = prev[questionId] || []

      const updatedAnswers = checked ? [...currentAnswers, answer] : currentAnswers.filter(ans => ans !== answer)

      return { ...prev, [questionId]: updatedAnswers }
    })
  }

  const handleSubmit = async event => {
    event.preventDefault()

    const data = {
      kyc_id: kycInfo.kyc_id,
      answers: responses
    }

    try {
      const response = await submitKYC(data)
    } catch (error) {
      console.error('Error submitting responses:', error)
    }

    console.log('Submitted Responses:', data)

    // Process form submission logic
  }

  return (
    <Container maxWidth='md' style={{ marginTop: '40px' }}>
      <Card elevation={3} style={{ borderRadius: '12px', overflow: 'hidden' }}>
        <LinearProgress variant='determinate' value={50} style={{ height: '8px', backgroundColor: '#e0e0e0' }} />

        <CardContent style={{ padding: '30px' }}>
          <Typography variant='h4' gutterBottom align='center' fontWeight='bold' style={{ color: '#3f51b5' }}>
            Know Your Customer (KYC)
          </Typography>
          <Typography variant='body1' align='center' color='textSecondary' gutterBottom>
            Help us understand your background and preferences.
          </Typography>

          <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
            {questions.map(question => (
              <FormControl key={question.question_id} component='fieldset' margin='normal' fullWidth>
                <FormLabel component='legend' style={{ fontSize: '18px', fontWeight: 'bold' }}>
                  {question.question_title}
                </FormLabel>

                {/* Render Single Choice Questions */}
                {question.question_type === 'Single Choice' && (
                  <RadioGroup
                    value={responses[question.question_id] || ''}
                    onChange={e => handleSingleChoiceChange(question.question_id, e.target.value)}
                  >
                    {question.answers.map(answer => (
                      <FormControlLabel
                        key={answer.answer_code}
                        value={answer.answer}
                        control={<Radio color='primary' />}
                        label={answer.answer}
                        style={{ marginBottom: '10px' }} // Interline spacing
                      />
                    ))}
                  </RadioGroup>
                )}

                {/* Render Single Text Question */}
                {question.question_type === 'Short Answer' && (
                  <TextField
                    label={question.question_title}
                    variant='outlined'
                    margin='normal'
                    value={responses[question.question_id] || ''}
                    onChange={e => handleSingleChoiceChange(question.question_id, e.target.value)}
                  />
                )}

                {/* Render Multiple Choice Questions */}
                {question.question_type === 'Multiple Choice' && (
                  <FormGroup>
                    {question.answers.map(answer => (
                      <FormControlLabel
                        key={answer.answer_code}
                        control={
                          <Checkbox
                            checked={responses[question.question_id]?.includes(answer.answer) || false}
                            onChange={e =>
                              handleMultipleChoiceChange(question.question_id, answer.answer, e.target.checked)
                            }
                            color='primary'
                          />
                        }
                        label={answer.answer}
                        style={{ marginBottom: '10px' }} // Interline spacing
                      />
                    ))}
                  </FormGroup>
                )}
              </FormControl>
            ))}

            {/* Submit Button */}
            <Box textAlign='center' marginTop={3}>
              <Button
                type='submit'
                variant='contained'
                color='primary'
                style={{
                  padding: '10px 20px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  borderRadius: '20px',
                  textTransform: 'none'
                }}
              >
                Submit
              </Button>
            </Box>
          </form>
        </CardContent>
      </Card>
    </Container>
  )
}

export default KYCPage
