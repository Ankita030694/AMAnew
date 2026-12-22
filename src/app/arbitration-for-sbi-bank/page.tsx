import Link from "next/link";
import Image from "next/image";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArbitrationHelpBox from "@/components/ArbitrationHelpBox";
import ArbitrationTimeLimits from "@/components/ArbitrationTimeLimits";

// 15 unique FAQs for State Bank of India (SBI)
const sbiFaqs = [
  {
    question: "Can State Bank of India unilaterally nominate a sole arbitrator?",
    answer: "No. A lender with a stake in the result cannot pick the sole arbitrator on its own. The Supreme Court said so in Perkins Eastman (2019) and again in Bhadra International (January 2026). SBI needs your written agreement, given after the dispute has started, or a court must appoint the arbitrator."
  },
  {
    question: "What is the SBI Rinn Samadhan Scheme?",
    answer: "Rinn Samadhan is a name SBI has used for one-time settlement offers on bad loans. Such offers open for a limited time and have their own conditions. Ask your branch in writing whether a scheme is open now, whether your account qualifies and what the last date is."
  },
  {
    question: "What should I do if I receive an SBI Lok Adalat notice?",
    answer: "Attend, or send a reply. A Lok Adalat is a chance to agree on a settlement with SBI in front of a neutral panel. You do not have to accept any offer. If there is no agreement, a regular Lok Adalat cannot decide the case against you. A Permanent Lok Adalat is different and can decide some cases, so check the name on the notice."
  },
  {
    question: "Can I settle my SBI credit card or personal loan during active arbitration?",
    answer: "Yes, you can ask SBI for a One-Time Settlement (OTS) while the arbitration is going on, and the bank decides whether to accept. SBI credit cards are issued by a separate company, SBI Card, so send any card proposal there and not to your SBI branch."
  },
  {
    question: "How long do SBI arbitration proceedings usually take?",
    answer: "Section 29A of the Arbitration Act gives the arbitrator 12 months from the date the claim and the defence are complete. Both sides can agree to add up to six months, and after that only a court can extend it. An award can come much sooner, so do not count on having a year."
  },
  {
    question: "What is the procedure to challenge a final SBI arbitral award?",
    answer: "You can apply to the court under Section 34 of the Arbitration Act. The limit is 3 months from the day you receive the signed award, plus up to 30 days if the court accepts your reason for the delay. You also need a separate stay under Section 36 to stop SBI from enforcing the award in the meantime."
  },
  {
    question: "Where are SBI arbitration hearings and Lok Adalat sessions held?",
    answer: "Look at the notice first. An arbitration may be held online or at the city named in your loan agreement. A Lok Adalat notice gives the court complex or office, the date and the time."
  },
  {
    question: "Can SBI file a police case if I fail to pay my EMI?",
    answer: "No. Being unable to repay a loan is a civil matter, and the police cannot arrest you for it. A bounced payment is different. SBI can file a criminal complaint for a bounced cheque under Section 138 of the Negotiable Instruments Act, and for a failed auto-debit under Section 25 of the Payment and Settlement Systems Act."
  },
  {
    question: "What is the function of the arbitrator in SBI debt disputes?",
    answer: "The arbitrator functions as an independent private judge to examine the claims submitted by SBI and the objections of the borrower, eventually issuing a legally binding decision known as an arbitral award."
  },
  {
    question: "Can SBI directly attach my salary or freeze bank accounts?",
    answer: "Not on its own for accounts at other banks. An arbitrator can pass an interim order under Section 17 of the Arbitration Act, and a court can under Section 9, even before the case ends. After an award, or if you break a settlement recorded by a Lok Adalat, SBI can ask a court to attach your accounts or part of your salary. For money kept with SBI itself, the bank may claim a right of set-off."
  },
  {
    question: "What documentation is required to qualify for an SBI OTS?",
    answer: "You need to show evidence of genuine financial distress. This includes employment termination letters, salary slips showing pay cuts, medical summaries, or audited financial statements showing business losses."
  },
  {
    question: "Does the SBI settlement letter specify the waived amount?",
    answer: "It should. Check that the letter states the outstanding balance, the waived portion, the final amount and the payment dates. Confirm it with your SBI branch before you pay."
  },
  {
    question: "Can SBI initiate arbitration against a loan guarantor?",
    answer: "It can, if the guarantee or the loan agreement signed by the guarantor has an arbitration clause. Section 128 of the Indian Contract Act makes a guarantor liable to the same extent as the borrower, unless the contract limits it. A guarantor who receives a notice should send a separate reply."
  },
  {
    question: "Is Sama ODR platform legal for SBI disputes?",
    answer: "Yes. Holding an arbitration online is legal. The arbitrator must still be appointed properly, and both sides must get a fair chance to present their case. Using a platform does not fix an arbitrator who was chosen by the bank alone."
  },
  {
    question: "How do I clear my CIBIL score after settling with SBI?",
    answer: "First check that your report shows the settled account correctly. Then pay every remaining EMI and card bill on time and keep card balances low. A small secured credit card against a fixed deposit can help you build a fresh record. There is no fixed time for a score to recover."
  }
];

// Schemas
const sbiBreadcrumbSchema = {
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
      "name": "SBI Bank Arbitration",
      "item": "https://www.amalegalsolutions.com/arbitration-for-sbi-bank"
    }
  ]
};

const sbiArticleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "SBI Bank Arbitration & Lok Adalats: Defend Your Rights",
  "description": "Facing SBI Bank arbitration or Lok Adalat notices? Learn how to dispute unilateral arbitrators, stop recovery harassment, and negotiate a loan settlement.",
  "image": "https://www.amalegalsolutions.com/newAssets/bhiya.png",
  "author": {
    "@type": "Person",
    "name": "Anuj Anand Malik",
    "jobTitle": "Advocate & Founder",
    "url": "https://www.amalegalsolutions.com/author/anuj-anand-malik",
    "sameAs": [
      "https://www.linkedin.com/in/iamanujmalik/",
      "https://www.instagram.com/amalegalsolutions/?hl=en"
    ]
  },
  "publisher": {
    "@type": "Organization",
    "name": "AMA Legal Solutions",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.amalegalsolutions.com/ama-legal-solutions-logo.png"
    }
  },
  "datePublished": "2026-06-12",
  "dateModified": "2026-12-22"
};

const sbiFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": sbiFaqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

const sbiLegalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "AMA Legal Solutions",
  "image": "https://www.amalegalsolutions.com/newAssets/bhiya.png",
  "telephone": "+918700343611",
  "url": "https://www.amalegalsolutions.com",
  "priceRange": "₹₹",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Block G, Sushant Lok 2, Sector 57",
    "addressLocality": "Gurugram",
    "addressRegion": "Haryana",
    "postalCode": "122011",
    "addressCountry": "IN"
  }
};

const sbiHowToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Settle SBI Loan Under Lok Adalat or Arbitration",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Review the Notice Details",
      "text": "Check whether it is a Lok Adalat notice or an arbitration notice, the amount claimed and the date you must respond by."
    },
    {
      "@type": "HowToStep",
      "name": "Collect Proof of Hardship",
      "text": "Collect proof of your financial hardship, such as a termination letter, medical bills or business accounts showing a loss."
    },
    {
      "@type": "HowToStep",
      "name": "Attend the Session",
      "text": "At a Lok Adalat, explain what you can pay. In an arbitration, file a written reply and object if the bank alone chose the arbitrator."
    },
    {
      "@type": "HowToStep",
      "name": "Get the Settlement Terms in Writing",
      "text": "Check that the settlement letter states the waived amount, the final amount and the payment dates."
    },
    {
      "@type": "HowToStep",
      "name": "Pay the Settled Amount",
      "text": "Pay the settled amount, get your No Dues Certificate, and check that the case has been withdrawn."
    }
  ]
};

const sbiPersonSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Anuj Anand Malik",
  "jobTitle": "Advocate & Founder",
  "worksFor": {
    "@type": "Organization",
    "name": "AMA Legal Solutions"
  },
  "sameAs": [
    "https://www.linkedin.com/in/iamanujmalik/",
    "https://www.instagram.com/amalegalsolutions/?hl=en"
  ]
};

export const metadata = {
  title: "SBI Bank Arbitration: Defend Your Rights and Settle Dues",
  description: "Facing SBI Bank arbitration or Lok Adalat notices? Learn how to dispute unilateral arbitrators, stop recovery harassment, and negotiate a loan settlement.",
  keywords: [
    "loan settlement",
    "sbi bank arbitration",
    "sbi loan settlement",
    "sbi lok adalat notice",
    "unilateral arbitrator sbi",
    "sbi card settlement",
    "recovery agent harassment help",
    "banking lawyers delhi",
    "ama legal solutions"
  ],
  alternates: {
    canonical: 'https://www.amalegalsolutions.com/arbitration-for-sbi-bank',
  },
  openGraph: {
    title: "SBI Bank Arbitration: Defend Your Rights and Settle Dues",
    description: "Facing SBI Bank arbitration or Lok Adalat notices? Learn how to dispute unilateral arbitrators, stop recovery harassment, and negotiate a loan settlement.",
    url: 'https://www.amalegalsolutions.com/arbitration-for-sbi-bank',
    siteName: 'AMA Legal Solutions',
    images: [
      {
        url: 'https://www.amalegalsolutions.com/newAssets/bhiya.png',
        width: 800,
        height: 600,
        alt: 'Advocate Anuj Anand Malik resolving SBI Bank loan arbitration',
      }
    ],
    locale: 'en_IN',
    type: 'article',
  }
};

export default function SBIArbitrationPage() {
  const tocSections = [
    { id: "intro", title: "State Bank of India (SBI) Loan Defaults: Understanding Your Rights" },
    { id: "recovery-channels", title: "SBI Recovery Mechanisms: Lok Adalats vs. Arbitration" },
    { id: "arbitrator-challenges", title: "Challenging the Appointed SBI Arbitrator" },
    { id: "settlement-schemes", title: "Navigating the SBI Rinn Samadhan & OTS Process" },
    { id: "harassment-rules", title: "Filing Complaints Against SBI Recovery Agents" },
    { id: "award-objections", title: "How to Object to SBI Arbitral Awards & Summon Orders" },
    { id: "cibil-recovery", title: "Credit Score Restoration After SBI Settlement" },
    { id: "time-limits", title: "Time Limits for Your Reply" },
    { id: "faqs", title: "Frequently Asked Questions" }
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "SBI Bank Arbitration", href: "/arbitration-for-sbi-bank" }
  ];

  return (
    <>
      {/* Plain script tags so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sbiBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sbiArticleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sbiFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sbiLegalServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sbiHowToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sbiPersonSchema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        
        {/* Hero Section */}
        <div className="relative bg-[#1a202c] text-white">
          <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
          <div className="relative z-20 container mx-auto px-4 py-16 md:py-32 text-center">
            <h1 className="text-2xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight mt-10">
              Dealing with State Bank of India (SBI) Arbitration or Lok Adalats?
            </h1>
            <p className="text-sm md:text-xl mb-6 md:mb-10 max-w-3xl mx-auto text-gray-200">
              Understand SBI arbitration and Lok Adalat notices. Learn how each one works, how to settle a personal loan or credit card, and how to deal with recovery calls.
            </p>
            <Link href="/contact">
              <button className="bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-lg">
                Free Legal Consultation
              </button>
            </Link>
          </div>
        </div>

        {/* Content Container */}
        <div className="container mx-auto px-4 max-w-[1600px] py-8">
          <Breadcrumbs items={breadcrumbItems} />
          
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_280px] gap-8 items-start mt-4">
            
            {/* Table of Contents */}
            <div className="hidden lg:block sticky top-24">
              <TableOfContents sections={tocSections} orientation="vertical" />
            </div>

            {/* Main Content */}
            <div className="min-w-0">
              <div className="lg:hidden mb-6 sticky top-20 z-10">
                <TableOfContents sections={tocSections} />
              </div>

              <div className="bg-white p-4 md:p-12 rounded-2xl shadow-sm space-y-8 text-lg leading-relaxed text-gray-700">
                
                {/* Introduction */}
                <section id="intro" className="scroll-mt-32">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">State Bank of India (SBI) Loan Defaults: Understanding Your Rights</h2>
                  <p className="mb-4">
                    A pay cut, a medical emergency or a business loss can leave you behind on a State Bank of India (SBI) loan. SBI can use more than one route to recover the money. Two common ones outside the regular court process are arbitration and the Lok Adalat, and they work very differently.
                  </p>
                  <p className="mb-4">
                    An arbitrator can decide the case even if you stay away. A regular Lok Adalat cannot, because it only records a settlement that both sides accept. So check which notice you have received, and reply in either case. Taking part early gives you the chance to discuss a One-Time Settlement (OTS).
                  </p>
                  <p className="mb-4">
                    Our team at AMA Legal Solutions, led by Advocate Anuj Anand Malik, helps clients deal with SBI dues. We object to arbitrators the bank chose alone, represent you at Lok Adalat sittings and check settlement papers before you sign.
                  </p>
                </section>

                <ArbitrationHelpBox />

                {/* Section 1 */}
                <section id="recovery-channels" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">SBI Recovery Mechanisms: Lok Adalats vs. Arbitration</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    Arbitration is a private hearing under the Arbitration and Conciliation Act, 1996. It needs an arbitration clause in your loan agreement, and it ends in a decision called an award. A regular Lok Adalat is a settlement forum. No clause is needed, and nothing is decided unless both sides agree. A Permanent Lok Adalat is different. The <a href="https://api.sci.gov.in/supremecourt/2021/12776/12776_2021_4_1502_35969_Judgement_19-May-2022.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Supreme Court confirmed in 2022</a> that it can decide some disputes when talks fail.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Understanding SBI Lok Adalat Summons</h3>
                  <p className="mb-4 text-gray-700">
                    Lok Adalats are set up under the Legal Services Authorities Act, 1987. If you and SBI agree, the settlement is recorded as an award. It has the same force as a civil court decree and cannot be appealed, so read it carefully before you sign. If there is no agreement in a regular Lok Adalat, no award is made and SBI has to use the courts. Read more in our guide to a <Link href="/lok-adalat-notice-from-bank" className="text-[#D2A02A] hover:underline font-semibold">Lok Adalat notice from a bank</Link>. For arbitration notices, see <Link href="/got-an-arbitration-notice-dont-worry-we-got-you" className="text-[#D2A02A] hover:underline font-semibold">got an arbitration notice dont worry we got you</Link>.
                  </p>
                </section>

                {/* Section 2 */}
                <section id="arbitrator-challenges" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Challenging the Appointed SBI Arbitrator</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    Under Section 12(5) of the <a href="https://indiankanoon.org/doc/1306164/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Arbitration Act</a>, a sole arbitrator chosen by SBI alone is invalid. The only exception is a clear written agreement that you sign after the dispute has started. The clause in your original loan agreement is not enough. You can also object if the person has worked for the bank.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">The Perkins Eastman Precedent</h3>
                  <p className="mb-4 text-gray-700">
                    The Supreme Court settled this in <em>Perkins Eastman Architects DPC v. HSCC (India) Ltd.</em> (2019): a party with a stake in the case cannot pick the sole arbitrator. In January 2026, <a href="https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Bhadra International</a> added that attending the hearings does not count as agreeing to the arbitrator. If your dispute is about a personal loan, our <Link href="/personal-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">personal loan settlement</Link> page explains the settlement steps.
                  </p>
                </section>

                {/* Section 3 */}
                <section id="settlement-schemes" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Navigating the SBI Rinn Samadhan & OTS Process</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    A One-Time Settlement (OTS) closes the account for less than the total due. SBI usually considers it once the account is a Non-Performing Asset (NPA), which means a payment has been overdue for more than 90 days. There is no fixed waiver percentage, and the bank decides each case.
                  </p>

                  <h3 className="The Rinn Samadhan Scheme">The Rinn Samadhan Scheme</h3>
                  <p className="mb-4 text-gray-700">
                    SBI has run limited-period settlement offers under names such as <em>Rinn Samadhan</em>. The terms change each time, so ask your branch what is open now and get the reply in writing. Keep your proof ready: medical records, business accounts showing a loss or a job loss letter.
                  </p>
                  <p className="mb-4 text-gray-700">
                    For a simple explanation of how loan settlements work in Hindi, visit our translation guide <Link href="/loan-settlement-kya-hota-hai" className="text-[#D2A02A] hover:underline font-semibold">loan settlement kya hota hai</Link>.
                  </p>
                  <p className="mb-4 text-gray-700">
                    Make sure you receive a genuine and signed settlement letter. Read our guide on <Link href="/loan-settlement-letter-from-bank" className="text-[#D2A02A] hover:underline font-semibold">loan settlement letter from bank</Link> to ensure authenticity.
                  </p>
                </section>

                {/* Section 4 */}
                <section id="harassment-rules" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Filing Complaints Against SBI Recovery Agents</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    Agents working for SBI must follow RBI's rules. They may contact you only between 8 am and 7 pm. They cannot threaten or abuse you, or harass your relatives, references or co-workers. Complain to SBI in writing first. If it does not resolve the complaint within 30 days, you can go to the RBI Ombudsman.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Legal Rights Against Agents</h3>
                  <p className="mb-4 text-gray-700">
                    Save call logs, messages and recordings. <a href="https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13665&Mode=0" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Updated RBI directions</a> that take effect on 1 January 2027 also require banks to record recovery calls. If the loan is for a business, read our guide on <Link href="/business-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">business loan settlement</Link>.
                  </p>
                </section>

                {/* Section 5 */}
                <section id="award-objections" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">How to Object to SBI Arbitral Awards & Summon Orders</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    If SBI already has an award against you, you have 3 months from receiving the signed copy to challenge it under Section 34 of the Arbitration Act. The court can allow up to 30 more days for a good reason. After that, it cannot accept the challenge. Common grounds are that you never received proper notice or that the bank alone chose the arbitrator.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Staying Execution Proceedings</h3>
                  <p className="mb-4 text-gray-700">
                    Filing the challenge does not stop the bank from enforcing the award. You must ask for a stay separately under Section 36, and the court can ask you to deposit money or give security before it grants one. Until then, SBI can ask a court to attach your accounts or part of your salary.
                  </p>
                </section>

                {/* Section 6 */}
                <section id="cibil-recovery" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Credit Score Restoration After SBI Settlement</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    After a settlement, SBI reports the account as 'Settled', not 'Closed'. Lenders read this as a loan that was not repaid in full, so new credit can be harder to get while it is on your report. No one can promise a date by which your score will recover. It depends on the rest of your credit history.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Rebuilding Your Score</h3>
                  <p className="mb-4 text-gray-700">
                    After you receive your No Dues Certificate, check that your credit report shows the account correctly. If it does not, write to SBI and to the credit bureau. For card dues, see our page on <Link href="/credit-card-settlement" className="text-[#D2A02A] hover:underline font-semibold">credit card settlement</Link>.
                  </p>
                  <p className="mb-4 text-gray-700">
                    For a step-by-step credit rebuilding program, consult our guide on <Link href="/how-to-improve-cibil-score-after-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">how to improve CIBIL score after loan settlement</Link>.
                  </p>
                </section>

                {/* Time limits under the Arbitration Act */}
                <section id="time-limits" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Time Limits for an SBI Arbitration Notice</h2>
                  <ArbitrationTimeLimits lender="SBI" />
                </section>

                {/* FAQs Section */}
                <section id="faqs" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
                  <div className="space-y-6">
                    {sbiFaqs.map((faq, index) => (
                      <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                        <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-start">
                          <span className="text-[#D2A02A] mr-3">Q.</span>
                          {faq.question}
                        </h3>
                        <p className="text-gray-700 leading-relaxed pl-8">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Author Bio Box */}
                <section className="bg-[#f9f5e8] p-6 md:p-8 rounded-2xl border border-amber-200 mt-12 flex flex-col md:flex-row gap-6 items-center">
                  <div className="relative w-32 h-32 md:w-40 md:h-40 flex-shrink-0 bg-gray-200 rounded-full overflow-hidden border-2 border-[#D2A02A]">
                    <Image
                      src="/newAssets/bhiya.png"
                      alt="Advocate Anuj Anand Malik resolving SBI Bank loan arbitration"
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-gray-900">Written by Advocate Anuj Anand Malik</h3>
                    <p className="text-sm font-semibold text-gray-600">Founder, AMA Legal Solutions | Banking Law & Loan Settlement Lawyer</p>
                    <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                      Advocate Anuj Anand Malik is a banking lawyer. He represents borrowers in debt restructuring, One-Time Settlements (OTS) and arbitration disputes. He is registered with the Bar Council of Delhi, and is a member of the Indo-American Chamber of Commerce (IACC) and the Mumbai Centre for International Arbitration (MCIA).
                    </p>
                    <div className="flex gap-4">
                      <a href="https://www.linkedin.com/in/iamanujmalik/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:text-[#b88a22] font-semibold text-sm flex items-center">
                        LinkedIn Profile →
                      </a>
                      <Link href="/author/anuj-anand-malik" className="text-gray-600 hover:text-gray-900 font-semibold text-sm flex items-center">
                        Author Bio Page →
                      </Link>
                    </div>
                  </div>
                </section>

                {/* Trust Signals Footer Block */}
                <div className="border-t pt-8 mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-xs text-gray-500">
                  <div>
                    <Link href="/about" className="hover:text-gray-900">About AMA Legal</Link>
                  </div>
                  <div>
                    <Link href="/privacy-policy" className="hover:text-gray-900">Privacy Policy</Link>
                  </div>
                  <div>
                    <Link href="/terms-and-conditions" className="hover:text-gray-900">Legal Disclaimer & Terms</Link>
                  </div>
                  <div>
                    <Link href="/contact" className="hover:text-gray-900">Contact Us</Link>
                  </div>
                </div>

                {/* Final CTA Block */}
                <section className="bg-gradient-to-br from-[#1a202c] to-[#2d3748] rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
                  <div className="relative z-10 space-y-4">
                    <h2 className="text-2xl md:text-4xl font-bold">Need help with an SBI arbitration or Lok Adalat notice?</h2>
                    <p className="text-sm md:text-lg opacity-90 max-w-2xl mx-auto">
                      Send us the notice and your loan statement. We will tell you which time limits apply and what your options are.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                      <Link href="/contact">
                        <button className="bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-base w-full sm:w-auto">
                          Book Free Legal Consultation
                        </button>
                      </Link>
                      <a href="tel:+918700343611">
                        <button className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold py-3 px-8 rounded-full transition-all text-sm md:text-base w-full sm:w-auto">
                          Call Us: +91-8700343611
                        </button>
                      </a>
                    </div>
                    <p className="text-[10px] opacity-75 italic pt-2">Disclaimer: Consultation is subject to standard legal confidentiality guidelines.</p>
                  </div>
                </section>

              </div>
            </div>

            {/* Right Sidebar Contacts & Stats */}
            <div className="hidden lg:block space-y-8 sticky top-24">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Delhi NCR Legal Office</h3>
                <p className="text-gray-600 mb-6 text-sm">
                  Talk to our banking lawyers in Sector 57, Gurugram.
                </p>
                <a 
                  href="tel:+918700343611" 
                  className="block w-full bg-[#D2A02A] text-white text-center py-3 rounded-lg font-semibold hover:bg-[#b88a22] transition-colors mb-4"
                >
                  Call +91-8700343611
                </a>
                <Link 
                  href="/contact" 
                  className="block w-full border border-[#D2A02A] text-[#D2A02A] text-center py-3 rounded-lg font-semibold hover:bg-[#D2A02A] hover:text-white transition-colors"
                >
                  Request Callback
                </Link>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Related Articles</h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="/loan-settlement" className="text-gray-600 hover:text-[#D2A02A] flex items-center">
                      <span className="mr-2">›</span> Loan Settlement Rules
                    </Link>
                  </li>
                  <li>
                    <Link href="/got-an-arbitration-notice-dont-worry-we-got-you" className="text-gray-600 hover:text-[#D2A02A] flex items-center">
                      <span className="mr-2">›</span> Got Arbitration Notice?
                    </Link>
                  </li>
                  <li>
                    <Link href="/loan-settlement-kya-hota-hai" className="text-gray-600 hover:text-[#D2A02A] flex items-center">
                      <span className="mr-2">›</span> Settlement Kya Hota Hai
                    </Link>
                  </li>
                  <li>
                    <Link href="/personal-loan-settlement" className="text-gray-600 hover:text-[#D2A02A] flex items-center">
                      <span className="mr-2">›</span> Personal Loan Settle
                    </Link>
                  </li>
                  <li>
                    <Link href="/credit-card-settlement" className="text-gray-600 hover:text-[#D2A02A] flex items-center">
                      <span className="mr-2">›</span> Credit Card Dues Settle
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}
