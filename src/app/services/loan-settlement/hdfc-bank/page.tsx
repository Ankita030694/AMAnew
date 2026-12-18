import Link from "next/link";
import Script from "next/script";
import GenericStatesGrid from "@/components/GenericStatesGrid";
import FaqSection from "./FaqSection";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import { FaCheckCircle, FaShieldAlt, FaHandHoldingUsd, FaFileContract, FaUniversity, FaGavel, FaBalanceScale, FaUserTie, FaPhoneSlash } from "react-icons/fa";
import SettlementLetterGuide from "@/components/SettlementLetterGuide";
import BankSettlementFacts from "@/components/BankSettlementFacts";

// Breadcrumb Schema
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
      "name": "HDFC Loan Settlement",
      "item": "https://www.amalegalsolutions.com/services/loan-settlement/hdfc-bank"
    }
  ]
};

// Article Schema
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "HDFC Bank Loan Settlement: Process, Settlement Percentage and Settlement Letter",
  "description": "Struggling with HDFC Bank loan repayment? Learn about the HDFC loan settlement process, OTS policies, settlement letter format, and how to settle your personal loan or credit card debt legally.",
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
  "datePublished": "2023-11-21",
  "dateModified": "2026-12-18"
};

// Review Schema
const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "HDFC Loan Settlement Services",
  "image": "https://www.amalegalsolutions.com/services/3.png",
  "description": "Expert legal assistance for settling HDFC Bank personal loans and credit card dues.",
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
        "name": "Vikram Singh"
      },
      "reviewBody": "I had a huge outstanding on my HDFC credit card. AMA Legal Solutions negotiated a 60% waiver for me. Very professional service."
    },
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "author": {
        "@type": "Person",
        "name": "Anjali Mehta"
      },
      "reviewBody": "My personal loan was in default for 2 years. The team helped me get a settlement letter from HDFC within 2 months. Highly recommended."
    }
  ]
};

export const metadata = {
  title: "HDFC Loan Settlement 2026: Personal Loan, Letter & OTS",
  description:
    "Settle your HDFC personal loan or credit card legally: advocate-led OTS negotiation, how to get and verify an HDFC settlement letter, and CIBIL impact.",
  alternates: {
    canonical: 'https://www.amalegalsolutions.com/services/loan-settlement/hdfc-bank',
  },
  openGraph: {
    title: "HDFC Loan Settlement 2026: Personal Loan, Letter & OTS",
    description: "Settle your HDFC personal loan or credit card legally: advocate-led OTS negotiation, how to get and verify an HDFC settlement letter, and CIBIL impact.",
    url: "https://www.amalegalsolutions.com/services/loan-settlement/hdfc-bank",
    type: "website",
    images: [
      {
        url: "/services/3.png",
        width: 1200,
        height: 630,
        alt: "HDFC Loan Settlement Services",
      },
    ],
  },
};

export default function HDFCLoanSettlementPage() {
  const tocSections = [
    { id: "introduction", title: "Introduction" },
    { id: "hdfc-settlement-facts", title: "HDFC Settlement Facts" },
    { id: "what-is-ots", title: "What is HDFC OTS?" },
    { id: "eligibility", title: "Eligibility Criteria" },
    { id: "process", title: "Settlement Process" },
    { id: "documents", title: "Required Documents" },
    { id: "legal-notices", title: "Legal Notices & Actions" },
    { id: "restructuring-vs-settlement", title: "Restructuring vs Settlement" },
    { id: "cibil-impact", title: "CIBIL Score Impact" },
    { id: "why-choose-ama", title: "Why Choose AMA?" },
    { id: "testimonials", title: "Success Stories" },
    { id: "settlement-letter", title: "Settlement Letter" },
    { id: "faqs", title: "FAQs" },
  ];

  const breadcrumbItems = [
    { label: "Services", href: "/services" },
    { label: "Loan Settlement", href: "/services/loan-settlement" },
    { label: "HDFC Loan Settlement", href: "/services/loan-settlement/hdfc-bank" },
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
        <div className="relative bg-gradient-to-r from-[#004c8f] to-[#003366] text-white overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
             <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
             </svg>
          </div>
          <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 text-center">
            <div className="inline-block bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-6 tracking-wide uppercase">
              HDFC Bank Specialization
            </div>
            <h1 className="text-4xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
              Settle Your <span className="text-blue-200">HDFC Loan</span> <br className="hidden md:block" /> With Legal Protection
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-blue-100 font-light">
              Stop harassment, reduce your debt by up to 50%, and close your HDFC personal loan or credit card permanently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-10 rounded-lg transition-all transform hover:-translate-y-1 shadow-xl text-lg w-full sm:w-auto">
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
            Trapped in HDFC Debt? There is a Way Out.
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            HDFC Bank is one of India's largest and most prominent private sector lenders, serving millions of customers with personal loans, credit cards, and business financing. While these financial products are designed to aid growth and manage expenses, life is unpredictable. Unforeseen circumstances such as sudden job loss, severe medical emergencies, business failures, or a reduction in salary can make repaying these loans impossible.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            When you fall behind on your EMIs, the pressure mounts quickly. HDFC Bank, like any major financial institution, has a robust recovery mechanism. You may face incessant calls from recovery agents, legal notices, and the constant stress of a ballooning debt due to high interest rates and penalties. This situation can feel overwhelming, affecting your mental peace and family life.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            However, it is crucial to know that you are not without options. <strong>HDFC Loan Settlement</strong> is a legitimate, legal, and effective financial recourse available to borrowers who are in genuine financial distress. It allows you to close your loan account by paying a negotiated lump sum amount that is often significantly lower than your total outstanding dues. At AMA Legal Solutions, we don't just settle debts; we protect your dignity, stop the harassment, and help you reclaim your financial future.
          </p>
        </div>

        <BankSettlementFacts
          id="hdfc-settlement-facts"
          heading="HDFC Bank Settlement: Who You Settle With, the Percentage and the Letter"
          checkedOn="December 2026"
          intro={
            <p>
              Four things decide how an HDFC settlement goes: which HDFC company holds the loan, how the bank
              arrives at its offer, what the amount depends on, and whether you have the settlement letter
              before you pay.
            </p>
          }
          facts={[
            {
              heading: "First check which HDFC company holds your loan",
              body: (
                <>
                  <p>
                    HDFC Bank personal loans and HDFC Bank credit cards are both on the bank&apos;s own
                    books. One lender decides both, but each account gets its own settlement and its own
                    letter. Home loans taken from HDFC Ltd have been with HDFC Bank since the two merged on
                    1 July 2023.
                  </p>
                  <p>
                    A loan from HDB Financial Services is a different matter. HDB is a separate NBFC, so it
                    is settled with HDB and not at an HDFC Bank branch. Check the lender&apos;s name on your
                    loan statement before you write to anyone.
                  </p>
                </>
              ),
            },
            {
              heading: "HDFC Bank has no public OTS scheme or portal",
              body: (
                <p>
                  Public sector banks such as SBI and PNB announce OTS schemes with a set formula and a
                  closing date. We did not find any such scheme, application form or settlement portal on
                  HDFC Bank&apos;s website. A settlement is offered case by case by the bank&apos;s
                  collections team, normally after the account is more than 90 days overdue and classified
                  as an NPA. So an HDFC loan settlement starts with a written request and a proposal, not
                  with an online form.
                </p>
              ),
            },
            {
              heading: "Is there a fixed HDFC personal loan or credit card settlement percentage?",
              body: (
                <>
                  <p>
                    No. HDFC Bank does not publish a settlement percentage, and two borrowers with the same
                    outstanding can get different offers. What the bank looks at:
                  </p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>How long the account has been overdue, and whether it has been written off</li>
                    <li>How much of the outstanding is principal and how much is interest and charges</li>
                    <li>What you have already repaid on the loan or card</li>
                    <li>Your documents on income loss, medical costs or other hardship</li>
                    <li>Whether you can pay in one lump sum or need instalments</li>
                  </ul>
                  <p>
                    Any website or agent that promises a fixed percentage before seeing your account
                    statement is guessing.
                  </p>
                </>
              ),
            },
            {
              heading: "HDFC settlement letter: how to get it and how to check it",
              body: (
                <>
                  <p>
                    The settlement letter is issued once the bank approves the amount. Ask for it on HDFC
                    Bank letterhead or from an official bank email address, and do not pay on a phone call
                    or a WhatsApp message alone.
                  </p>
                  <p>
                    We know of no public online tool for checking an HDFC settlement letter. To verify one,
                    quote its reference number to HDFC Bank&apos;s official customer care or at a branch.
                    The bank&apos;s website moved to hdfc.bank.in in 2025 under RBI&apos;s .bank.in rule for
                    banks, so be careful with look-alike addresses. The{" "}
                    <a href="#settlement-letter" className="text-[#D2A02A] font-semibold underline">settlement letter checklist</a>{" "}
                    further down this page lists what the letter must contain.
                  </p>
                </>
              ),
            },
          ]}
        />

        {/* What is OTS - Card Layout */}
        <div id="what-is-ots" className="bg-gray-50 py-20 scroll-mt-32">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-[#004c8f] mb-6">What is HDFC One Time Settlement (OTS)?</h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  One Time Settlement (OTS) is a formal compromise agreement where HDFC Bank agrees to accept a reduced payment to close a non-performing loan account. This typically happens when the loan has been classified as a Non-Performing Asset (NPA), usually after 90 days of non-payment.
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
              <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-[#004c8f]">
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
                    <span className="font-bold text-[#004c8f]">50% (₹2.5 Lakhs)</span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-4 italic">*Figures are for illustration. Actual settlement depends on individual cases, delinquency period, and negotiation.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Eligibility Criteria */}
        <div id="eligibility" className="container mx-auto px-4 py-20 max-w-5xl scroll-mt-32">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Who is Eligible for HDFC Loan Settlement?</h2>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Settlement is not a right but a negotiation. HDFC Bank will only agree to settle if they are convinced that your inability to pay is genuine and not willful. Here are the common grounds for eligibility:
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center text-red-600 text-2xl mb-4">
                <FaUserTie />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Job Loss</h3>
              <p className="text-gray-600">
                If you have lost your job due to layoffs, company closure, or resignation and have been unemployed for a significant period, you can apply for settlement.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl mb-4">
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
                If you have the funds but are choosing not to pay, HDFC Bank will not settle. They may instead initiate strict legal action against you.
              </p>
            </div>
          </div>
        </div>

        {/* Process Section - Horizontal Cards */}
        <div id="process" className="bg-[#f8fafc] py-20 scroll-mt-32">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
              Our 5-Step HDFC Settlement Process
            </h2>
            <div className="grid md:grid-cols-5 gap-6">
              {[
                { step: "01", title: "Case Evaluation", desc: "We review your documents to prove genuine financial hardship." },
                { step: "02", title: "Legal Notice", desc: "We inform HDFC Bank of our representation to stop harassment." },
                { step: "03", title: "Proposal", desc: "We draft and submit a realistic settlement proposal to the bank." },
                { step: "04", title: "Negotiation", desc: "Our lawyers negotiate hard to get the maximum possible waiver." },
                { step: "05", title: "Closure", desc: "You pay the settled amount and get the No Dues Certificate." }
              ].map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow border border-gray-100 relative overflow-hidden group">
                  <div className="absolute -right-4 -top-4 text-8xl font-bold text-gray-50 opacity-50 group-hover:text-blue-50 transition-colors">
                    {item.step}
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-[#004c8f] font-bold mb-4">
                      {item.step}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Detailed Breakdown of the Process</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-bold text-[#004c8f] mb-2">Step 1: Documentation & Assessment</h4>
                  <p className="text-gray-700">
                    The process starts with you providing us with your loan details and proof of hardship. We analyze your financial standing to determine the maximum amount you can afford to pay and the minimum amount the bank is likely to accept.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#004c8f] mb-2">Step 2: Legal Shielding</h4>
                  <p className="text-gray-700">
                    Harassment is the biggest pain point. We issue a formal "Letter of Representation" to HDFC Bank. This legal document states that you have appointed us as your legal counsel. Under RBI guidelines, once a lawyer is appointed, recovery agents must direct their communication to the lawyer, not the borrower. This gives you immediate relief.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#004c8f] mb-2">Step 3: The Settlement Proposal</h4>
                  <p className="text-gray-700">
                    We don't just ask for a settlement; we present a case. We draft a professional proposal highlighting your inability to pay due to specific reasons (job loss, medical issues) and offer a settlement amount. This is done in writing to create a paper trail.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#004c8f] mb-2">Step 4: Hard-Nosed Negotiation</h4>
                  <p className="text-gray-700">
                    HDFC Bank will likely reject the first offer or counter with a high amount. This is where our experience counts. We engage in multiple rounds of negotiation with the bank's credit managers, citing legal precedents and your financial reality to bring the amount down.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#004c8f] mb-2">Step 5: Final Settlement & NDC</h4>
                  <p className="text-gray-700">
                    Once a figure is agreed upon, HDFC issues a Settlement Letter. We verify this letter to ensure it contains no hidden clauses. You make the payment directly to your loan account (never to an agent). Finally, we follow up to ensure you receive the No Dues Certificate (NDC), officially closing the loan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Required Documents */}
        <div id="documents" className="container mx-auto px-4 py-20 max-w-5xl scroll-mt-32">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Documents Required for HDFC Settlement</h2>
          <p className="text-lg text-gray-600 text-center mb-12">
            To convince the bank, we need to prove your financial distress. Having these documents ready speeds up the process.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-blue-600">
              <h3 className="text-xl font-bold text-gray-900 mb-4">KYC & Loan Documents</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center"><FaCheckCircle className="text-blue-500 mr-2"/> PAN Card & Aadhaar Card</li>
                <li className="flex items-center"><FaCheckCircle className="text-blue-500 mr-2"/> Latest Loan Account Statement</li>
                <li className="flex items-center"><FaCheckCircle className="text-blue-500 mr-2"/> All notices received from the bank</li>
                <li className="flex items-center"><FaCheckCircle className="text-blue-500 mr-2"/> Credit Card Statements (if applicable)</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-red-600">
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
        <div id="legal-notices" className="bg-[#003366] text-white py-20 scroll-mt-32">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl font-bold mb-8 text-center">Understanding HDFC Legal Notices</h2>
            <p className="text-blue-100 text-center mb-12 max-w-3xl mx-auto">
              If you default, HDFC Bank may send various legal notices. Ignoring them is dangerous. Here is what they mean and how we handle them.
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
        <div id="restructuring-vs-settlement" className="container mx-auto px-4 py-20 max-w-5xl scroll-mt-32">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Loan Restructuring vs. Loan Settlement</h2>
          <p className="text-lg text-gray-600 text-center mb-12">
            Many borrowers confuse these two options. Here is a clear comparison to help you decide.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-[#004c8f] text-white">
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
                  <FaShieldAlt className="text-[#004c8f] text-2xl" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Your Legal Rights</h2>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-[#004c8f] mr-2">●</span> <strong>No Abusive Language:</strong> Recovery agents cannot use foul language or threats.
                </li>
                <li className="flex items-start">
                  <span className="text-[#004c8f] mr-2">●</span> <strong>Timing:</strong> No calls before 8 AM or after 7 PM.
                </li>
                <li className="flex items-start">
                  <span className="text-[#004c8f] mr-2">●</span> <strong>Privacy:</strong> They cannot inform your relatives or neighbors about your debt.
                </li>
                <li className="flex items-start">
                  <span className="text-[#004c8f] mr-2">●</span> <strong>Representation:</strong> You have the right to appoint a lawyer to handle the bank.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Why Choose Us - 3 Column Grid */}
        <div id="why-choose-ama" className="bg-gray-50 py-20 scroll-mt-32">
          <div className="container mx-auto px-4 max-w-6xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Why Choose AMA Legal Solutions?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                <FaUniversity className="text-5xl text-[#004c8f] mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-3">Bank-Specific Expertise</h3>
                <p className="text-gray-600">We know HDFC's internal settlement policies, hierarchy, and approval limits, giving us an edge in negotiations.</p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                <FaFileContract className="text-5xl text-[#004c8f] mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-3">Legal Protection</h3>
                <p className="text-gray-600">We are lawyers, not agents. We can handle legal notices and represent you in Lok Adalats if needed.</p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                <FaShieldAlt className="text-5xl text-[#004c8f] mx-auto mb-6" />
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
                "I had a personal loan of 8 Lakhs with HDFC and lost my job. The recovery agents were calling my relatives. AMA Legal Solutions took over, stopped the calls, and settled the loan for 3.5 Lakhs. I am forever grateful."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                  V
                </div>
                <div>
                  <p className="font-bold text-gray-900">Vikram Singh</p>
                  <p className="text-sm text-gray-500">Software Engineer, Pune</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 relative">
              <div className="text-6xl text-blue-100 absolute top-4 left-4">"</div>
              <p className="text-gray-700 italic mb-6 relative z-10 leading-relaxed">
                "My credit card bill had ballooned to 4 Lakhs due to interest. I was paying minimum due but the principal never decreased. AMA negotiated a one-time payment of 1.2 Lakhs. Professional and transparent service."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                  A
                </div>
                <div>
                  <p className="font-bold text-gray-900">Anjali Mehta</p>
                  <p className="text-sm text-gray-500">Small Business Owner, Mumbai</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <SettlementLetterGuide bank="HDFC Bank" domains={["hdfcbank.com"]} />


        {/* FAQ Section */}
        <div id="faqs" className="container mx-auto px-4 py-20 max-w-4xl scroll-mt-32">
          <FaqSection />
        </div>

        {/* Final CTA */}
        <div className="container mx-auto px-4 pb-20">
          <div className="bg-[#004c8f] rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Close Your HDFC Loan?</h2>
            <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
              Don't let debt define your life. Get expert legal help to settle your HDFC loan and start fresh.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <button className="bg-white text-[#004c8f] font-bold py-4 px-12 rounded-full transition-all transform hover:scale-105 shadow-lg text-lg w-full sm:w-auto">
                  Book Free Consultation
                </button>
              </Link>
              <a href="tel:+918700343611">
                <button className="bg-transparent border-2 border-white hover:bg-white hover:text-[#004c8f] text-white font-bold py-4 px-12 rounded-full transition-all text-lg w-full sm:w-auto">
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
