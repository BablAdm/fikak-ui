'use client'

// React Imports

import React, { useState, useEffect } from 'react'

import {
  RadioGroup,
  Radio,
  FormControl,
  FormControlLabel,
  FormLabel,
  Checkbox,
  FormGroup,
  TextField
} from '@mui/material'

// MUI Imports
import Step from '@mui/material/Step'
import Card from '@mui/material/Card'
import Button from '@mui/material/Button'
import Stepper from '@mui/material/Stepper'
import StepLabel from '@mui/material/StepLabel'
import CardHeader from '@mui/material/CardHeader'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import StepContent from '@mui/material/StepContent'

import classNames from 'classnames'

// Component Imports
import StepperWrapper from '@core/styles/stepper'

import StepperCustomDot from '@components/stepper-dot'

import { getKYCAnswers } from '@/services/kyc/usegetKYCQuestions'

const StepperVerticalWithNumbers = () => {
  const [questions, setQuestions] = useState([])
  const [responses, setResponses] = useState({})

  const [kycInfo, setKycInfo] = useState({
    kyc_id: '',
    kyc_submission_id: '',
    kyc_title: ''
  })

  useEffect(() => {
    // Fetch questions data on component mount
    const fetchData = async () => {
      const result = await getKYCAnswers()

      setKycInfo(prevData => ({
        ...prevData,
        kyc_id: result.message.data.kyc_id,
        kyc_title: result.message.data.kyc_title,
        kyc_submission_id: result.message.data.submission_id
      }))

      setQuestions(result.message.data.questions)
      console.log('responses    ', result.message.data)
      setResponses(result.message.data.answers)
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

  // States
  const [activeStep, setActiveStep] = useState(0)

  const handleNext = () => {
    setActiveStep(prevActiveStep => prevActiveStep + 1)
  }

  const handleBack = () => {
    setActiveStep(prevActiveStep => prevActiveStep - 1)
  }

  return (
    <Card>
      <CardHeader title='Please answer all the questions' />
      <CardContent>
        <StepperWrapper>
          <Stepper activeStep={activeStep} orientation='vertical'>
            {questions.map((question, index) => (
              <Step key={index} className={classNames({ active: activeStep === index })}>
                <StepLabel StepIconComponent={StepperCustomDot}>
                  <div className='step-label'>
                    <Typography className='step-number'>{`0${index + 1}`}</Typography>
                    <div>
                      <Typography className='step-title'>{question.question_code}</Typography>
                    </div>
                  </div>
                </StepLabel>
                <StepContent>
                  <FormControl key={question.question_id} component='fieldset' margin='normal' fullWidth>
                    <FormLabel component='legend' style={{ fontSize: '18px', fontWeight: 'bold' }}>
                      {question.question_title}
                    </FormLabel>

                    {/* Render Single Choice Questions */}
                    {question.question_type === 'Single Choice' && (
                      <RadioGroup
                        value={kycInfo.kyc_submission_id ? responses[question.question_id] : ''}
                        onChange={e => handleSingleChoiceChange(question.question_id, e.target.value)}
                      >
                        {question.answers.map(answer => (
                          <FormControlLabel
                            key={answer.answer_code}
                            value={answer.answer}
                            control={<Radio color='primary' />}
                            label={answer.answer}
                            style={{ marginBottom: '10px' }} // Interline spacing
                            disabled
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
                        disabled
                        value={kycInfo.kyc_submission_id ? responses[question.question_id] : ''}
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
                                checked={
                                  kycInfo.kyc_submission_id
                                    ? responses[question.question_id]?.includes(answer.answer)
                                    : ''
                                }
                                disabled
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

                  <Typography color='text.primary'>{question.question_title}</Typography>
                  <div className='flex gap-4 mt-4'>
                    {index < questions.length - 1 && (
                      <Button variant='contained' onClick={handleNext} size='small'>
                        Next
                      </Button>
                    )}
                    <Button
                      size='small'
                      color='secondary'
                      variant='outlined'
                      onClick={handleBack}
                      disabled={index === 0}
                    >
                      Back
                    </Button>
                  </div>
                </StepContent>
              </Step>
            ))}
          </Stepper>
        </StepperWrapper>
      </CardContent>
    </Card>
  )
}

export default StepperVerticalWithNumbers
