// Third-party Imports
import classnames from 'classnames'

// Server Action Imports
import { getServerMode } from '@core/utils/serverHelpers'
// Styles Imports
import frontCommonStyles from '@views/front-pages/styles.module.css'

// MUI Imports
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

// Component Imports
import PlanDetails from './PlanDetails'

const FrontLayout = ({ children }) => {
  // Vars
  const mode = getServerMode()

  const servicesData = [
    {
      title: 'Mortgage split',
      monthlyPrice: 0,
      currentPlan: true,
      popularPlan: true,
      subtitle:
        'Offers a tailored financing solution by dividing your mortgage into separate portions with varying terms, including fixed and variable rates.',
      imgSrc: '/images/illustrations/objects/service1.png',
      imgHeight: 120,
      yearlyPlan: {
        monthly: 0,
        annually: 0
      },
      planBenefits: [
        '100 responses a month',
        'Unlimited forms and surveys',
        'Unlimited fields',
        'Basic form creation tools',
        'Up to 2 subdomains'
      ]
    },
    {
      monthlyPrice: 49,
      title: 'Asset-Backed Loan',
      popularPlan: true,
      currentPlan: true,
      subtitle: 'Provides funding brokerage funding services that is secured by collateral.',
      imgSrc: '/images/illustrations/objects/service2.png',
      imgHeight: 120,
      yearlyPlan: {
        monthly: 40,
        annually: 480
      },
      planBenefits: [
        'Unlimited responses',
        'Unlimited forms and surveys',
        'Instagram profile page',
        'Google Docs integration',
        'Custom “Thank you” page'
      ]
    },
    {
      monthlyPrice: 99,
      popularPlan: true,
      currentPlan: true,
      title: 'Investments',
      subtitle:
        'Strategic opportunity to grow customers financial inclusion capitalizing on customers untapped equities , investment options which tailored to customers financial goals and risk tolerance.',
      imgSrc: '/images/illustrations/objects/service3.png',
      imgHeight: 120,
      yearlyPlan: {
        monthly: 80,
        annually: 960
      },
      planBenefits: [
        'PayPal payments',
        'Logic Jumps',
        'File upload with 5GB storage',
        'Custom domain support',
        'Stripe integration'
      ]
    }
  ]

  return (
    <section className='plb-[100px] pbs-[70px] -mbs-[70px] bg-backgroundPaper'>
      <div className={classnames('pbs-[50px] md:pbs-[100px]', frontCommonStyles.layoutSpacing)}>
        <div className='flex flex-col gap-6'>
          <div className='flex flex-col justify-center items-center gap-2'>
            <Typography variant='h4'>Waseera Services</Typography>
            <div className='flex items-center text-center flex-col sm:mbe-[4rem]'>
              <Typography>
                A friendly-user platform that unlocks the value of assets and offers investments and savings services
                through. collateralized mortgage loans.
              </Typography>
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
