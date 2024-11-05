// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import AccountAddress from './AccountAddress'

const Address = () => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <AccountAddress />
      </Grid>
    </Grid>
  )
}

export default Address
