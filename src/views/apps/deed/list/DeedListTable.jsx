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

import OptionMenu from '@core/components/option-menu'

import tableStyles from '@core/styles/table.module.css'

import { getDeedList } from '@/services/eligibility-check/useDeedDetailsData'

// Component Imports
import AddDeedDrawer from './AddDeedDrawer'
import TableFilters from './TableFilters'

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
const deedRoleObj = {
  admin: { icon: 'ri-vip-crown-line', color: 'error' },
  author: { icon: 'ri-computer-line', color: 'warning' },
  editor: { icon: 'ri-edit-box-line', color: 'info' },
  maintainer: { icon: 'ri-pie-chart-2-line', color: 'success' },
  subscriber: { icon: 'ri-user-3-line', color: 'primary' }
}

const deedStatusObj = {
  1: 'success',
  0: 'warning',
  null: 'secondary'
}

// Column Definitions
const columnHelper = createColumnHelper()

const DeedListTable = () => {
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
  const [pageIndex, setPageIndex] = useState(0) // Current page index
  const [pageSize, setPageSize] = useState(10) // Rows per page
  const [isLoading, setIsLoading] = useState(false) // Loading state

  // Fetch data from the server
  const fetchData = async () => {
    try {
      setIsLoading(true)

      const response = await getDeedList(filters, globalFilter, pageIndex, pageSize, sorting)

      const { data, meta } = response

      console.log('data', response)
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
        header: 'Deed number / Serial',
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
      columnHelper.accessor('adress', {
        header: 'City / Area ',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.deed_city}
              </Typography>
              <Typography variant='body2'> Deed area : {row.original.deed_area} m2</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('price', {
        header: 'Last Price Registred',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.last_price_registred} SAR
              </Typography>
              <Typography variant='body2'> Bursa Equitiy Price : {row.original.bursa_price} SAR </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('deed_split', {
        header: 'Split',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Chip
                variant='tonal'
                label={deedStatusObj[row.original.split_eligibility]}
                size='small'
                color={deedStatusObj[row.original.split_eligibility]}
                className='capitalize'
              />
              <Typography variant='body2'> Equity Percent : {row.original.equity_percent} %</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('loan_BBA', {
        header: 'Loan BBA',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Chip
                variant='tonal'
                label={row.original.deed_status}
                size='small'
                color={deedStatusObj[row.original.deed_status]}
                className='capitalize'
              />
              <Typography variant='body2'> Loan BBA : {row.original.loan_bba} SAR</Typography>
            </div>
          </div>
        )
      }),

      columnHelper.accessor('action', {
        header: 'Action',
        cell: ({ row }) => (
          <div className='flex items-center gap-0.5'>
            <IconButton size='small' onClick={() => setData(data?.filter(product => product.id !== row.original.id))}>
              <i className='ri-delete-bin-7-line text-textSecondary' />
            </IconButton>
            <IconButton size='small'>
              <Link href={getLocalizedUrl('/deeds/view/' + row.original.deed_number, locale)} className='flex'>
                <i className='ri-eye-line text-textSecondary' />
              </Link>
            </IconButton>
            <OptionMenu
              iconClassName='text-textSecondary'
              options={[
                // {
                //   text: 'Download',
                //   icon: 'ri-download-line'
                // },
                {
                  text: 'Request Eligibility',
                  icon: 'ri-edit-box-line'
                }
              ]}
            />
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
        <TableFilters setFilters={setFilters} />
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
              placeholder='Search Deed'
              className='max-sm:is-full'
            />
            <Button variant='contained' onClick={() => setAddDeedOpen(!addDeedOpen)} className='max-sm:is-full'>
              Add New Deed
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
          // count={table.getFilteredRowModel().rows.length}
          count={total} // Total results
          // page={table.getState().pagination.pageIndex}
          //rowsPerPage={table.getState().pagination.pageSize}
          rowsPerPage={pageSize} // Rows per page
          page={page} // Current page
          SelectProps={{
            inputProps: { 'aria-label': 'rows per page' }
          }}
          /*onPageChange={(_, page) => {
            table.setPageIndex(page)
          }}*/
          onPageChange={handlePageChange} // Handle page change
          /*onRowsPerPageChange={e => table.setPageSize(Number(e.target.value))}*/
          onRowsPerPageChange={handleRowsPerPageChange} // Handle rows per page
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
