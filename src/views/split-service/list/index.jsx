'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports

import SplitServiceList from './SplitServiceList'

const SplitRequestList = ({ dictionary, locale }) => {
  const [refresh, setRefresh] = useState(true)

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <SplitServiceList dictionary={dictionary} locale={locale} setRefresh={setRefresh} refresh={refresh} />
      </Grid>
    </Grid>
  )
}

export default SplitRequestList
