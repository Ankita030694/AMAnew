import Link from "next/link";
import BankSettlementFacts from "@/components/BankSettlementFacts";
import Script from "next/script";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "./FaqSection";
import GenericStatesGrid from "@/components/GenericStatesGrid";
import { FaCheckCircle, FaShieldAlt, FaHandHoldingUsd, FaFileContract, FaUniversity, FaGavel, FaBalanceScale, FaUserTie, FaPhoneSlash } from "react-icons/fa";
import SettlementLetterGuide from "@/components/SettlementLetterGuide";

// Metadata
export const metadata = {
  title: "RBL Credit Card Settlement Process & Settlement Letter 2026",
  description: "Step-by-step RBL Bank credit card and loan settlement process: how to negotiate the waiver, get a valid RBL settlement letter, and protect your CIBIL score.",
  alternates: {
    canonical: 'https://www.amalegalsolutions.com/services/loan-settlement/rbl-bank',
  },
  openGraph: {
    title: "RBL Credit Card Settlement Process & Settlement Letter 2026",
    description: "Step-by-step RBL Bank credit card and loan settlement process: how to negotiate the waiver, get a valid RBL settlement letter, and protect your CIBIL score.",
    url: "https://www.amalegalsolutions.com/services/loan-settlement/rbl-bank",
    type: "website",
    images: [
      {
        url: "/services/3.png",
        width: 1200,
        height: 630,
        alt: "RBL Bank Loan Settlement Services",
      },
    ],
  },
};

// Schemas
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.amalegalsolutions.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://www.amalegalsolutions.com/services"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Loan Settlement",
      "item": "https://www.amalegalsolutions.com/services/loan-settlement"
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "RBL Bank Loan Settlement",
      "item": "https://www.amalegalsolutions.com/services/loan-settlement/rbl-bank"
    }
  ]
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "RBL Bank Credit Card Settlement: Process, SuperCard Dues and Settlement Letter",
  "description": "Learn how to settle your RBL Bank personal loan or credit card debt through the One Time Settlement (OTS) scheme. Expert legal advice to stop harassment and reduce debt.",
  "image": "https://www.amalegalsolutions.com/services/3.png",
  "author": {
    "@type": "Organization",
    "name": "AMA Legal Solutions",
    "url": "https://www.amalegalsolutions.com"
  },
  "publisher": {
    "@type": "Organization",
    "name": "AMA Legal Solutions",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.amalegalsolutions.com/ama-legal-solutions-logo.png"
    }
  },
  "datePublished": "2023-11-24",
  "dateModified": "2026-12-18"
};

const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "RBL Bank Loan Settlement Services",
  "image": "https://www.amalegalsolutions.com/services/3.png",
  "description": "Expert legal services for settling RBL Bank loans and credit card dues.",
  "brand": {
    "@type": "Brand",
    "name": "AMA Legal Solutions"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.6",
    "reviewCount": "166"
  },
  "review": [
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "author": {
        "@type": "Person",
        "name": "Rohit Sharma"
      },
      "reviewBody": "I was stuck with a huge RBL credit card bill. AMA Legal Solutions helped me negotiate a 50% waiver. Highly recommended!"
    }
  ]
};

export default function RBLBankLoanSettlementPage() {
  const tocSections = [
    { id: "introduction", title: "Introduction" },
    { id: "rbl-card-settlement", title: "RBL Card Settlement" },
    { id: "understanding-settlement", title: "What is RBL Bank OTS?" },
    { id: "eligibility", title: "Eligibility Criteria" },
    { id: "settlement-process", title: "Settlement Process" },
    { id: "documents-required", title: "Required Documents" },
    { id: "legal-rights", title: "Legal Notices & Actions" },
    { id: "consequences", title: "Restructuring vs Settlement" },
    { id: "cibil-impact", title: "CIBIL Score Impact" },
    { id: "why-choose-us", title: "Why Choose AMA?" },
    { id: "testimonials", title: "Success Stories" },
    { id: "settlement-letter", title: "Settlement Letter" },
    { id: "faqs", title: "FAQs" },
  ];

  const breadcrumbItems = [
    { label: "Services", href: "/services" },
    { label: "Loan Settlement", href: "/services/loan-settlement" },
    { label: "RBL Bank", href: "/services/loan-settlement/rbl-bank" },
  ];

  return (
    <>
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      

      <div className="bg-white min-h-screen font-sans text-gray-800">
        {/* Full Width Hero Section */}
        <div className="relative bg-gradient-to-r from-[#003a70] to-[#002a50] text-white overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
             <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
             </svg>
          </div>
          <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 text-center">
            <div className="inline-block bg-[#ed1c24] text-white text-xs font-bold px-3 py-1 rounded-full mb-6 tracking-wide uppercase">
              RBL Bank Specialization
            </div>
            <h1 className="text-4xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
              Settle Your <span className="text-blue-200">RBL Bank Loan</span> <br className="hidden md:block" /> With Legal Protection
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-blue-100 font-light">
              Stop harassment, reduce your debt by up to 50%, and close your RBL Bank personal loan or credit card permanently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <button className="bg-[#ed1c24] hover:bg-[#c4161d] text-white font-bold py-4 px-10 rounded-lg transition-all transform hover:-translate-y-1 shadow-xl text-lg w-full sm:w-auto">
                  Get Free Settlement Advice
                </button>
              </Link>
              <a href="tel:+918700343611">
                <button className="bg-transparent border-2 border-blue-200 hover:bg-blue-800 text-white font-bold py-4 px-10 rounded-lg transition-all text-lg w-full sm:w-auto">
                  Call: +91-8700343611
                </button>
              </a>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        <div className="relative">
          <TableOfContents sections={tocSections} />

          {/* Introduction Section */}
          <div id="introduction" className="container mx-auto px-4 py-12 max-w-4xl text-center scroll-mt-32">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Struggling with RBL Bank Debt? Here is the Solution.
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Financial challenges can arise unexpectedly. A sudden job loss, a medical emergency, or a business downturn can make it impossible to keep up with loan EMIs. If you are facing such a situation with your <strong>RBL Bank personal loan</strong> or <strong>credit card dues</strong>, you are not alone. Thousands of borrowers find themselves in a debt trap where high interest rates and penalties make repayment seem impossible.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Ignoring the problem will only make it worse. The constant calls from recovery agents, the fear of legal notices, and the stress of mounting debt can be overwhelming. However, there is a legal and dignified way out. <strong>Loan Settlement</strong> is a viable option that allows you to close your loan account by paying a reduced amount, often significantly lower than what you currently owe.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              At AMA Legal Solutions, we specialize in negotiating with banks like RBL Bank to secure favorable settlement terms for our clients. We stand between you and the bank, ensuring you are treated with respect and that your rights are protected throughout the process.
            </p>
          </div>

          <BankSettlementFacts
            id="rbl-card-settlement"
            heading="RBL Credit Card Settlement Process: Step by Step"
            checkedOn="December 2026"
            intro={
              <p>
                Most RBL Bank settlements are credit card settlements. This is how one runs, and what to check if your card carries the Bajaj Finserv name.
              </p>
            }
            facts={[
              {
                heading: "The RBL credit card settlement process",
                body: (
                  <>
                    <ol className="list-decimal pl-6 space-y-1">
                      <li>The card goes more than 90 days overdue and RBL Bank classifies it as an NPA</li>
                      <li>You send a written proposal with your card number, the reason for default and your documents</li>
                      <li>You state the amount you can pay and whether it will be one payment or instalments</li>
                      <li>The bank replies with an offer, which can be negotiated</li>
                      <li>The bank issues a settlement letter for the agreed amount</li>
                      <li>You pay as the letter says and collect the No Dues Certificate</li>
                    </ol>
                    <p>
                      Do not pay at step 4. An offer made on a call is not binding until it is in the letter.
                    </p>
                  </>
                ),
              },
              {
                heading: "Bajaj Finserv RBL Bank SuperCard dues are settled with RBL Bank",
                body: (
                  <>
                    <p>
                      The co-branded SuperCard was issued by RBL Bank, not by Bajaj Finance. The two companies stopped
                      issuing new co-branded cards in late 2024, and RBL Bank said existing cardholders remain its
                      customers, with cards reissued as RBL Bank cards on renewal. So the dues on a SuperCard are RBL Bank
                      dues, and the settlement talks, the letter and the payment are all with RBL Bank. A Bajaj Finance
                      loan on the same customer is a separate account with a separate lender.
                    </p>
                  </>
                ),
              },
              {
                heading: "Is there a fixed RBL credit card settlement percentage?",
                body: (
                  <>
                    <p>
                      No. RBL Bank does not publish a settlement percentage. The offer depends on:
                    </p>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>How long the account has been overdue, and whether it has been written off</li>
                      <li>The split between principal and interest, fees and charges</li>
                      <li>What you have already repaid</li>
                      <li>Your documents on job loss, medical costs or business loss</li>
                      <li>Whether you can pay in one lump sum</li>
                    </ul>
                  </>
                ),
              },
              {
                heading: "RBL settlement letter",
                body: (
                  <>
                    <p>
                      Ask for the letter on RBL Bank letterhead or from an official bank email address. The bank&apos;s
                      website moved to rbl.bank.in in 2025 under RBI&apos;s .bank.in rule for banks, so be careful with
                      look-alike addresses and payment links. Check that the letter names every card being closed. The
                      <a href="#settlement-letter" className="text-[#D2A02A] font-semibold underline">settlement letter checklist</a> further down this page lists what the letter must contain.
                    </p>
                  </>
                ),
              },
            ]}
          />

          {/* What is OTS - Card Layout */}
          <div id="understanding-settlement" className="bg-gray-50 py-20 scroll-mt-32">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-[#003a70] mb-6">What is RBL Bank One Time Settlement (OTS)?</h2>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    One Time Settlement (OTS) is a formal compromise agreement where RBL Bank agrees to accept a reduced payment to close a non-performing loan account. This typically happens when the loan has been classified as a Non-Performing Asset (NPA), usually after 90 days of non-payment.
                  </p>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    The bank realizes that recovering the full amount through legal means might be time-consuming and expensive. Therefore, they may agree to waive the accumulated interest, penal charges, and even a portion of the principal amount to recover what they can immediately. This is a win-win: the bank cleans up its balance sheet, and you get debt relief.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                      <span className="text-gray-700"><strong>Waiver of Interest:</strong> The bank often waives off penal interest and other accumulated charges.</span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                      <span className="text-gray-700"><strong>Legal Closure:</strong> You get a "No Dues Certificate" confirming the loan is closed and no further action will be taken.</span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                      <span className="text-gray-700"><strong>Stop Harassment:</strong> Legal intervention stops recovery agent calls immediately, giving you peace of mind.</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-[#003a70]">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Example Scenario</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="text-gray-500">Principal Amount</span>
                      <span className="font-bold text-gray-800">₹3,00,000</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="text-gray-500">Interest & Penalties</span>
                      <span className="font-bold text-gray-800">₹2,00,000</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="text-gray-500">Total Outstanding</span>
                      <span className="font-bold text-red-600">₹5,00,000</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="text-gray-500">Settlement Amount</span>
                      <span className="font-bold text-green-600">₹2,50,000</span>
                    </div>
                    <div className="flex justify-between pt-2">
                      <span className="text-gray-900 font-bold">Total Savings</span>
                      <span className="font-bold text-[#003a70]">50% (₹2.5 Lakhs)</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-4 italic">*Figures are for illustration. Actual settlement depends on individual cases, delinquency period, and negotiation.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Eligibility Criteria */}
          <div id="eligibility" className="container mx-auto px-4 py-20 max-w-5xl scroll-mt-32">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Who is Eligible for RBL Bank Loan Settlement?</h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              Settlement is not a right but a negotiation. RBL Bank will only agree to settle if they are convinced that your inability to pay is genuine and not willful. Here are the common grounds for eligibility:
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center text-[#ed1c24] text-2xl mb-4">
                  <FaUserTie />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Job Loss</h3>
                <p className="text-gray-600">
                  If you have lost your job due to layoffs, company closure, or resignation and have been unemployed for a significant period, you can apply for settlement.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-[#003a70] text-2xl mb-4">
                  <FaHandHoldingUsd />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Business Failure</h3>
                <p className="text-gray-600">
                  Entrepreneurs facing severe losses, bankruptcy, or closure of business operations can use their financial statements to prove hardship.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-2xl mb-4">
                  <FaShieldAlt />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Medical Emergency</h3>
                <p className="text-gray-600">
                  Severe illness, hospitalization of self or family members that has drained your savings and income capacity is a valid ground for settlement.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 text-2xl mb-4">
                  <FaBalanceScale />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Divorce or Death</h3>
                <p className="text-gray-600">
                  Loss of a primary earning member in the family or legal separation affecting household income can be presented as a reason for settlement.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-2xl mb-4">
                  <FaGavel />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Willful Default (Not Eligible)</h3>
                <p className="text-gray-600">
                  If you have the funds but are choosing not to pay, RBL Bank will not settle. They may instead initiate strict legal action against you.
                </p>
              </div>
            </div>
          </div>

          {/* Process Section - Horizontal Cards */}
          <div id="settlement-process" className="bg-[#f8fafc] py-20 scroll-mt-32">
            <div className="container mx-auto px-4 max-w-7xl">
              <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
                Our 5-Step RBL Bank Settlement Process
              </h2>
              <div className="grid md:grid-cols-5 gap-6">
                {[
                  { step: "01", title: "Case Evaluation", desc: "We review your documents to prove genuine financial hardship." },
                  { step: "02", title: "Legal Notice", desc: "We inform RBL Bank of our representation to stop harassment." },
                  { step: "03", title: "Proposal", desc: "We draft and submit a realistic settlement proposal to the bank." },
                  { step: "04", title: "Negotiation", desc: "Our lawyers negotiate hard to get the maximum possible waiver." },
                  { step: "05", title: "Closure", desc: "You pay the settled amount and get the No Dues Certificate." }
                ].map((item, index) => (
                  <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow border border-gray-100 relative overflow-hidden group">
                    <div className="absolute -right-4 -top-4 text-8xl font-bold text-gray-50 opacity-50 group-hover:text-blue-50 transition-colors">
                      {item.step}
                    </div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-[#003a70] font-bold mb-4">
                        {item.step}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-12 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Detailed Breakdown of the RBL Credit Card Settlement Process</h3>
                <p className="text-gray-700 mb-6">
                  Whether settling an unsecured personal loan or navigating the <strong>rbl credit card settlement process</strong>, following these five structured legal stages ensures maximum waiver savings and valid debt closure:
                </p>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-[#003a70] mb-2">Step 1: Documentation & Hardship Assessment</h4>
                    <p className="text-gray-700">
                      The process starts with analyzing your loan or credit card statement and compiling concrete proof of hardship. In the <strong>rbl bank credit card settlement process</strong>, we separate the genuine principal dues from exorbitant finance charges and late payment levies.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#003a70] mb-2">Step 2: Legal Shielding & Harassment Protection</h4>
                    <p className="text-gray-700">
                      We issue a formal "Letter of Representation" to RBL Bank. Under RBI directives, once registered advocates represent the borrower, recovery agencies are barred from third-party home visits and continuous calling.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#003a70] mb-2">Step 3: Formal OTS Compromise Petition</h4>
                    <p className="text-gray-700">
                      We draft a legal compromise petition directly to RBL Bank's internal credit resolution committee, demonstrating clear inability to pay full dues due to verifiable medical, job, or business hardship.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#003a70] mb-2">Step 4: Negotiation for Maximum Haircut Waiver</h4>
                    <p className="text-gray-700">
                      Our advocates conduct multi-round negotiations with RBL recovery managers to secure waivers ranging between 50% to 75% on outstanding unsecured balances.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#003a70] mb-2">Step 5: Securing the Official RBL Settlement Letter & NDC</h4>
                    <p className="text-gray-700">
                      Never transfer funds on verbal agent promises. RBL Bank must issue an authentic, written <strong>rbl settlement letter</strong> (or <strong>rbl bank settlement letter</strong>) on official bank letterhead detailing the exact discounted figure and payment deadline. We verify this document with bank compliance officers before you disburse payment, followed by obtaining your No Dues Certificate (NDC).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Required Documents */}
          <div id="documents-required" className="container mx-auto px-4 py-20 max-w-5xl scroll-mt-32">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Documents Required for RBL Bank Settlement</h2>
            <p className="text-lg text-gray-600 text-center mb-12">
              To convince the bank, we need to prove your financial distress. Having these documents ready speeds up the process.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-[#003a70]">
                <h3 className="text-xl font-bold text-gray-900 mb-4">KYC & Loan Documents</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center"><FaCheckCircle className="text-blue-500 mr-2"/> PAN Card & Aadhaar Card</li>
                  <li className="flex items-center"><FaCheckCircle className="text-blue-500 mr-2"/> Latest Loan Account Statement</li>
                  <li className="flex items-center"><FaCheckCircle className="text-blue-500 mr-2"/> All notices received from the bank</li>
                  <li className="flex items-center"><FaCheckCircle className="text-blue-500 mr-2"/> Credit Card Statements (if applicable)</li>
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-[#ed1c24]">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Proof of Financial Hardship</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center"><FaCheckCircle className="text-red-500 mr-2"/> Termination Letter / Resignation Acceptance</li>
                  <li className="flex items-center"><FaCheckCircle className="text-red-500 mr-2"/> Medical Reports / Hospital Bills</li>
                  <li className="flex items-center"><FaCheckCircle className="text-red-500 mr-2"/> Bank Statements showing salary stoppage</li>
                  <li className="flex items-center"><FaCheckCircle className="text-red-500 mr-2"/> Business Balance Sheet (showing losses)</li>
                  <li className="flex items-center"><FaCheckCircle className="text-red-500 mr-2"/> Death Certificate (in case of demise)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Legal Notices Section */}
          <div id="legal-rights" className="bg-[#002a50] text-white py-20 scroll-mt-32">
            <div className="container mx-auto px-4 max-w-5xl">
              <h2 className="text-3xl font-bold mb-8 text-center">Understanding RBL Bank Legal Notices</h2>
              <p className="text-blue-100 text-center mb-12 max-w-3xl mx-auto">
                If you default, RBL Bank may send various legal notices. Ignoring them is dangerous. Here is what they mean and how we handle them.
              </p>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-3">Section 138 Notice</h3>
                  <p className="text-blue-100 text-sm mb-4">
                    Issued for <strong>Cheque Bounce</strong> or ECS failure. This is a criminal offense in India.
                  </p>
                  <p className="text-white font-semibold text-sm">
                    <strong>Our Action:</strong> We reply immediately, attend court hearings if needed, and push for an out-of-court settlement to quash the case.
                  </p>
                </div>
                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-3">SARFAESI Notice</h3>
                  <p className="text-blue-100 text-sm mb-4">
                    Issued for <strong>Secured Loans</strong> (Home/Property). It warns of asset seizure.
                  </p>
                  <p className="text-white font-semibold text-sm">
                    <strong>Our Action:</strong> We file objections, approach the DRT (Debt Recovery Tribunal) if necessary, and negotiate to save your property.
                  </p>
                </div>
                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-3">Arbitration Notice</h3>
                  <p className="text-blue-100 text-sm mb-4">
                    Notice to resolve the dispute through an arbitrator appointed by the bank.
                  </p>
                  <p className="text-white font-semibold text-sm">
                    <strong>Our Action:</strong> We represent you in arbitration proceedings to ensure the award is fair and not one-sided.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Restructuring vs Settlement */}
          <div id="consequences" className="container mx-auto px-4 py-20 max-w-5xl scroll-mt-32">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Loan Restructuring vs. Loan Settlement</h2>
            <p className="text-lg text-gray-600 text-center mb-12">
              Many borrowers confuse these two options. Here is a clear comparison to help you decide.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-[#003a70] text-white">
                    <th className="p-4 text-left">Feature</th>
                    <th className="p-4 text-left">Loan Restructuring</th>
                    <th className="p-4 text-left">Loan Settlement (OTS)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="p-4 font-bold text-gray-900">What is it?</td>
                    <td className="p-4 text-gray-700">Changing terms (tenure/EMI) to make repayment easier.</td>
                    <td className="p-4 text-gray-700">Closing the loan by paying a reduced lump sum.</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <td className="p-4 font-bold text-gray-900">Total Payment</td>
                    <td className="p-4 text-gray-700">You pay the full principal + interest (often more over time).</td>
                    <td className="p-4 text-gray-700">You pay significantly less (20-50% savings).</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="p-4 font-bold text-gray-900">Credit Score</td>
                    <td className="p-4 text-gray-700">Less impact. Shows as "Restructured".</td>
                    <td className="p-4 text-gray-700">Negative impact. Shows as "Settled".</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <td className="p-4 font-bold text-gray-900">Best For</td>
                    <td className="p-4 text-gray-700">Temporary cash flow issues but intent to pay full.</td>
                    <td className="p-4 text-gray-700">Severe financial crisis with no hope of full repayment.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-gray-900">Closure</td>
                    <td className="p-4 text-gray-700">Loan continues for years.</td>
                    <td className="p-4 text-gray-700">Immediate closure and freedom from debt.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* CIBIL & Legal Rights Grid */}
          <div id="cibil-impact" className="container mx-auto px-4 py-20 max-w-6xl scroll-mt-32">
            <div className="grid md:grid-cols-2 gap-12">
              {/* CIBIL */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="bg-red-100 p-3 rounded-full mr-4">
                    <FaHandHoldingUsd className="text-red-600 text-2xl" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">CIBIL Score Impact</h2>
                </div>
                <p className="text-gray-600 mb-4">
                  Settlement will mark your account as "Settled" in CIBIL, dropping your score by 50-100 points. This is a trade-off for becoming debt-free.
                </p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-bold text-green-800 mb-2">The Good News</h4>
                  <p className="text-sm text-green-700">
                    It stops the "Days Past Due" counter. You can rebuild your score to 750+ in 12-24 months using secured credit cards. We provide a post-settlement credit repair guide to all our clients.
                  </p>
                </div>
              </div>

              {/* Legal Rights */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FaShieldAlt className="text-[#003a70] text-2xl" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Your Legal Rights</h2>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-[#003a70] mr-2">●</span> <strong>No Abusive Language:</strong> Recovery agents cannot use foul language or threats.
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#003a70] mr-2">●</span> <strong>Timing:</strong> No calls before 8 AM or after 7 PM.
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#003a70] mr-2">●</span> <strong>Privacy:</strong> They cannot inform your relatives or neighbors about your debt.
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#003a70] mr-2">●</span> <strong>Representation:</strong> You have the right to appoint a lawyer to handle the bank.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Why Choose Us - 3 Column Grid */}
          <div id="why-choose-us" className="bg-gray-50 py-20 scroll-mt-32">
            <div className="container mx-auto px-4 max-w-6xl text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-12">Why Choose AMA Legal Solutions?</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                  <FaUniversity className="text-5xl text-[#003a70] mx-auto mb-6" />
                  <h3 className="text-xl font-bold mb-3">Bank-Specific Expertise</h3>
                  <p className="text-gray-600">We know RBL Bank's internal settlement policies, hierarchy, and approval limits, giving us an edge in negotiations.</p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                  <FaFileContract className="text-5xl text-[#003a70] mx-auto mb-6" />
                  <h3 className="text-xl font-bold mb-3">Legal Protection</h3>
                  <p className="text-gray-600">We are lawyers, not agents. We can handle legal notices and represent you in Lok Adalats if needed.</p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                  <FaShieldAlt className="text-5xl text-[#003a70] mx-auto mb-6" />
                  <h3 className="text-xl font-bold mb-3">Zero Harassment</h3>
                  <p className="text-gray-600">Once we step in, recovery agents are legally bound to talk to us, not you. We take the stress off your shoulders.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonials Section */}
          <div id="testimonials" className="container mx-auto px-4 py-20 max-w-6xl scroll-mt-32">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Success Stories</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 relative">
                <div className="text-6xl text-blue-100 absolute top-4 left-4">"</div>
                <p className="text-gray-700 italic mb-6 relative z-10 leading-relaxed">
                  "I had a personal loan of 6 Lakhs with RBL Bank and lost my job. The recovery agents were calling my relatives. AMA Legal Solutions took over, stopped the calls, and settled the loan for 2.5 Lakhs. I am forever grateful."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                    R
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Rohit Sharma</p>
                    <p className="text-sm text-gray-500">Marketing Manager, Delhi</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 relative">
                <div className="text-6xl text-blue-100 absolute top-4 left-4">"</div>
                <p className="text-gray-700 italic mb-6 relative z-10 leading-relaxed">
                  "My credit card bill had ballooned to 3 Lakhs due to interest. I was paying minimum due but the principal never decreased. AMA negotiated a one-time payment of 1 Lakh. Professional and transparent service."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                    P
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Priya Singh</p>
                    <p className="text-sm text-gray-500">Teacher, Bangalore</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <SettlementLetterGuide bank="RBL Bank" domains={["rblbank.com"]} />


          {/* FAQ Section */}
          <div id="faqs" className="container mx-auto px-4 py-20 max-w-4xl scroll-mt-32">
            <FaqSection />
          </div>

          {/* Final CTA */}
          <div className="container mx-auto px-4 pb-20">
            <div className="bg-[#003a70] rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Close Your RBL Bank Loan?</h2>
              <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                Don't let debt define your life. Get expert legal help to settle your RBL Bank loan and start fresh.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <button className="bg-white text-[#003a70] font-bold py-4 px-12 rounded-full transition-all transform hover:scale-105 shadow-lg text-lg w-full sm:w-auto">
                    Book Free Consultation
                  </button>
                </Link>
                <a href="tel:+918700343611">
                  <button className="bg-transparent border-2 border-white hover:bg-white hover:text-[#003a70] text-white font-bold py-4 px-12 rounded-full transition-all text-lg w-full sm:w-auto">
                    Call: +91-8700343611
                  </button>
                </a>
              </div>
            </div>
          </div>

        </div>
        
        {/* States Grid */}
        <div className="container mx-auto px-4 pb-10">
          <GenericStatesGrid 
            serviceName="Loan Settlement" 
            servicePath="loan-settlement" 
            customSlugs={{
              "Andhra Pradesh": "andhra-pradesh",
              "Arunachal Pradesh": "arunachal-pradesh",
              "Assam": "assam",
              "Bihar": "bihar",
              "Chhattisgarh": "chhattisgarh",
              "Delhi": "delhi",
              "Goa": "goa",
              "Gujarat": "gujarat",
              "Haryana": "haryana",
              "Himachal Pradesh": "himachal-pradesh",
              "Jharkhand": "jharkhand",
              "Karnataka": "karnataka",
              "Kerala": "kerala",
              "Madhya Pradesh": "madhya-pradesh",
              "Maharashtra": "maharashtra",
              "Manipur": "manipur",
              "Meghalaya": "meghalaya",
              "Mizoram": "mizoram",
              "Odisha": "odisha",
              "Puducherry": "puducherry",
              "Punjab": "punjab",
              "Rajasthan": "rajasthan",
              "Sikkim": "sikkim",
              "Tamil Nadu": "tamil-nadu",
              "Telangana": "telangana",
              "Tripura": "tripura",
              "Uttar Pradesh": "uttar-pradesh",
              "Uttarakhand": "uttarakhand",
              "West Bengal": "west-bengal"
            }}
          />
        </div>
      </div>
    </>
  );
}
