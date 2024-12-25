'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

// MUI Imports
import { Tooltip } from '@mui/material'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import Fab from '@mui/material/Fab'
import TablePagination from '@mui/material/TablePagination'
import Typography from '@mui/material/Typography'

// Third-party Imports

import { createColumnHelper } from '@tanstack/react-table'

import OpenDialogOnElementClick from '@components/dialogs/OpenDialogOnElementClick'

import SharedTable from '@/components/layout/shared/SharedTable'

import { getLbaServiceOffers } from '@/services/lba-service/useLBAService'

import OfferDialog from './OfferDialog'

import formatNumbers from '@/utils/formatNumbers'
// Util Imports
import { getInitials } from '@/utils/getInitials'
// Component Imports
import CustomAvatar from '@core/components/mui/Avatar'
import { useColorScheme } from '@mui/material/styles'
// Third-party Imports
import classnames from 'classnames'
// Column Definitions
const columnHelper = createColumnHelper()

const offerStatusColor = {
  Pending: 'warning',
  'Customer Review': 'warning',
  Negociation: 'info',
  Accepted: 'success',
  Rejected: 'error'
}

const OfferDetails = ({
  steps,
  activeStep,
  handleNext,
  handlePrev,
  dictionary,
  paramDeedId,
  setIsConditionSubmitted,
  requestStatus,
  isConditionSubmitted,
  splitServiceRequest,
  setSplitServiceRequest,
  setRequestStatus,
  locale
}) => {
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

  const [offerStatus, setOfferStatus] = useState('')

  const [offerSettings, setOfferSettings] = useState({})

  // Fetch data from the server
  const fetchData = async () => {
    try {
      setIsLoading(true)

      const response = await getLbaServiceOffers(
        splitServiceRequest,
        filtersByStatus,
        globalFilter,
        page,
        pageSize,
        sorting
      )

      const { data, meta, settings } = response

      setOfferSettings(settings)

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
  }, [filtersByStatus, sorting, globalFilter, page, pageSize, offerStatus])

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
  const { mode } = useColorScheme()
  const getBankLogo = params => {
    const { bankLogo, bankName } = params

    if (bankLogo) {
      return (
        <CustomAvatar
          src={process.env.NEXT_PUBLIC_FRAPPE_BASE_URL + bankLogo}
          variant='rounded'
          className={classnames('is-[150px] bs-[70px]', {
            'bg-white': mode === 'dark',
            'bg-actionHover': mode === 'light'
          })}
        />
      )
    } else {
      return (
        <CustomAvatar skin='light' size={34}>
          {getInitials(bankName)}
        </CustomAvatar>
      )
    }
  }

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
      columnHelper.accessor('Bank', {
        header: 'Bank',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            {getBankLogo({ bankLogo: row.original.logo, bankName: row.original.name })}
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.fullName}
              </Typography>
              <Typography variant='body2'>{row.original.username}</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('bank', {
        header: 'bank',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {row.original.name}
              </Typography>
            </div>
          </div>
        )
      }),
      // columnHelper.accessor('offer_id', {
      //   header: dictionary.offers_list.offer_id,
      //   cell: ({ row }) => (
      //     <div className='flex items-center gap-3'>
      //       <div className='flex flex-col'>
      //         <Typography color='text.primary' className='font-medium'>
      //           {row.original.offer_id}
      //         </Typography>
      //       </div>
      //     </div>
      //   )
      // }),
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
            {formatNumbers(locale, row.original.negociated_loan_amount)}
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
            {formatNumbers(locale, row.original.mortgage_installement)}
          </Typography>
        )
      }),
      columnHelper.accessor('Status', {
        header: dictionary.offers_list.status,
        cell: ({ row }) => (
          <Chip
            variant='tonal'
            label={row.original.bank_offer_status}
            color={offerStatusColor[row.original.bank_offer_status]}
            size='small'
            className='capitalize'
          />
        )
      }),

      columnHelper.accessor('action', {
        header: dictionary.offers_list.action,
        cell: ({ row }) => (
          <div className='flex gap-4 items-center flex-wrap'>
            <OpenDialogOnElementClick
              element={Fab}
              elementProps={{
                color: 'primary',
                'aria-label': 'edit',
                size: 'small',
                children: (
                  <Tooltip title={dictionary.navigation.preview} arrow>
                    <i className='ri-chat-3-line' />
                  </Tooltip>
                )
              }}
              dialog={OfferDialog}
              dialogProps={{
                dictionary: dictionary,
                status: row.original.bank_offer_status,
                OfferData: row.original,
                offerSettings: offerSettings,
                setOfferStatus: setOfferStatus,
                locale: locale,
                onConfirm: () => console.log('Offer Rejected')
              }}
            />
          </div>
        ),
        enableSorting: false
      })
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, offerStatus]
  )

  return (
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
  )
}

export default OfferDetails
