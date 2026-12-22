import Link from "next/link";
import Image from "next/image";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArbitrationHelpBox from "@/components/ArbitrationHelpBox";
import ArbitrationTimeLimits from "@/components/ArbitrationTimeLimits";

// 15 FAQs, used for the page and the schema
const faqs = [
  {
    question: "Can RBL Bank appoint an arbitrator unilaterally?",
    answer: "No. A sole arbitrator picked by RBL Bank alone is invalid under Section 12(5) of the Arbitration Act. The Supreme Court confirmed this in January 2026 in the Bhadra International case. The bank needs your clear written agreement, given after the dispute has started, or a court must make the appointment."
  },
  {
    question: "What is the average settlement percentage for RBL loans?",
    answer: "There is no fixed percentage, and no one can promise you a figure. RBL Bank decides each case by looking at the type of loan, how long it has been unpaid and your proof of hardship. Get any offer in writing before you pay."
  },
  {
    question: "Can I ignore an RBL Bank arbitration notice?",
    answer: "It is not safe to. The arbitrator can continue without you and pass an award on the bank's papers alone. RBL Bank can then ask a court to enforce it against your bank accounts, property or part of your salary. Your silence is not an admission of the debt, but you can lose the right to file a defence."
  },
  {
    question: "Does RBL Bank settle loans during active arbitration?",
    answer: "It can. You may propose a One-Time Settlement (OTS) at any stage, and RBL Bank decides whether to accept. Keep replying to the case while you talk, because negotiations do not pause it. Ask for a signed letter that says the arbitration will be withdrawn."
  },
  {
    question: "How long does the RBL arbitration process take?",
    answer: "The arbitrator has 12 months from the date the claim and the defence are complete, under Section 29A of the Arbitration Act. Both sides can agree to add up to six months. After that, only a court can extend the time. An award can also come much earlier."
  },
  {
    question: "Can I appeal against an RBL arbitral award?",
    answer: "There is no ordinary appeal, but you can ask a court to set the award aside under Section 34 of the Arbitration Act. Apply within 3 months of receiving the signed award. The court can allow up to 30 more days for a good reason. Ask separately for a stay, because the challenge alone does not stop enforcement."
  },
  {
    question: "Where do RBL Bank arbitration hearings take place?",
    answer: "Check the arbitration clause in your loan agreement. It names the seat, which decides the court you would go to. If the case is on an online platform, hearings are held by video call. If a physical hearing is fixed far away, ask in writing for a video hearing."
  },
  {
    question: "Is an RBL credit card settlement possible after arbitration?",
    answer: "Yes, if the bank agrees. Put your proposal in writing with proof of hardship, and keep replying to the case until you have an answer. Make sure the settlement letter covers the arbitration as well as the card account."
  },
  {
    question: "What is the role of an arbitrator in RBL disputes?",
    answer: "The arbitrator is an independent person who reads the papers from both sides, hears them and decides the claim. The decision is called an award. It is binding, and a court can enforce it once the time to challenge it has passed."
  },
  {
    question: "Will RBL Bank file a criminal case for loan default?",
    answer: "Not for the missed payment itself, which is a civil matter. If a cheque bounces, the bank can file a criminal complaint under Section 138 of the Negotiable Instruments Act. For a failed auto-debit, the law is Section 25 of the Payment and Settlement Systems Act. Reply to any demand notice you get under either law."
  },
  {
    question: "Can RBL Bank attach my salary after arbitration?",
    answer: "Only through a court. After an award, RBL Bank can apply for enforcement, and the court can order your employer to deduct part of your salary. The first ₹1,000 and two-thirds of the rest are protected by law. The bank cannot give this order to your employer itself."
  },
  {
    question: "What documents do I need to settle an RBL loan?",
    answer: "Collect papers that show why you cannot pay in full. These can be a job termination letter, salary slips that show a pay cut, medical bills, bank statements or accounts that show a business loss. Send copies with your proposal and keep the originals."
  },
  {
    question: "Does an RBL settlement letter mention the waiver?",
    answer: "It should. Check that the letter gives the total due, the amount you will pay, the payment dates and the balance being waived. It should be on the bank's letterhead and signed by an authorised officer. Confirm it with the bank directly before you pay."
  },
  {
    question: "Can a guarantor be sued in RBL arbitration?",
    answer: "Yes, if the guarantor signed an agreement that has an arbitration clause. Under Section 128 of the Indian Contract Act, a guarantor is liable to the same extent as the borrower unless the contract says otherwise. A guarantor who gets a notice should send a separate reply."
  },
  {
    question: "How can I improve my CIBIL score after RBL settlement?",
    answer: "Check first that your report shows the account correctly. Then pay every other EMI and card bill on time and use only a small part of your card limit. A small secured card against a fixed deposit can help. There is no fixed time for a score to recover."
  }
];

// JSON-LD Schemas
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
      "name": "RBL Bank Arbitration",
      "item": "https://www.amalegalsolutions.com/arbitration-for-rbl-bank"
    }
  ]
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "RBL Bank Arbitration: Loan Settlement Legal Guide",
  "description": "Got an RBL Bank arbitration notice? See your time limits, how to object to an arbitrator the bank chose alone, and how a loan settlement works.",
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

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

const legalServiceSchema = {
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

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Settle RBL Loan Under Arbitration",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Review the Arbitration Notice",
      "text": "Check who sent it, the amount claimed, the arbitrator's name and the date you received it."
    },
    {
      "@type": "HowToStep",
      "name": "Submit Written Objections",
      "text": "If the bank alone chose the arbitrator, object in writing under Section 12(5) within 15 days of finding out."
    },
    {
      "@type": "HowToStep",
      "name": "Negotiate OTS Agreement",
      "text": "Send RBL Bank a written settlement proposal with proof of hardship. Keep replying to the case while you wait."
    },
    {
      "@type": "HowToStep",
      "name": "Verify the Settlement Letter",
      "text": "Check the signature, the exact amount, the payment dates and what the letter says about the arbitration."
    },
    {
      "@type": "HowToStep",
      "name": "Pay Dues and Obtain NOC",
      "text": "Pay the settled amount, get your No Dues Certificate, and check that the arbitration has been withdrawn."
    }
  ]
};

const personSchema = {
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
  title: "RBL Bank Arbitration: Loan Settlement Legal Guide",
  description: "Got an RBL Bank arbitration notice? See your time limits, how to object to an arbitrator the bank chose alone, and how a loan settlement works.",
  keywords: [
    "loan settlement",
    "rbl bank arbitration",
    "rbl loan settlement",
    "arbitration and conciliation act",
    "unilateral arbitrator rbl",
    "compromise settlement rbl",
    "recovery agent harassment",
    "banking lawyers delhi",
    "ama legal solutions"
  ],
  alternates: {
    canonical: 'https://www.amalegalsolutions.com/arbitration-for-rbl-bank',
  },
  openGraph: {
    title: "RBL Bank Arbitration: Loan Settlement Legal Guide",
    description: "Got an RBL Bank arbitration notice? See your time limits, how to object to an arbitrator the bank chose alone, and how a loan settlement works.",
    url: 'https://www.amalegalsolutions.com/arbitration-for-rbl-bank',
    siteName: 'AMA Legal Solutions',
    images: [
      {
        url: 'https://www.amalegalsolutions.com/newAssets/bhiya.png',
        width: 800,
        height: 600,
        alt: 'Advocate Anuj Anand Malik resolving RBL Bank arbitration loan settlement',
      }
    ],
    locale: 'en_IN',
    type: 'article',
  }
};

export default function RBLArbitrationPage() {
  const tocSections = [
    { id: "introduction", title: "Introduction" },
    { id: "what-is-rbl-bank-arbitration", title: "What is RBL Bank Arbitration?" },
    { id: "how-does-rbl-loan-settlement-work", title: "How Does RBL Loan Settlement Work?" },
    { id: "does-rbl-arbitration-affect-cibil", title: "Does RBL Arbitration Affect CIBIL?" },
    { id: "is-rbl-loan-arbitration-process-legal", title: "Is RBL Online Arbitration Legal?" },
    { id: "how-to-stop-rbl-recovery-harassment", title: "How to Stop RBL Recovery Harassment?" },
    { id: "how-to-challenge-rbl-arbitral-award", title: "How to Challenge RBL Arbitral Award?" },
    { id: "time-limits", title: "Time Limits for Your Reply" },
    { id: "faqs", title: "FAQs" }
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "RBL Bank Arbitration", href: "/arbitration-for-rbl-bank" }
  ];

  return (
    <>
      {/* Plain script tags so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        
        {/* Hero Section */}
        <div className="relative bg-[#1a202c] text-white">
          <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
          <div className="relative z-20 container mx-auto px-4 py-16 md:py-32 text-center">
            <h1 className="text-2xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight mt-10">
              How to negotiate RBL Bank arbitration loan settlement?
            </h1>
            <p className="text-sm md:text-xl mb-6 md:mb-10 max-w-3xl mx-auto text-gray-200">
              Understand how an RBL Bank arbitration notice works, including online cases on Sama. Learn how to object to an arbitrator the bank chose alone, how a loan settlement works and how to deal with recovery calls.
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
            
            {/* Left Sidebar Table of Contents */}
            <div className="hidden lg:block sticky top-24">
              <TableOfContents sections={tocSections} orientation="vertical" />
            </div>

            {/* Middle Main Content */}
            <div className="min-w-0">
              <div className="lg:hidden mb-6 sticky top-20 z-10">
                <TableOfContents sections={tocSections} />
              </div>

              <div className="bg-white p-4 md:p-12 rounded-2xl shadow-sm space-y-8 text-lg leading-relaxed text-gray-700">
                
                {/* Introduction */}
                <section id="introduction" className="scroll-mt-32">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Introduction to RBL Bank Loan Default and Arbitration</h2>
                  <p className="mb-4">
                    A job loss, an illness or a slow business can make it hard to keep up with an RBL Bank personal loan, business loan, credit card or vehicle loan. If your agreement has an arbitration clause, the bank can take the dispute to a private arbitrator instead of a court.
                  </p>
                  <p className="mb-4">
                    The notice needs a written reply, even if you cannot pay now. If you stay silent, the arbitrator can decide on the bank's papers alone, and a court can enforce that decision. If you take part, you can correct a wrong amount, object to the arbitrator and still ask for a <Link href="/loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">loan settlement</Link>.
                  </p>
                  <p className="mb-4">
                    AMA Legal Solutions is a law firm in Gurugram founded by Advocate Anuj Anand Malik. We help borrowers reply to RBL Bank notices, object to an arbitrator the bank chose alone, deal with recovery harassment and check a settlement letter before they pay.
                  </p>
                </section>

                <ArbitrationHelpBox />

                {/* Section 1: What is RBL Bank Arbitration */}
                <section id="what-is-rbl-bank-arbitration" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">What is RBL Bank arbitration on Sama?</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    RBL Bank arbitration on Sama is an online process for deciding a dispute over an unpaid loan or credit card. It runs under the Arbitration and Conciliation Act, 1996. The bank files its claim on the platform, you file your reply, and an arbitrator gives a binding decision called an award.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Unilateral Appointment of Arbitrators by RBL Bank</h3>
                  <p className="mb-4 text-gray-700">
                    The bank cannot choose the only arbitrator by itself. Section 12(5) of the <a href="https://indiankanoon.org/doc/1306164/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Arbitration Act</a> bars it, unless you agree in writing after the dispute has started. The clause in your loan agreement does not count as that agreement. If the notice already names an arbitrator, find out who chose the person or the platform, and object in writing within 15 days of finding out.
                  </p>
                  <p className="mb-4 text-gray-700">
                    For a general walkthrough of the first steps, read our guide <Link href="/got-an-arbitration-notice-dont-worry-we-got-you" className="text-[#D2A02A] hover:underline font-semibold">got an arbitration notice dont worry we got you</Link>.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">How Sama ODR Platform Handles Disputes</h3>
                  <p className="mb-4 text-gray-700">
                    The notice can come by email, SMS or WhatsApp with a link to your case file. Papers are uploaded online and hearings are held by video call. Read it carefully, because these platforms also offer mediation, where nothing is decided unless you agree. In arbitration, the arbitrator can decide against you. File your objection on the platform and by email, and save proof of both.
                  </p>
                </section>

                {/* Section 2: How Does RBL Loan Settlement Work */}
                <section id="how-does-rbl-loan-settlement-work" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">How does RBL loan settlement work?</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    In an RBL loan settlement, the bank agrees to close the account for less than the full amount due. You ask in writing with proof of hardship, the bank decides, and you pay only after you get a signed letter. Then you collect a No Dues Certificate.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Negotiating One-Time Settlement Dues</h3>
                  <p className="mb-4 text-gray-700">
                    Banks usually consider a One-Time Settlement (OTS) once the loan is a Non-Performing Asset (NPA), which means a payment has been overdue for more than 90 days. There is no fixed waiver percentage, and no one can promise you one. Write to the bank instead of agreeing terms with a telecaller, and offer only what you can actually pay by the date you give.
                  </p>
                  <p className="mb-4 text-gray-700">
                    If you prefer to read about this in Hindi, see <Link href="/loan-settlement-kya-hota-hai" className="text-[#D2A02A] hover:underline font-semibold">loan settlement kya hota hai</Link>.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Submitting Financial Hardship Proofs</h3>
                  <p className="mb-4 text-gray-700">
                    The bank will want to see why you cannot pay in full. Useful papers include a termination letter, salary slips that show a pay cut, bank statements, medical records, or accounts that show a business loss. Explain your situation honestly and attach copies.
                  </p>
                  <p className="mb-4 text-gray-700">
                    Before you pay, compare the bank's letter with our checklist on the <Link href="/loan-settlement-letter-from-bank" className="text-[#D2A02A] hover:underline font-semibold">loan settlement letter from bank</Link>. Confirm it with RBL Bank directly, and pay only into your own loan or card account.
                  </p>
                </section>

                {/* Section 3: Does RBL Arbitration Affect CIBIL */}
                <section id="does-rbl-arbitration-affect-cibil" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Does RBL arbitration affect your CIBIL?</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    Mostly through the missed payments behind it. RBL Bank reports these to the credit bureaus, and they can lower your score long before any award is made. If you later settle for less than the full amount, the account is reported as 'Settled', and some lenders will turn you down because of it.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Delinquency Reporting During Arbitration</h3>
                  <p className="mb-4 text-gray-700">
                    Missed payments are reported whether or not you reply to the notice. Replying does not repair your score, but it gives you a chance to correct a wrong amount before it goes into an award. Check your credit report now, so that you know what the bank has already reported.
                  </p>
                  <p className="mb-4 text-gray-700">
                    For card dues, read our page on <Link href="/credit-card-settlement" className="text-[#D2A02A] hover:underline font-semibold">credit card settlement</Link>.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">How to Rebuild CIBIL Score After Settlement</h3>
                  <p className="mb-4 text-gray-700">
                    After a settlement, the account shows as 'Settled' and not 'Closed'. It tells other lenders that the loan was not repaid in full. Pay your other EMIs and card bills on time, keep card balances low, and consider a small secured card against a fixed deposit.
                  </p>
                  <p className="mb-4 text-gray-700">
                    The full steps are in our guide on <Link href="/how-to-improve-cibil-score-after-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">how to improve CIBIL score after loan settlement</Link>.
                  </p>
                </section>

                {/* Section 4: Is RBL Online Arbitration Legal */}
                <section id="is-rbl-loan-arbitration-process-legal" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Is RBL online arbitration legal?</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    Yes. Holding an arbitration online is legal under the Arbitration and Conciliation Act, 1996. The arbitrator must still be properly appointed, and you must get notice and a fair chance to present your case. Using a platform does not fix an arbitrator who was chosen by the bank alone.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Validity Under the Arbitration Act 1996</h3>
                  <p className="mb-4 text-gray-700">
                    An award is not a suggestion. Once the time to challenge it has passed, a court can enforce it like its own decree under Section 36 of the <a href="https://indiankanoon.org/doc/1306164/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Arbitration Act</a>. In return, the arbitrator must be independent, treat both sides equally and give you a full chance to present your case.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Supreme Court Rulings on Unilateral Appointments</h3>
                  <p className="mb-4 text-gray-700">
                    In <em>TRF Ltd. v. Energo Engineering Projects Ltd.</em> (2017) and <em>Perkins Eastman Architects DPC v. HSCC (India) Ltd.</em> (2019), the Supreme Court held that someone with an interest in the result cannot choose the sole arbitrator. In <a href="https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Bhadra International</a> (5 January 2026), it held that such an appointment is invalid from the start, and that taking part in the hearings does not cure it. The debt remains, and the bank can start again with a properly appointed arbitrator.
                  </p>
                  <p className="mb-4 text-gray-700">
                    If your dispute is about a personal loan, our page on <Link href="/personal-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">personal loan settlement</Link> covers the settlement side.
                  </p>
                </section>

                {/* Section 5: How to Stop RBL Recovery Harassment */}
                <section id="how-to-stop-rbl-recovery-harassment" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">How to stop RBL recovery harassment?</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    Complain to RBL Bank in writing, with proof. RBI rules bar recovery agents from threatening or abusing you, and from harassing your relatives, references or co-workers. If the bank does not resolve the complaint within 30 days, you can go to the RBI Ombudsman.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">How to File the Complaint</h3>
                  <p className="mb-4 text-gray-700">
                    Recovery agents may call or visit only between 8 am and 7 pm. Note the date, time and number of each call, and save messages and recordings. Write to the bank's nodal officer first. <a href="https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13665&Mode=0" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Updated RBI directions</a> take effect on 1 January 2027. They keep the 8 am to 7 pm limit and require banks to record recovery calls.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Sending a Legal Notice About Harassment</h3>
                  <p className="mb-4 text-gray-700">
                    A lawyer can also send the bank a notice that lists each incident and asks it to act against the agency. The bank may still contact you about the loan. A complaint deals with the behaviour. It does not reduce what you owe or pause the arbitration.
                  </p>
                  <p className="mb-4 text-gray-700">
                    For business loans, see our guide on <Link href="/business-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">business loan settlement</Link>.
                  </p>
                </section>

                {/* Section 6: How to Challenge RBL Arbitral Award */}
                <section id="how-to-challenge-rbl-arbitral-award" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">How to challenge RBL arbitral awards?</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    Apply to a court under Section 34 of the Arbitration Act within 3 months of receiving the signed award. The court can allow up to 30 more days for a good reason, and no more. Common grounds are that you never received proper notice, that you could not present your case, or that the bank alone chose the arbitrator.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">What the Court Looks At Under Section 34</h3>
                  <p className="mb-4 text-gray-700">
                    The court checks how the award was made. It does not decide the loan dispute again, and disagreeing with the amount is not enough. Keep the envelope or email that shows when the award reached you, because the 3 months run from that day.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Asking for a Stay Under Section 36</h3>
                  <p className="mb-4 text-gray-700">
                    Filing the challenge does not stop RBL Bank from enforcing the award. You must apply for a stay separately, and the court can ask you to deposit money or give security. Without a stay, the bank can ask a court to attach your bank accounts, property or part of your salary. Our <Link href="/bank-arbitration-notice-lawyer-india" className="text-[#D2A02A] hover:underline font-semibold">bank arbitration notice lawyer</Link> page explains how much of a salary is protected.
                  </p>
                </section>

                {/* Step-by-Step HowTo block visible on page */}
                <section className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-200 mt-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Settle RBL Loan Under Arbitration: 5 Step Guide</h2>
                  <ol className="space-y-4">
                    <li className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D2A02A] text-white flex items-center justify-center font-bold">1</span>
                      <div>
                        <h4 className="font-bold text-gray-900">Review the Arbitration Notice</h4>
                        <p className="text-sm text-gray-600">Check who sent it, the amount claimed, the arbitrator's name and the date you received it.</p>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D2A02A] text-white flex items-center justify-center font-bold">2</span>
                      <div>
                        <h4 className="font-bold text-gray-900">Submit Written Objections</h4>
                        <p className="text-sm text-gray-600">If the bank alone chose the arbitrator, object in writing under Section 12(5) within 15 days of finding out.</p>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D2A02A] text-white flex items-center justify-center font-bold">3</span>
                      <div>
                        <h4 className="font-bold text-gray-900">Negotiate OTS Agreement</h4>
                        <p className="text-sm text-gray-600">Send RBL Bank a written settlement proposal with proof of hardship. Keep replying to the case while you wait.</p>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D2A02A] text-white flex items-center justify-center font-bold">4</span>
                      <div>
                        <h4 className="font-bold text-gray-900">Verify the Settlement Letter</h4>
                        <p className="text-sm text-gray-600">Check the signature, the exact amount, the payment dates and what the letter says about the arbitration.</p>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D2A02A] text-white flex items-center justify-center font-bold">5</span>
                      <div>
                        <h4 className="font-bold text-gray-900">Pay Dues and Obtain NOC</h4>
                        <p className="text-sm text-gray-600">Pay the settled amount, get your No Dues Certificate, and check that the arbitration has been withdrawn.</p>
                      </div>
                    </li>
                  </ol>
                </section>

                {/* Time limits under the Arbitration Act */}
                <section id="time-limits" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Time Limits for an RBL Bank Arbitration Notice</h2>
                  <ArbitrationTimeLimits lender="RBL Bank" />
                </section>

                {/* FAQs Section */}
                <section id="faqs" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions (FAQs)</h2>
                  <div className="space-y-6">
                    {faqs.map((faq, index) => (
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
                      alt="Advocate Anuj Anand Malik resolving RBL Bank arbitration loan settlement"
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
                    <h2 className="text-2xl md:text-4xl font-bold">Need help with an RBL Bank arbitration notice?</h2>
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
                    <Link href="/credit-card-settlement" className="text-gray-600 hover:text-[#D2A02A] flex items-center">
                      <span className="mr-2">›</span> Credit Card Settlement
                    </Link>
                  </li>
                  <li>
                    <Link href="/personal-loan-settlement" className="text-gray-600 hover:text-[#D2A02A] flex items-center">
                      <span className="mr-2">›</span> Personal Loan Settlement
                    </Link>
                  </li>
                  <li>
                    <Link href="/got-an-arbitration-notice-dont-worry-we-got-you" className="text-gray-600 hover:text-[#D2A02A] flex items-center">
                      <span className="mr-2">›</span> Arbitration Notice Guide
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
