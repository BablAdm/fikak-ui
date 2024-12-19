'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI IMports

import { useParams } from 'next/navigation'

import { TabContext, TabPanel } from '@mui/lab'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

// Next Imports
// MUI Imports
// Util Imports
// Util Imports

import { getSplitOffersByDeed } from '@/services/split-service/useSplitService'

import Checkbox from '@mui/material/Checkbox'
// React Imports

import Tab from '@mui/material/Tab'

import CustomTabList from '@core/components/mui/TabList'
import { createColumnHelper } from '@tanstack/react-table'

import OpenDialogOnElementClick from '@components/dialogs/OpenDialogOnElementClick'

import SharedTable from '@/components/layout/shared/SharedTable'

import OfferDialog from '@views/split-service/components/Offer/OfferDialog'

import formatNumbers from '@/utils/formatNumbers'
// React Imports
import { useMemo } from 'react'

// Next Imports

// MUI Imports
import { Tooltip } from '@mui/material'
import Alert from '@mui/material/Alert'
import Chip from '@mui/material/Chip'
import Fab from '@mui/material/Fab'
import TablePagination from '@mui/material/TablePagination'

// Third-party Imports

import SimulateOfferForm from './SimulateOfferForm'
// Column Definitions
const columnHelper = createColumnHelper()

const offerStatusColor = {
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

  const [offerStatus, setOfferStatus] = useState('')
  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  const fetchCurrentDeedData = async () => {
    try {
      //const result = await getDeedDetailsData(deedNumber)
      const response = await getSplitOffersByDeed(deedDetails.name)

      const { data, meta } = response

      setData(data)
      setTotal(meta.total_items) // Update total results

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
            {formatNumbers(locale, row.original.negociated_due_amount)}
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
    <Grid item xs={12} hidden={deedDetails?.deed_number == null}>
      <Grid xs={12} md={12}>
        <TabContext value={value}>
          <CustomTabList pill='true' onChange={handleChange} aria-label='customized tabs example'>
            <Tab
              value='1'
              label={dictionary.simulate.split_offer}
              icon={<i className='ri-pie-chart-2-line' />}
              iconPosition='start'
            />
            <Tab
              value='2'
              label={dictionary.simulate.loan_offer}
              icon={<i className='ri-exchange-dollar-line' />}
              iconPosition='start'
            />
            <Tab
              value='3'
              label={dictionary.split_service.offer.simulation_title}
              icon={<i className='ri-text-snippet' />}
              iconPosition='start'
            />
          </CustomTabList>
          <TabPanel value='1'>
            <Grid xs={12} md={12}>
              <div className='border rounded'>
                <CardContent className='flex flex-col gap-4'>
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
                </CardContent>
              </div>
            </Grid>
          </TabPanel>
          <TabPanel value='2'>
            <Grid xs={12} md={12}>
              <div className='border rounded'>
                <CardContent className='flex flex-col gap-4'>
                  <Grid xs={12} md={12}>
                    <Alert variant='filled' severity='info'>
                      TODO : Display here the bank offer for LBA
                    </Alert>
                    <>
                      {/* <SharedTable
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
                      /> */}
                    </>
                  </Grid>
                </CardContent>
              </div>
            </Grid>
          </TabPanel>
          <TabPanel value='3'>
            <SimulateOfferForm
              locale={locale}
              dictionary={dictionary}
              deedDetails={deedDetails}
              offer={bankSimulation}
              service='split'
            ></SimulateOfferForm>
          </TabPanel>
        </TabContext>
        {/* <SimulateOfferForm deedDetails={deedDetails} offer={bankSimulation} service='split'></SimulateOfferForm> */}
      </Grid>
    </Grid>
  )
}

export default DeedBankOffers
