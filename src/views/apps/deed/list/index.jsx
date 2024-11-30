// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import DeedListCards from './DeedListCards'
import DeedListTable from './DeedListTable'

const DeedList = ({ dictionary }) => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <DeedListCards dictionary={dictionary} />
      </Grid>

      <Grid item xs={12}>
        <DeedListTable dictionary={dictionary} />
      </Grid>
    </Grid>
  )
}

export default DeedList
