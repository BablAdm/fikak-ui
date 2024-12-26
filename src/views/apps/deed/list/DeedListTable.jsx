'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

// Next Imports
import Link from 'next/link'

// MUI Imports
import tableStyles from '@core/styles/table.module.css'
import { Tooltip } from '@mui/material'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import Fab from '@mui/material/Fab'
import Grid from '@mui/material/Grid'
import Switch from '@mui/material/Switch'
import TablePagination from '@mui/material/TablePagination'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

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

import { getDeedList } from '@/services/eligibility-check/useDeedDetailsData'

// Component Imports
import AddDeedDrawer from './AddDeedDrawer'
import TableFilters from './TableFilters'

// Util Imports
import { getLocalizedUrl } from '@/utils/i18n'

import formatNumbers from '@/utils/formatNumbers'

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
  'Not Eligible': 'error',
  PENDING: 'warning',
  Pending: 'warning',
  'Eligible For Split': 'info',
  'Not Requested Yet': 'warning',
  'Waiting For Evaluation': 'warning',
  'Waiting For Payment': 'warning',
  'Eligible For Loan': 'success',
  Paid: 'success',
  Evaluated: 'success',
  Accepted: 'success'
}

// Column Definitions
const columnHelper = createColumnHelper()

const DeedListTable = ({ dictionary, locale }) => {
  // States
  const [addDeedOpen, setAddDeedOpen] = useState(false)
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState([]) //(...[tableData])
  // const [filteredData, setFilteredData] = useState(data)

  const [page, setPage] = useState(0) // Current page (0-indexed)
  const [total, setTotal] = useState(0) // Total number of results
  const [sorting, setSorting] = useState([]) // Sorting state
  const [globalFilter, setGlobalFilter] = useState('')
  const [filters, setFilters] = useState({})
  const [pageSize, setPageSize] = useState(10) // Rows per page
  const [isLoading, setIsLoading] = useState(false) // Loading state

  // Fetch data from the server
  const fetchData = async () => {
    try {
      setIsLoading(true)

      const response = await getDeedList(filters, globalFilter, page, pageSize, sorting)

      const { data, meta } = response

      setData(data)
      setTotal(meta.total_items) // Update total results
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Fetch data when the component mounts or pagination changes
  useEffect(() => {
    fetchData()
  }, [sorting, globalFilter, filters, page, pageSize])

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
      columnHelper.accessor('deed_number', {
        header: dictionary.deed.deed_number,
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.deed_number}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('deed_serial', {
        header: dictionary.deed.deed_serial,
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.deed_serial}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('adress', {
        header: dictionary.deedList.adress,
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.deed_city} - {row.original.deed_region}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('area', {
        header: dictionary.deed.deed_area,
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {formatNumbers(locale, row.original.deed_area, 'decimal')}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('has_mortgage', {
        header: dictionary.deedList.has_mortgage,
        cell: ({ row }) => <Switch defaultChecked={row.original.is_real_estate_mortgaged} disabled color='success' />
      }),
      columnHelper.accessor('Status', {
        header: dictionary.deedList.Status,
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Chip
                variant='tonal'
                label={
                  row.original.service && row.original.service != ''
                    ? dictionary.deedList[row.original.service]
                    : dictionary.deedList['no_requested_yet']
                }
                size='small'
                className='capitalize mlb-1'
              />
              {row.original.service && (
                <Chip
                  variant='tonal'
                  label={dictionary.deedList[row.original.service_status]}
                  size='small'
                  color={requestStatus[row.original.service_status]}
                  className='capitalize'
                />
              )}
            </div>
          </div>
        )
      }),

      columnHelper.accessor('action', {
        header: dictionary.deedList.action,
        cell: ({ row }) => (
          <div className='flex gap-4 items-center flex-wrap'>
            {((row.original.service === 'Eligibility Check' && row.original.service_status === 'Eligible For Split') ||
              (row.original.service === 'Split Service' &&
                row.original.service_status != 'Not Eligible' &&
                row.original.service_status != 'Accepted')) && (
              <Tooltip title={dictionary.deedList.split_service} arrow>
                <Fab color={requestStatus[row.original.status]} aria-label='edit' size='small'>
                  <Link
                    href={getLocalizedUrl('/split-service/details?deed_id=' + row.original.deed_id, locale)}
                    className='flex'
                  >
                    <i className='ri-pie-chart-2-line' />
                  </Link>
                </Fab>
              </Tooltip>
            )}

            {((row.original.service === 'Eligibility Check' && row.original.service_status === 'Eligible For Loan') ||
              row.original.service === 'Asset-Backed Loan' ||
              (row.original.service === 'Split Service' && row.original.service_status == 'Accepted')) && (
              <Tooltip title={dictionary.deedList.a_b_l} arrow>
                <Fab color={requestStatus[row.original.service_status]} aria-label='edit' size='small'>
                  <Link
                    href={getLocalizedUrl('/lba-service/details?deed_id=' + row.original.deed_id, locale)}
                    className='flex'
                  >
                    <i className='ri-exchange-dollar-line' />
                  </Link>
                </Fab>
              </Tooltip>
            )}
            {row.original.status === 'PENDING' && (
              <Tooltip title={dictionary.deedList.view_request} arrow>
                <Fab color={requestStatus[row.original.status]} aria-label='edit' size='small'>
                  <Link
                    href={getLocalizedUrl('/eligibility-check/details?deed_id=' + row.original.deed_id, locale)}
                    className='flex'
                  >
                    <i className='ri-file-list-line' />
                  </Link>
                </Fab>
              </Tooltip>
            )}
            {row.original.service_status === 'Not Eligible' && (
              <Tooltip title={dictionary.deedList.not_eligible} arrow>
                <Fab color={requestStatus[row.original.service_status]} aria-label='edit' size='small'>
                  <i className='ri-forbid-line' />
                </Fab>
              </Tooltip>
            )}

            {row.original.service == null && (
              <Tooltip title={dictionary.deedList.add_request} arrow>
                <Fab color={requestStatus[row.original.service_status]} aria-label='edit' size='small'>
                  <Link
                    href={getLocalizedUrl('/eligibility-check/details?deed_id=' + row.original.deed_id, locale)}
                    className='flex'
                  >
                    {' '}
                    <i className='ri-file-add-line' />
                  </Link>
                </Fab>
              </Tooltip>
            )}

            {/* <Tooltip title={dictionary.deedList.delete_deed} arrow>
              <Fab
                color='error'
                aria-label='delete'
                size='small'
                onClick={() => setData(data?.filter(deed => deed.id !== row.original.id))}
              >
                <i className='ri-delete-bin-7-line' />
              </Fab>
            </Tooltip> */}
            <Tooltip title={dictionary.deedList.view_deed} arrow>
              <Fab color='info' aria-label='view' size='small'>
                <Link href={getLocalizedUrl('/deeds/view/' + row.original.deed_id, locale)} className='flex'>
                  <i className='ri-eye-line' />
                  {row.original.service == null}
                </Link>
              </Fab>
            </Tooltip>

            {/* <IconButton size='small' onClick={() => setData(data?.filter(product => product.id !== row.original.id))}>
              <i className='ri-delete-bin-7-line text-textSecondary' />
            </IconButton>

            <CustomIconButton aria-label='capture screenshot' color='success' variant='contained'>
              <Link href={getLocalizedUrl('/deeds/view/' + row.original.deed_number, locale)} className='flex'>
                <i className='ri-eye-line text-textSecondary' />
              </Link>
            </CustomIconButton> */}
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
        <CardHeader title={dictionary.deedList.filters} className='pbe-4' />
        <TableFilters setFilters={setFilters} dictionary={dictionary} />
        <Divider />
        <div className='flex justify-between gap-4 p-5 flex-col items-start sm:flex-row sm:items-center'>
          <Button
            color='secondary'
            variant='outlined'
            startIcon={<i className='ri-upload-2-line' />}
            className='max-sm:is-full'
          >
            {dictionary.deedList.export}
          </Button>
          <div className='flex items-center gap-x-4 max-sm:gap-y-4 flex-col max-sm:is-full sm:flex-row'>
            <DebouncedInput
              value={globalFilter ?? ''}
              onChange={value => setGlobalFilter(String(value))}
              placeholder={dictionary.deedList.search_deed}
              className='max-sm:is-full'
            />
            <Button variant='contained' onClick={() => setAddDeedOpen(!addDeedOpen)} className='max-sm:is-full'>
              {dictionary.deedList.add_new_deed}
            </Button>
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
                    {dictionary.deedList.loading}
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
                    {dictionary.deedList.no_data}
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
      </Card>
      <AddDeedDrawer
        open={addDeedOpen}
        handleClose={() => setAddDeedOpen(!addDeedOpen)}
        userData={data}
        setData={setData}
      />
    </>
  )
}

export default DeedListTable
