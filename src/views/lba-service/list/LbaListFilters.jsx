// React Imports

// MUI Imports
import CardContent from '@mui/material/CardContent'
import FormControl from '@mui/material/FormControl'
import Grid from '@mui/material/Grid'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'

const LbaListFilters = ({ filtersByStatus, setFiltersByStatus, dictionary }) => {
  return (
    <CardContent>
      <Grid container spacing={5}>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel id='isEligible-select'>
              {dictionary.split_request_list.filter_by_status.eligibility_request_status}
            </InputLabel>
            <Select
              fullWidth
              id='select-status-filter'
              value={filtersByStatus}
              defaultValue=''
              onChange={e => setFiltersByStatus(e.target.value)}
              label={dictionary.split_request_list.filter_by_status.eligibility_request_status}
              labelId='isEligible-select'
              inputProps={{ placeholder: dictionary.split_request_list.filter_by_status.eligibility_request_status }}
            >
              <MenuItem value=''>{dictionary.split_request_list.filter_by_status.all}</MenuItem>
              <MenuItem value='Pending'>{dictionary.split_request_list.filter_by_status.pending}</MenuItem>
              <MenuItem value='Waiting For Payment'>
                {dictionary.split_request_list.filter_by_status.waiting_for_payment}
              </MenuItem>
              <MenuItem value='Paid'>{dictionary.split_request_list.filter_by_status.paid}</MenuItem>
              <MenuItem value='Waiting For Evaluation'>
                {dictionary.split_request_list.filter_by_status.waiting_for_evaluation}
              </MenuItem>
              <MenuItem value='Evaluated'>{dictionary.split_request_list.filter_by_status.evaluated}</MenuItem>
              <MenuItem value='Offer'>{dictionary.split_request_list.filter_by_status.offer}</MenuItem>
              <MenuItem value='Accepted'>{dictionary.split_request_list.filter_by_status.accepted}</MenuItem>
              <MenuItem value='Rejected'>{dictionary.split_request_list.filter_by_status.rejected}</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </CardContent>
  )
}

export default LbaListFilters
