import { useEffect, useMemo, useState } from 'react'

// MUI Imports

// React Imports

import CircularProgress from '@mui/material/CircularProgress'
import LinearProgress from '@mui/material/LinearProgress'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'

// MUI Imports
import Checkbox from '@mui/material/Checkbox'
import { Alert } from '@mui/material'

import Tooltip from '@mui/material/Tooltip'
import Fab from '@mui/material/Fab'

// Third-party Imports
import { rankItem } from '@tanstack/match-sorter-utils'

import ConfirmationDialog from '@components/dialogs/confirmation-dialog'

import Loader from '@core/components/loader'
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

import CustomerNegociation from './components/CustomerNegociation'

import DirectionalIcon from '@/components/DirectionalIcon'

import formatNumbers from '@/utils/formatNumbers'

import { getLbaServiceResult, createBankLbaRequest } from '@/services/lba-service/useLBAService'

// Component Imports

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

// Vars

const requestStatusColor = {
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

const columnHelper = createColumnHelper()

const SplitServiceResult = ({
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
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState([]) //(...[tableData])
  // const [filteredData, setFilteredData] = useState(data)

  const [sorting, setSorting] = useState([]) // Sorting state
  const [globalFilter, setGlobalFilter] = useState('')
  const [isLoading, setIsLoading] = useState(false) // Loading state

  const [open, setOpen] = useState(false)
  const [userInput, setUserInput] = useState(false)
  const [openConfirmation, setOpenConfirmation] = useState(false)
  const [secondDialog, setSecondDialog] = useState(false)

  const [offerData, setOfferData] = useState({})

  const [maxValue, setMaxValue] = useState({
    maxLoan: 0,
    maxEquity: 100,
    waseeraFees: 0,
    maxLoanPercent: 0,
    currentMakrketPrice: 0
  })

  // Fetch data from the server
  const fetchData = async () => {
    try {
      setIsLoading(true)

      if (splitServiceRequest != null) {
        const response = await getLbaServiceResult(splitServiceRequest)
        const { data, meta, status } = response

        setData(data)
        setMaxValue({
          maxLoan: data[0].loan_amount,
          maxEquity: data[0].equity_percent * 100,
          waseeraFees: data[0].waseera_fees,
          maxLoanPercent: data[0].max_loan_percent,
          currentMakrketPrice: data[0].bursa_price
        })
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      if (splitServiceRequest != null) {
        setIsLoading(false)
      }
    }
  }

  // Fetch data when the component mounts or pagination changes
  useEffect(() => {
    fetchData()
  }, [requestStatus])

  // Pass this function to ConfirmationDialog, to call deactivateAccount
  const handleDialogConfirm = async value => {
    setIsLoading(true)

    if (value) {
      try {
        const response = await createBankLbaRequest(splitServiceRequest, paramDeedId, offerData) // Call the deactivation API

        if (response.status === true) {
          setRequestStatus('Offer')
        }

        setUserInput(response.status)
      } catch (error) {
        console.error('Error creating bank split request:', error)
      }

      setOpen(false) // Close the dialog
      setOpenConfirmation(false)
    }

    setSecondDialog(true)
    setIsLoading(false)
  }

  const handleSubmitCustomerOffer = async value => {
    setOfferData(value)
    setOpenConfirmation(true)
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
        header: dictionary.elresult.evaluation_price,
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <div className='flex flex-col'>
              <Typography color='text.primary' className='font-medium'>
                {formatNumbers(locale, row.original.bursa_price)}
              </Typography>
              <Typography variant='body2'> {formatNumbers(locale, row.original.last_price_registred)} </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('possible_loan', {
        header: dictionary.elresult.possible_loan,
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
        header: dictionary.elresult.Equity,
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
                label={row.original.status}
                size='small'
                color={requestStatusColor[row.original.status]}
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
                <Fab
                  style={styles.customFab}
                  color={requestStatusColor[row.original.status]}
                  aria-label='edit'
                  size='small'
                >
                  <i style={styles.icon} className='ri-time-line' />
                </Fab>
              </Tooltip>
            )}

            {row.original.status === 'Eligible For Loan' && (
              <Tooltip title={dictionary.loan_service.proceed} arrow>
                <Fab
                  disabled={['Offer', 'Accepted', 'Rejected'].includes(requestStatus)}
                  style={styles.customFab}
                  onClick={() => setOpen(true)} // Set the open state to true
                  color={requestStatusColor[row.original.status]} // Dynamically set the color
                  aria-label='edit'
                  size='small'
                >
                  <i style={styles.icon} className='ri-coins-line' />
                </Fab>
              </Tooltip>
            )}

            {row.original.status === 'Not Eligible' && (
              <Tooltip title='Not Eligible' arrow>
                <Fab
                  style={styles.customFab}
                  color={requestStatusColor[row.original.status]}
                  aria-label='edit'
                  size='small'
                >
                  <i style={styles.icon} className='ri-forbid-line' />
                </Fab>
              </Tooltip>
            )}

            {row.original.status === 'Not Requested Yet' && (
              <Tooltip title='Add Request' arrow>
                <Fab
                  style={styles.customFab}
                  color={requestStatusColor[row.original.status]}
                  aria-label='edit'
                  size='small'
                >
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
    [data, requestStatus]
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

  if (isLoading) return <Loader visible={isLoading} />

  return (
    <>
      <div>
        <Grid item xs={12} className='flex flex-col gap-6'>
          <Typography variant='h4' className='mbe-1'>
            <i className='ri-newspaper-line text-[28px]'></i> {dictionary.split_service.split_service_result_title}
          </Typography>
        </Grid>
        <Grid item md={6} xs={12} mb={4}>
          <Alert variant='outlined' severity='success'>
            {dictionary.elresult.eligibility_sccuess}
          </Alert>
        </Grid>

        <CustomerNegociation
          handleSubmitCustomerOffer={handleSubmitCustomerOffer}
          open={open}
          setOpen={setOpen}
          dictionary={dictionary}
          maxValue={maxValue}
          setMaxValue={setMaxValue}
          locale={locale}
        />

        <ConfirmationDialog
          open={openConfirmation}
          setOpen={setOpenConfirmation}
          dictionary={dictionary}
          type='delete-account'
          onConfirm={handleDialogConfirm}
          secondDialog={secondDialog}
          setSecondDialog={setSecondDialog}
          userInput={userInput}
          label={dictionary.dialogs.message1}
          successLabel={dictionary.dialogs.message3}
          cancelledLabel={dictionary.dialogs.request_cancelled}
        />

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

        <Grid item xs={12} mt={4}>
          <div className='flex items-center justify-between'>
            <Button
              variant='outlined'
              color='secondary'
              onClick={handlePrev}
              startIcon={<DirectionalIcon ltrIconClass='ri-arrow-left-line' rtlIconClass='ri-arrow-right-line' />}
            >
              {dictionary.global.previous}
            </Button>
            <Button
              variant='contained'
              color={activeStep === steps.length - 1 ? 'success' : 'primary'}
              onClick={handleNext}
              endIcon={
                activeStep === steps.length - 1 ? (
                  <i className='ri-check-line' />
                ) : (
                  <DirectionalIcon ltrIconClass='ri-arrow-right-line' rtlIconClass='ri-arrow-left-line' />
                )
              }
            >
              {dictionary.global.next}
            </Button>
          </div>
        </Grid>
      </div>
    </>
  )
}

export default SplitServiceResult
