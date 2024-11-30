// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import CardContent from '@mui/material/CardContent'
import FormControl from '@mui/material/FormControl'
import Grid from '@mui/material/Grid'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'

const TableFilters = ({ setFilters, dictionary }) => {
  // States
  const [isEligible, setIsEligible] = useState('')
  const [isSplit, setIsSplit] = useState('')
  const [isLoanBBA, setIsLoanBBA] = useState('')

  useEffect(() => {
    // const filteredData = tableData?.filter(deed => {
    //   if (isEligible && deed.isEligible !== isEligible) return false
    //   if (isSplit && deed.currentIsSplit !== isSplit) return false
    //   if (isLoanBBA && deed.isLoanBBA !== isLoanBBA) return false

    //   return true
    // })
    var filters = {}

    if (isEligible && isEligible !== '') {
      filters.isEligible = isEligible
    }

    if (isSplit && isSplit !== '') {
      filters.isSplit = isSplit
    }

    if (isLoanBBA && isLoanBBA !== '') {
      filters.isLoanBBA = isLoanBBA
    }

    setFilters(filters)
  }, [isEligible, isSplit, isLoanBBA, setFilters])

  return (
    <CardContent>
      <Grid container spacing={5}>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel id='isEligible-select'>{dictionary.deedList.eligibility_request_status}</InputLabel>
            <Select
              fullWidth
              id='select-isEligible'
              value={isEligible}
              onChange={e => setIsEligible(e.target.value)}
              label={dictionary.deedList.eligibility_request_status}
              labelId='isEligible-select'
              inputProps={{ placeholder: dictionary.deedList.eligibility_request_status }}
            >
              <MenuItem value=''>{dictionary.deedList.all_status}</MenuItem>
              <MenuItem value='NEW'>{dictionary.deedList.no_requested_yet}</MenuItem>
              <MenuItem value='Eligible For Split'>{dictionary.deedList.eligible_for_split}</MenuItem>
              <MenuItem value='Eligible For Loan'>{dictionary.deedList.eligible_for_loan}</MenuItem>
              <MenuItem value='Not Eligible'>{dictionary.deedList.not_eligible}</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        {/* <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel id='isSplit-select'>Split by Mortgage status</InputLabel>
            <Select
              fullWidth
              id='deedSplit'
              value={isSplit}
              onChange={e => setIsSplit(e.target.value)}
              label='Split by Mortgage status'
              labelId='isSplit-select'
              inputProps={{ placeholder: 'Split by Mortgage status' }}
            >
              <MenuItem value=''>All status</MenuItem>
              <MenuItem value='eligible'>Eligible</MenuItem>
              <MenuItem value='not_eligible'>Not Eligible</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel id='isLoanBBA-select'>Loan BBA Status</InputLabel>
            <Select
              fullWidth
              id='select-isLoanBBA'
              label='Loan BBA Status'
              value={isLoanBBA}
              onChange={e => setIsLoanBBA(e.target.value)}
              labelId='Loan BBA Status'
              inputProps={{ placeholder: 'Loan BBA Status' }}
            >
              <MenuItem value=''>All status</MenuItem>
              <MenuItem value='eligible'>Eligible</MenuItem>
              <MenuItem value='not_eligible'>Not Eligible</MenuItem>
            </Select>
          </FormControl>
        </Grid> */}
      </Grid>
    </CardContent>
  )
}

export default TableFilters
