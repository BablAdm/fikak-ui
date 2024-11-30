'use client'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'

const SuccessPayment = ({ deedId }) => {
  return (
    <div>
      <Grid item xs={12}>
        <Box xs={6}>
          <Alert variant='outlined' severity='success'>
            شكرًا لدفعك. لقد تمت معاملتك بنجاح
          </Alert>
        </Box>
      </Grid>
      <Grid item xs={12} mt={4}>
        <div className='flex items-center flex-col text-center gap-4'>
          <Typography variant='h4'> 😇 شكرا</Typography>
          <Typography>
            طلبك لتقييم الصك <span className='font-medium text-textPrimary'>{deedId} </span> قد تم تقديمه!
          </Typography>
          <div>
            <Typography>
              لقد أرسلنا بريدًا إلكترونيًا إلى <span className='font-medium text-textPrimary'>بريدك الإلكتروني</span>{' '}
              يحتوي على تأكيد طلبك والإيصال.
            </Typography>
            <Typography>
              إذا لم يصل البريد الإلكتروني خلال دقيقتين، يرجى التحقق من مجلد البريد العشوائي لمعرفة ما إذا تم توجيه
              البريد هناك.
            </Typography>
          </div>
        </div>
      </Grid>
    </div>
  )
}

export default SuccessPayment
