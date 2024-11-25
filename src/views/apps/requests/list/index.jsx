'use client'
// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports

import EligibilityRequestListTable from './EligibilityRequestListTable'

const BankList = ({ dictionary }) => {
  const [refresh, setRefresh] = useState(true)

  useEffect(() => {
    console.log('refresh updated ..')
  }, [refresh])

  return (
    <Grid container spacing={6}>
      {/* <Grid item xs={12}>
        <AddBankDetails dictionary={dictionary} setRefresh={setRefresh}></AddBankDetails>
      </Grid> */}

      <Grid item xs={12}>
        <EligibilityRequestListTable dictionary={dictionary} setRefresh={setRefresh} refresh={refresh} />
      </Grid>
    </Grid>
  )
}

export default BankList
