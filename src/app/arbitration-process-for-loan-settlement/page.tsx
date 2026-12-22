import Link from "next/link";
import Image from "next/image";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArbitrationHelpBox from "@/components/ArbitrationHelpBox";
import ArbitrationTimeLimits from "@/components/ArbitrationTimeLimits";

// 15 unique YMYL-compliant FAQs for Loan Arbitration
const loanArbitrationFaqs = [
  {
    question: "Can a bank start arbitration for loan recovery without my consent?",
    answer: "Yes, if your loan agreement has an arbitration clause. Signing the agreement counts as agreeing to arbitration. It does not count as agreeing to an arbitrator the lender chooses alone. The lender must also send you a written notice under Section 21 of the Arbitration Act."
  },
  {
    question: "What happens if I ignore an arbitration notice for a loan default?",
    answer: "If you do not respond, the arbitrator can go ahead without you and pass an award. The lender can then ask a court to enforce it against your bank accounts or part of your salary. Staying silent does not count as admitting the debt, but you can lose the chance to file your defence."
  },
  {
    question: "Can I negotiate a One-Time Settlement (OTS) during arbitration proceedings?",
    answer: "Yes. You can ask for a One-Time Settlement (OTS) at any stage, and the lender decides whether to accept. If you agree on terms, the arbitrator can record them as an award on agreed terms under Section 30 of the Arbitration Act."
  },
  {
    question: "What is a Section 21 notice in loan arbitration?",
    answer: "It is the lender's written request to take the dispute to arbitration. Unless both sides agreed otherwise, the arbitration starts on the date you receive it. That date also decides whether the lender started within its time limit."
  },
  {
    question: "Can a bank unilaterally appoint a sole arbitrator for my loan dispute?",
    answer: "No. A lender can suggest an arbitrator, but it cannot impose one. A sole arbitrator chosen by one side alone is invalid under Section 12(5) of the Arbitration Act, as the Supreme Court confirmed in January 2026 in the Bhadra International case. Only a clear written agreement that you sign after the dispute has started can cure this."
  },
  {
    question: "How does the Perkins Eastman Supreme Court ruling protect borrowers?",
    answer: "It means a lender with a stake in the result cannot pick the sole arbitrator. The Supreme Court repeated this in January 2026 in Bhadra International and held that such an appointment is invalid from the start. You can object during the case and challenge the award later. The loan itself remains, and the lender can start again properly."
  },
  {
    question: "What is the limitation period for banks to start loan arbitration?",
    answer: "Three years in most loan cases, usually counted from the default. The period can start again if you accept the debt in a signed letter, or make a part payment that is recorded in writing, before the three years end. The arbitration counts as started on the date you receive the Section 21 notice."
  },
  {
    question: "What is the difference between a Consent Award and a normal Arbitral Award?",
    answer: "A normal award is the arbitrator's decision after hearing the case. A consent award, which the law calls an award on agreed terms, records a settlement that both sides have accepted. Under Section 30 it has the same status and effect as any other award, so either side can enforce it."
  },
  {
    question: "Can a lender run SARFAESI/DRT proceedings and arbitration at the same time?",
    answer: "Not always. In Vidya Drolia (2020), the Supreme Court held that claims covered by the Debts Recovery Tribunal (DRT) law cannot be decided by arbitration. That law applies to banks and certain financial institutions for debts of Rs 20 lakh or more. SARFAESI is a separate law for secured loans. Ask a lawyer to check which route applies to your loan."
  },
  {
    question: "Can I challenge an ex-parte arbitral award in court?",
    answer: "Yes. You can ask the court to set it aside under Section 34 of the Arbitration Act. Common grounds are that you never received proper notice, that you could not present your case, or that the lender alone chose the arbitrator. The court does not hear the whole loan dispute again."
  },
  {
    question: "What is the time limit for filing a challenge under Section 34?",
    answer: "3 months from the day you receive the signed award. The court can allow up to 30 more days if you had a good reason for the delay, but no longer. Filing the challenge does not stop enforcement, so ask for a stay separately under Section 36."
  },
  {
    question: "Can my bank accounts be frozen immediately upon receiving an arbitration notice?",
    answer: "Not by the notice alone. A freeze needs an order, but the order can come early. The arbitrator can pass one during the case under Section 17, and a court can under Section 9. After an award, a court can attach your accounts. If you receive an order, ask for a copy and respond at once."
  },
  {
    question: "What happens if I refuse to accept or sign the arbitration notice?",
    answer: "Refusing it will not stop the case. Under Section 3 of the Arbitration Act, a notice counts as received if it is delivered to you or to your home, business or mailing address. If none of these can be found after a reasonable search, a registered letter to your last known address is enough."
  },
  {
    question: "Does settling a loan through arbitration affect my CIBIL score?",
    answer: "Yes. A settled loan shows as 'Settled' and not 'Closed' on your credit report. It tells lenders that you did not repay the full amount, and it can make new credit harder to get."
  },
  {
    question: "Do I need a lawyer to respond to an arbitration notice or negotiate an OTS?",
    answer: "No, you can reply yourself. A lawyer is worth it if the amount is large, the lender alone chose the arbitrator, your account has been frozen or an award has been passed."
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
      "name": "Arbitration Process for Loan Settlement",
      "item": "https://www.amalegalsolutions.com/arbitration-process-for-loan-settlement"
    }
  ]
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Arbitration Process for Loan Settlement: A Borrower's Guide to Debt Resolution",
  "description": "Understand the loan arbitration process in India. Learn how to respond to Section 21 notices, challenge biased unilateral arbitrator appointments, and negotiate a One-Time Settlement (OTS) using Section 30 Consent Awards.",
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
  "datePublished": "2026-06-13",
  "dateModified": "2026-12-22"
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": loanArbitrationFaqs.map(faq => ({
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
  "name": "AMA Legal Solutions - Debt & Arbitration Defense",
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
  "name": "How to Handle a Loan Recovery Arbitration Notice",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Check and Verify the Notice Details",
      "text": "Identify the sender, verify the loan agreement number, check the disputed amount, and locate the arbitration clause."
    },
    {
      "@type": "HowToStep",
      "name": "Object to Unilateral Arbitrator Appointments",
      "text": "If the lender alone chose the arbitrator, object in writing within 15 days of finding out."
    },
    {
      "@type": "HowToStep",
      "name": "Draft a Formal Response and Defense",
      "text": "Reply to each point in the claim, list the amounts you dispute and attach proof of your payments."
    },
    {
      "@type": "HowToStep",
      "name": "Propose a One-Time Settlement (OTS)",
      "text": "If you can arrange a lump sum, send a written proposal. Get a signed settlement letter before you pay."
    },
    {
      "@type": "HowToStep",
      "name": "Record the Settlement",
      "text": "Ask for the case to be withdrawn, or for the arbitrator to record the settlement as an award on agreed terms under Section 30."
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
  title: "Arbitration Process for Loan Settlement: Expert Guide",
  description: "Understand the loan arbitration process in India. Learn how to respond to Section 21 notices, challenge unilateral arbiters, and negotiate an OTS.",
  keywords: [
    "arbitration process for loan settlement",
    "loan arbitration India",
    "Section 21 notice",
    "One-Time Settlement",
    "unilateral appointment of arbitrator",
    "Perkins Eastman",
    "ex-parte arbitral award",
    "Consent award Section 30",
    "debt recovery arbitration",
    "AMA Legal Solutions"
  ],
  alternates: {
    canonical: 'https://www.amalegalsolutions.com/arbitration-process-for-loan-settlement',
  },
  openGraph: {
    title: "Arbitration Process for Loan Settlement: Expert Guide",
    description: "Understand the loan arbitration process in India. Learn how to respond to Section 21 notices, challenge unilateral arbiters, and negotiate an OTS.",
    url: 'https://www.amalegalsolutions.com/arbitration-process-for-loan-settlement',
    siteName: 'AMA Legal Solutions',
    images: [
      {
        url: 'https://www.amalegalsolutions.com/newAssets/bhiya.png',
        width: 800,
        height: 600,
        alt: 'Advocate Anuj Anand Malik resolving loan settlement arbitration issues',
      }
    ],
    locale: 'en_IN',
    type: 'article',
  }
};

export default function LoanArbitrationProcessPage() {
  const tocSections = [
    { id: "intro", title: "What is Loan Arbitration?" },
    { id: "timeline", title: "Step-by-Step Timeline" },
    { id: "time-limits", title: "Time Limits" },
    { id: "danger-ignoring", title: "Danger of Ignoring Notices" },
    { id: "leverage-ots", title: "Settling During Arbitration" },
    { id: "legal-defenses", title: "Key Legal Defenses" },
    { id: "immediate-steps", title: "What to Do Immediately" },
    { id: "process-map", title: "Visual Process Map" },
    { id: "comparison-table", title: "Settle vs. Ignore" },
    { id: "faqs", title: "Frequently Asked Questions" }
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Loan Settlement Arbitration", href: "/arbitration-process-for-loan-settlement" }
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
              The Arbitration Process for Loan Settlement
            </h1>
            <p className="text-sm md:text-xl mb-6 md:mb-10 max-w-3xl mx-auto text-gray-200 text-center">
              A guide for borrowers on replying to a recovery notice, objecting to an arbitrator the lender chose alone, and asking for a settlement.
            </p>
            <Link href="/contact">
              <button className="bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-lg">
                Talk to a Debt Defense Specialist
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
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Introduction: What is Loan Arbitration?</h2>
                  
                  {/* Direct Answer snippet */}
                  <div className="bg-[#fcf8ee] border-l-4 border-[#D2A02A] p-6 mb-6 rounded-r-xl">
                    <p className="font-semibold text-gray-900">
                      The arbitration process for loan settlement starts when a bank or NBFC sends you a notice under Section 21 of the Arbitration and Conciliation Act, 1996. An arbitrator then hears both sides and gives a decision called an award. You can ask for a One-Time Settlement (OTS) at any stage.
                    </p>
                  </div>

                  <p className="mb-4">
                    Many loan and credit card agreements have an arbitration clause. It lets the lender take a dispute to a private arbitrator instead of a civil court. The decision can be enforced much like a court decree, so treat the notice as seriously as a court case.
                  </p>
                  <p className="mb-4">
                    The process also has rules that protect you. You must get proper notice, the arbitrator must be independent, and you must have a fair chance to present your case. This page explains each stage, the time limits and how a settlement fits in.
                  </p>
                </section>

                <ArbitrationHelpBox />

                {/* Step-by-Step Timeline */}
                <section id="timeline" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">The Step-by-Step Loan Arbitration Timeline</h2>
                  
                  <p className="mb-6">
                    Most cases go through the four stages below. The timing depends on your agreement, the arbitrator and whether you take part.
                  </p>

                  <div className="space-y-6">
                    <div className="border-l-2 border-[#D2A02A] pl-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Stage 1: Notice Invoking Arbitration (Section 21 Notice)</h3>
                      <p className="mb-2">
                        The lender sends you a written notice under <strong>Section 21 of the Arbitration and Conciliation Act, 1996</strong>. It should say what the dispute is about, how much is claimed and that the lender wants arbitration.
                      </p>
                      <p className="text-sm text-gray-500">
                        Time limit: You have 30 days from receiving the notice to agree on an arbitrator. After that, either side can ask the court to appoint one under Section 11.
                      </p>
                    </div>

                    <div className="border-l-2 border-[#D2A02A] pl-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Stage 2: The Appointment of the Arbitrator</h3>
                      <p className="mb-2">
                        Both sides should agree on the arbitrator. Some notices name a person the lender has already chosen. If the lender chose alone, the appointment is invalid under Section 12(5), unless you agree to it in writing after the dispute has started.
                      </p>
                      <p className="text-sm text-gray-500">
                        Time limit: Object in writing within 15 days of learning who the arbitrator is (Section 13).
                      </p>
                    </div>

                    <div className="border-l-2 border-[#D2A02A] pl-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Stage 3: Filing of Statements and Claims</h3>
                      <p className="mb-2">
                        The lender files its claim with the loan agreement, the payment history and its calculation. The arbitrator then sets a date for your written defence. Check each figure against your own records and say which ones you dispute.
                      </p>
                    </div>

                    <div className="border-l-2 border-[#D2A02A] pl-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Stage 4: Hearings and the Arbitral Award</h3>
                      <p className="mb-2">
                        The arbitrator holds hearings, often by video call, and then gives a written decision called the <strong>arbitral award</strong>. The limit is 12 months from the date the claim and the defence are complete (Section 29A). Both sides can agree to add up to six months.
                      </p>
                      <p className="text-sm text-gray-500">
                        Legal effect: Once the time to challenge it has passed, an award can be enforced like a civil court decree. If you file a challenge, you also need a stay from the court to stop enforcement.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Time limits under the Arbitration Act */}
                <section id="time-limits" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Time Limits After a Bank Arbitration Notice</h2>
                  <ArbitrationTimeLimits lender="a bank or NBFC" />
                </section>

                {/* Danger of Ignoring */}
                <section id="danger-ignoring" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">The Danger of Ignoring the Notice: Ex-Parte Awards & Asset Attachment</h2>
                  
                  <p className="mb-4">
                    Some borrowers think arbitration can be ignored because it does not happen in a court. That is a mistake. The case continues without you, and the result can be enforced through a court.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">What is an Ex-Parte Arbitral Award?</h3>
                  <p className="mb-4">
                    If you do not file a defence or attend, Section 25 lets the arbitrator continue and decide on the evidence available. This is called an <strong>ex-parte award</strong>. Your silence is not treated as admitting the claim, but you can lose the chance to file your defence.
                  </p>
                  <p className="mb-4">
                    The arbitrator then sees only the lender's figures. A wrong charge, or a payment that was not counted, may go unnoticed. The award can also include interest and the cost of the arbitration.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Enforcement of the Award: The Execution Petition</h3>
                  <p className="mb-4">
                    Under <strong>Section 36</strong>, an award can be enforced in the same way as a civil court decree. The lender has to apply to a court, usually where you live or where you have assets.
                  </p>
                  <p className="mb-4">
                    The court can then order steps such as these:
                  </p>
                  <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700">
                    <li>Attach your bank accounts, which stops you from withdrawing the money.</li>
                    <li>Attach part of your monthly salary, within the limits set by the Code of Civil Procedure.</li>
                    <li>Attach and sell property, such as a vehicle, business stock or a building.</li>
                  </ul>
                </section>

                {/* Leveraging for OTS */}
                <section id="leverage-ots" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">How to Negotiate a One-Time Settlement (OTS) During Arbitration</h2>
                  
                  <p className="mb-4">
                    You can ask for a settlement while the case is running. It saves both sides time and cost, so some lenders will discuss one. The lender does not have to agree.
                  </p>
                  <p className="mb-4">
                    Keep the two things separate. File your reply and objections on time, and send the settlement proposal as its own letter. Talks do not pause the case, and a missed date can hurt you even when a settlement looks close.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Negotiating a Settlement</h3>
                  <p className="mb-4">
                    In a <strong>One-Time Settlement (OTS)</strong>, the lender accepts less than the full amount and closes the account. There is no fixed waiver percentage. It depends on the lender, the age of the default, whether the loan is secured and your proof of hardship. Offer only what you can really pay, because a missed payment can cancel the settlement.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Recording the Settlement as a Consent Award (Section 30)</h3>
                  <p className="mb-4">
                    If you settle while the case is running, <strong>Section 30</strong> lets the arbitrator record the terms as an award on agreed terms. This is often called a <strong>consent award</strong>. Both sides have to ask for it.
                  </p>
                  <p className="mb-4">
                    It has the same status and effect as any other award, and that cuts both ways. If you pay on time, you have a clear record that the dispute is settled. If you miss a payment, the lender can enforce it. Also collect a No Dues Certificate from the lender.
                  </p>
                </section>

                {/* Legal Defenses */}
                <section id="legal-defenses" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Key Legal Defenses: Challenging the Validity of the Arbitration</h2>
                  
                  <p className="mb-4">
                    These are the points to check first. Each one depends on your documents, so read the notice and your agreement together.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">1. The Perkins Eastman Precedent: Unilateral Arbitrator Appointments</h3>
                  <p className="mb-4">
                    In <em>TRF Ltd. v. Energo Engineering Projects Ltd.</em> (2017) and <em>Perkins Eastman Architects DPC v. HSCC (India) Ltd.</em> (2019), the Supreme Court held that a person with an interest in the result cannot choose the sole arbitrator. A bank or NBFC that is claiming money from you has such an interest.
                  </p>
                  <p className="mb-4">
                    In <a href="https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Bhadra International</a> (5 January 2026), the Court held that a sole arbitrator appointed by one side alone is invalid from the start. Taking part in the hearings does not cure it. <strong>Only a clear written agreement, made after the dispute began, can.</strong>
                  </p>
                  <p className="mb-4">
                    Object in writing to the lender and the arbitrator within 15 days of finding out. If the arbitrator continues, you can apply to the court under Section 14 to end the appointment. The lender can start again with a properly appointed arbitrator, so the objection does not end the debt.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">2. The Limitation Act, 1963</h3>
                  <p className="mb-4">
                    The <strong>Limitation Act, 1963</strong> also applies to arbitration (Section 43). For most loan claims the limit is <strong>three years</strong>, usually counted from the default. The arbitration counts as started on the date you receive the Section 21 notice.
                  </p>
                  <p className="mb-4">
                    The three years can start again if you accepted the debt in a signed letter, or made a part payment recorded in writing, before the period ended. If the claim looks late, say so in your written defence. The arbitrator decides the point on the facts.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">3. Arbitration or the Debts Recovery Tribunal (DRT)</h3>
                  <p className="mb-4">
                    Banks can take debts of <a href="https://www.livelaw.in/news-updates/drt-not-able-to-focus-on-high-value-cases-raj-hc-upholds-centres-notification-raising-pecuniary-limit-to-rs-20l-read-judgment-146133" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">₹20 lakh or more</a> to the Debts Recovery Tribunal. In <a href="https://api.sci.gov.in/supremecourt/2018/26779/26779_2018_32_1501_25180_Judgement_14-Dec-2020.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Vidya Drolia v. Durga Trading Corporation</a> (2020), the Supreme Court held that claims covered by the DRT law cannot be decided by arbitration. If your bank loan is that large, ask a lawyer whether arbitration was the right route at all.
                  </p>
                </section>

                {/* Immediate Steps */}
                <section id="immediate-steps" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">What Should You Do Immediately Upon Receiving a Notice?</h2>
                  
                  <p className="mb-4">
                    Work through this list as soon as the notice arrives.
                  </p>

                  <ol className="list-decimal pl-6 mb-6 space-y-4 text-gray-700">
                    <li>
                      <strong>Check the dates:</strong> Note the day you received the notice and how it came. Most time limits run from that day.
                    </li>
                    <li>
                      <strong>Check the amount:</strong> Compare the principal, interest and charges with your own statements. Mark anything you do not recognise.
                    </li>
                    <li>
                      <strong>Read the arbitration clause:</strong> It is in your loan agreement. It names the seat and says how the arbitrator is to be appointed.
                    </li>
                    <li>
                      <strong>Object in writing:</strong> If the lender alone chose the arbitrator, object within 15 days of finding out.
                    </li>
                    <li>
                      <strong>Propose a settlement if you can pay:</strong> Send a separate letter with the amount, the date and proof of your hardship.
                    </li>
                    <li>
                      <strong>Get legal advice:</strong> Speak to a lawyer early if the amount is large, your account is frozen or an award has been passed.
                    </li>
                  </ol>
                </section>

                {/* Process Map */}
                <section id="process-map" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Visual Process Map: Loan Arbitration & Settlement</h2>
                  
                  <p className="mb-6">
                    This shows the two main paths after a notice.
                  </p>

                  {/* Visual Timeline/Map component */}
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-[#D2A02A] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">1</div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Loan Default & Invocation</h4>
                        <p className="text-sm text-gray-600">The lender sends the Section 21 notice and says that you have defaulted.</p>
                      </div>
                    </div>

                    <div className="w-0.5 h-6 bg-gray-300 ml-4"></div>

                    <div className="flex items-start gap-4">
                      <div className="bg-[#D2A02A] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">2</div>
                      <div>
                        <h4 className="font-semibold text-gray-900">The Decision Point</h4>
                        <p className="text-sm text-gray-600">You decide whether to take part or ignore the notice.</p>
                      </div>
                    </div>

                    <div className="flex gap-12 ml-12 my-2 border-l border-gray-300 pl-4">
                      <div className="flex-1 p-3 bg-red-50 border border-red-100 rounded-lg">
                        <h5 className="font-semibold text-red-800 text-sm">Path A: Ignore the Notice</h5>
                        <p className="text-xs text-red-700 mt-1">The arbitrator can pass an award without hearing you. The lender can then ask a court to attach your accounts, property or part of your salary.</p>
                      </div>
                      <div className="flex-1 p-3 bg-green-50 border border-green-100 rounded-lg">
                        <h5 className="font-semibold text-green-800 text-sm">Path B: Defend & Negotiate</h5>
                        <p className="text-xs text-green-700 mt-1">You object to a one-sided appointment, file a defence and, if you can pay, propose a settlement. The lender decides whether to accept.</p>
                      </div>
                    </div>

                    <div className="w-0.5 h-6 bg-gray-300 ml-4"></div>

                    <div className="flex items-start gap-4">
                      <div className="bg-[#D2A02A] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">3</div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Final Resolution</h4>
                        <p className="text-sm text-gray-600">If you settle, pay on time, collect a No Dues Certificate and check that the case is closed.</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Comparison Table */}
                <section id="comparison-table" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Quick Comparison: Settle vs. Ignore</h2>
                  
                  <p className="mb-4">
                    The table compares settling during the case with ignoring it. A settlement needs the lender's agreement.
                  </p>

                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 border border-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider border-b">Feature</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider border-b">Negotiating OTS during Arbitration</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider border-b">Ignoring the Arbitration Notice</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 border-r">Legal Outcome</td>
                          <td className="px-6 py-4 text-sm text-green-700 border-r">Case withdrawn, or settlement recorded as an award (Section 30)</td>
                          <td className="px-6 py-4 text-sm text-red-700">Award passed without hearing you, which a court can enforce</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 border-r">Financial Impact</td>
                          <td className="px-6 py-4 text-sm text-green-700 border-r">You pay an agreed lower amount. There is no fixed waiver</td>
                          <td className="px-6 py-4 text-sm text-red-700">Full amount awarded, which can include interest and costs</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 border-r">Recovery Actions</td>
                          <td className="px-6 py-4 text-sm text-green-700 border-r">Recovery on this loan should stop once you pay and get a No Dues Certificate</td>
                          <td className="px-6 py-4 text-sm text-red-700">Lender can ask a court to attach accounts, property or part of your salary</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 border-r">Credit Score Impact</td>
                          <td className="px-6 py-4 text-sm text-yellow-700 border-r">Shown as 'Settled', which can make new credit harder to get</td>
                          <td className="px-6 py-4 text-sm text-red-700">Account stays overdue on your credit report</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* FAQs */}
                <section id="faqs" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
                  
                  <div className="space-y-6">
                    {loanArbitrationFaqs.map((faq, index) => (
                      <div key={index} className="border-b pb-6 last:border-b-0">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                        <p className="text-gray-700">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>

              </div>
            </div>

            {/* Right Sidebar Form / Consultation Widget */}
            <div className="sticky top-24 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
              <h3 className="text-lg font-bold text-gray-900 border-b pb-3">Need Debt Legal Help?</h3>
              <p className="text-sm text-gray-600">
                If you have received an arbitration notice or need a One-Time Settlement with a bank/NBFC, our experienced legal team is here to assist.
              </p>
              
              <div className="bg-[#fff9e6] p-4 rounded-xl border border-[#D2A02A] text-xs text-amber-900 font-semibold text-center">
                Call Us: +91 87003 43611
              </div>

              <Link href="/contact">
                <button className="w-full bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-4 rounded-xl transition-all text-sm text-center">
                  Book a Consultation
                </button>
              </Link>

              {/* Legal App Badges */}
              <div className="pt-4 border-t border-gray-100 space-y-3">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider text-center">Download App</p>
                <div className="flex flex-col gap-2 justify-center items-center">
                  <Link 
                    href="https://play.google.com/store/apps/details?id=com.ama.ama_legal_solutions" 
                    target="_blank"
                    className="hover:opacity-80 transition-opacity"
                  >
                    <Image 
                      src="/newAssets/appstore.svg" 
                      alt="Google Play" 
                      width={120} 
                      height={32}
                    />
                  </Link>
                  <Link 
                    href="https://apps.apple.com/in/app/ama-legal-solutions/id6755156186" 
                    target="_blank"
                    className="hover:opacity-80 transition-opacity"
                  >
                    <Image 
                      src="/newAssets/playstore.svg" 
                      alt="App Store" 
                      width={120} 
                      height={32}
                    />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}
