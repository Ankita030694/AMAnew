import Link from "next/link";
import Image from "next/image";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArbitrationHelpBox from "@/components/ArbitrationHelpBox";
import ArbitrationTimeLimits from "@/components/ArbitrationTimeLimits";

// 15 unique FAQs for this bank
const bajajFaqs = [
  {
    "question": "Is a sole arbitrator nominated by Bajaj Finserv legally binding?",
    "answer": "No. Bajaj Finance can suggest an arbitrator, but it cannot impose one. A sole arbitrator chosen by one side alone is invalid under Section 12(5) of the Arbitration Act, as the Supreme Court confirmed in January 2026 in the Bhadra International case. Only a clear written agreement that you sign after the dispute has started can cure this."
  },
  {
    "question": "What is the typical settlement discount for a Bajaj EMI card?",
    "answer": "Bajaj Finance does not publish a fixed waiver, so no one can promise you a figure. The offer depends on how old the default is, whether the loan is secured and the proof of hardship you give. Ask for the exact amount and the payment dates in a signed letter before you pay."
  },
  {
    "question": "Should I respond to a Sama ODR message sent on behalf of Bajaj?",
    "answer": "Yes. If you ignore it, the arbitrator can pass an award without hearing you. Bajaj Finance can then ask a court to enforce it against your accounts or part of your salary. First confirm with Bajaj Finance that the notice is genuine, then reply in writing."
  },
  {
    "question": "Can I settle my Bajaj personal loan during active arbitration?",
    "answer": "Yes. You can ask for a One-Time Settlement (OTS) at any stage, including during arbitration, but Bajaj Finance does not have to agree. If it does, get the offer in writing and make sure it says the arbitration will be withdrawn or closed on the agreed terms."
  },
  {
    "question": "What is the duration of a typical Bajaj arbitration case?",
    "answer": "It varies from case to case. The legal limit under Section 29A is 12 months, counted from when the claim and defence papers are complete, not from the date of the notice. The arbitrator can decide well before that."
  },
  {
    "question": "Where can I appeal a biased arbitral award from Bajaj?",
    "answer": "File an application under Section 34 of the Arbitration Act within 3 months of receiving the signed award. The court can allow up to 30 more days for a good reason, but no longer. Ask for a stay separately under Section 36, because filing the challenge does not stop Bajaj Finance from enforcing the award."
  },
  {
    "question": "Where are the ODR hearings for Bajaj disputes conducted?",
    "answer": "Online cases are heard by video call. The legal seat is the city named in your loan agreement, and it decides which court handles any challenge, so check the arbitration clause first."
  },
  {
    "question": "Will Bajaj file a police complaint if I default on an EMI?",
    "answer": "Not for the missed payment itself, which is a civil dispute. If a cheque bounces, Bajaj Finance can file a complaint under Section 138 of the Negotiable Instruments Act. If a NACH auto-debit fails for lack of money, a separate law applies: Section 25 of the Payment and Settlement Systems Act. Do not ignore a demand notice under either law."
  },
  {
    "question": "What is the role of the arbitrator in Bajaj dispute cases?",
    "answer": "The arbitrator acts as a private judge. They review the claims filed by Bajaj Finance and the written reply submitted by the borrower, and pass a binding arbitral award."
  },
  {
    "question": "Can Bajaj Finance freeze my bank accounts directly?",
    "answer": "Not by itself. It needs an order, but that order can come before the case ends. The arbitrator can pass one under Section 17 of the Arbitration Act, and a court can under Section 9. After an award, a court can attach your accounts."
  },
  {
    "question": "What documents must I show to get a Bajaj waiver?",
    "answer": "You must provide clear proof of financial distress, such as salary slips showing pay cuts, employment termination letters, medical bills, or audited financial statements showing business losses."
  },
  {
    "question": "What details should be in a valid Bajaj OTS letter?",
    "answer": "The settlement letter must clearly state the outstanding balance, the waived portion, the final amount and the payment dates. Confirm it with Bajaj Finance directly before you pay."
  },
  {
    "question": "Can Bajaj file arbitration against a guarantor?",
    "answer": "Yes, if the guarantor signed an agreement that has an arbitration clause. Under Section 128 of the Indian Contract Act, a guarantor is liable for as much as the borrower, unless the guarantee says otherwise. Bajaj Finance can then include both in one case."
  },
  {
    "question": "Is the Sama ODR portal legally recognized in India?",
    "answer": "Yes, an arbitration can be held online. The platform only provides the technology. The appointment of the arbitrator and the hearing must still follow the Arbitration and Conciliation Act, 1996."
  },
  {
    "question": "How can I improve my CIBIL score after settling with Bajaj?",
    "answer": "Pay all your other loans and cards on time, use only a small part of your card limits, and avoid applying for many loans at once. A secured credit card against a fixed deposit can help. How long it takes depends on the rest of your credit history."
  }
];

// Schemas
const bajajBreadcrumbSchema = {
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
      "name": "Bajaj Finance Arbitration",
      "item": "https://www.amalegalsolutions.com/arbitration-for-bajaj-bank"
    }
  ]
};

const bajajArticleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Bajaj Finance Arbitration: Defend Your Rights and Settle Dues",
  "description": "Facing Bajaj Finance arbitration via Sama ODR? Learn how to dispute unilateral arbitrators, stop recovery harassment, and negotiate a loan settlement.",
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

const bajajFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": bajajFaqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

const bajajLegalServiceSchema = {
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

const bajajHowToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Settle a Bajaj Finance Loan Under Arbitration",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Review the ODR Notice",
      "text": "Check who sent the notice, the amount claimed, the arbitrator's name and the date you received it."
    },
    {
      "@type": "HowToStep",
      "name": "Submit Impartiality Objections",
      "text": "If the lender alone chose the arbitrator, object in writing under Section 12(5) within 15 days of finding out."
    },
    {
      "@type": "HowToStep",
      "name": "Negotiate the OTS",
      "text": "Send Bajaj Finance a written settlement proposal with proof of financial hardship."
    },
    {
      "@type": "HowToStep",
      "name": "Verify the Settlement Letter",
      "text": "Check the letter for an authorised signature, the exact amount, the payment dates and what happens to the arbitration."
    },
    {
      "@type": "HowToStep",
      "name": "Clear the Dues and Secure NOC",
      "text": "Pay the settled amount, get your No Dues Certificate, and check that the arbitration has been withdrawn."
    }
  ]
};

const bajajPersonSchema = {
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
  title: "Bajaj Finance Arbitration: Defend Rights & Settle Dues",
  description: "Facing Bajaj Finance arbitration via Sama ODR? Learn how to dispute unilateral arbitrators, stop recovery harassment, and negotiate a loan settlement.",
  keywords: ["loan settlement","bajaj finance arbitration","bajaj loan settlement","sama odr notice bajaj","unilateral arbitrator bajaj","bajaj emi card settlement","recovery agent harassment help","banking lawyers gurugram","ama legal solutions"],
  alternates: {
    canonical: "https://www.amalegalsolutions.com/arbitration-for-bajaj-bank",
  },
  openGraph: {
    title: "Bajaj Finance Arbitration: Defend Rights & Settle Dues",
    description: "Facing Bajaj Finance arbitration via Sama ODR? Learn how to dispute unilateral arbitrators, stop recovery harassment, and negotiate a loan settlement.",
    url: "https://www.amalegalsolutions.com/arbitration-for-bajaj-bank",
    siteName: "AMA Legal Solutions",
    images: [
      {
        url: "https://www.amalegalsolutions.com/newAssets/bhiya.png",
        width: 800,
        height: 600,
        alt: "Advocate Anuj Anand Malik resolving Bank loan arbitration",
      }
    ],
    locale: "en_IN",
    type: "article",
  }
};

export default function BajajArbitrationPage() {
  const tocSections = [
    { id: "intro", title: "Bajaj Finance Defaults & Out-of-Court Arbitrations" },
    { id: "sec1", title: "How Bajaj Finserv Resolves Dues via Sama ODR" },
    { id: "sec2", title: "Challenging Unilateral Panel Arbitrators of Bajaj" },
    { id: "sec3", title: "Negotiating a One-Time Settlement (OTS) for Bajaj EMI Cards" },
    { id: "sec4", title: "Legal Action Against Bajaj Collection Agencies" },
    { id: "sec5", title: "Filing Section 34 Set-Aside Claims for Bajaj Awards" },
    { id: "sec6", title: "Bureau Reporting and Credit Building After Bajaj Settlement" },
    { id: "time-limits", title: "Time Limits for Your Reply" },
    { id: "faqs", title: "Frequently Asked Questions" }
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Bajaj Finance Arbitration", href: "/arbitration-for-bajaj-bank" }
  ];

  return (
    <>
      {/* Plain script tags so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bajajBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bajajArticleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bajajFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bajajLegalServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bajajHowToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bajajPersonSchema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        
        {/* Hero Section */}
        <div className="relative bg-[#1a202c] text-white">
          <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
          <div className="relative z-20 container mx-auto px-4 py-16 md:py-32 text-center">
            <h1 className="text-2xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight mt-10">
              Dealing with Bajaj Finance Arbitration and Debt Dues?
            </h1>
            <p className="text-sm md:text-xl mb-6 md:mb-10 max-w-3xl mx-auto text-gray-200">
              Understand how a Bajaj Finance arbitration notice works. Learn how to object to an arbitrator the lender chose alone, settle EMI card or personal loan dues, and deal with recovery calls.
            </p>
            <Link href="/contact">
              <button className="bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-lg">
                Talk to a Banking Expert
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
                  
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Bajaj Finance Defaults & Out-of-Court Arbitrations</h2>
      <p className="mb-4">
        Many borrowers fall behind on a Bajaj Finance consumer loan, personal loan or EMI card after a pay cut, an illness or a business loss. If the loan agreement has an arbitration clause, the lender can take the dispute to a private arbitrator instead of a court.
      </p>
      <p className="mb-4">
        Do not ignore the notice. If you do, the arbitrator can pass an award without hearing you, and Bajaj Finance can ask a court to enforce it against your bank accounts, property or part of your salary. If you reply on time, you keep your defence open and can still ask for a <Link href="/loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">loan settlement</Link>.
      </p>
      <p className="mb-4">
        Our banking lawyers, led by Advocate Anuj Anand Malik, founder of AMA Legal Solutions, represent borrowers in Bajaj Finance disputes. We help clients object to arbitrators the lender chose alone, reply to notices and negotiate settlements.
      </p>
      <p className="mb-4">
        Ask Bajaj Finance for a full account statement and a copy of your signed agreement. You need both to check the claim.
      </p>
      <p className="mb-4">
        We compare the claim with your payment records and put your hardship into a written proposal if you want to settle.
      </p>
    
                </section>

                <ArbitrationHelpBox />

                {/* Section 1 */}
                <section id="sec1" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">How Bajaj Finserv Resolves Dues via Sama ODR</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        Bajaj Finance cases can run on an online platform such as Sama. The lender uploads its claim, an arbitrator holds video hearings, and the decision is called an award. The Arbitration and Conciliation Act, 1996 applies in the same way as it does offline.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Understanding Virtual ODR</h3>
      <p className="mb-4 text-gray-700">
        The notice comes by email or WhatsApp with a link to your case file. You upload your reply and documents there, and hearings are held by video call. If you do not take part, the arbitrator can decide without you. For general guidance on replying, read our post <Link href="/got-an-arbitration-notice-dont-worry-we-got-you" className="text-[#D2A02A] hover:underline font-semibold">got an arbitration notice dont worry we got you</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        Note the case number and use it in every message. The arbitrator sets the date for your written reply, so check the notice for it as soon as you open it.
      </p>
      <p className="mb-4 text-gray-700">
        Our advocates can draft the reply, file it and represent you in the online hearings.
      </p>
    
                </section>

                {/* Section 2 */}
                <section id="sec2" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Challenging Unilateral Panel Arbitrators of Bajaj</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        Check who chose the arbitrator. If Bajaj Finance picked the person alone, the appointment is invalid under Section 12(5) of the <a href="https://indiankanoon.org/doc/1306164/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Arbitration Act</a>, unless you agreed to it in writing after the dispute started.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Objections to Panel Nominees</h3>
      <p className="mb-4 text-gray-700">
        In <em>Perkins Eastman Architects DPC v. HSCC (India) Ltd.</em> (2019), the Supreme Court held that a person with an interest in the result cannot choose the sole arbitrator. In <a href="https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Bhadra International</a> (5 January 2026), it held that such an appointment is invalid from the start, and that taking part in the hearings does not cure it. For the settlement side of an unsecured loan, see <Link href="/personal-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">personal loan settlement</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        Raise the objection in writing within 15 days of learning who the arbitrator is. Send it to the lender and to the arbitrator, and keep proof of sending. If the arbitrator continues anyway, you can apply to the court under Section 14 to end the appointment.
      </p>
      <p className="mb-4 text-gray-700">
        Be realistic about what this achieves. The loan is still due, and the lender can begin a fresh arbitration in the correct way. The objection protects your right to an independent decision, and it matters later if you need to challenge the award.
      </p>
    
                </section>

                {/* Section 3 */}
                <section id="sec3" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Negotiating a One-Time Settlement (OTS) for Bajaj EMI Cards</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        A One-Time Settlement (OTS) closes the account for an agreed amount that is lower than the total due. Lenders usually consider it once the account is a Non-Performing Asset (NPA), which means a payment has been overdue for more than 90 days. Bajaj Finance decides whether to offer one.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Securing Waivers on Penals</h3>
      <p className="mb-4 text-gray-700">
        There is no fixed waiver percentage. Give Bajaj Finance proof of what changed, such as medical records, business accounts showing a loss or a job loss letter. We can prepare the written proposal, and the lender decides whether to accept it.
      </p>
      <p className="mb-4 text-gray-700">
        For a simple explanation of how loan settlements work in Hindi, visit our translation guide <Link href="/loan-settlement-kya-hota-hai" className="text-[#D2A02A] hover:underline font-semibold">loan settlement kya hota hai</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        Make sure you receive a genuine and signed settlement letter. Read our guide on <Link href="/loan-settlement-letter-from-bank" className="text-[#D2A02A] hover:underline font-semibold">loan settlement letter from bank</Link> to ensure authenticity.
      </p>
      <p className="mb-4 text-gray-700">
        An offer is usually open only for a limited time, so check the last date for payment. The letter should also say that the arbitration will be withdrawn once you pay.
      </p>
    
                </section>

                {/* Section 4 */}
                <section id="sec4" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Legal Action Against Bajaj Collection Agencies</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        RBI rules bar recovery agents from using threats or abusive language, and from harassing you, your relatives, your references or your co-workers. Complain to Bajaj Finance in writing first. If it does not resolve the complaint within 30 days, you can go to the RBI Ombudsman.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Stopping Recovery Harassment</h3>
      <p className="mb-4 text-gray-700">
        Agents may call or visit only between 8 am and 7 pm. Keep call logs, messages and recordings as evidence. For the steps to follow, read our post <Link href="/how-to-stop-bajaj-recovery-agent-harassment-instantly" className="text-[#D2A02A] hover:underline font-semibold">how to stop bajaj recovery agent harassment instantly</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        If recovery agents are calling your references, visit our guide on <Link href="/bajaj-recovery-agent-calling-references" className="text-[#D2A02A] hover:underline font-semibold">bajaj recovery agent calling references</Link> to secure your contacts.
      </p>
      <p className="mb-4 text-gray-700">
        A complaint about agents is separate from the debt. It can stop the behaviour, but it does not reduce what you owe or pause the arbitration.
      </p>
    
                </section>

                {/* Section 5 */}
                <section id="sec5" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Filing Section 34 Set-Aside Claims for Bajaj Awards</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        An award in favour of Bajaj Finance can be challenged under Section 34 of the Arbitration Act within 3 months of the day you receive the signed copy. The court can add up to 30 days if you had a good reason for the delay, and not a day more.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Obtaining an Execution Stay</h3>
      <p className="mb-4 text-gray-700">
        Filing the challenge does not stop the lender from enforcing the award. You must ask for a stay separately under Section 36, and the court can ask you to deposit money first. If the loan is for a business, see <Link href="/business-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">business loan settlement</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        Common grounds are that you never received proper notice, that you could not present your case, or that the lender alone chose the arbitrator. We can check whether any of them applies to you.
      </p>
    
                </section>

                {/* Section 6 */}
                <section id="sec6" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Bureau Reporting and Credit Building After Bajaj Settlement</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        After a settlement, Bajaj Finance reports the account as 'Settled', not 'Closed'. Lenders read this as a loan that was not repaid in full, so new credit can be harder to get while it is on your report.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Rebuilding Your Score</h3>
      <p className="mb-4 text-gray-700">
        After you receive your No Dues Certificate, check that your credit report shows the account correctly. If it does not, write to Bajaj Finance and to the credit bureau. For card dues, see our page on <Link href="/credit-card-settlement" className="text-[#D2A02A] hover:underline font-semibold">credit card settlement</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        For a step-by-step credit rebuilding program, consult our guide on <Link href="/how-to-improve-cibil-score-after-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">how to improve CIBIL score after loan settlement</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        There is no fixed timeline for a score to recover. It depends on your other accounts and on how you repay from here. Paying every other EMI and card bill on time matters most.
      </p>
    
                </section>

                {/* Step-by-Step Guide */}
                
      <section className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-200 mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Settle Bajaj Loan Under Arbitration: 5 Step Guide</h2>
        <ol className="space-y-4">
          <li className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D2A02A] text-white flex items-center justify-center font-bold">1</span>
            <div>
              <h4 className="font-bold text-gray-900">Review the ODR Notice</h4>
              <p className="text-sm text-gray-600">Check who sent the notice, the amount claimed, the arbitrator's name and the date you received it.</p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D2A02A] text-white flex items-center justify-center font-bold">2</span>
            <div>
              <h4 className="font-bold text-gray-900">Submit Impartiality Objections</h4>
              <p className="text-sm text-gray-600">If the lender alone chose the arbitrator, object in writing under Section 12(5) within 15 days of finding out.</p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D2A02A] text-white flex items-center justify-center font-bold">3</span>
            <div>
              <h4 className="font-bold text-gray-900">Negotiate the OTS</h4>
              <p className="text-sm text-gray-600">Send Bajaj Finance a written settlement proposal with proof of financial hardship.</p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D2A02A] text-white flex items-center justify-center font-bold">4</span>
            <div>
              <h4 className="font-bold text-gray-900">Verify the Settlement Letter</h4>
              <p className="text-sm text-gray-600">Check the letter for an authorised signature, the exact amount, the payment dates and what happens to the arbitration.</p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D2A02A] text-white flex items-center justify-center font-bold">5</span>
            <div>
              <h4 className="font-bold text-gray-900">Clear the Dues and Secure NOC</h4>
              <p className="text-sm text-gray-600">Pay the settled amount, get your No Dues Certificate, and check that the arbitration has been withdrawn.</p>
            </div>
          </li>
        </ol>
      </section>

                {/* Time limits under the Arbitration Act */}
                <section id="time-limits" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Time Limits for a Bajaj Finance Arbitration Notice</h2>
                  <ArbitrationTimeLimits lender="Bajaj Finance" />
                </section>

                {/* FAQs Section */}
                <section id="faqs" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
                  <div className="space-y-6">
                    {bajajFaqs.map((faq, index) => (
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
                      alt="Advocate Anuj Anand Malik resolving Bank loan arbitration"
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
                    <h2 className="text-2xl md:text-4xl font-bold">Need help with a Bajaj Finance arbitration notice?</h2>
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
