'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports

import EligibilityRequestListTable from './EligibilityRequestListTable'

const RequestsList = ({ dictionary }) => {
  const [refresh, setRefresh] = useState(true)

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <EligibilityRequestListTable dictionary={dictionary} setRefresh={setRefresh} refresh={refresh} />
      </Grid>
    </Grid>
  )
}

export default RequestsList
