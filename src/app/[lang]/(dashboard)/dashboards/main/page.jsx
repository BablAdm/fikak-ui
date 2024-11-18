// MUI Imports
import Grid from '@mui/material/Grid'

// Components Imports
import Welcome from '@views/dashboards/crm/Welcome'

// Data Imports

import { getDictionary } from '@/utils/getDictionary'

const DashboardMain = async ({ params }) => {
  // Vars

  const dictionary = await getDictionary(params.lang)

  return (
    <Grid container spacing={6}>
      <Grid item xs={12} md={4}>
        <Welcome dictionary={dictionary} />
      </Grid>
    </Grid>
  )
}

export default DashboardMain
