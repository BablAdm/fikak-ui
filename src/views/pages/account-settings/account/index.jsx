// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import AccountDetails from './AccountDetails'
import AccountDelete from './AccountDelete'

const Account = ({ dictionary }) => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <AccountDetails dictionary={dictionary} />
      </Grid>
      <Grid item xs={12}>
        <AccountDelete dictionary={dictionary} />
      </Grid>
    </Grid>
  )
}

export default Account
