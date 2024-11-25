// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import DeedListCards from './DeedListCards'
import DeedListTable from './DeedListTable'

const DeedList = () => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <DeedListCards />
      </Grid>

      <Grid item xs={12}>
        <DeedListTable />
      </Grid>
    </Grid>
  )
}

export default DeedList
