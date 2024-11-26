'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

// Next Imports
import Link from 'next/link'
import { useParams } from 'next/navigation'

// MUI Imports
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import Checkbox from '@mui/material/Checkbox'
import Fab from '@mui/material/Fab'
import Tooltip from '@mui/material/Tooltip'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import TablePagination from '@mui/material/TablePagination'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'

// Third-party Imports
import { rankItem } from '@tanstack/match-sorter-utils'
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table'
import classnames from 'classnames'

import tableStyles from '@core/styles/table.module.css'

import { getEligibilityRequests } from '@/services/eligibility-check/useEligibilityResult'

// Component Imports
//import AddEligibilityRequestDrawer from './AddEligibilityRequestDrawer'

// Util Imports
import { getLocalizedUrl } from '@/utils/i18n'

// Style Imports

// Styled Components
const Icon = styled('i')({})

const fuzzyFilter = (row, columnId, value, addMeta) => {
  // Rank the item
  const itemRank = rankItem(row.getValue(columnId), value)

  // Store the itemRank info
  addMeta({
    itemRank
  })

  // Return if the item should be filtered in/out
  return itemRank.passed
}

const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  // States
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])
  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value)
    }, debounce)

    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
}

// Vars
const requestStatus = {
  PENDING: 'secondary',
  'Not Eligible': 'error',
  'Eligible For Loan': 'success',
  'Eligible For Split': 'info',
  'Not Requested Yet': 'warning'
}

const steps = {
  0: 'Personal Details',
  1: 'KYC',
  2: 'Deed Details',
  3: 'Bank Details',
  4: 'Eligibility Result'
// Vars
const requestStatus = {
  PENDING: 'secondary',
  'Not Eligible': 'error',
  'Eligible For Loan': 'success',
  'Eligible For Split': 'info',
  'Not Requested Yet': 'warning'
}

// Column Definitions
const columnHelper = createColumnHelper()

const EligibilityRequestListTable = ({ dictionary, refresh, setRefresh }) => {
  // States
  const [addEligibilityRequestOpen, setAddEligibilityRequestOpen] = useState(false)
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState([]) //(...[tableData])
  // const [filteredData, setFilteredData] = useState(data)

  const [page, setPage] = useState(0) // Current page (0-indexed)
  const [total, setTotal] = useState(0) // Total number of results
  const [sorting, setSorting] = useState([]) // Sorting state
  const [globalFilter, setGlobalFilter] = useState('')
  const [filters, setFilters] = useState({})
  const [pageIndex, setPageIndex] = useState(0) // Current page index
  const [pageSize, setPageSize] = useState(10) // Rows per page
  const [isLoading, setIsLoading] = useState(false) // Loading state

  // Fetch data from the server
  const fetchData = async () => {
    try {
      setIsLoading(true)

      const response = await getEligibilityRequests()

      const { data, meta } = response.message

      setData(data)
      setTotal(data.length)

      // setTotal(meta.total_items) // Update total results
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Fetch data when the component mounts or pagination changes
  useEffect(() => {
    if (refresh) {
      fetchData()
      setRefresh(false)
    }
  }, [sorting, globalFilter, filters, page, pageSize, refresh])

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
  const { lang: locale } = useParams()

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
      columnHelper.accessor('request_id', {
        header: 'Request ID',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.request_id}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('request_id', {
        header: 'Number Of Deeds',
      columnHelper.accessor('request_deeds', {
        header: 'Request Deed',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.requested_deeds}
                {row.original.requested_deeds.map((item, index) => (
                  <div key={index} className='flex items-center justify-between gap-4 mlb-4'>
                    <div className='flex flex-grow items-center gap-5'>
                      <div className='flex-grow'>
                        <Link href={getLocalizedUrl('/deeds/view/' + item.deed_name, locale)} className='flex'>
                          <Typography className='font-medium' color='text.primary'>
                            {item.deed_number}
                          </Typography>
                        </Link>
                      </div>
                      <div>
                        <Chip
                          variant='tonal'
                          label={item.deed_status}
                          size='small'
                          color={requestStatus[item.deed_status]}
                          className='capitalize'
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('request_data', {
        header: 'Request Date ',
      columnHelper.accessor('account_description', {
        header: 'Request Date ',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.submission_date}
                {row.original.submission_date}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('wizard_step', {
        header: 'Wizard Step',
      columnHelper.accessor('wizard_step', {
        header: 'Wizard Step',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {steps[row.original.wizard_step]}
              </Typography>
            </div>
          </div>
        )
      }),

      columnHelper.accessor('action', {
        header: 'Action',
        cell: ({ row }) => (
          <div className='flex items-center gap-0.5'>
            <Tooltip title='View Request' arrow>
              <Fab color='secondary' aria-label='edit' size='small'>
                <Link
                  href={getLocalizedUrl('/eligibility-check?request_id=' + row.original.request_id, locale)}
                  className='flex'
                >
                  <i className='ri-file-list-line' />
                </Link>
              </Fab>
            </Tooltip>
          </div>
        ),
        enableSorting: false
      })
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, data]
  )

  const table = useReactTable({
    data: data,
    columns,
    filterFns: {
      fuzzy: fuzzyFilter
    },
    state: {
      sorting,
      rowSelection,
      globalFilter
    },
    onSortingChange: setSorting,
    initialState: {
      pagination: {
        pageSize: 10
      }
    },
    enableRowSelection: true, //enable row selection for all rows
    // enableRowSelection: row => row.original.age > 18, // or enable row selection conditionally per row
    globalFilterFn: fuzzyFilter,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues()
  })

  return (
    <>
      <Card>
        <CardHeader title='Filters' className='pbe-4' />
        <Divider />
        <div className='flex justify-between gap-4 p-5 flex-col items-start sm:flex-row sm:items-center'>
          <Button
            color='secondary'
            variant='outlined'
            startIcon={<i className='ri-upload-2-line' />}
            className='max-sm:is-full'
          >
            Export
          </Button>
          <div className='flex items-center gap-x-4 max-sm:gap-y-4 flex-col max-sm:is-full sm:flex-row'>
            <DebouncedInput
              value={globalFilter ?? ''}
              onChange={value => setGlobalFilter(String(value))}
              placeholder='Search EligibilityRequest'
              className='max-sm:is-full'
            />
            {/* <Button variant='contained' onClick={() => setAddEligibilityRequestOpen(!addEligibilityRequestOpen)} className='max-sm:is-full'>
              Add New EligibilityRequest
            </Button> */}
          </div>
        </div>
        <div className='overflow-x-auto'>
          <table className={tableStyles.table}>
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th key={header.id}>
                      {header.isPlaceholder ? null : (
                        <>
                          <div
                            className={classnames({
                              'flex items-center': header.column.getIsSorted(),
                              'cursor-pointer select-none': header.column.getCanSort()
                            })}
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            {{
                              asc: <i className='ri-arrow-up-s-line text-xl' />,
                              desc: <i className='ri-arrow-down-s-line text-xl' />
                            }[header.column.getIsSorted()] ?? null}
                          </div>
                        </>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            {isLoading ? (
              <tbody>
                <tr>
                  <td colSpan={columns.length} style={{ textAlign: 'center' }}>
                    <br></br>
                    Loading...
                    <br></br>
                    <br></br>
                    <Grid item xs={12}>
                      <CircularProgress />
                    </Grid>
                  </td>
                </tr>
              </tbody>
            ) : table.getFilteredRowModel().rows.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
                    No data available
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody>
                {table
                  .getRowModel()
                  .rows.slice(0, table.getState().pagination.pageSize)
                  .map(row => {
                    return (
                      <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
                        {row.getVisibleCells().map(cell => (
                          <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                        ))}
                      </tr>
                    )
                  })}
              </tbody>
            )}
          </table>
        </div>
        <TablePagination
          rowsPerPageOptions={[10, 25, 50]}
          component='div'
          className='border-bs'
          count={table.getFilteredRowModel().rows.length}
          // count={total} // Total results
          page={table.getState().pagination.pageIndex}
          rowsPerPage={table.getState().pagination.pageSize}
          //rowsPerPage={pageSize} // Rows per page
          // page={page} // Current page
          SelectProps={{
            inputProps: { 'aria-label': 'rows per page' }
          }}
          onPageChange={(_, page) => {
            table.setPageIndex(page)
          }}
          //onPageChange={handlePageChange} // Handle page change
          onRowsPerPageChange={e => table.setPageSize(Number(e.target.value))}

          //onRowsPerPageChange={handleRowsPerPageChange} // Handle rows per page
        />
      </Card>
      {/* <AddEligibilityRequestDrawer
        open={addEligibilityRequestOpen}
        handleClose={() => setAddEligibilityRequestOpen(!addEligibilityRequestOpen)}
        userData={data}
        setData={setData}
      /> */}
    </>
  )
}

export default EligibilityRequestListTable
