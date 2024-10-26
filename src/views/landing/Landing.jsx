// Third-party Imports
import classnames from 'classnames'

// Server Action Imports
// Styles Imports
import frontCommonStyles from '@views/front-pages/styles.module.css'

// MUI Imports
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

// Component Imports
import PlanDetails from './PlanDetails'

const FrontLayout = ({ mode, dictionary }) => {
  // Vars
  const servicesData = [
    {
      title: dictionary.landing.services,
      subtitle: dictionary.landing.servMortsplitDesc,
      imgSrc: '/images/illustrations/objects/service1.png',
      imgHeight: 120
    },
    {
      title: dictionary.landing.servAssetloan,
      subtitle: dictionary.landing.servAssetloanDesc,
      imgSrc: '/images/illustrations/objects/service2.png',
      imgHeight: 120
    },
    {
      title: dictionary.landing.servInvest,
      subtitle: dictionary.landing.servInvestDesc,
      imgSrc: '/images/illustrations/objects/service3.png',
      imgHeight: 120
    }
  ]

  return (
    <section className='plb-[100px] pbs-[70px] -mbs-[70px] bg-backgroundPaper'>
      <div className={classnames('pbs-[50px] md:pbs-[100px]', frontCommonStyles.layoutSpacing)}>
        <div className='flex flex-col gap-6'>
          <div className='flex flex-col justify-center items-center gap-2'>
            <Typography variant='h4'>{dictionary.landing.services}</Typography>
            <div className='flex items-center text-center flex-col sm:mbe-[4rem]'>
              <Typography>{dictionary.landing.servicesDesc}</Typography>
            </div>
          </div>
          <Grid container spacing={6}>
            {servicesData?.map((plan, index) => (
              <Grid item xs={12} md={4} key={index}>
                <PlanDetails data={plan} pricingPlan={servicesData} />
              </Grid>
            ))}
          </Grid>
        </div>
      </div>
    </section>
  )
}

export default FrontLayout
