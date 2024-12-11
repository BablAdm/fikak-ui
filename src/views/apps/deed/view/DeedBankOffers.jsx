'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI IMports

import { useParams } from 'next/navigation'

import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

// Next Imports
// MUI Imports
// Util Imports
// Util Imports
import DirectionalIcon from '@components/DirectionalIcon'

import { updateBankSimulationData } from '@/services/simulate/useSimulatedData'
import { getSplitOffersByDeed } from '@/services/split-service/useSplitService'

import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
// React Imports

// MUI Imports

// Component Imports
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

// React Imports
import { useMemo } from 'react'

// Next Imports

// MUI Imports
import { Tooltip } from '@mui/material'
import Chip from '@mui/material/Chip'
import Fab from '@mui/material/Fab'
import TablePagination from '@mui/material/TablePagination'

// Third-party Imports

import { createColumnHelper } from '@tanstack/react-table'

import SharedTable from '@/components/layout/shared/SharedTable'

// Column Definitions
const columnHelper = createColumnHelper()

const offerStatus = {
  Pending: 'warning',
  'Customer Review': 'warning',
  Negociation: 'info',
  Accepted: 'success',
  Rejected: 'error'
}

//import { getUserLastActiveDeed } from '@/services/eligibility-check/useDeedDetailsData' // getDeedDetailsData,

const DeedBankOffers = ({ deedDetails, dictionary }) => {
  // Hooks
  const { lang: locale } = useParams()

  // States
  const [value, setValue] = useState('1')
  const [page, setPage] = useState(0) // Current page (0-indexed)
  const [total, setTotal] = useState(0) // Total number of results
  const [sorting, setSorting] = useState([]) // Sorting state
  const [globalFilter, setGlobalFilter] = useState('')
  const [pageSize, setPageSize] = useState(10) // Rows per page
  const [isLoading, setIsLoading] = useState(false) // Loading state

  const [filtersByStatus, setFiltersByStatus] = useState('')

  // States
  const [bankSimulation, setBankSimulation] = useState({})

  // States
  const [data, setData] = useState([]) //(...[tableData])

  const [error, setErrorState] = useState(null)

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  const updateBankSimulation = async () => {
    await updateBankSimulationData(deedDetails.name, bankSimulation)
    await fetchCurrentDeedData()
  }
  const fetchCurrentDeedData = async () => {
    try {
      //const result = await getDeedDetailsData(deedNumber)
      const response = await getSplitOffersByDeed(deedDetails.name)

      const { data, meta } = response

      setData(data)
      setTotal(meta.total_items) // Update total results
      debugger

      setBankSimulation(data[0])
    } catch (error) {
      console.log(error)
    } finally {
      // setLoading(false) // Stop loading after data is fetched or an error occurs
    }
  }
  useEffect(() => {
    fetchCurrentDeedData()
  }, [deedDetails, filtersByStatus, sorting, globalFilter, page, pageSize])

  // Handle pagination
  const handlePageChange = (event, newPage) => {
    setPage(newPage)
  }

  // Handle rows per page change
  const handleRowsPerPageChange = event => {
    setPageSize(parseInt(event.target.value, 10))
    setPage(0) // Reset to the first page
  }

  // Hooks

  const columns = useMemo(
    () => [
      {
        id: 'select',
        header: ({ table }) => (
          <Checkbox
            {...{
              checked: table.getIsAllRowsSelected(),
              indeterminate: table.getIsSomeRowsSelected(),
              onChange: table.getToggleAllRowsSelectedHandler()
            }}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            {...{
              checked: row.getIsSelected(),
              disabled: !row.getCanSelect(),
              indeterminate: row.getIsSomeSelected(),
              onChange: row.getToggleSelectedHandler()
            }}
          />
        )
      },
      columnHelper.accessor('offer_id', {
        header: dictionary.offers_list.offer_id,
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.offer_id}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('offer_date', {
        header: dictionary.offers_list.offer_date,
        cell: ({ row }) => (
          <Typography color='text.primary' className='font-medium'>
            {row.original.offer_date}
          </Typography>
        )
      }),
      columnHelper.accessor('negociated_due_amount', {
        header: dictionary.offers_list.negociated_due_amount,
        size: 20, // Specify the width in pixels
        cell: ({ row }) => (
          <Typography color='text.primary' className='font-medium'>
            {row.original.negociated_due_amount}
          </Typography>
        )
      }),
      columnHelper.accessor('mortgage_start_payment_date', {
        header: dictionary.offers_list.mortgage_start_payment_date,
        size: 5, // Specify the width in pixels
        cell: ({ row }) => (
          <Typography color='text.primary' className='font-medium'>
            {row.original.mortgage_start_payment_date}
          </Typography>
        )
      }),
      columnHelper.accessor('mortgage_installement', {
        header: dictionary.offers_list.mortgage_installement,
        size: 20, // Specify the width in pixels
        cell: ({ row }) => (
          <Typography color='text.primary' className='font-medium'>
            {row.original.mortgage_installement}
          </Typography>
        )
      }),

      columnHelper.accessor('new_mortgage_end_date', {
        header: dictionary.offers_list.new_mortgage_end_date,
        cell: ({ row }) => (
          <Typography color='text.primary' className='font-medium'>
            {row.original.new_mortgage_end_date}
          </Typography>
        )
      }),
      columnHelper.accessor('Status', {
        header: dictionary.offers_list.status,
        cell: ({ row }) => (
          <Chip
            variant='tonal'
            label={row.original.bank_offer_status}
            color={offerStatus[row.original.bank_offer_status]}
            size='small'
            className='capitalize'
          />
        )
      }),

      columnHelper.accessor('action', {
        header: dictionary.offers_list.action,
        cell: ({ row }) => (
          <div className='flex gap-4 items-center flex-wrap'>
            {row.original.bank_offer_status === 'Customer Review' && (
              <Tooltip title={dictionary.offers_list.actions.negociate} arrow>
                <Fab color='indo' aria-label='edit' size='small'>
                  <i className='ri-file-list-line' />
                </Fab>
              </Tooltip>
            )}

            {row.original.bank_offer_status === 'Customer Review' && (
              <Tooltip title={dictionary.offers_list.actions.accept} arrow>
                <Fab color='success' aria-label='accept' size='small'>
                  <i className='ri-file-list-line' />
                </Fab>
              </Tooltip>
            )}

            {row.original.bank_offer_status === 'Customer Review' && (
              <Tooltip title={dictionary.offers_list.actions.reject} arrow>
                <Fab color='error' aria-label='edit' size='small'>
                  <i className='ri-file-list-line' />
                </Fab>
              </Tooltip>
            )}
          </div>
        ),
        enableSorting: false
      })
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, data]
  )

  return (
    <Grid item xs={12} hidden={deedDetails?.deed_number == null}>
      <Grid container>
        <Grid item xs={12}>
          <div className='mbe-5'>
            <Typography>Bank Simulation Data</Typography>
          </div>
        </Grid>
        <Grid xs={12} md={12}>
          <Grid container spacing={6}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label='Negociation Due Amount'
                placeholder='Negociation Due Amount'
                aria-readonly='true'
                onChange={e => setBankSimulation({ ...bankSimulation, negociated_due_amount: e.target.value })}
                value={bankSimulation?.negociated_due_amount}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label='Mortgage Number Month'
                placeholder='Mortgage Number Month'
                aria-readonly='true'
                onChange={e => setBankSimulation({ ...bankSimulation, mortgage_number_months: e.target.value })}
                value={bankSimulation?.mortgage_number_months}
              />
            </Grid>
            <Grid item xs={6}>
              <AppReactDatepicker
                showYearDropdown
                showMonthDropdown
                selected={bankSimulation?.end_date_of_new_mortgage || null} // Ensure a valid date or null
                placeholderText='MM/DD/YYYY'
                onChange={date => setBankSimulation({ ...bankSimulation, end_date_of_new_mortgage: date })}
                customInput={<TextField fullWidth label='New Mortgage End Date' placeholder='MM-DD-YYYY' />}
              />
            </Grid>
            <Grid item xs={6}>
              <AppReactDatepicker
                showYearDropdown
                showMonthDropdown
                selected={bankSimulation?.mortgage_start_payment_date || null} // Ensure a valid date or null
                placeholderText='MM/DD/YYYY'
                onChange={date => setBankSimulation({ ...bankSimulation, mortgage_start_payment_date: date })}
                customInput={<TextField fullWidth label='Mortgage Start Payment Date' placeholder='MM-DD-YYYY' />}
              />
            </Grid>
            <Grid item xs={6}>
              <FormControlLabel
                label='Create new loan'
                control={
                  <Checkbox
                    onChange={e => setBankSimulation({ ...bankSimulation, new_loan: e.target.value })}
                    defaultChecked={bankSimulation?.is_real_estate_mortgaged}
                    name='color-primary'
                  />
                }
              />
            </Grid>
            <Grid item xs={6}></Grid>
            <Grid item xs={6}>
              <div className='flex items-center justify-between'>
                <Button
                  variant='outlined'
                  color='secondary'
                  onClick={updateBankSimulation}
                  startIcon={<DirectionalIcon ltrIconClass='ri-settings-3-line' rtlIconClass='ri-settings-3-line' />}
                >
                  Simulate Bank Response with Current data
                </Button>
              </div>
            </Grid>
          </Grid>
        </Grid>

        <Grid xs={12} md={12}>
          <>
            <SharedTable
              dictionary={dictionary}
              columns={columns}
              data={data}
              sorting={sorting}
              setSorting={setSorting}
              globalFilter={globalFilter}
              setGlobalFilter={setGlobalFilter}
              isLoading={isLoading}
            />
            <TablePagination
              rowsPerPageOptions={[10, 25, 50]}
              component='div'
              className='border-bs'
              count={total} // Total results
              rowsPerPage={pageSize} // Rows per page
              page={page} // Current page
              onPageChange={handlePageChange} // Handle page change
              onRowsPerPageChange={handleRowsPerPageChange} // Handle rows per page
              labelRowsPerPage={dictionary.lists.row_per_page}
              labelDisplayedRows={({ from, to, count, page }) =>
                `${dictionary.lists.page} ${page + 1} ${dictionary.lists.of} ${Math.ceil(count / pageSize)}`
              }
            />
          </>
        </Grid>
      </Grid>
    </Grid>
  )
}

export default DeedBankOffers
