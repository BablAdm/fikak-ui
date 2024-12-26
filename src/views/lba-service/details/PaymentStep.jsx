import { Grid } from '@mui/material'
import { useEffect, useState } from 'react'
import { useEffect, useState } from 'react'

import Button from '@mui/material/Button'
import CardContent from '@mui/material/CardContent'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'

import PaymentSuccess from '@views/shared/components/requests/PaymentSuccess'

import DirectionalIcon from '@/components/DirectionalIcon'
import HyperpayForm from '../../hyperpay'

import { getEvaluationPrice } from '@/services/payments/useEvaluationPrice'
import { getEvaluationPrice } from '@/services/payments/useEvaluationPrice'
import formatNumbers from '@/utils/formatNumbers'
import PayLater from '@views/shared/components/requests/PayLater'


const PaymentStep = ({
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
  locale,
  source,
  requestInfo
}) => {
  const [evaluationPrice, setEvaluationPrice] = useState(1000) // Current page (0-indexed)
  

  const fetchPrice = async () => {
    try {
      const response = await getEvaluationPrice()

      const { price } = response.message.data
      setEvaluationPrice(price)
    } catch (error) {
      console.log(error)
    } finally {
    }
  }
  useEffect(() => {
    fetchPrice()
  }, [evaluationPrice])
  const { is_paid, payment_type, evaluation_status } = requestInfo;

  const renderComponent = () => {
    if (is_paid) {
      return <PaymentSuccess dictionary={dictionary} />;
    }
  
    if (!is_paid) {
      if (payment_type === 'After Loan') {
        return <PayLater dictionary={dictionary} />;
      }
  
      if (payment_type === 'Before Loan' && evaluation_status === "Pending") {

        console.log('payment_type', payment_type , evaluation_status)
                return (
          <HyperpayForm
            setRequestStatus={setRequestStatus}
            handleNext={handleNext}
            deed_id={paramDeedId}
            source='Loan Service Request'
            split_service_request={splitServiceRequest}
            dictionary={dictionary}
            evaluationPrice={evaluationPrice}
          />
        );
      }
    }
    console.log('payment_type sssssssssss', payment_type , evaluation_status)
    return null; // Default case if no conditions match
  };


  return (
    <Grid container>
      <Grid item xs={12} className='flex flex-col gap-6'>
        <Typography variant='h4' className='mbe-1'>
          <i className='ri-secure-payment-fill text-[28px]'></i> {dictionary.split_service.payment_title}
        </Typography>
      </Grid>
      <Grid item container direction='column' justifyContent='center' alignItems='center' xs={6}>
      
      
      {renderComponent()}
      </Grid>
      <Grid item xs={6}>
        <Grid item md={12} lg={12}>
          <CardContent className='flex flex-col gap-8 sm:p-8'>
            <div className='flex flex-col gap-2'>
              <Typography variant='h4'>{dictionary.split_service.payment.order_summary} </Typography>
              <Typography>{dictionary.split_service.payment.order_summary_subtitle}</Typography>
            </div>
            <div className='flex flex-col gap-5'>
              <div>
                <div className='flex gap-2 items-center justify-between mbe-2'>
                  <Typography>{dictionary.split_service.payment.evaluation_price}</Typography>
                  <Typography color='text.primary' className='font-medium'>
                    {formatNumbers(locale, evaluationPrice)}
                  </Typography>
                </div>
                <Divider className='mlb-4' />
                <div className='flex gap-2 items-center justify-between'>
                  <Typography>{dictionary.split_service.payment.total_amount}</Typography>
                  <Typography color='text.primary' className='font-medium'>
                    {formatNumbers(locale, evaluationPrice)}
                  </Typography>
                </div>
              </div>
            </div>
          </CardContent>
        </Grid>
      </Grid>
      <Grid item xs={12}>
        <div className='flex items-center justify-between'>
          <Button
            variant='outlined'
            color='secondary'
            disabled={activeStep === 0}
            onClick={handlePrev}
            startIcon={<DirectionalIcon ltrIconClass='ri-arrow-left-line' rtlIconClass='ri-arrow-right-line' />}
          >
            {dictionary.global.previous}
          </Button>
          <Button
            variant='contained'
            color={activeStep === steps.length - 1 ? 'success' : 'primary'}
            onClick={handleNext}
            disabled={(['Pending', 'Waiting For Payment'].includes(requestStatus) && payment_type === 'Before Loan')}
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
    </Grid>
  )
}

export default PaymentStep
