'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

// Next Imports
import Link from 'next/link'

// MUI Imports
import { Tooltip } from '@mui/material'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import Fab from '@mui/material/Fab'
import TablePagination from '@mui/material/TablePagination'
import Typography from '@mui/material/Typography'

// Third-party Imports

import { createColumnHelper } from '@tanstack/react-table'

import LbaListFilters from './LbaListFilters'

import SharedTable from '@/components/layout/shared/SharedTable'

import { getLBARequestsList } from '@/services/lba-service/useLBAService'

import { getLocalizedUrl } from '@/utils/i18n'

// Vars
const requestStatus = {
  PENDING: 'secondary',
  'Waiting For Payment': 'warning',
  Paid: 'info',
  'Waiting For Evaluation': 'info',
  Evaluated: 'info',
  Offer: 'warning',
  Accepted: 'success',
  Rejected: 'error'
}

// Column Definitions
const columnHelper = createColumnHelper()

const LbaList = ({ dictionary, locale }) => {
  // States
  const [data, setData] = useState([]) //(...[tableData])
  // const [filteredData, setFilteredData] = useState(data)

  const [page, setPage] = useState(0) // Current page (0-indexed)
  const [total, setTotal] = useState(0) // Total number of results
  const [sorting, setSorting] = useState([]) // Sorting state
  const [globalFilter, setGlobalFilter] = useState('')
  const [pageSize, setPageSize] = useState(10) // Rows per page
  const [isLoading, setIsLoading] = useState(false) // Loading state

  const [filtersByStatus, setFiltersByStatus] = useState('')

  // Fetch data from the server
  const fetchData = async () => {
    try {
      setIsLoading(true)

      const response = await getLBARequestsList(filtersByStatus, globalFilter, page, pageSize, sorting)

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
  }, [filtersByStatus, sorting, globalFilter, page, pageSize])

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
      columnHelper.accessor('request_id', {
        header: dictionary.split_request_list.request_id,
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

      columnHelper.accessor('address', {
        header: dictionary.deedList.adress,
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.location_description} - {row.original.deed_city}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('request_date', {
        header: dictionary.split_request_list.request_date,
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.request_date}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('Status', {
        header: dictionary.deedList.Status,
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
        header: dictionary.deedList.action,
        cell: ({ row }) => (
          <div className='flex gap-4 items-center flex-wrap'>
            <Tooltip title={dictionary.deedList.view_request} arrow>
              <Fab color='primary' aria-label='edit' size='small'>
                <Link
                  href={getLocalizedUrl('/lba-service/details?deed_id=' + row.original.deed_id, locale)}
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

  return (
    <>
      <Card>
        <CardHeader title={dictionary.split_request_list.title} className='pbe-4' />
        <LbaListFilters
          filtersByStatus={filtersByStatus}
          setFiltersByStatus={setFiltersByStatus}
          dictionary={dictionary}
        />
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
      </Card>
    </>
  )
}

export default LbaList
