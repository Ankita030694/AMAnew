import Link from "next/link";
import Image from "next/image";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArbitrationHelpBox from "@/components/ArbitrationHelpBox";
import ArbitrationTimeLimits from "@/components/ArbitrationTimeLimits";

// 15 unique FAQs for IndusInd Bank
const indusFaqs = [
  {
    question: "Can IndusInd Bank unilaterally appoint an arbitrator for my loan dispute?",
    answer: "No. A lender with a stake in the result cannot pick the sole arbitrator on its own. The Supreme Court said so in Perkins Eastman (2019) and again in Bhadra International (January 2026). IndusInd Bank needs your written agreement, given after the dispute has started, or a court must appoint the arbitrator."
  },
  {
    question: "What is the typical waiver percentage for IndusInd Bank credit card settlement?",
    answer: "IndusInd Bank does not publish a fixed waiver, so no one can promise you a figure. The offer depends on how old the default is, whether the loan is secured and the proof of hardship you give. Ask for the exact amount and the payment dates in a signed letter before you pay."
  },
  {
    question: "What happens if I ignore an ODR notice from CADRE or Sama sent by IndusInd Bank?",
    answer: "If you do not respond, the arbitrator can go ahead without you and pass an award. IndusInd Bank can then ask a court to enforce it against your bank accounts or part of your salary. Staying silent does not count as admitting the debt, but you can lose the chance to file your defence."
  },
  {
    question: "How can I stop IndusInd Bank recovery agents from seizing my commercial vehicle?",
    answer: "First read the repossession clause in your loan agreement, including the notice period. If agents use force or threats, call the police and write to the bank. You can ask a court for an order protecting the vehicle under Section 9 of the Arbitration Act. The court decides on the facts, and it may ask you to pay part of the dues."
  },
  {
    question: "Can I settle my personal loan with IndusInd Bank during active arbitration?",
    answer: "Yes, you can ask for a One-Time Settlement at any stage, and the bank decides whether to accept. If you agree on terms, the bank can withdraw the case, or the arbitrator can record the settlement as an award on agreed terms."
  },
  {
    question: "How long does Section 34 allow me to challenge an IndusInd Bank arbitral award?",
    answer: "File an application under Section 34 of the Arbitration Act within 3 months of receiving the signed award. The court can allow up to 30 more days for a good reason, but no longer. Ask for a stay separately under Section 36, because filing the challenge does not stop IndusInd Bank from enforcing the award."
  },
  {
    question: "Is a physical hearing mandatory in IndusInd Bank online arbitration cases?",
    answer: "No. Hearings on platforms such as Sama or CADRE are held by video call, and documents are filed online. The legal seat is still the city named in your loan agreement, and it decides which court handles a challenge."
  },
  {
    question: "Can IndusInd Bank file a police case against me for defaulting on my personal loan?",
    answer: "No. Being unable to repay a loan is a civil matter, and the police cannot arrest you for it. A bounced payment is different. IndusInd Bank can file a criminal complaint for a bounced cheque under Section 138 of the Negotiable Instruments Act, and for a failed auto-debit under Section 25 of the Payment and Settlement Systems Act."
  },
  {
    question: "What documents do I need to submit to secure an OTS from IndusInd Bank?",
    answer: "You need to submit written proof of financial hardship, including bank statements, income tax returns showing reduced income, salary slips with pay-cut details, medical certificates, or business insolvency filings. These documents justify the write-off to the bank's compromise settlement committee."
  },
  {
    question: "Does a settled tag on my CIBIL report affect future loan eligibility?",
    answer: "It can. A settled account shows that you did not repay the full amount, and lenders may refuse new credit or offer it on stricter terms. How much it matters depends on the lender and on how you repay your other accounts."
  },
  {
    question: "Can IndusInd Bank freeze my savings account if I default on a credit card?",
    answer: "Not by itself at another bank. It needs an order, but that order can come before the case ends. The arbitrator can pass one under Section 17 of the Arbitration Act, and a court can under Section 9. After an award, a court can attach your accounts. For money kept with IndusInd Bank itself, it may claim a right of set-off, so check your account terms."
  },
  {
    question: "Who pays the arbitrator fees in IndusInd Bank ODR proceedings?",
    answer: "The bank usually pays first because it starts the case. It can ask the arbitrator to add those costs to its claim, and the arbitrator decides who bears them in the award. Check whether the claim you received includes them."
  },
  {
    question: "Is the guarantor liable if IndusInd Bank initiates arbitration against the primary borrower?",
    answer: "It can, if the guarantee or the loan agreement signed by the guarantor has an arbitration clause. Section 128 of the Indian Contract Act makes a guarantor liable to the same extent as the borrower, unless the contract limits it. A guarantor who receives a notice should send a separate reply."
  },
  {
    question: "What is a consent award in IndusInd Bank arbitration disputes?",
    answer: "It is a settlement that the arbitrator records as an award on agreed terms, under Section 30 of the Arbitration Act. It has the same status and effect as any other award, so the bank can enforce it if you miss a payment. Agree only to dates you can keep."
  },
  {
    question: "How can I verify if an IndusInd Bank loan settlement letter is genuine?",
    answer: "Check it directly with IndusInd Bank through its official customer care number or branch. The letter should be on the bank's letterhead, show your account number, the settled amount and the payment dates, and be signed by an authorised officer. Do not rely on a phone number printed only in the letter."
  }
];

// Schemas for IndusInd Bank
const indusBreadcrumbSchema = {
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
      "name": "IndusInd Bank Arbitration",
      "item": "https://www.amalegalsolutions.com/arbitration-for-indusind-bank"
    }
  ]
};

const indusArticleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "IndusInd Bank Arbitration: How to Settle Dues Legally",
  "description": "Facing IndusInd Bank arbitration via Sama or CADRE? Learn how to stop vehicle repossession, challenge unilateral arbitrators, and negotiate a settlement.",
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

const indusFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": indusFaqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

const indusLegalServiceSchema = {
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

const indusHowToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Resolve IndusInd Bank Arbitration and Debt Dues",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Analyze the ODR Notice",
      "text": "Check who sent the notice, the amount claimed, the case reference, the arbitrator's name and the date you received it."
    },
    {
      "@type": "HowToStep",
      "name": "Object to a One-Sided Appointment",
      "text": "If the bank alone chose the arbitrator, object in writing under Section 12(5) within 15 days of finding out."
    },
    {
      "@type": "HowToStep",
      "name": "Submit a Settlement Proposal",
      "text": "Send IndusInd Bank a written settlement proposal with proof of financial hardship."
    },
    {
      "@type": "HowToStep",
      "name": "Confirm the Settlement Letter",
      "text": "Confirm the settlement letter with the bank directly before you pay."
    },
    {
      "@type": "HowToStep",
      "name": "Pay and Collect Your NOC",
      "text": "Pay the settled amount, get your No Dues Certificate, and check that the arbitration has been withdrawn."
    }
  ]
};

const indusPersonSchema = {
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
  title: "IndusInd Bank Arbitration: How to Settle Dues Legally",
  description: "Facing IndusInd Bank arbitration via Sama or CADRE? Learn how to stop vehicle repossession, challenge unilateral arbitrators, and negotiate a settlement.",
  keywords: [
    "loan settlement",
    "indusind bank arbitration",
    "indusind bank loan settlement",
    "cadre odr notice indusind bank",
    "unilateral arbitrator indusind bank",
    "credit card settlement indusind bank",
    "vehicle repossession legal help",
    "banking lawyers delhi ncr",
    "ama legal solutions"
  ],
  alternates: {
    canonical: 'https://www.amalegalsolutions.com/arbitration-for-indusind-bank',
  },
  openGraph: {
    title: "IndusInd Bank Arbitration: How to Settle Dues Legally",
    description: "Facing IndusInd Bank arbitration via Sama or CADRE? Learn how to stop vehicle repossession, challenge unilateral arbitrators, and negotiate a settlement.",
    url: 'https://www.amalegalsolutions.com/arbitration-for-indusind-bank',
    siteName: 'AMA Legal Solutions',
    images: [
      {
        url: 'https://www.amalegalsolutions.com/newAssets/bhiya.png',
        width: 800,
        height: 600,
        alt: 'Advocate Anuj Anand Malik resolving IndusInd Bank loan arbitration',
      }
    ],
    locale: 'en_IN',
    type: 'article',
  }
};

export default function IndusIndBankArbitrationPage() {
  const tocSections = [
    { id: "intro-seizure", title: "IndusInd Bank Vehicle & Personal Defaults" },
    { id: "odr-communication", title: "Understanding Digital ODR Notices" },
    { id: "unilateral-appointments", title: "How Online Arbitration Works" },
    { id: "repossession-injunction", title: "Arbitrators Chosen by the Bank Alone" },
    { id: "compromise-ots", title: "Vehicle Repossession" },
    { id: "arbitral-challenges", title: "One-Time Settlement (OTS)" },
    { id: "cibil-rehabilitation", title: "Challenging an Award" },
    { id: "court-precedents", title: "Credit Score After Settlement" },
    { id: "court-precedents-section", title: "IndusInd Bank Court Cases" },
    { id: "time-limits", title: "Time Limits for Your Reply" },
    { id: "faqs", title: "Common Questions" }
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "IndusInd Bank Arbitration", href: "/arbitration-for-indusind-bank" }
  ];

  return (
    <>
      {/* Plain script tags so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(indusBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(indusArticleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(indusFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(indusLegalServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(indusHowToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(indusPersonSchema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        
        {/* Asymmetrical Hero Section */}
        <div className="relative bg-gradient-to-r from-[#111827] to-[#1f2937] text-white overflow-hidden py-16 md:py-24 border-b border-amber-500/20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(210,160,42,0.1),transparent)] z-10"></div>
          <div className="relative z-20 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 text-left space-y-6">
              <span className="inline-block bg-[#D2A02A]/10 text-[#D2A02A] px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase">
                Banking Defense & Debt Resolution
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                How to Settle IndusInd Bank Arbitration Dues Online?
              </h1>
              <p className="text-gray-300 text-base md:text-lg max-w-2xl leading-relaxed">
                Received an IndusInd Bank arbitration notice, or worried about a vehicle loan or credit card default? Learn how to object to an arbitrator the bank chose alone, what the rules say about repossession, and how a settlement works.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link href="/contact" className="inline-block">
                  <button className="w-full sm:w-auto bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3.5 px-8 rounded-lg shadow-lg hover:shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 text-center">
                    Consult a Banking Lawyer
                  </button>
                </Link>
                <a href="tel:+918700343611" className="inline-block">
                  <button className="w-full sm:w-auto bg-transparent border-2 border-gray-400 hover:border-[#D2A02A] hover:text-[#D2A02A] text-white font-bold py-3 px-8 rounded-lg transition-all text-center">
                    Call: +91-8700343611
                  </button>
                </a>
              </div>
            </div>
            <div className="lg:col-span-4 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-2xl text-left space-y-4">
              <h3 className="text-lg font-bold text-[#D2A02A] border-b border-white/10 pb-2">Key Facts at a Glance</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-400">Object to the arbitrator</p>
                  <p className="text-lg font-semibold text-white">Within 15 days of finding out</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Challenge an award</p>
                  <p className="text-lg font-semibold text-white">Within 3 months of receiving it</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Place of arbitration</p>
                  <p className="text-lg font-semibold text-white">The city named in your agreement</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Settlement waiver</p>
                  <p className="text-lg font-semibold text-white">No fixed percentage</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Container (Two-column layout: Main left, TOC/Sidebar right) */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Breadcrumbs items={breadcrumbItems} />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6">
            
            {/* Main Content Area */}
            <div className="lg:col-span-9 min-w-0 bg-white p-6 md:p-12 rounded-2xl shadow-sm border border-gray-100 space-y-10 text-lg leading-relaxed text-gray-700">
              
              {/* Introduction */}
              <section id="intro-seizure" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                  IndusInd Bank Vehicle & Personal Defaults
                </h2>
                
                <p className="font-semibold text-gray-800 bg-amber-50 p-4 border-l-4 border-[#D2A02A] rounded-r-lg">
                  A missed payment on an IndusInd Bank vehicle loan, tractor loan, credit card or personal loan can lead to a recovery notice. Credit cards and personal loans are unsecured. A vehicle loan is secured, so the vehicle itself can be at risk as well.
                </p>

                <p>
                  An <strong>IndusInd Bank arbitration</strong> notice usually arrives by WhatsApp, SMS or email, with a link to an online platform such as Sama or CADRE. The bank can use this route if your agreement has an arbitration clause. If you ignore the notice, the arbitrator can pass an award without hearing you, and the bank can ask a court to enforce it. Our team at AMA Legal Solutions, led by Advocate Anuj Anand Malik, helps borrowers object to one-sided appointments, reply to the claim and negotiate a One-Time Settlement (OTS).
                </p>
                <p>
                  The type of loan changes what you should check first. On a credit card, look at the interest and the charges. On a vehicle loan, look at the repossession clause, the notice period and, if the vehicle has been sold, the sale price. In both cases, reply before an award is passed.
                </p>
              </section>

              <ArbitrationHelpBox />

              {/* Section 1 */}
              <section id="odr-communication" className="scroll-mt-24 border-t pt-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  Why Did IndusInd Bank Send an Arbitration Notice?
                </h2>
                
                <p className="text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A] font-medium rounded-r-lg">
                  A bank sends an arbitration notice to have a loan dispute decided by an arbitrator instead of a court. It can do this only if your loan agreement has an arbitration clause. It usually happens after repeated missed payments.
                </p>

                <h3 className="text-lg font-bold text-gray-900 mt-4">What Happens After 90 Days of Default</h3>
                <p>
                  When a payment is overdue for more than 90 days, the bank classifies the loan as a Non-Performing Asset (NPA). It may then send a notice asking for the full balance. If you do not pay, it can use the arbitration clause. The clause lets the bank start arbitration. It does not let the bank choose the arbitrator alone.
                </p>
                <h3 className="text-lg font-bold text-gray-900 mt-4">Legal Framework: How an Arbitrator Is Appointed</h3>
                <p>
                  The <a href="https://indiankanoon.org/doc/1306164/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Arbitration and Conciliation Act, 1996</a> sets the rules. Both sides should agree on the arbitrator. If they do not agree within 30 days, either side can ask the court to appoint one under Section 11. To understand online notices in general, read our guide <Link href="/got-an-arbitration-notice-dont-worry-we-got-you" className="text-[#D2A02A] hover:underline font-semibold">got an arbitration notice dont worry we got you</Link>.
                </p>
              </section>

              {/* Section 2 */}
              <section id="unilateral-appointments" className="scroll-mt-24 border-t pt-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  How Does IndusInd Bank Use ODR Platforms?
                </h2>
                
                <p className="text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A] font-medium rounded-r-lg">
                  The case runs on a website instead of in a hearing room. You receive a link, the bank files its claim, you file your reply, and hearings are held by video call. The Arbitration Act applies in the same way.
                </p>

                <h3 className="text-lg font-bold text-gray-900 mt-4">Digital Arbitration on Sama and CADRE Portals</h3>
                <p>
                  The platform sends messages by WhatsApp, email and SMS with a link to your case file. Before you log in, confirm with IndusInd Bank that the notice is genuine. Then download the claim and compare it with your own payment records.
                </p>
                <h3 className="text-lg font-bold text-gray-900 mt-4">Implications of Ignoring E-Arbitration Notices</h3>
                <p>
                  Do not treat the message as spam. If you never respond, the arbitrator can hold the hearing without you and pass an award on the bank's papers. If you did not receive proper notice, that can be a ground to challenge the award later, but replying now is safer.
                </p>
              </section>

              {/* Section 3 */}
              <section id="repossession-injunction" className="scroll-mt-24 border-t pt-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  Is Unilateral Arbitrator Appointment Legally Valid?
                </h2>
                
                <p className="text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A] font-medium rounded-r-lg">
                  No. If IndusInd Bank alone chose the sole arbitrator, the appointment is invalid under Section 12(5) of the Arbitration Act. The only exception is a clear written agreement that you sign after the dispute has started.
                </p>

                <h3 className="text-lg font-bold text-gray-900 mt-4">Supreme Court Rulings on Arbitrator Impartiality</h3>
                <p>
                  The Supreme Court said this in <em>TRF Ltd. v. Energo Engineering Projects</em> (2017) and <em>Perkins Eastman Architects DPC v. HSCC (India) Ltd.</em> (2019). In <a href="https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Bhadra International</a> (5 January 2026), it held that such an appointment is invalid from the start, and that taking part in the hearings does not cure it.
                </p>
                <h3 className="text-lg font-bold text-gray-900 mt-4">How to Object to the Arbitrator</h3>
                <p>
                  Write to the bank and the arbitrator within 15 days of learning about the appointment, and keep proof of sending. If the arbitrator continues, you can apply to the court under Section 14 to end the appointment. The objection does not cancel the debt, and the bank can start again with a properly appointed arbitrator.
                </p>
              </section>

              {/* Section 4 */}
              <section id="compromise-ots" className="scroll-mt-24 border-t pt-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  Can You Prevent Illegal Vehicle Repossession?
                </h2>
                
                <p className="text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A] font-medium rounded-r-lg">
                  Sometimes. A lender can take back a financed vehicle if the agreement allows it, but it must follow the agreed notice and procedure, and it cannot use force or threats. You can ask a court for protection if the bank does not follow the rules.
                </p>

                <h3 className="text-lg font-bold text-gray-900 mt-4">Secured Vehicle Loan Defaults and Repo Threats</h3>
                <p>
                  Read the possession clause in your agreement. <a href="https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13665&Mode=0" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">RBI's directions</a> say it must be legally valid and must cover the notice period, the procedure, a final chance to repay before the sale, and how the vehicle is returned or auctioned. Ask the agent for written authorisation from the bank and note the names, the date and the place.
                </p>
                <h3 className="text-lg font-bold text-gray-900 mt-4">Legal Injunctions and Police Complaints Against Harassment</h3>
                <p>
                  If agents use force or threats, report it to the police. You can also ask a court for interim protection under Section 9 of the Arbitration Act. An order is not automatic, and the court may ask you to pay part of the dues. If you want to close the loan instead, read our guide on <Link href="/loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">loan settlement</Link>.
                </p>
              </section>

              {/* Section 5 */}
              <section id="arbitral-challenges" className="scroll-mt-24 border-t pt-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  How to Negotiate IndusInd One-Time Settlement?
                </h2>
                
                <p className="text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A] font-medium rounded-r-lg">
                  Send the bank a written proposal with proof of financial hardship, and state an amount and a date you can keep to. There is no fixed waiver percentage, and the bank decides whether to accept.
                </p>

                <h3 className="text-lg font-bold text-gray-900 mt-4">What the Bank Looks At</h3>
                <p>
                  The bank usually looks at how old the default is, what you can afford and whether there is security. A credit card or personal loan has no asset behind it. For a vehicle loan, the value of the vehicle matters too. Ask for a full account statement before you discuss a figure.
                </p>
                <p>
                  For a detailed walkthrough of how these settlements are negotiated in local languages, visit our guide on <Link href="/loan-settlement-kya-hota-hai" className="text-[#D2A02A] hover:underline font-semibold">loan settlement kya hota hai</Link>.
                </p>
                <h3 className="text-lg font-bold text-gray-900 mt-4">Verifying the Compromise Settlement Letter Authenticity</h3>
                <p>
                  Never pay on a recovery agent's word. Ask for a signed letter on IndusInd Bank's letterhead with your account number, the amount and the payment dates, and confirm it with the bank directly. Our article on the <Link href="/loan-settlement-letter-from-bank" className="text-[#D2A02A] hover:underline font-semibold">loan settlement letter from bank</Link> has a full checklist.
                </p>
              </section>

              {/* Section 6 */}
              <section id="cibil-rehabilitation" className="scroll-mt-24 border-t pt-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  How to Challenge IndusInd Bank Arbitral Award?
                </h2>
                
                <p className="text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A] font-medium rounded-r-lg">
                  Apply to the court under Section 34 of the Arbitration Act within 3 months of receiving the signed award. The court can allow up to 30 more days for a good reason. Ask for a stay separately, or the bank can enforce the award in the meantime.
                </p>

                <h3 className="text-lg font-bold text-gray-900 mt-4">Grounds for a Section 34 Challenge</h3>
                <p>
                  Common grounds are that you never received proper notice, that you could not present your case, or that the bank alone chose the arbitrator. The court looks at how the award was made. It does not hear the whole loan dispute again, so do not wait for this stage to raise your defence.
                </p>
                <h3 className="text-lg font-bold text-gray-900 mt-4">Applying for Section 36 Execution Stay Orders</h3>
                <p>
                  Filing the challenge does not stop the bank from enforcing the award. You must ask for a stay separately under Section 36, and the court can ask you to deposit money or give security before it grants one. Until a stay is granted, the bank can ask a court to attach your accounts, property or part of your salary.
                </p>
              </section>

              {/* Section 7 */}
              <section id="court-precedents" className="scroll-mt-24 border-t pt-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  How to Rebuild CIBIL Score After Settlement?
                </h2>
                
                <p className="text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A] font-medium rounded-r-lg">
                  Pay your other EMIs and card bills on time, keep card balances low and check that the settled account is reported correctly. There is no fixed time for a score to recover.
                </p>

                <h3 className="text-lg font-bold text-gray-900 mt-4">The Long-Term Impact of 'Settled' Status</h3>
                <p>
                  A settlement closes the account, but the credit bureau shows it as 'Settled' and not 'Closed'. Other lenders can see that you did not repay the full amount, so new loans or cards can be harder to get. Our page on <Link href="/credit-card-settlement" className="text-[#D2A02A] hover:underline font-semibold">credit card settlement</Link> explains the difference.
                </p>
                <h3 className="text-lg font-bold text-gray-900 mt-4">Steps to Rebuild Your Credit</h3>
                <p>
                  A small credit card secured by a fixed deposit can help. Use it for regular expenses and pay the full bill every month. For a step-by-step plan, read our guide on <Link href="/how-to-improve-cibil-score-after-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">how to improve cibil score after loan settlement</Link>.
                </p>
              </section>

              {/* Section 8: Court Precedents */}
              <section id="court-precedents-section" className="scroll-mt-24 border-t pt-8 space-y-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  What Are Recent IndusInd Bank Court Decisions?
                </h2>
                
                <p className="text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A] font-medium rounded-r-lg">
                  In 2023, the Madras High Court set aside awards in favour of IndusInd Bank in at least two cases because the bank alone had chosen the arbitrator. In both, the court then appointed a new arbitrator, so the dispute itself continued.
                </p>

                <h3 className="text-lg font-bold text-gray-900 mt-4">Cases of Pankaj Sharma and K. Balan</h3>
                <p>
                  In <a href="https://indiankanoon.org/doc/40884116/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">K. Balan v. IndusInd Bank</a> (29 March 2023) and <a href="https://indiankanoon.org/doc/29864780/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Pankaj Sharma v. IndusInd Bank</a> (13 June 2023), the borrowers argued that the arbitrator had been appointed without their written agreement. The Madras High Court agreed that this went against Section 12(5) and set aside both awards.
                </p>
                <h3 className="text-lg font-bold text-gray-900 mt-4">What These Cases Mean for You</h3>
                <p>
                  They show that an award from a one-sided appointment can be set aside. They do not mean that the loan disappears. The bank can claim the money again before a properly appointed arbitrator, so use the time to check the amount and decide whether to defend the claim or settle.
                </p>
              </section>

              {/* Time limits under the Arbitration Act */}
              <section id="time-limits" className="scroll-mt-24 border-t pt-8 space-y-6">
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">Time Limits for an IndusInd Bank Arbitration Notice</h2>
                <ArbitrationTimeLimits lender="IndusInd Bank" />
              </section>

              {/* FAQs Section */}
              <section id="faqs" className="scroll-mt-24 border-t pt-8 space-y-6">
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                  Frequently Asked Questions
                </h2>
                <div className="divide-y divide-gray-200">
                  {indusFaqs.map((faq, index) => (
                    <div key={index} className="py-6 first:pt-0 last:pb-0 space-y-2">
                      <h3 className="text-lg font-bold text-gray-900 flex items-start">
                        <span className="text-[#D2A02A] mr-3 font-extrabold">Q.</span>
                        {faq.question}
                      </h3>
                      <p className="text-gray-600 leading-relaxed pl-8">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Credentialed Author Bio */}
              <section className="bg-gradient-to-br from-amber-50/50 to-orange-50/30 p-6 md:p-8 rounded-2xl border border-amber-500/20 flex flex-col md:flex-row gap-6 items-center">
                <div className="relative w-28 h-28 md:w-36 md:h-36 flex-shrink-0 bg-gray-200 rounded-full overflow-hidden border-2 border-[#D2A02A] shadow-md">
                  <Image
                    src="/newAssets/bhiya.png"
                    alt="Advocate Anuj Anand Malik resolving IndusInd Bank loan arbitration"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900">About Advocate Anuj Anand Malik</h3>
                  <p className="text-xs md:text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    Founder, AMA Legal Solutions | Banking Defense & Debt Settlement Attorney
                  </p>
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    Advocate Anuj Anand Malik is a banking lawyer. He represents borrowers in debt restructuring, One-Time Settlements (OTS) and arbitration disputes. He is registered with the Bar Council of Delhi, and is a member of the Indo-American Chamber of Commerce (IACC) and the Mumbai Centre for International Arbitration (MCIA).
                  </p>
                  <div className="flex gap-4 text-sm font-semibold">
                    <a href="https://www.linkedin.com/in/iamanujmalik/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:text-[#b88a22] transition-colors">
                      LinkedIn Profile →
                    </a>
                    <Link href="/author/anuj-anand-malik" className="text-gray-600 hover:text-gray-900 transition-colors">
                      Author Bio Page →
                    </Link>
                  </div>
                </div>
              </section>

              {/* Trust Signals Footer Block */}
              <div className="border-t pt-8 mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-xs text-gray-500 font-medium">
                <Link href="/about" className="hover:text-gray-900 transition-colors">About AMA Legal</Link>
                <Link href="/privacy-policy" className="hover:text-gray-900 transition-colors">Privacy Policy</Link>
                <Link href="/terms-and-conditions" className="hover:text-gray-900 transition-colors">Legal Disclaimer</Link>
                <Link href="/contact" className="hover:text-gray-900 transition-colors">Contact Us</Link>
              </div>

              {/* Dynamic CTA Block */}
              <section className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden border border-amber-500/20">
                <div className="relative z-10 space-y-4">
                  <h2 className="text-2xl md:text-4xl font-bold tracking-tight">Need help with an IndusInd Bank arbitration notice?</h2>
                  <p className="text-sm md:text-base opacity-90 max-w-2xl mx-auto leading-relaxed">
                    Send us the notice and your loan statement. We will tell you which time limits apply and what your options are.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                    <Link href="/contact" className="inline-block w-full sm:w-auto">
                      <button className="w-full bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-amber-500/20 transition-all transform hover:-translate-y-0.5">
                        Book Free Consultation
                      </button>
                    </Link>
                    <a href="tel:+918700343611" className="inline-block w-full sm:w-auto">
                      <button className="w-full bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold py-3 px-8 rounded-lg transition-all">
                        Call Support: +91-8700343611
                      </button>
                    </a>
                  </div>
                  <p className="text-[10px] opacity-70 italic pt-2">Disclaimer: Consultation is confidential. Case evaluations are subject to documentation reviews.</p>
                </div>
              </section>

            </div>

            {/* Sidebar (Table of Contents + Contact Widgets) */}
            <div className="lg:col-span-3 space-y-8 sticky top-24">
              
              {/* Table of Contents */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Guide Sections</h3>
                <TableOfContents sections={tocSections} orientation="vertical" />
              </div>

              {/* Status Badge */}
              <div className="bg-[#D2A02A]/10 border border-[#D2A02A]/30 p-4 rounded-xl text-center space-y-1">
                <span className="inline-block w-2.5 h-2.5 bg-green-500 rounded-full animate-ping mr-2"></span>
                <span className="text-sm font-bold text-gray-800">Open Daily</span>
                <p className="text-xs text-gray-500">10 am to 7:30 pm</p>
              </div>

              {/* Contact Widget */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-left space-y-4">
                <h3 className="text-lg font-bold text-gray-900">Delhi NCR Office</h3>
                <p className="text-sm text-gray-600">
                  Block G, Sushant Lok 2, Sector 57, Gurugram, Haryana.
                </p>
                <a 
                  href="tel:+918700343611" 
                  className="block w-full bg-[#D2A02A] text-white text-center py-3 rounded-lg font-semibold hover:bg-[#b88a22] transition-colors"
                >
                  Call +91-8700343611
                </a>
                <Link 
                  href="/contact" 
                  className="block w-full border border-gray-300 text-gray-700 text-center py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  Request Call Back
                </Link>
              </div>

              {/* Related Resources */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-left space-y-3">
                <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-2">Related Help Guides</h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="/loan-settlement" className="text-gray-600 hover:text-[#D2A02A] flex items-center transition-colors">
                      <span className="mr-2">›</span> Loan Settlement Rules
                    </Link>
                  </li>
                  <li>
                    <Link href="/got-an-arbitration-notice-dont-worry-we-got-you" className="text-gray-600 hover:text-[#D2A02A] flex items-center transition-colors">
                      <span className="mr-2">›</span> Got Arbitration Notice?
                    </Link>
                  </li>
                  <li>
                    <Link href="/loan-settlement-kya-hota-hai" className="text-gray-600 hover:text-[#D2A02A] flex items-center transition-colors">
                      <span className="mr-2">›</span> Settlement Kya Hota Hai
                    </Link>
                  </li>
                  <li>
                    <Link href="/personal-loan-settlement" className="text-gray-600 hover:text-[#D2A02A] flex items-center transition-colors">
                      <span className="mr-2">›</span> Personal Loan Settle
                    </Link>
                  </li>
                  <li>
                    <Link href="/credit-card-settlement" className="text-gray-600 hover:text-[#D2A02A] flex items-center transition-colors">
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
