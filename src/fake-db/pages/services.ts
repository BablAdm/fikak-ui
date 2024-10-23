// Type Imports
import type { PricingPlanType } from '@/types/pages/pricingTypes'

export const db: PricingPlanType[] = [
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
