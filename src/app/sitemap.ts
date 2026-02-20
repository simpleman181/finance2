import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://financetaxguru.com'
  
  // Static pages
  const staticPages = [
    '',
    '/term-insurance',
    '/term-insurance/how-much-cover',
    '/term-insurance/best-plans',
    '/term-insurance/for-salaried',
    '/term-insurance/for-self-employed',
    '/term-insurance/riders',
    '/term-insurance/claim-settlement-ratio',
    '/term-insurance/vs-traditional',
    '/term-insurance/mistakes',
    '/term-insurance/premium-calculator',
    '/health-insurance',
    '/health-insurance/how-much-cover',
    '/health-insurance/best-plans',
    '/health-insurance/individual-vs-family-floater',
    '/health-insurance/for-parents-seniors',
    '/health-insurance/waiting-period',
    '/health-insurance/cashless-network',
    '/health-insurance/copayment-sublimits',
    '/health-insurance/claim-process',
    '/health-insurance/premium-calculator',
    '/tax',
    '/tax/old-vs-new-regime',
    '/tax/income-tax-slabs',
    '/tax/section-80c',
    '/tax/section-80d',
    '/tax/salary-tax-calculation',
    '/tax/capital-gains-shares',
    '/tax/short-vs-long-term-capital-gains',
    '/tax/mutual-funds-taxation',
    '/tax/best-tax-saving-options',
    '/tax/how-to-save-tax-legally',
    '/tax/income-tax-calculator',
    '/investing',
    '/investing/what-is-sip',
    '/investing/sip-vs-lumpsum',
    '/investing/best-mutual-funds-beginners',
    '/investing/emergency-fund',
    '/investing/how-much-to-save',
    '/investing/retirement-planning',
    '/investing/retirement-calculator',
    '/investing/start-investing-small',
    '/investing/common-mistakes',
    '/tools/term-coverage-calculator',
    '/tools/health-coverage-estimator',
    '/tools/sip-return-calculator',
    '/tools/emi-calculator',
    '/tools/tax-saving-planner',
    '/tools/financial-health-check',
    '/tools/compare-term-insurance',
    '/tools/compare-health-insurance',
    '/about',
    '/contact',
    '/disclaimer',
    '/privacy-policy',
    '/terms-of-service',
  ]

  const lastModified = new Date()

  return staticPages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified,
    changeFrequency: page === '' ? 'daily' : 'weekly',
    priority: page === '' ? 1.0 : page.split('/').length === 2 ? 0.9 : 0.8,
  }))
}
