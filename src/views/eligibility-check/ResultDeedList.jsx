'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'
import * as React from 'react'

import Link from 'next/link'
import { useParams } from 'next/navigation'

import TableFilters from '@views/apps/deed/list/TableFilters'

// MUI Imports
import Popover from '@mui/material/Popover'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import Fab from '@mui/material/Fab'
import Grid from '@mui/material/Grid'
import TablePagination from '@mui/material/TablePagination'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import LinearProgress from '@mui/material/LinearProgress'
import Tooltip from '@mui/material/Tooltip'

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

import { getLocalizedUrl } from '@/utils/i18n'

// Component Imports
import { getEligibilityResult } from '@/services/eligibility-check/useEligibilityResult'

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
  PENDING: 'secondary',
  'Not Eligible': 'error',
  'Eligible For Loan': 'success',
  'Eligible For Split': 'info',
  'Not Requested Yet': 'warning'
}

const styles = {
  customFab: {
    width: '30px',
    height: '30px',
    minHeight: '30px',
    fontSize: '14px'
  },
  icon: {
    fontSize: '16px'
  }
}

// Column Definitions
const columnHelper = createColumnHelper()

const ResultDeedList = ({ requestId, dictionary, paramDeedId }) => {
  // States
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

      if (requestId != null) {
        const response = await getEligibilityResult(requestId, filters, globalFilter, page, pageSize, sorting)

        const { data, meta } = response.message

        setData(data)
        setTotal(meta.total_items) // Update total results
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      if (requestId != null) {
        setIsLoading(false)
      }
    }
  }

  // Fetch data when the component mounts or pagination changes
  useEffect(() => {
    fetchData()
  }, [sorting, globalFilter, filters, page, pageSize, requestId])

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
      columnHelper.accessor('deed_number', {
        header: dictionary.elresult.deed_number,
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.deed_number}
              </Typography>
              <Typography variant='body2'>{row.original.deed_serial} </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('address', {
        header: dictionary.elresult.adress,
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.deed_city}
              </Typography>
              <Typography variant='body2'>
                {' '}
                {formatNumbers(locale, row.original.deed_area, 'decimal')} {dictionary.global.meter_square}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('price', {
        header: () => {
          const [anchorEl, setAnchorEl] = useState(null)

          const handlePopoverOpen = event => {
            setAnchorEl(event.currentTarget)
          }

          const handlePopoverClose = () => {
            setAnchorEl(null)
          }

          const open = Boolean(anchorEl)

          return (
            <div className='flex items-center gap-2'>
              <span>{dictionary.elresult.price}</span>
              <i
                className='ri-information-line text-gray-500 cursor-pointer'
                aria-owns={open ? 'mouse-over-popover' : undefined}
                aria-haspopup='true'
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
              ></i>
              <Popover
                id='mouse-over-popover'
                sx={{
                  pointerEvents: 'none' // Makes it hoverable
                }}
                open={open}
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left'
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left'
                }}
                onClose={handlePopoverClose}
                disableRestoreFocus
              >
                <Typography sx={{ p: 1, backgroundColor: 'white', color: 'black', borderRadius: '4px' }}>
                  {dictionary.elresult.pricing_popover}
                </Typography>
              </Popover>
            </div>
          )
        },
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {formatNumbers(locale, row.original.bursa_price)}
              </Typography>
              <Typography variant='body2'> {formatNumbers(locale, row.original.last_price_registred)}</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('possible_loan', {
        header: () => {
          const [anchorEl, setAnchorEl] = useState(null)

          const handlePopoverOpen = event => {
            setAnchorEl(event.currentTarget)
          }

          const handlePopoverClose = () => {
            setAnchorEl(null)
          }

          const open = Boolean(anchorEl)

          return (
            <div className='flex items-center gap-2'>
              <span>{dictionary.elresult.possible_loan}</span>
              <i
                className='ri-information-line text-gray-500 cursor-pointer'
                aria-owns={open ? 'mouse-over-popover' : undefined}
                aria-haspopup='true'
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
              ></i>
              <Popover
                id='mouse-over-popover'
                sx={{
                  pointerEvents: 'none' // Makes it hoverable
                }}
                open={open}
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left'
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left'
                }}
                onClose={handlePopoverClose}
                disableRestoreFocus
              >
                <Typography sx={{ p: 1, backgroundColor: 'white', color: 'black', borderRadius: '4px' }}>
                  {dictionary.elresult.loan_max_popover}
                </Typography>
              </Popover>
            </div>
          )
        },
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {formatNumbers(locale, row.original.loan_amount.toFixed(0))}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('Equity', {
        header: () => {
          const [anchorEl, setAnchorEl] = useState(null)

          const handlePopoverOpen = event => {
            setAnchorEl(event.currentTarget)
          }

          const handlePopoverClose = () => {
            setAnchorEl(null)
          }

          const open = Boolean(anchorEl)

          return (
            <div className='flex items-center gap-2'>
              <span>{dictionary.elresult.Equity}</span>
              <i
                className='ri-information-line text-gray-500 cursor-pointer'
                aria-owns={open ? 'mouse-over-popover' : undefined}
                aria-haspopup='true'
                onMouseEnter={handlePopoverOpen}
                onMouseLeave={handlePopoverClose}
              ></i>
              <Popover
                id='mouse-over-popover'
                sx={{
                  pointerEvents: 'none' // Makes it hoverable
                }}
                open={open}
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left'
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left'
                }}
                onClose={handlePopoverClose}
                disableRestoreFocus
              >
                <Typography sx={{ p: 1, backgroundColor: 'white', color: 'black', borderRadius: '4px' }}>
                  {dictionary.elresult.equity_percent_popover}
                </Typography>
              </Popover>
            </div>
          )
        },
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <LinearProgress
                color='primary'
                value={row.original.equity_percent.toFixed(2) * 100}
                variant='determinate'
                className='is-20'
              />
              <Typography color='text.primary'>{`${formatNumbers(locale, row.original.equity_percent.toFixed(2), 'percent')}`}</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('Status', {
        header: dictionary.elresult.Status,
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Chip
                variant='tonal'
                label={row.original.status_label}
                size='small'
                color={requestStatus[row.original.status]}
                className='capitalize'
              />
            </div>
          </div>
        )
      }),

      columnHelper.accessor('action', {
        header: dictionary.elresult.action,
        cell: ({ row }) => (
          <div className='flex gap-4 items-center flex-wrap'>
            {row.original.status === 'PENDING' && (
              <Tooltip title='Pending' arrow>
                <Fab style={styles.customFab} color={requestStatus[row.original.status]} aria-label='edit' size='small'>
                  <i style={styles.icon} className='ri-time-line' />
                </Fab>
              </Tooltip>
            )}

            {row.original.status === 'Eligible For Split' && (
              <Tooltip title='Split Service' arrow>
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

            {row.original.status === 'Eligible For Loan' && (
              <Tooltip title='Asset-Backed Loan Service' arrow>
                <Fab style={styles.customFab} color={requestStatus[row.original.status]} aria-label='edit' size='small'>
                  <Link
                    href={getLocalizedUrl('/lba-service/details?deed_id=' + row.original.deed_id, locale)}
                    className='flex'
                  >
                    <i style={styles.icon} className='ri-exchange-dollar-line' />
                  </Link>
                </Fab>
              </Tooltip>
            )}

            {row.original.status === 'Not Eligible' && (
              <Tooltip title='Not Eligible' arrow>
                <Fab style={styles.customFab} color={requestStatus[row.original.status]} aria-label='edit' size='small'>
                  <i style={styles.icon} className='ri-forbid-line' />
                </Fab>
              </Tooltip>
            )}

            {row.original.status === 'Not Requested Yet' && (
              <Tooltip title='Add Request' arrow>
                <Fab style={styles.customFab} color={requestStatus[row.original.status]} aria-label='edit' size='small'>
                  <i style={styles.icon} className='ri-file-add-line' />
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
      <div>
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
          rowsPerPageOptions={[2, 4, 10, 25, 50]}
          component='div'
          className='border-bs'
          count={total} // Total results
          rowsPerPage={pageSize} // Rows per page
          page={page} // Current page
          labelRowsPerPage={dictionary.lists.row_per_page}
          labelDisplayedRows={({ from, to, count, page }) =>
            `${dictionary.lists.page} ${page + 1} ${dictionary.lists.of} ${Math.ceil(count / pageSize)}`
          }
          onPageChange={handlePageChange} // Handle page change
          onRowsPerPageChange={handleRowsPerPageChange} // Handle rows per page
        />
      </div>
    </>
  )
}

export default ResultDeedList
