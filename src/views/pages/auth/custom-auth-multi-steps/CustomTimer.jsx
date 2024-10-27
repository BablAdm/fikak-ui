import React, { useState, useEffect } from 'react'

import { Typography } from '@mui/material'

const CountdownTimer = ({ dictionary }) => {
  // Set initial time in seconds (3 minutes = 180 seconds)
  const [timeLeft, setTimeLeft] = useState(180)

  useEffect(() => {
    // Only start countdown if timeLeft is greater than 0
    if (timeLeft > 0) {
      // Set up a timer that counts down every second
      const timer = setInterval(() => {
        setTimeLeft(prevTime => prevTime - 1)
      }, 1000)

      // Clear interval on component unmount
      return () => clearInterval(timer)
    }
  }, [timeLeft])

  // Format time in mm:ss
  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60)
    const seconds = timeLeft % 60

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <Typography variant='h5'>{dictionary['signup']['timeLeft']}</Typography>
      <Typography variant='h4' color={timeLeft > 10 ? 'textPrimary' : 'error'}>
        {formatTime()}
      </Typography>
    </div>
  )
}

export default CountdownTimer
