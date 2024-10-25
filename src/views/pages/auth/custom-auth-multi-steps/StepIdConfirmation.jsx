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
import { styled } from '@mui/system'

// Component Imports
import DirectionalIcon from '@components/DirectionalIcon'

const SmallTextField = styled(TextField)({
  width: '50px', // Small width for two characters
  textAlign: 'center', // Center text inside
  '& .MuiInputBase-input': {
    textAlign: 'center',
    fontWeight: 'bold' // Center the text
  },
  '& .MuiInputBase-input:hover': {
    color: 'white' // Change text color to white on hover
  },
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: 'green' // Set the border color to green
    },

    '&:hover fieldset': {
      borderColor: 'darkgreen' // Darker green on hover
    },
    '&.Mui-focused fieldset': {
      borderColor: 'green' // Keep green border on focus
    }
  }
})

const StepIdConfirmation = ({ handleNext, handlePrev, dictionary, nationalId }) => {
  return (
    <>
      <div className='mbe-5'>
        <Typography variant='h4' className='mbe-1'>
          {dictionary['signup'].validateMessage}
        </Typography>
      </div>
      <Grid container spacing={2} justifyContent='center' alignItems='center'>
        <Grid item>
          <SmallTextField
            variant='outlined'
            disabled
            bold
            value={nationalId}
            inputProps={{
              maxLength: 2 // Limit input to two characters
            }}
          />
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
