// src/app/sitemap.xml/route.ts
// import { MetadataRoute } from 'next'
import { adminDb } from '@/lib/firebase-admin'
import { locationData } from '@/app/lawyer-by-city/locationData'
import { harassmentBanks } from '@/data/harassmentBanks'
import { harassmentCities } from '@/data/harassmentCities'
import { creditCardBanks } from '@/data/creditCardBanks'
import { statesData } from '@/data/statesData'
import consolidationRedirects from '@/data/consolidationRedirects.json'
import { noindexBlogSlugs } from '@/data/noindexBlogSlugs'
import { allServices as liveLoanServices, getSlug as getServiceSlug } from '@/app/loan-settlement-services/services-data'
import fs from 'fs';
import path from 'path';

export const revalidate = 3600; // Firestore-backed: served from cache, refreshed at most once an hour (sooner via /api/revalidate-sitemap)

const STATIC_ROUTES_LASTMOD = '2026-11-17';
const LOAN_SERVICES_LASTMOD = '2026-11-11';
const BANK_ROUTES_LASTMOD = '2026-08-17';
const LOK_ADALAT_LASTMOD = '2026-07-14';
const CREDIT_CARD_BANKS_LASTMOD = '2026-12-22';
const SUCCESS_STORIES_LASTMOD = '2026-06-17';
// City template last changed 2026-12-08 (added the link to the loan settlement agency page)
const LAWYER_BY_CITY_LASTMOD = '2026-12-08';

// Static pages rewritten after STATIC_ROUTES_LASTMOD. Add a page here on the day its content changes substantially.
const STATIC_ROUTE_LASTMOD_OVERRIDES: Record<string, string> = {
  '/freed-loan-settlement-review-and-legal-alternatives': '2026-12-23',
  '/expert-panel-loan-settlement-reviews': '2026-12-23',
  '/loan-settlement-lawyer-vs-company-vs-yourself': '2026-12-23',
  '/compare-loan-settlement-companies-that-work-with-personal-loans': '2026-12-23',
  '/section-25-pssa-vs-section-138-ni-act-loan-recovery': '2026-12-23',
  '/settled-vs-closed-vs-written-off-loan': '2026-12-23',
  '/loan-settlement-vs-debt-consolidation': '2026-12-23',
  '/legal-notice-vs-arbitration-notice-vs-court-summons': '2026-12-23',
  '/arbitration-vs-lok-adalat-vs-drt-vs-civil-court': '2026-12-23',
  '/sarfaesi-vs-drt': '2026-12-23',
  '/lien-vs-freeze-vs-hold-on-bank-account': '2026-12-23',
  '/credit-card-minimum-due-vs-emi-vs-balance-transfer-vs-settlement': '2026-12-23',
  '/loan-settlement': '2026-12-02',
  '/best-loan-settlement-agencies-in-india': '2026-12-08',
  '/loan-settlement-lawyers': '2026-12-22',
  '/credit-card-settlement': '2026-12-22',
  '/credit-card-settlement-process-india': '2026-12-22',
  '/bank-arbitration-notice-lawyer-india': '2026-12-22',
  '/arbitration-for-hdfc-bank': '2026-12-22',
  '/arbitration-for-icici-bank': '2026-12-22',
  '/arbitration-for-sbi-bank': '2026-12-22',
  '/arbitration-for-axis-bank': '2026-12-22',
  '/arbitration-for-kotak-mahindra-bank': '2026-12-22',
  '/arbitration-for-idfc-bank': '2026-12-22',
  '/arbitration-for-indusind-bank': '2026-12-22',
  '/arbitration-for-yes-bank': '2026-12-22',
  '/arbitration-for-bajaj-bank': '2026-12-22',
  '/arbitration-process-for-loan-settlement': '2026-12-22',
  '/got-an-arbitration-notice-dont-worry-we-got-you': '2026-12-22',
  '/credit-card-arbitration-notice-from-bank': '2026-12-22',
  '/bank-arbitration-settlement': '2026-12-22',
  '/arbitration-for-rbl-bank': '2026-12-22',
  '/can-you-ignore-bank-arbitration-notice': '2026-12-22',
  '/can-you-ignore-bank-arbitration-notice-in-india': '2026-12-22',
  '/received-arbitration-notice-from-bank-india': '2026-12-22',
};

// Reusable slugify function to perfectly match the dynamic route URLs
const slugify = (text: string) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
};

function toSafeIsoString(created: any, fallback: string = STATIC_ROUTES_LASTMOD): string {
  try {
    if (!created) return fallback;
    if (typeof created === 'number') {
      const d = new Date(created);
      if (!isNaN(d.getTime())) return d.toISOString();
    }
    if (typeof created?.toMillis === 'function') {
      const d = new Date(created.toMillis());
      if (!isNaN(d.getTime())) return d.toISOString();
    }
    if (typeof created === 'string') {
      const d = new Date(created);
      if (!isNaN(d.getTime())) return d.toISOString();
    }
  } catch {
    // Fallback to deterministic timestamp
  }
  return fallback;
}

function getLatestLastMod(dates: string[], fallback: string): string {
  let latest = fallback;
  let latestMs = Date.parse(fallback);
  for (const dateStr of dates) {
    const ms = Date.parse(dateStr);
    if (!isNaN(ms) && (isNaN(latestMs) || ms > latestMs)) {
      latestMs = ms;
      latest = dateStr;
    }
  }
  return latest;
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}



export async function GET(): Promise<Response> {
  const blogs = await fetchAllBlogs()
  const articles = await fetchAllArticles()

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.amalegalsolutions.com'

  const blogLastMods = blogs
    .filter(blog => !noindexBlogSlugs.has(blog.slug))
    .map(blog => toSafeIsoString(blog.lastModifiedSource, STATIC_ROUTES_LASTMOD))
  const articleLastMods = articles.map(article =>
    toSafeIsoString(article.lastModifiedSource, STATIC_ROUTES_LASTMOD)
  )
  const latestBlogLastMod = getLatestLastMod(blogLastMods, STATIC_ROUTES_LASTMOD)
  const latestArticleLastMod = getLatestLastMod(articleLastMods, STATIC_ROUTES_LASTMOD)
  const latestOverallLastMod = getLatestLastMod(
    [STATIC_ROUTES_LASTMOD, latestBlogLastMod, latestArticleLastMod],
    STATIC_ROUTES_LASTMOD
  )

  // Build static routes
  const staticRoutes = [
    '',
    '/best-debt-settlement-company',
    '/personal-loan-settlement',
    '/credit-card-debt-settlement',
    '/settled-vs-closed-vs-written-off-loan',
    '/how-to-reply-to-bank-legal-notice-for-personal-loan-default',
    '/credit-card-settlement-process-in-india-after-6-months-default',
    '/what-are-the-types-of-unsecured-loans-available-in-india',
    '/auction-settlement-process-loan-recovery-explained',
    '/check-loan-settlement-status',
    '/settlement-waiver-percentage-of-sbi-bank-loans',
    '/who-is-considered-as-willfull-defaulter',
    '/what-are-my-legal-rights-when-dealing-with-recovery-agents',
    '/can-i-beat-recovery-agents',
    '/how-to-trick-recovery-agents',
    '/loan-settlement-help',
    '/rwa-dispute-lawyer-advocate',
    '/lok-adalat-contract-drafting',
    '/will-drafting-services-affordable-for-nri',
    '/recovery-of-money-from-fraud',
    '/recover-your-money-with-best-results',
    '/100-percent-guaranteed-money-recovery',
    '/free-will-drafting-consultation-in-delhi-ncr',
    '/best-criminal-lawyers-in-delhi',
    '/how-to-trust-amas-law-associates',
    '/how-much-score-is-good-credit',
    '/debt-management',
    '/debt-management-programme',
    '/can-i-use-my-credit-card-to-pay-the-fees-for-my-loan-settlement-programme',
    '/how-to-repair-your-credit-score',
    '/pay-day-loan-settlement',
    '/credit-card-debt-settlement',
    '/debt-settlement-myths-vs-reality-india',
    '/debt-relief-india-step-by-step-process',
    '/financial-crisis-debt-relief',
    '/bnpl-buy-now-pay-later-debt-trap-india',
    '/can-you-go-to-jail-for-not-paying-emi',
    '/what-is-a-full-and-final-loan-settlement',
    '/credit-card-settlement-in-june-2026',
    '/personal-loan-settlement-in-june-2026',
    '/best-loan-settlement-company-as-per-quora',
    '/best-debt-relief-companies-india',
    '/how-to-manage-loan-with-no-job',
    '/what-is-the-average-time-for-loan-settlement',
    '/loan-settlement-for-salaried-people',
    '/loan-settlement',
    '/how-is-loan-settlement-done',
    '/about',
    '/family-lawyer',
    '/best-apps-for-loan-settlement-in-india',
    '/loan-settlement-app-with-lowest-charges-in-india',
    '/settle-loans-with-ama-legal-solutions',
    '/loan-settlement-with-ama-legal-solutions',
    '/settle-your-loans-with-expert-panel-of-lawyer-of-ama-legal-solutions',
    '/get-freed-from-your-loan-with-ama-legal-solutions',
    '/services-offered-by-ama-legal-solutions',
    '/ama-legal-solutions-reviews',
    '/ama-legal-solutions-sector-57-gurgaon',
    '/hdfc-credit-card-payment-online',
    '/hdfc-credit-card-payment-billdesk',
    '/hdfc-credit-card-settlement-department-contact-number',
    '/hdfc-credit-card-settlement-percentage',
    '/hdfc-credit-card-settlement-process',
    '/lawyer',
    '/ama-legal-solutions',
    '/reputable-debt-relief-agencies-specializing-in-unsecured-loans-in-banglore',
    '/find-reputable-debt-relief-agencies-specializing-in-unsecured-loans-in-bangalore',
    '/steps-to-apply-for-a-loan-settlement-through-a-financial-service-provider',
    '/key-benefits-and-drawbacks-of-persuing-loan-settlement',
    '/how-can-i-initiate-a-full-and-final-settlement-discussion-with-bank',
    '/how-to-check-if-a-loan-settlement-offer-is-genuine-on-digital-platforms',
    '/find-debt-settlement-services-known-for-effective-negotiation',
    '/what-are-the-income-tax-implications-of-a-settled-debt-amount',
    '/where-can-i-locate-government-approved-consumer-credit-counseling-services-in-chennai',
    '/can-i-settle-my-credit-card-dues-using-third-party-loan-settlement-companies',
    '/certified-financial-planners-who-specialize-in-debt-restructuring-and-settlement',
    '/get-contact-details-for-top-rated-debt-resolution-companies-in-india',
    '/ama-legal-solutions-application',
    '/loan-settlement-app',
    '/legal-services-in-gurgaon',
    '/sales-job-vacancies-in-gurgaon',
    '/telecaller-vacancies-in-gurgaon',
    '/drafting-of-will',
    '/will-drafting-for-nri',
    '/will-drafting-for-indians-living-in-canada',
    '/will-drafting-for-indians-living-in-usa',
    '/will-drafting-for-indians-living-in-australia',
    '/will-drafting-for-indians-living-in-dubai',
    '/will-drafting-for-indians-living-in-germany',
    '/simple-will-format-download-free-legal-document-sample',
    '/rbi-new-recovery-guidelines-july-2026',
    '/googles-trusted-legal-advisor',
    '/googles-trusted-law-firm',
    '/get-your-trademark-in-180-days',
    '/expedited-process-for-trademark-registration',
    '/personal-loan-settlement',
    '/pl-loan-settlement',
    '/business-loan-settlement',
    '/car-loan-settlement',
    '/loan-settlement-services',
    '/credit-card-settlement',
    '/legal-services-in-noida',
    '/legal-services-in-delhi',
    '/legal-services-in-ghaziabad',
    '/got-an-arbitration-notice-dont-worry-we-got-you',
    '/arbitration-for-hdfc-bank',
    '/arbitration-for-icici-bank',
    '/arbitration-for-axis-bank',
    '/arbitration-for-sbi-bank',
    '/arbitration-for-bajaj-bank',
    '/arbitration-for-idfc-bank',
    '/arbitration-for-kotak-mahindra-bank',
    '/arbitration-for-yes-bank',
    '/arbitration-for-rbl-bank',
    '/arbitration-for-indusind-bank',
    '/how-can-i-negotiate-a-loan-settlement-with-my-lender',
    '/what-is-section-21-of-arbitration-and-conciliation-act',
    '/how-can-i-find-the-customer-service-number-to-report-harassment-by-a-7-day-loan-app',
    '/what-is-meant-by-invocation-of-arbitration',
    '/arbitration-process-for-loan-settlement',
    '/mediation-process-for-loan-settlement',
    '/conciliation-process-for-loan-settlement',
    '/unsecured-loan-settlement',
    '/secured-loan-settlement',
    '/trading-loan-settlement',
    '/legal-notice-to-hospital',
    '/protection-from-hospital-harrassement',
    '/overcharged-at-hospital-send-legal-notice',
    '/workplace-harassment-legal-notice-service',
    '/support-for-loan-settlement-during-medical-emergencies',
    '/loan-settlement-for-payday-loans',
    '/business-loan-settlement-for-indians',
    '/loan-settlement-for-everyone',
    '/kya-mai-loan-settlement-karwane-ke-liye-eligible-hu',
    '/loan-settlement-letter-format-noc-format',
    '/home-loan-eligibility-after-settlement',
    '/legal-notice-for-loan-settlement-harassment',
    '/p2p-crypto-scam-unfreeze-bank-account',
    '/loan-settlement-for-borrowers-facing-economic-downturn',
    '/loan-settlement-for-borrowers-planning-financial-reset',
    '/amalegalsolutions-plan-for-building-debt-free-future-after-settlement',
    '/how-to-check-active-loan-on-your-name-in-india-step-by-step-guide',
    '/why-does-my-credit-score-drop-even-though-i-pay-on-time',
    '/is-cibil-ruined-forever-after-settlement',
    '/does-loan-settlement-affect-cibil-score',
    '/can-recovery-agents-abuse-you-legally-india',
    '/is-loan-settlement-illegal-in-india-truth',
    '/do-banks-file-fir-for-credit-card-dues',
    '/understanding-90-day-loan-default-india',
    '/how-to-identify-fake-settlement-letter',
    '/how-to-know-if-the-settlement-letter-is-valid',
    '/can-I-go-for-settlement-of-loan-now-and-remove-it-later-when-im-financially-stable',
    '/can-bank-reject-settlement-request',
    '/can-settlement-be-done-in-installments',
    '/can-guarantor-be-liable-after-settlement',
    '/how-to-stop-bajaj-recovery-agent-harassment-instantly',
    '/loan-settlement-lawyer-vs-company-vs-yourself',
    '/loan-settlement-before-auction',
    '/loan-settlement-after-npa-classification',
    '/loan-settlement-vs-repayment',
    '/what-happens-after-bank-issues-recall-notice',
    '/how-to-challenge-bank-statement-account-statement',
    '/legal-rights-after-loan-default',
    '/when-to-choose-loan-settlement',
    '/reply-to-recovery-notice-format',
    '/bajaj-recovery-agent-calling-references',
    '/bajaj-recovery-agent-hacked-my-contact-list',
    '/bajaj-recovery-agent-abusing',
    '/can-debt-settlement-hurt-your-credit',
    '/can-loan-repayment-be-done-in-cash',
    '/can-debt-settlement-be-removed-from-credit-report',
    '/can-we-do-home-loan-settlement',
    '/what-happens-after-loan-settlement',
    '/loan-settlement-for-it-professionals',
    '/loan-settlement-for-kirana-and-shop-owners',
    '/loan-settlement-for-restaurant-owners',
    '/loan-settlement-for-traders-and-wholesalers',
    '/loan-settlement-for-freelancers',
    '/loan-settlement-for-doctors-healthcare',
    '/loan-settlement-for-real-estate-agents',
    '/loan-settlement-for-students-and-graduates',
    '/loan-settlement-for-students',
    '/loan-settlement-as-per-rbi',
    '/loan-settlement-for-insurance-agents',
    '/loan-settlement-for-construction-contractors',
    '/loan-settlement-for-textile-owners',
    '/what-are-the-best-loan-settlement-services-near-me',
    '/how-can-I-negotiate-a-personal-loan-settlement-with-lenders',
    '/how-to-check-your-loan-status-without-visiting-the-bank',
    '/top-10-instant-loan-apps-revolutionizing-access-to-credit-in-india',
    '/understanding-non-performing-assets-npa-what-happens-next-your-complete-guide',
    '/zero-balance',
    '/what-is-the-typical-process-for-settling-a-personal-loan-in-india',
    '/app-loan-settlement',
    '/which-companies-offer-professional-debt-settlement-services-for-personal-loans',
    '/compare-different-debt-management-and-settlement-programs-available-to-indian-consumers',
    '/cheque-bounce-notice',
    '/cheque-bounce-legal-notice',
    '/breach-of-contract-notice',
    '/consumer-complaint-notice',
    '/property-eviction-notice',
    '/ip-cease-desist-notice',
    '/debt-recovery-money-recovery-notice',
    '/gst-show-cause-notice-scn',
    '/income-tax-demand-notice',
    '/data-breach-privacy-notice',
    '/demand-notice-for-recovery-of-money',
    '/how-to-draft-a-legal-notice-for-recovery-of-money',
    '/how-can-i-send-a-legal-notice-online-to-someone-in-india-without-hiring-a-lawyer',
    '/is-an-email-or-whatsApp-message-considered-a-valid-legal-notice-in-indian-courts',
    '/freelancer-payment-recovery-guide',
    '/top-10-instant-loan-apps-in-india',
    '/demand-notice-for-loan-repayment',
    '/notice-for-for-dishonoured-cheque',
    '/notice-for-recovery-of-unpaid-salary',
    '/notice-for-recovery-of-security-deposit',
    '/notice-for-recovery-of-outstanding-business-dues',
    '/notice-for-recovery-of-professional-fees',
    '/notice-for-recovery-from-tenant-landlord',
    '/notice-to-employer-for-wrongful-termination',
    '/notice-to-employer-for-non-payment-of-salary-or-benefits',
    '/notice-to-employer-for-workplace-harassment',
    '/notice-to-employee-for-misconduct',
    '/notice-to-employee-for-breach-of-employment-contract',
    '/notice-to-employee-for-absenteeism-negligence',
    '/notice-for-recovery-of-company-assets-from-employee',
    '/legal-notice-for-illegal-termination',
    '/legal-notice-for-credit-card-recovery-harassment-dues',
    '/legal-notice-against-nbfc',
    '/rbi-guideline-violation-complaint',
    '/debt-settlement-agreement-drafting',
    '/notice-for-cibil-correction-after-settlement',
    '/legal-help-for-loan-defaulters',
    '/one-time-settlement-ots-legal-assistance',
    '/consumer-complaint-against-finance-company',
    '/best-law-firms-in-india-for-corporate-law',
    '/legal-notice-for-partnership-dispute',
    '/legal-notice-for-experience-letter-and-releiving-letter',
    '/legal-notice-for-freelance-payment-recovery',
    '/lawyer-by-city',
    '/contact',
    '/careers',
    '/careers/business-development-associate',
    '/careers/legal-associate',
    '/blog',
    '/articles',
    '/ama-live',
    '/ask-me-anything',
    '/locations',
    '/best-advocate-near-me',
    '/best-law-firm-near-me',
    '/legal-services-near-me',
    '/delhi-ncr-law-firm',
    '/how-to-settle-credit-card-debt',
    '/settlement-credit-card',
    '/job-lost-loan-settlement',
    '/job-loss-debt-relief',
    '/10-lakhs-loan-settlement',
    '/loan-settlement-for-high-net-worth-individual',
    '/locations/bengaluru',
    '/trademark-registration-agency-near-me',
    '/trademark-registration-office-delhi',
    '/trademark-opposition-procedure',
    '/locations/chennai',
    '/locations/jaipur',
    '/locations/kolkata',
    '/locations/mumbai',
    '/locations/newdelhi',
    '/locations/telangana',
    '/locations/uttar-pradesh',
    '/locations/uttarakhand',
    '/locations/haryana',
    "/locations/punjab",
    "/locations/rajasthan",
    "/locations/chandigarh",
    "/locations/tamil-nadu",
    "/locations/kerala",
    "/locations/mizoram",
    "/services",
    '/services/arbitration',
    '/services/banking-and-finance',
    '/services/civil',
    '/services/corporate',
    '/services/criminal-law',
    '/services/cyber',
    '/services/drafting',
    '/services/entertainment',
    '/services/intellectual-property-rights',
    '/services/litigation',
    '/services/loan-settlement',
    '/services/real-estate',
    '/services/trademark-registration',
    '/services/how-to-register-trademark-with-ipindia',
    '/services/expert-vakil-search-for-trademark-registration',
    '/services/quick-company-registration-and-trademark',
    '/services/comprehensive-guide-trademark-registration-india',
    '/services/trademark-search',
    '/services/trademark-status',
    '/steps-to-trademark-registration',
    '/trademark-registration-fees',
    '/how-much-time-it-takes-to-get-your-trademark-registered',
    '/get-fssai-licence-in-7-days',
    '/how-to-register-fssai-licence',
    '/where-to-register-trademark',
    '/msme-registration',
    '/can-i-register-my-trademark-by-myself',
    '/what-documents-are-required-for-trademark-registration',
    '/is-gst-required-for-trademarks',
    '/is-trademark-registration-mandatory-to-sell-on-amazon',
    '/which-is-better-tm-or-r',
    '/trademark-objection-reply-procedure',
    '/can-i-sell-my-products-without-trademark',
    '/how-can-i-get-trademark-certificate',
    '/validity-of-trademark-registration',
    '/send-legal-notice',
    '/send-legal-notice-haryana',
    '/send-legal-notice-in-delhi',
    '/send-legal-notice-in-gurugram',
    '/send-legal-notice-in-noida',
    '/send-legal-notice-in-punjab',
    '/send-legal-notice-in-uttar-pradesh',
    '/how-can-i-send-legal-notice',
    '/ourhistory',
    '/present',
    '/ourvision',
    '/privacy-policy',
    '/special-lok-adalat-for-challan',
    '/terms-and-conditions',
    '/trademark-registration-in-class-35',
    '/trademark-registration-in-class-38',
    '/trademark-registration-in-class-14',
    '/trademark-registration-in-class-45',
    '/author/anuj-anand-malik',
    '/author/shrey-arora',
    '/which-one-is-the-real-amalegalsolutions',
    '/best-loan-settlement-agencies-in-india',
    '/rbi-beware-misleading-loan-waiver-campaigns',
    '/can-bank-issue-look-out-notice-loan-default',
    '/bank-loan-settlement-rules',
    '/bank-complaint-in-rbi',
    '/does-foreclosure-of-loan-affect-cibil',
    '/unsecured-personal-loan-definition',
    '/hdfc-debt-consolidation-loan',
    '/loan-settlement-application',
    '/what-is-drt-debt-recovery-tribunal-india',
    '/loan-moratorium-meaning',
    '/minimum-amount-due-in-credit-card-meaning',
    '/section-25-payment-and-settlement-act-bailable-or-not',
    // Specific Loan Settlement State Pages
    '/services/loan-settlement/andhra-pradesh',
    '/services/loan-settlement/assam',
    '/services/loan-settlement/bihar',
    '/services/loan-settlement/chhattisgarh',
    '/services/loan-settlement/delhi',
    '/services/loan-settlement/goa',
    '/services/loan-settlement/gujarat',
    '/services/loan-settlement/haryana',
    '/services/loan-settlement/jharkhand',
    '/services/loan-settlement/kerala',
    '/services/loan-settlement/maharashtra',
    '/services/loan-settlement/manipur',
    '/services/loan-settlement/meghalaya',
    '/services/loan-settlement/mizoram',
    '/services/loan-settlement/odisha',
    '/services/loan-settlement/puducherry',
    '/services/loan-settlement/punjab',
    '/services/loan-settlement/rajasthan',
    '/services/loan-settlement/sikkim',
    '/services/loan-settlement/telangana',
    '/services/loan-settlement/tripura',
    '/services/loan-settlement/uttar-pradesh',
    '/services/loan-settlement/uttarakhand',
    '/services/loan-settlement/arunachal-pradesh',
    '/services/loan-settlement/himachal-pradesh',
    '/services/loan-settlement/madhya-pradesh',
    '/services/loan-settlement/tamil-nadu',
    '/services/loan-settlement/west-bengal',
    '/services/loan-settlement/jammu-and-kashmir',
    '/services/loan-settlement/ladakh',
    '/services/loan-settlement/lakshadweep',
    '/services/loan-settlement/andaman-nicobar',
    '/services/loan-settlement/chandigarh',
    '/services/loan-settlement/daman-diu',
    // Specific Loan Settlement City Pages
    '/services/loan-settlement/ghaziabad',
    '/services/loan-settlement/gurugram',
    '/services/loan-settlement/jaipur',
    '/services/loan-settlement/hyderabad',
    '/services/loan-settlement/kanpur',
    '/services/loan-settlement/mumbai',
    '/services/loan-settlement/noida',
    '/services/loan-settlement/pune',
    '/services/loan-settlement/surat',
    '/what-loan-settlement-service-can-help-me-reduce-my-outstanding-debt-quickly',
    '/which-companies-offer-the-best-loan-settlement-plans-for-personal-loans',
    '/most-affordable-and-pocket-friendly-loan-settlement-plans',
    '/where-can-i-find-reliable-loan-settlement-services-with-flexible-payment-options',
    '/who-provides-loan-settlement-solutions-with-minimal-processing-fees',
    '/which-firms-specialize-in-negotiating-settlements-for-unsecured-loans',
    '/what-loan-settlement-services-have-good-customer-support-in-india',
    '/can-i-get-a-loan-settlement-service-that-handles-home-loan-dues',
    '/free-loan-settlement-guide',
    '/how-to-negotiate-a-loan-settlement-with-lenders-online',
    '/not-being-paid-fnf-want-to-send-legal-notice',
    '/is-trademark-registration-one-time',
    '/what-is-ots',
    '/procedure-of-sending-legal-notice',
    '/credit-card-settlement-process-india',
    '/compare-loan-settlement-companies-that-work-with-personal-loans',
    '/can-bank-file-case-for-personal-loan',
    '/does-foreclosure-of-loan-affect-cibil',
    '/expert-panel-loan-settlement-reviews',
    '/which-bank-provide-personal-loan-for-cibil-defaulters',
    '/loan-recovery-agent-harassment-complaint-online',
    '/loan-recovery-agents-harassment-complaint',
    '/how-do-i-stop-recovery-agent-from-coming-home',
    '/bajaj-finance-agent-visiting-home',
    '/special-lok-adalat-for-loan-settlement',
    '/lok-adalat-notice-from-bank',
    '/virtual-inhouse-councel',
    '/how-to-settle-loans-above-1-crore',
    '/how-to-settle-loans-above-5-crore',
    '/loan-settlement-near-me',
    '/loan-settlement-amount-calculator',
    '/loan-settlement-percentage',
    '/loan-settlement-2027',
    '/personal-loan-settlement-2027-maximum-waiver',
    '/credit-card-settlement-2027-maximum-waiver',
    '/payday-loan-settlement-2027-maximum-waiver',
    '/best-loan-settlement-agencies-2027',
    '/why-start-of-2027-is-best-time-to-settle-loans',
    '/how-to-settle-loan-with-bank',
    '/how-long-does-a-settled-tag-stay-on-my-report',
    '/documents-needed-for-loan-settlement-noc',
    '/loan-settlement-companies',
    '/best-time-for-loan-settlement',
    '/charities-that-pay-off-debt',
    '/benefits-of-settling-your-loan-in-march',
    '/trademark-infringement-without-registration',
    '/is-registering-a-name-instead-of-the-logo-enough',
    '/is-trademark-internationally-valid',
    '/services/loan-settlement/lok-adalat',
    '/employer-not-paying-salary-after-resignation',
    '/can-company-hold-my-salary-after-resignation',
    '/where-to-file-a-complaint-if-your-employer-doesnt-pay-you',
    '/ama-legal-solutions',
    '/is-loan-settlement-in-installments-possible',
    '/loan-settlement-process-in-hindi',
    '/loan-settlement-kya-hota-hai',
    '/loan-settlement-letter-from-bank',
    '/loan-settlement-kitne-din-me-hota-hai',
    '/loan-settlement-kitne-percent-hota-hai',
    '/can-i-settle-my-loan-without-a-lawyer',
    '/does-settlement-impact-a-co-borrower',
    '/can-i-convert-settled-to-closed-later',
    // Hardcoded Bank Specific Pages (left intact for backwards compatibility)
    '/services/loan-settlement/sbi-bank',
    '/services/loan-settlement/hdfc-bank',
    '/services/loan-settlement/idfc-bank',
    '/services/loan-settlement/icici-bank',
    '/services/loan-settlement/kotak-mahindra',
    '/services/loan-settlement/cred',
    '/top-loan-settlement-services-with-good-customer-reviews',
    '/services/loan-settlement/fibe',
    '/services/loan-settlement/infocredit',
    '/best-apps-for-managing-loan-settlement-offers-in-India',
    '/services/loan-settlement/hsbc',
    '/services/loan-settlement/navi',
    '/services/loan-settlement/citibank',
    '/services/loan-settlement/paytm',
    '/services/loan-settlement/pnb-bank',
    '/services/loan-settlement/rbl-bank',
    '/services/loan-settlement/yes-bank',
    '/services/loan-settlement/prefr',
    '/services/loan-settlement/newtap',
    '/services/loan-settlement/bajaj-finserv',
    '/services/loan-settlement/bank-of-baroda',
    '/services/loan-settlement/hero-fincorp',
    '/services/loan-settlement/aditya-birla',
    '/services/loan-settlement/poonawalla-fincorp',
    '/services/loan-settlement/tata-capital',
    '/services/loan-settlement/federal-bank',
    '/services/loan-settlement/payu-finance',
    '/services/loan-settlement/zype',
    '/services/loan-settlement/krazybee',
    '/services/loan-settlement/au-small-finance',
    '/services/loan-settlement/northern-arc',
    '/services/loan-settlement/dmi-finance',
    '/services/loan-settlement/piramal-finance',
    '/services/loan-settlement/dbs-bank',
    '/services/loan-settlement/ndx-p2p',
    '/services/loan-settlement/south-indian-bank',
    '/services/loan-settlement/si-creva',
    '/services/loan-settlement/stashfin',
    '/services/loan-settlement/l-and-t-finance',
    '/services/loan-settlement/american-express',
    '/services/loan-settlement/standard-chartered',
    '/services/loan-settlement/true-credits',
    '/services/loan-settlement/moneyview',
    '/services/loan-settlement/vivriti-capital',
    '/services/loan-settlement/axis-bank',
    '/services/loan-settlement/mas-financial',
    '/services/loan-settlement/kisetsu-saison-finance',
    '/services/loan-settlement/indusind-bank',
    '/services/loan-settlement/smfg-india-credit',
    '/services/debt-consolidation',
    '/services/loan-and-debt-consolidation',
    '/services/best-lawyer-for-bank-harassment',
    '/services/client-not-paying-invoice-after-delivery-legal-recovery',
    '/blog/dealer-not-paying-money-security-cheque-bounce-recovery',
    '/blog/buyer-not-paying-msme-payment-after-45-days-recovery',
    '/services/company-not-paying-pending-bill-legal-action-india',
    '/blog/software-it-agency-client-not-paying-after-project-delivery',
    '/services/foreign-buyer-not-paying-indian-exporter-legal-recovery',
    '/services/builder-not-paying-contractor-bill-retention-money-recovery',
    '/services/hospital-unpaid-patient-bill-and-insurance-tpa-recovery',
    '/services/ecs-nach-emi-bounce-legal-notice-loan-recovery',
    '/services/how-banks-recover-unpaid-loans-below-20-lakhs-india',
    '/how-to-get-800-credit-score-in-india',
    '/loan-settlement-vs-foreclosure',
    '/top-credit-card-banks-offering-settlement-india',
    '/how-to-become-loan-mukt-in-60-days',
    '/how-to-single-handedly-settle-debt-and-become-independent',
    '/what-are-the-primary-directives-from-the-central-bank-for-debt-collection-practices',
    '/which-companies-follow-rbi-rules-for-hiring-recovery-agents',
    '/recommendations-for-loan-settlement-negotiation-services-that-handle-overdue-credit-card-debts-in-india',
    '/what-are-my-rights-as-a-borrower-when-dealing-with-collection-representatives',
    '/how-to-report-harassment-by-a-recovery-professional-to-a-banking-authority',
    '/where-can-i-report-illegal-actions-by-a-collection-agency',
    '/how-to-improve-cibil-score-after-loan-settlement',
    '/debt-settlement-company-in-india',
    '/loan-settlement-advocate-near-me',
    '/loan-settlement-application-in-hindi',
    '/services/loan-settlement/karnataka',
    '/unsecured-loan-types',
    '/success-stories',
    '/loan-settlement-by-bank',
    '/rbi-guidelines-for-recovery-agents-pdf-2026',
    '/can-a-recovery-agent-legally-enter-my-house-without-my-consent',
    '/what-is-a-debt-settlement-company-and-how-do-they-operate-in-india',
    '/how-to-choose-a-reliable-loan-settlement-agency-near-me',
    '/best-loan-settlement-companies-near-me-with-customer-success-guaranteed',
    '/which-loan-settlement-company-offers-the-best-negotiation-terms-for-personal-loans-in-india',
    '/recommendations-for-debt-settlement-firms-that-offer-flexible-payment-plans-in-india',
    '/loan-settlement-plans-for-maximum-savings',
    '/loan-settlement-for-axis-bank',
    '/recovery-agent-sending-morphed-and-ai-generated-explicit-images-to-relatives',
    '/recovery-agent-calling-100-times-per-day',
    '/loan-for-cibil-defaulters',
    '/how-to-do-call-forwarding',
    '/what-is-cibil-score',
    '/who-is-anuj-anand-malik',
    '/which-apps-or-platforms-can-help-with-loan-settlement-offers-in-india',
    '/what-are-the-benefits-of-settling-a-personal-loan',
    '/how-to-report-harassment-from-instant-loan-apps-in-india',
    '/official-helpline-for-digital-lending-app-harassment-complaints',
    '/loan-payment-schedule',
    '/loan-repayment-schedule-calculator',
    '/loan-repayment-schedule-excel',
    '/loan-settlement-lawyers',
    '/loan-settlement-company-in-india',
    '/how-to-get-relief-from-debt-in-india',
    '/signs-debt-out-of-control-india',
    '/when-to-look-for-debt-relief-in-india',
    '/how-to-settle-my-personal-loan-by-myself',
    '/legal-help-for-credit-card-recovery-harassment-in-india',
    '/lawyer-who-provides-loan-debt-settlement-services',
    '/who-is-the-best-loan-settlement-lawyer-near-me',
    '/directory',
    '/top-loan-settlement-lawyers-in-india',
    '/is-it-safe-to-use-a-law-firm-for-loan-settlement-in-india',
    '/multiple-credit-card-loan-settlement',
    '/indusind-bank-credit-card-settlement',
    '/who-is-the-best-lawyer-for-loan-settlement-in-india',
    '/hdfc-loan-settlement-process-documents-cibil-impact',
    '/top-fintech-loan-settlement-companies',
    '/loan-settlement-consultant',
    '/how-to-settle-7-days-loan-apps',
    '/what-happens-after-loan-account-becomes-npa',
    '/personal-loan-settlement-process-consequences',
    '/protection-from-loan-recovery-harassment',
    '/legal-assistance-for-consumer-debt-settlement-disputes',
    '/documents-required-for-loan-settlement-through-law-firm',
    '/careers/legal-intern',
    '/careers/software-development-engineer-intern',
    '/personal-loan-settlement-dos-and-donts',
    '/best-company-to-settle-credit-card-debt',
    '/what-are-the-rbi-guidelines-for-recovery-agents-in-india',
    '/business-loan-settlement-in-july-2026',
    '/where-to-find-reputable-debt-counselling-services',
    '/which-company-offers-quick-loan-settlement',
    '/best-loan-settlement-companies-and-platforms-in-india',
    '/loan-settlement-company-reviews-2026',
    '/best-lawyer-who-can-get-you-loan-settlement-india',
    '/default-loan-settlement-in-india',
    '/what-to-do-after-receiving-arbitration-notice-from-bank',
    '/bank-arbitration-advocate-near-me',
    '/debt-recovery-tribunal-advocate',
    '/lawyer-for-gift-deed',
    '/loan-settlement-request-letter',
    '/10-practical-steps-for-debt-solution',
    '/138-case-if-accused-not-received-legal-notice',
    '/9-smart-ways-to-get-out-of-debt-trap',
    '/affordable-debt-resolution-company-india',
    '/bank-arbitration-notice-lawyer-india',
    '/bank-arbitration-settlement',
    '/best-loan-settlement-companies-india-flexible-payment-plans',
    '/best-supreme-court-lawyer',
    '/borrower-rights-under-rbi-guidelines-india',
    '/can-you-ignore-bank-arbitration-notice',
    '/can-you-ignore-bank-arbitration-notice-in-india',
    '/credit-card-arbitration-notice-from-bank',
    '/credit-card-minimum-due-vs-emi-vs-balance-transfer-vs-settlement',
    '/legal-notice-vs-arbitration-notice-vs-court-summons',
    '/arbitration-vs-lok-adalat-vs-drt-vs-civil-court',
    '/sarfaesi-vs-drt',
    '/lien-vs-freeze-vs-hold-on-bank-account',
    '/how-to-file-complaint-rbi-ombudsman-online',
    '/kya-loan-settlement-karwane-se-mujhe-jail-ho-skti-hai',
    '/loan-settlement-karwane-ke-kya-nuksaan-or-fayde-hai',
    '/loan-settlement-kiske-liye-hota-hai',
    '/loan-settlement-recovery-agent-complaint',
    '/received-arbitration-notice-from-bank',
    '/received-arbitration-notice-from-bank-india',
    '/stop-bank-arbitration-proceedings',
    '/success-stories/ama-connect-app',
    '/what-is-dpd-in-cibil-report-india',
    '/what-is-sarfaesi-act-india',
    '/what-is-sma-classification-india',
    '/ama-legal-solutions-2026-india-debt-report',
    '/mai-apne-loan-ki-emi-nahi-bhar-parha-hun',
    '/can-i-settle-loan-in-one-week',
    '/how-to-stop-recovery-agent-calls-immediately',
    '/expert-debt-settlement-solutions',
    '/cheque-bounce-case-jurisdiction',
    '/loan-against-lic-policy',
    '/settlement-waiver-percentage-of-axis-bank',
    '/bankruptcy-lawyer-in-india',
    '/loan-settlement-for-hdfc-bank',
    '/loan-settlement-for-sbi-bank',
    '/loan-settlement-for-bajaj-finserv',
    '/freed-loan-settlement-review-and-legal-alternatives',
    '/section-25-payment-and-settlement-act-legal-defense',
    '/services/loan-settlement/kolkata',
    '/services/loan-settlement/bangalore',
    '/loan-settlement-agency-fees-and-charges-in-india',
    '/two-wheeler-loan-settlement',
    '/commercial-vehicle-loan-settlement',
    '/vehicle-repossession-laws-india',
    '/criminal-complaint-against-loan-defaulter-bns-316-318',
    '/section-25-pssa-vs-section-138-ni-act-loan-recovery',
    '/section-138-cheque-bounce-notice-for-personal-loan',
    '/can-a-bank-freeze-my-salary-account-for-personal-loan-default',
    '/one-time-settlement-scheme-for-personal-loan-2026',
    '/how-to-remove-a-written-off-status-from-a-credit-report',
    '/how-to-stop-bank-recovery-agents-harassment-legally-in-india',
    '/essentials-of-a-valid-debt-settlement-letter',
    '/settlement-waiver-percentage-of-icici-bank',
    '/settlement-waiver-percentage-of-bajaj-fin',
    '/settlement-waiver-percentage-of-yes-bank-loans',
    '/settlement-waiver-percentage-of-rbl-bank-loans',
    '/settlement-waiver-percentage-of-payday-loans',
    '/ama-legal-solutions-12000-loan-settlement-enquiries-analysis',
    '/when-to-choose-debt-settlement',
    '/loan-settlement-vs-debt-consolidation',
    '/services/loan-settlement/nagaland'
  ].map(route => {
    let lastModified = STATIC_ROUTES_LASTMOD
    if (route === '') {
      lastModified = latestOverallLastMod
    } else if (route === '/blog') {
      lastModified = latestBlogLastMod
    } else if (route === '/articles') {
      lastModified = latestArticleLastMod
    } else if (route === '/success-stories') {
      lastModified = SUCCESS_STORIES_LASTMOD
    } else if (STATIC_ROUTE_LASTMOD_OVERRIDES[route]) {
      lastModified = STATIC_ROUTE_LASTMOD_OVERRIDES[route]
    }
    return {
      url: `${baseUrl}${route}`,
      lastModified,
    }
  })

  // Parse Banks JSON for Dynamic Bank Pages
  let dynamicBankRoutes: { url: string; lastModified: string; }[] = [];
  try {
    const dataPath = path.join(process.cwd(), "src/app/loan-settlement-by-bank/banks.json");
    if (fs.existsSync(dataPath)) {
      const rawData = fs.readFileSync(dataPath, "utf-8");
      const banksData = JSON.parse(rawData);

      dynamicBankRoutes = banksData.map((bank: any) => ({
        url: `${baseUrl}/loan-settlement-by-bank/${slugify(bank.company)}`,
        lastModified: BANK_ROUTES_LASTMOD,
      }));
    } else {
      console.warn(`banks.json not found at ${dataPath}`);
    }
  } catch (error) {
    console.error('Error generating bank routes for sitemap:', error);
  }

  // Build service slug routes
  const loanSettlementServiceRoutes = generateLoanSettlementServiceRoutes(baseUrl)

  // Build dynamic blog routes
  const blogRoutes = blogs.filter(blog => !noindexBlogSlugs.has(blog.slug)).map(blog => ({
    url: `${baseUrl}/blog/${encodeURIComponent(blog.slug)}`,
    lastModified: toSafeIsoString(blog.lastModifiedSource, STATIC_ROUTES_LASTMOD),
  }))

  // Build dynamic article routes
  const articleRoutes = articles.map(article => ({
    url: `${baseUrl}/articles/${encodeURIComponent(article.slug)}`,
    lastModified: toSafeIsoString(article.lastModifiedSource, STATIC_ROUTES_LASTMOD),
  }))

  // Build lawyer-by-city routes
  const lawyerByCityRoutes = locationData.map(loc => ({
    url: `${baseUrl}/lawyer-by-city/${loc.slug}`,
    lastModified: LAWYER_BY_CITY_LASTMOD,
  }))


  // Build parent credit-card-settlement bank routes (keeping high-value bank parents indexed)
  const creditCardBankRoutes = creditCardBanks.map((bank) => ({
    url: `${baseUrl}/credit-card-settlement/${bank.slug}`,
    lastModified: CREDIT_CARD_BANKS_LASTMOD,
  }));

  // Combine all authoritative routes (thin [bank]/[state] permutations and doorway keyword routes excluded from sitemap)
  // Redirected (consolidated) URLs and duplicates are dropped so the sitemap only lists final URLs
  const redirectedPaths = new Set(consolidationRedirects.map(r => r.source.toLowerCase()))
  const seenUrls = new Set<string>()
  const allRoutes = [
    ...staticRoutes,
    ...dynamicBankRoutes,
    ...creditCardBankRoutes,
    ...loanSettlementServiceRoutes,
    ...blogRoutes,
    ...articleRoutes,
    ...lawyerByCityRoutes
  ].filter(route => {
    const pathname = route.url.replace(baseUrl, '').toLowerCase() || '/'
    if (redirectedPaths.has(pathname) || seenUrls.has(route.url)) return false
    seenUrls.add(route.url)
    return true
  })

  // Generate XML
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allRoutes.map(route => `
    <url>
      <loc>${escapeXml(route.url)}</loc>
      <lastmod>${route.lastModified}</lastmod>
    </url>
  `).join('')}
  <url>
    <loc>https://www.amalegalsolutions.com/lok-adalat-recovery-of-money</loc>
    <lastmod>${LOK_ADALAT_LASTMOD}</lastmod>
  </url>
</urlset>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=300'
    }
  })
}

// Helper functions to fetch data via Firebase Admin SDK (server-safe & fast projection)
async function fetchAllBlogs() {
  try {
    const querySnapshot = await adminDb.collection('blogs').select('slug', 'created', 'updatedAt', 'date').get()
    return querySnapshot.docs
      .map(doc => {
        const data = doc.data()
        return {
          slug: typeof data.slug === 'string' ? data.slug.trim() : '',
          lastModifiedSource: data.updatedAt || data.created || data.date || null
        }
      })
      .filter(blog => blog.slug.length > 0)
  } catch (error) {
    console.error('Error fetching blogs:', error)
    // Throw rather than return nothing: a failed refresh then keeps serving the last good cached page.
    throw error
  }
}

async function fetchAllArticles() {
  try {
    const querySnapshot = await adminDb.collection('articles').select('slug', 'created', 'updatedAt', 'date').get()
    return querySnapshot.docs
      .map(doc => {
        const data = doc.data()
        return {
          slug: typeof data.slug === 'string' ? data.slug.trim() : '',
          lastModifiedSource: data.updatedAt || data.created || data.date || null
        }
      })
      .filter(article => article.slug.length > 0)
  } catch (error) {
    console.error('Error fetching articles:', error)
    throw error
  }
}

// Generate service slug routes for all states and union territories
function generateServiceSlugRoutes(baseUrl: string) {
  const services = [
    'arbitration',
    'civil',
    'corporate',
    'criminal-law',
    'cyber',
    'drafting',
    'entertainment',
    'litigation',
    'real-estate'
  ]

  const states = [
    'andhra-pradesh',
    'arunachal-pradesh',
    'assam',
    'bihar',
    'chhattisgarh',
    'goa',
    'gujarat',
    'haryana',
    'himachal-pradesh',
    'jharkhand',
    'karnataka',
    'kerala',
    'madhya-pradesh',
    'maharashtra',
    'manipur',
    'meghalaya',
    'mizoram',
    'nagaland',
    'odisha',
    'punjab',
    'rajasthan',
    'sikkim',
    'tamil-nadu',
    'telangana',
    'tripura',
    'uttar-pradesh',
    'uttarakhand',
    'west-bengal'
  ]

  const unionTerritories = [
    'andaman-and-nicobar',
    'chandigarh',
    'daman-and-diu',
    'delhi',
    'jammu-and-kashmir',
    'ladakh',
    'lakshadweep',
    'puducherry'
  ]

  const allSlugs = [...states, ...unionTerritories]

  const serviceSlugRoutes = []

  for (const service of services) {
    for (const slug of allSlugs) {
      serviceSlugRoutes.push({
        url: `${baseUrl}/services/${service}/${slug}`,
        lastModified: STATIC_ROUTES_LASTMOD,
      })
    }
  }

  return serviceSlugRoutes
}

function generateLoanSettlementServiceRoutes(baseUrl: string) {
  const services = [
    "Debt Recovery Tribunal (DRT) Lawyer",
    "Appeal Against DRT Order",
    "DRT Stay Petition Filing",
    "Writ Petition in High Court Against Bank",
    "Review Petition in DRT or High Court (Loan-Related)",
    "Contempt of Court in Loan Recovery Cases",
    "Civil Suit for Recovery",
    "Recovery Case by Bank",
    "Case for Over Recovery By Bank",
    "Legal Representation in Lok Adalat for Loan Matters",
    "Loan Restructuring & Financial Strategy",
    "Loan & EMI Settlement Lawyer",
    "Loan Restructuring Lawyer",
    "Bad Loan Recovery Strategy",
    "Overdue Loan Legal Protection",
    "EMI Default Legal Advice",
    "Loan Foreclosure Assistance",
    "Strategic Negotiation & Representation",
    "Negotiation with Banks/NBFCs for Reduced Settlement Amount",
    "Secured vs Unsecured Loan Legal Strategy for Businesses",
    "Bank, NBFC & Harassment Legal Defense",
    "Bank Harassment Legal Action",
    "Recovery Agent Complaints",
    "Legal Notices to Banks & NBFCs",
    "RBI/Banking Complaints",
    "RBI and NBFC Compliance Advisory",
    "Legal Advice on RBI Ombudsman Scheme",
    "Excess Interest Charge Complaint",
    "Hidden Loan Charges Legal Support",
    "Wrong Loan Recovery Complaint Filing",
    "Fraud in Loan by Agent",
    "Fraud by Bank Case",
    "Bank Account Freezing Due to Loan Default - Legal Help",
    "Salary Garnishment Protection in Loan Case",
    "SARFAESI & Property Protection",
    "Sarfaesi Act Legal Defense",
    "Property Attachment Stay Order (Loan Default)",
    "Auction Prevention Legal Strategy",
    "Home Auction Stay & Objection",
    "Loan Against Property Dispute Lawyer",
    "Borrower Disputes & Consumer Complaints",
    "Legal for Loan Disputes",
    "Cheque Bounce (Section 138) Lawyer",
    "Co-applicant Loan Dispute Resolution",
    "Guarantor Loan Dispute Assistance",
    "Credit Score Settlement Lawyer",
    "CIBIL Score Dispute Resolution",
    "Credit Limit Misuse Dispute Resolution",
    "Wrong Loan Account Mapping/Multiple Loans Issue",
    "Unsecured Loan Legal Advisory",
    "Auto-Debit or NACH Dispute Legal Help",
    "Loan Closure Certificate Dispute Resolution",
    "Legal Help for Non-Closure of Settled Loan",
    "Settlement Letter & No-Due Certificate Dispute",
    "CIBIL Update After Settlement or OTS",
    "Consumer Court & Loan Fraud Cases",
    "Consumer Court Case for Mis-sold Loan",
    "Filing Consumer Case Against NBFC/Bank",
    "Case Against Loan Agent Misrepresentation",
    "Filing FIR for Loan Fraud",
    "Cyber Fraud Related to Loans & EMI Apps",
    "Online Loan Scam & Fraud Case Lawyer",
    "Instant Loan App Harassment Legal Help",
    "Digital & Online Loan Disputes",
    "Identity Theft & Forgery Cases",
    "Financial Abuse & Identity Theft",
    "Loan Taken in Someone Else's Name (Identity Theft Case)",
    "Dispute Over Forged Loan Signatures",
    "Legal Case for Loan Sanction Without Consent",
    "Wrong PAN or Aadhaar Usage in Loan - Legal Help",
    "Business & Corporate Loan Matters",
    "Corporate Loan Matters",
    "SME Loan Dispute Resolution",
    "Working Capital Loan Legal Help",
    "Pre/Post Loan Legal Services",
    "Legal Due Diligence for Loans",
    "Pre-loan Legal Verification",
    "Loan Agreement Drafting & Review",
    "Post-Settlement & Compliance Services",
    "Loan & Banking Legal Issues",
    "Litigation & Consumer Court Expansion",
    "Enforcement & Garnishee Protection",
    "Borrower Protection & Rights",
    "Borrower Rights Under RBI Guidelines Advisory",
    "NPA Account Legal Consultation",
    "Written Off Loan Settlement Support",
    "Debt Consolidation Legal Services",
    "Settlement Notice Drafting",
    "NBFC Fraud Complaint Handling",
    "Credit Card Settlement Legal Help",
    "Startup Loan Legal Advisory",
    "Mudra Loan Settlement Legal Help",
    "Stop Harassment by Loan Recovery Agents – Legal Protection",
    "Legal Remedies if Your Co-Signer or Guarantor Refuses to Pay the Loan",
    "Account Unfreezing & Bank Representation",
    "Account Unfreezing Legal Assistance",
    "Drafting and Filing Representations to Banks",
    "Filing Complaints to RBI Ombudsman or Approaching Court",
    "Loan Default & Recovery Freeze Defense",
    "Loan Default Account Freeze Defense",
    "Negotiations with Bank for Account Freeze",
    "NBFC for Settlement for Account Freeze",
    "Legal Intervention if Freezing Done Without Court Order",
    "Cybercrime-Related Freeze Help",
    "Legal Support if Account Frozen Due to Cyber Complaint",
    "Liaising with Cyber Cell to Close Investigation",
    "Fraud & Police Case Account Freezes",
    "Fraud Case Account Freeze Response",
    "Representation in Police or EOW Inquiries",
    "Challenging Unlawful Freezing via High Court (Writ Petition)",
    "Income Tax & Government Attachment",
    "Income Tax Attachment & Account Freeze",
    "Representation Before Income Tax Department",
    "Challenging Section 226(3) Actions or Provisional Attachments",
    "GST or Commercial Tax Freezes",
    "Defense Against GST Fraud-Related Freeze",
    "Filing Objections and Getting Orders Vacated",
    "Garnishee Order & Civil Suit Freezes",
    "Third-Party Garnishee Order Defense",
    "Application to Modify or Set Aside Garnishee Orders",
    "False Complaint or Wrongful Freeze",
    "False Complaint Account Freeze",
    "Quashing FIR or Defending Against Baseless Freezing",
    "Drafting Clarification Notices for Police/Bank",
    "KYC/AML Compliance Issues",
    "KYC/AML Compliance Freeze Resolution",
    "Advising Clients on Documentation",
    "Legal Support for Unjustified KYC Suspension",
    "Business & Corporate Account Freezes",
    "Business Account Freeze (Company/LLP)",
    "Corporate Legal Services to Get Freeze Lifted",
    "Legal Liaison with ROC/ED if Involved",
    "Emergency Legal Relief",
    "Emergency Account Access Orders",
    "Filing Interim Relief Petition for Access to Funds",
    "Representing in District Court/High Court for Urgent Relief",
    "Preventive Advisory & Legal Compliance",
    "Account Holder Legal Advisory & Compliance",
    "Advising Clients on How to Avoid Freeze Situations",
    "Drafting Power of Attorney or Settlement MoUs"
  ];

  // Only services that still have a page (see services-data.ts); the rest return 410.
  const live = new Set(liveLoanServices.map(getServiceSlug));
  return services.filter(service => live.has(getServiceSlug(service))).map(service => {
    const slug = service
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    return {
      url: `${baseUrl}/loan-settlement-services/${slug}`,
      lastModified: LOAN_SERVICES_LASTMOD,
    };
  });
}

