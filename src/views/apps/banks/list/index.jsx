// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import BankListTable from './BankListTable'

const BankList = () => {
  return (
    <Grid container spacing={6}>
      {/* <Grid item xs={12}>
        <div>LIST BANK</div>
      </Grid> */}

      <Grid item xs={12}>
        <BankListTable />
      </Grid>
    </Grid>
  )
}

export default BankList
