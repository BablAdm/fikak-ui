// MUI Imports
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import InputAdornment from '@mui/material/InputAdornment'

// Component Imports
import DirectionalIcon from '@components/DirectionalIcon'

const StepIdConfirmation = ({ handleNext, handlePrev, dictionary, nationalId }) => {
  return (
    <>
      <div className='mbe-5'>
        <Typography variant='h4' className='mbe-1'>
          Validate Random Text
        </Typography>
        <Typography>Validate Random Text</Typography>
      </div>
      <Grid container spacing={12}>
        <Grid item xs={12} sm={12}>
          <TextField fullWidth label='RANDOM TEXT' disabled value={nationalId} />
        </Grid>

        <Grid item xs={12} className='flex justify-between'>
          <Button
            variant='outlined'
            color='secondary'
            onClick={handlePrev}
            startIcon={<DirectionalIcon ltrIconClass='ri-arrow-left-line' rtlIconClass='ri-arrow-right-line' />}
          >
            {dictionary['global'].previous}
          </Button>
          <Button
            variant='contained'
            onClick={handleNext}
            endIcon={<DirectionalIcon ltrIconClass='ri-arrow-right-line' rtlIconClass='ri-arrow-left-line' />}
          >
            {dictionary['global'].next}
          </Button>
        </Grid>
      </Grid>
    </>
  )
}

export default StepIdConfirmation
