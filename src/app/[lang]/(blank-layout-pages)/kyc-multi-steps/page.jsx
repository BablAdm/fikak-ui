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

// Third-party Imports
import { toast } from 'react-toastify'

import classNames from 'classnames'

// Component Imports
import StepperWrapper from '@core/styles/stepper'

import StepperCustomDot from '@components/stepper-dot'

import { getKYCQuestions } from '@/services/kyc/usegetKYCQuestions'

import { submitKYC } from '@/services/kyc/useSubmitKYC'

// Vars
const steps = [
  {
    title: 'Account Details',
    subtitle: 'Enter your Account Details',
    description:
      'Chocolate cookie lollipop toffee candy canes marzipan liquorice chocolate. Cake gummi bears dessert lollipop apple pie candy. Candy pie sesame snaps lollipop biscuit chocolate cake fruitcake apple pie. Toffee carrot cake biscuit oat cake jujubes fruitcake biscuit gummi bears. Cake carrot cake jujubes sugar plum pastry gummi bears gingerbread icing. Lemon drops pie cake. Halvah marzipan bonbon gingerbread cupcake pastry gummi bears cake jujubes.'
  },
  {
    title: 'Personal Info',
    subtitle: 'Setup Information',
    description:
      'Lemon drops ice cream danish macaroon bear claw cookie. Liquorice ice cream chocolate bar pastry chocolate bar candy. Caramels candy canes marshmallow soufflé biscuit tart fruitcake tiramisu. Gummi bears icing gingerbread pastry bonbon gummies candy canes pastry. Candy canes chocolate chupa chups cake cheesecake apple pie halvah dessert. Chupa chups wafer tootsie roll fruitcake lemon drops cookie donut topping powder.'
  },
  {
    title: 'Social Links',
    subtitle: 'Add Social Links',
    description:
      'Jelly lollipop halvah bear claw jujubes macaroon candy canes. Soufflé halvah lollipop liquorice macaroon powder. Cookie topping pastry oat cake caramels bonbon. Sesame snaps sweet cookie macaroon soufflé pudding. Chocolate donut macaroon muffin donut biscuit marzipan halvah. Bear claw biscuit chocolate cake chupa chups oat cake bear claw cupcake tiramisu apple pie. Carrot cake bear claw marshmallow sweet pudding toffee.'
  }
]

const StepperVerticalWithNumbers = () => {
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

      toast.success('Completed All Steps!!')
    } catch (error) {
      console.error('Error submitting responses:', error)
    }

    console.log('Submitted Responses:', data)

    // Process form submission logic
  }

  // States
  const [activeStep, setActiveStep] = useState(0)

  const handleNext = event => {
    setActiveStep(prevActiveStep => prevActiveStep + 1)

    if (activeStep === steps.length - 1) {
      handleSubmit(event)
    }
  }

  const handleBack = () => {
    setActiveStep(prevActiveStep => prevActiveStep - 1)
  }

  const handleReset = () => {
    setActiveStep(0)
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

                  <Typography color='text.primary'>{question.question_title}</Typography>
                  <div className='flex gap-4 mt-4'>
                    <Button variant='contained' onClick={handleNext} size='small'>
                      {index === steps.length - 1 ? 'Finish' : 'Next'}
                    </Button>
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
        {activeStep === steps.length && (
          <div className='mt-2'>
            <Typography color='text.primary'>All steps are completed!</Typography>
            <Button variant='contained' onClick={handleReset} size='small' className='mt-2'>
              Reset
            </Button>
          </div>
        )}
        {activeStep !== steps.length && (
          <Button variant='contained' onClick={handleReset} size='small' className='mt-2 ml-2'>
            Skip
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export default StepperVerticalWithNumbers
