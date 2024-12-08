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
  const [service, setService] = useState('')
  const [mortgage, setMortgage] = useState('')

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

    if (service && service !== '') {
      filters.service = service
    }
    if (mortgage && mortgage !== '') {
      filters.mortgage = mortgage
    }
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
  }, [isEligible, isSplit, isLoanBBA, setFilters, service, mortgage])

  return (
    <CardContent>
      <Grid container spacing={5}>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel id='service-select'>{dictionary.deedList.service_filter}</InputLabel>
            <Select
              fullWidth
              id='select-service'
              value={service}
              onChange={e => setService(e.target.value)}
              label={dictionary.deedList.service_filter}
              labelId='service-select'
              inputProps={{ placeholder: dictionary.deedList.service_filter }}
            >
              <MenuItem value=''>{dictionary.deedList.all_status}</MenuItem>
              <MenuItem value='NEW'>{dictionary.deedList.no_requested_yet}</MenuItem>
              <MenuItem value='Eligibility Check'>{dictionary.deedList['Eligibility Check']}</MenuItem>
              <MenuItem value='Split Service'>{dictionary.deedList['Split Service']}</MenuItem>
              <MenuItem value='Asset-Backed Loan'>{dictionary.deedList['Asset-Backed Loan']}</MenuItem>
            </Select>
          </FormControl>
        </Grid>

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
              {/* <MenuItem value='NEW'>{dictionary.deedList.no_requested_yet}</MenuItem> */}
              <MenuItem value='Eligible For Split'>{dictionary.deedList.eligible_for_split}</MenuItem>
              <MenuItem value='Eligible For Loan'>{dictionary.deedList.eligible_for_loan}</MenuItem>
              <MenuItem value='Not Eligible'>{dictionary.deedList.not_eligible}</MenuItem>
              <MenuItem value='Waiting For Payment'>{dictionary.deedList['Waiting For Payment']}</MenuItem>
              <MenuItem value='Paid'>{dictionary.deedList['Paid']}</MenuItem>
              <MenuItem value='Waiting For Evaluation'>{dictionary.deedList['Waiting For Evaluation']}</MenuItem>
              <MenuItem value='Evaluated'>{dictionary.deedList['Evaluated']}</MenuItem>
              <MenuItem value='Asset-Backed Loan'>{dictionary.deedList['Asset-Backed Loan']}</MenuItem>
              <MenuItem value='Offer'>{dictionary.deedList['Offer']}</MenuItem>
              <MenuItem value='Accepted'>{dictionary.deedList['Accepted']}</MenuItem>
              <MenuItem value='Rejected'>{dictionary.deedList['Rejected']}</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel id='mortgage-select'>{dictionary.deedList.has_mortgage}</InputLabel>
            <Select
              fullWidth
              id='select-mortgage'
              value={mortgage}
              onChange={e => setMortgage(e.target.value)}
              label={dictionary.deedList.has_mortgage}
              labelId='mortgage-select'
              inputProps={{ placeholder: dictionary.deedList.has_mortgage }}
            >
              <MenuItem value=''>{dictionary.deedList.all_status}</MenuItem>
              <MenuItem value='1'>{dictionary.deedList.is_mortgage}</MenuItem>
              <MenuItem value='0'>{dictionary.deedList.no_mortgage}</MenuItem>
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
