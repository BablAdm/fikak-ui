// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import DeedListCards from './DeedListCards'
import DeedListTable from './DeedListTable'

const DeedList = ({ dictionary, locale }) => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <DeedListCards dictionary={dictionary} locale={locale} />
      </Grid>

      <Grid item xs={12}>
        <DeedListTable dictionary={dictionary} locale={locale} />
      </Grid>
    </Grid>
  )
}

export default DeedList
