// MUI Imports
import Grid from '@mui/material/Grid'

// Components Imports
import Welcome from '@views/dashboards/crm/Welcome'

// Data Imports
import { getUserData } from '@/app/server/actions'

const DashboardMain = async () => {
  // Vars
  const data = await getUserData()

  return (
    <Grid container spacing={6}>
      <Grid item xs={12} md={4}>
        <Welcome />
      </Grid>
    </Grid>
  )
}

export default DashboardMain
