'use client'

// React Imports

// MUI IMports

import { useState } from 'react'

import Grid from '@mui/material/Grid'

// React Imports

import SimulateOfferForm from '@views/apps/deed/view/SimulateOfferForm'

const OfferSimulation = ({
  dictionary,
  paramDeedId,

  locale
}) => {
  // States
  const [bankSimulation, setBankSimulation] = useState({})

  // States
  const [deedDetails, setDeedDetails] = useState({ name: paramDeedId })

  return (
    <Grid container>
      <Grid xs={12} md={12}>
        <SimulateOfferForm
          deedDetails={deedDetails}
          offer={bankSimulation}
          locale={locale}
          dictionary={dictionary}
          service='loan'
        ></SimulateOfferForm>
      </Grid>
    </Grid>
  )
}

export default OfferSimulation
