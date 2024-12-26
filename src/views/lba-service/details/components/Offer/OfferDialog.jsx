'use client'

import { useState } from 'react'

// MUI Imports
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Divider from '@mui/material/Divider'
import Button from '@mui/material/Button'
import DialogActions from '@mui/material/DialogActions'
import ConfirmationDialog from '@components/dialogs/confirmation-dialog'

// Third-party Imports
import classnames from 'classnames'

// Component Imports
import CustomAvatar from '@core/components/mui/Avatar'

import Loader from '@core/components/loader'

import { updateBankOfferStatus } from '@/services/lba-service/useLBAService'

import CustomerNegociation from '../CustomerNegociation'

import OfferInfo from './OfferInfo'

const OfferDialog = ({ offerSettings, OfferData, dictionary, open, setOpen, locale, setOfferStatus }) => {
  // Vars
  const options = [
    {
      color: 'warning',
      icon: 'ri-chat-3-line',
      title: dictionary.split_service.offer.offer_dialog.negociate,
      subtitle: dictionary.split_service.offer.offer_dialog.negociate_subtitle
    },
    {
      color: 'success',
      icon: 'ri-check-line',
      title: dictionary.split_service.offer.offer_dialog.accept,
      subtitle: dictionary.split_service.offer.offer_dialog.accept_subtitle
    },
    {
      color: 'error',
      icon: 'ri-close-line',
      title: dictionary.split_service.offer.offer_dialog.reject,
      subtitle: dictionary.split_service.offer.offer_dialog.reject_subtitle
    }
  ]

  const handleClose = () => {
    setOpen(false)
  }

  const [actionsVisible, setActionsVisible] = useState(OfferData.bank_offer_status === 'Customer Review')

  const [openConfirmDialog, setOpenConfirmDialog] = useState(false)

  const [openNegociation, setOpenNegociation] = useState(false)

  const [submitedStatus, setSubmitedStatus] = useState('')

  const [userInput, setUserInput] = useState(false)

  const [secondDialog, setSecondDialog] = useState(false)

  const [cancelLabel, setCancelLabel] = useState(false)
  const [successLabel, setSuccessLabel] = useState(false)
  const [isLoading, setIsLoading] = useState(false) // Loading state

  const [loanOfferData, setLoanOfferData] = useState({})

  const [maxValue, setMaxValue] = useState({
    maxLoan: offerSettings.loan_amount,
    maxEquity: offerSettings.equity_percent * 100,
    waseeraFees: offerSettings.waseera_fees,
    maxLoanPercent: offerSettings.max_loan_percent,
    currentMakrketPrice: offerSettings.bursa_price
  })

  const handleUpdateBankOfferStatus = async status => {
    setIsLoading(true)

    if (status) {
      try {
        const response = await updateBankOfferStatus(
          OfferData.bank_request_id,
          OfferData.offer_id,
          submitedStatus,
          loanOfferData
        )

        if (response.status == false) {
          setUserInput(false)
          setCancelLabel(response.message)
          setOfferStatus(submitedStatus)
        } else {
          setActionsVisible(false)
          setSuccessLabel(response.message)
          setUserInput(true)
        }
      } catch (error) {
        setUserInput(false)
      }
    }

    setIsLoading(false)
    setSecondDialog(true)
  }

  const handleDialogConfirm = status => {
    setSubmitedStatus(status)

    if (status === 'Negociation') {
      setOpenNegociation(true)
    } else {
      setOpenConfirmDialog(true)
    }
  }

  const handleSubmitCustomerOffer = async value => {
    setLoanOfferData(value)
    setOpenConfirmDialog(true)
  }

  if (isLoading) return <Loader visible={isLoading} />

  return (
    <Dialog fullWidth open={open} onClose={() => setOpen(false)} maxWidth='sx' scroll='body'>
      <DialogTitle variant='h2' className='flex gap-2 flex-col text-center sm:pbs-8  sm:pli-16'>
        {dictionary.split_service.offer.offer_dialog.title}
      </DialogTitle>
      <DialogContent className='flex flex-col gap-2 pbs-0 sm:pli-8 sm:pbe-8'>
        <IconButton onClick={() => setOpen(false)} className='absolute block-start-4 inline-end-4'>
          <i className='ri-close-line text-textSecondary' />
        </IconButton>
        <Grid container spacing={6}>
          {options?.map((option, index) => (
            <Grid item xs={12} md={4} key={index}>
              <div className='flex items-center flex-col gap-4'>
                <CustomAvatar
                  className='bs-[66px] is-[44px] sm:bs-[66px] sm:is-[68px]'
                  color={option.color}
                  skin='light'
                >
                  {typeof option.icon === 'string' ? (
                    <i className={classnames('text-[25px] sm:text-[32px]', option.icon)} />
                  ) : (
                    option.icon
                  )}
                </CustomAvatar>
                <div className='flex flex-col gap-2 text-center'>
                  <Typography className='font-medium' color='text.primary'>
                    {option.title}
                  </Typography>
                  <Typography>{option.subtitle}</Typography>
                </div>
              </div>
            </Grid>
          ))}
        </Grid>
        <Divider className='mbs-6' />
        <div className='flex flex-col gap-5'>
          <OfferInfo OfferData={OfferData} dictionary={dictionary} locale={locale} />
        </div>
      </DialogContent>

      <DialogActions className='justify-center pbs-0 sm:pbe-16 sm:pli-16'>
        {actionsVisible && (
          <>
            <Button variant='contained' onClick={() => handleDialogConfirm('Accepted')} type='submit'>
              {dictionary.split_service.offer.offer_dialog.accept}
            </Button>

            <Button variant='contained' color='error' onClick={() => handleDialogConfirm('Rejected')} type='submit'>
              {dictionary.split_service.offer.offer_dialog.reject}
            </Button>

            {/* <Button variant='contained' color='info' type='submit' onClick={() => handleDialogConfirm('Negociation')}>
              {dictionary.split_service.offer.offer_dialog.negociate}
            </Button> */}
          </>
        )}
        <Button variant='outlined' color='secondary' onClick={handleClose}>
          {dictionary.global.cancel}
        </Button>
      </DialogActions>
      <CustomerNegociation
        handleSubmitCustomerOffer={handleSubmitCustomerOffer}
        open={openNegociation}
        setOpen={setOpenNegociation}
        dictionary={dictionary}
        maxValue={maxValue}
        setMaxValue={setMaxValue}
        locale={locale}
      />

      <ConfirmationDialog
        open={openConfirmDialog}
        dictionary={dictionary}
        setOpen={setOpenConfirmDialog}
        type='delete-account'
        userInput={userInput}
        secondDialog={secondDialog}
        setSecondDialog={setSecondDialog}
        onConfirm={handleUpdateBankOfferStatus}
        label={dictionary.dialogs.message1}
        successLabel={successLabel}
        cancelledLabel={dictionary.dialogs.request_cancelled}
      />
    </Dialog>
  )
}

export default OfferDialog
