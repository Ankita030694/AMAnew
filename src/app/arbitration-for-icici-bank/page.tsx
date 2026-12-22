import Link from "next/link";
import Image from "next/image";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArbitrationHelpBox from "@/components/ArbitrationHelpBox";
import ArbitrationTimeLimits from "@/components/ArbitrationTimeLimits";

// 15 unique FAQs for this bank
const iciciFaqs = [
  {
    "question": "Can ICICI Bank nominate a sole arbitrator unilaterally?",
    "answer": "No. A lender with a stake in the result cannot pick the sole arbitrator on its own. The Supreme Court said so in Perkins Eastman (2019) and again in Bhadra International (January 2026). ICICI Bank needs your written agreement, given after the dispute has started, or a court must appoint the arbitrator."
  },
  {
    "question": "What waiver ratios can be expected for ICICI credit card balances?",
    "answer": "ICICI Bank does not publish a fixed waiver, so no one can promise you a figure. The offer depends on how old the default is, whether the loan is secured and the proof of hardship you give. Ask for the exact amount and the payment dates in a signed letter before you pay."
  },
  {
    "question": "What is the consequence of failing to participate in ICICI Sama ODR hearings?",
    "answer": "The case continues without you. The arbitrator can pass an award after hearing only the lender, and ICICI Bank can ask a court to enforce it, which can include attaching bank accounts or part of your salary. Reply in writing even if you cannot pay right now."
  },
  {
    "question": "Can I reach an out-of-court settlement during active ICICI arbitration?",
    "answer": "Yes, you can propose a settlement at any time before or after the award. ICICI Bank decides whether to accept. Keep replying to the case while you talk, because negotiations do not pause the arbitration."
  },
  {
    "question": "How long does ICICI Bank's ODR arbitration process take to conclude?",
    "answer": "It varies from case to case. The legal limit under Section 29A is 12 months, counted from when the claim and defence papers are complete, not from the date of the notice. The arbitrator can decide well before that."
  },
  {
    "question": "Under what conditions can I challenge an ICICI arbitral award in court?",
    "answer": "You can apply to the court under Section 34 of the Arbitration Act. The limit is 3 months from the day you receive the signed award, plus up to 30 days if the court accepts your reason for the delay. You also need a separate stay under Section 36 to stop ICICI Bank from enforcing the award in the meantime."
  },
  {
    "question": "Where are the physical seats for ICICI Bank arbitration disputes?",
    "answer": "Online cases are heard by video call. The legal seat is the city named in your loan agreement, and it decides which court handles any challenge, so check the arbitration clause first."
  },
  {
    "question": "Can I be arrested for defaulting on an ICICI personal loan?",
    "answer": "Not for the missed payment itself, which is a civil dispute. If a cheque bounces, ICICI Bank can file a complaint under Section 138 of the Negotiable Instruments Act. If a NACH auto-debit fails for lack of money, a separate law applies: Section 25 of the Payment and Settlement Systems Act. Do not ignore a demand notice under either law."
  },
  {
    "question": "What is the primary responsibility of an arbitrator in these cases?",
    "answer": "The arbitrator is supposed to act as an impartial referee who reviews the lender's claims and the borrower's reply, subsequently passing a binding arbitral award."
  },
  {
    "question": "Can ICICI Bank freeze my salary or other savings accounts directly?",
    "answer": "ICICI Bank needs an order to freeze an account you hold elsewhere. An arbitrator can pass an interim order during the case under Section 17, and a court can do so under Section 9, so do not assume you are safe until the final award. Money kept with ICICI Bank itself can also be subject to its right of set-off, if your account terms allow it."
  },
  {
    "question": "What evidence is required to negotiate a lower settlement with ICICI?",
    "answer": "You must provide clear proof of financial distress, such as salary slips showing pay cuts, employment termination letters, medical bills, or audited financial statements showing business losses."
  },
  {
    "question": "How do I verify the authenticity of an ICICI OTS letter?",
    "answer": "The OTS letter must be printed on ICICI Bank's official letterhead, list your correct loan account details, state the exact settled compromise amount, and bear the signature of an authorized bank officer."
  },
  {
    "question": "Does ICICI Bank proceed against co-borrowers or guarantors?",
    "answer": "It can, if the guarantee or the loan agreement signed by the guarantor has an arbitration clause. Section 128 of the Indian Contract Act makes a guarantor liable to the same extent as the borrower, unless the contract limits it. A guarantor who receives a notice should send a separate reply."
  },
  {
    "question": "Are virtual ODR proceedings legally binding in India?",
    "answer": "Yes, an arbitration can be held online. The platform only provides the technology. The appointment of the arbitrator and the hearing must still follow the Arbitration and Conciliation Act, 1996."
  },
  {
    "question": "How can I repair my credit rating after settling my ICICI credit dues?",
    "answer": "Pay all your other loans and cards on time, use only a small part of your card limits, and avoid applying for many loans at once. A secured credit card against a fixed deposit can help. How long it takes depends on the rest of your credit history."
  }
];

// Schemas
const iciciBreadcrumbSchema = {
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
      "name": "ICICI Bank Arbitration",
      "item": "https://www.amalegalsolutions.com/arbitration-for-icici-bank"
    }
  ]
};

const iciciArticleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "ICICI Bank Arbitration: Resolve Credit Dues & Legal Claims",
  "description": "Facing digital arbitration from ICICI Bank via Sama ODR? Read this complete guide to handling arbitrator challenges and negotiating credit settlements.",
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

const iciciFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": iciciFaqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

const iciciLegalServiceSchema = {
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

const iciciHowToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Settle an ICICI Bank Loan Under Arbitration",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Review the ODR Notice",
      "text": "Check who sent the notice, the amount claimed, the arbitrator's name and the date you received it."
    },
    {
      "@type": "HowToStep",
      "name": "Submit Impartiality Objections",
      "text": "If the bank alone chose the arbitrator, object in writing under Section 12(5) within 15 days of finding out."
    },
    {
      "@type": "HowToStep",
      "name": "Negotiate the OTS",
      "text": "Send ICICI Bank a written settlement proposal with proof of financial hardship."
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

const iciciPersonSchema = {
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
  title: "ICICI Bank Arbitration: Resolve Credit Dues & Legal Claims",
  description: "Facing digital arbitration from ICICI Bank via Sama ODR? Read this complete guide to handling arbitrator challenges and negotiating credit settlements.",
  keywords: ["loan settlement","icici bank arbitration","icici credit card settlement","sama odr notice icici","unilateral arbitrator challenge","banking lawyers delhi","ama legal solutions"],
  alternates: {
    canonical: "https://www.amalegalsolutions.com/arbitration-for-icici-bank",
  },
  openGraph: {
    title: "ICICI Bank Arbitration: Resolve Credit Dues & Legal Claims",
    description: "Facing digital arbitration from ICICI Bank via Sama ODR? Read this complete guide to handling arbitrator challenges and negotiating credit settlements.",
    url: "https://www.amalegalsolutions.com/arbitration-for-icici-bank",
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

export default function ICICIArbitrationPage() {
  const tocSections = [
    { id: "intro", title: "Default Realities of ICICI Bank Credit Lines" },
    { id: "sec1", title: "Virtual Summons and Sama ODR Protocols" },
    { id: "sec2", title: "Raising Neutrality Objections Against Panel Nominees" },
    { id: "sec3", title: "Securing Compromise Settlement and Interest Reductions" },
    { id: "sec4", title: "Stopping Intimidating Calls from ICICI Collection Teams" },
    { id: "sec5", title: "Petitions under Section 34 to Set Aside ICICI Awards" },
    { id: "sec6", title: "Rebuilding Credit Score After ICICI Debt Settlement" },
    { id: "time-limits", title: "Time Limits for Your Reply" },
    { id: "faqs", title: "Common Legal Inquiries" }
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "ICICI Bank Arbitration", href: "/arbitration-for-icici-bank" }
  ];

  return (
    <>
      {/* Plain script tags so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(iciciBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(iciciArticleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(iciciFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(iciciLegalServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(iciciHowToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(iciciPersonSchema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        
        {/* Hero Section */}
        <div className="relative bg-[#1a202c] text-white">
          <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
          <div className="relative z-20 container mx-auto px-4 py-16 md:py-32 text-center">
            <h1 className="text-2xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight mt-10">
              Struggling with ICICI Bank Debt Claims and Arbitration Actions?
            </h1>
            <p className="text-sm md:text-xl mb-6 md:mb-10 max-w-3xl mx-auto text-gray-200">
              Know your legal choices when ICICI Bank sends you an online arbitration notice. Learn how to object to an arbitrator the bank chose alone, how a settlement works and how to deal with recovery calls.
            </p>
            <Link href="/contact">
              <button className="bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-lg">
                Request Free Case Assessment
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
                  
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Default Realities of ICICI Bank Credit Lines</h2>
      <p className="mb-4">
        A job loss, an illness or a fall in income can leave you behind on an ICICI Bank credit card or personal loan. If the agreement has an arbitration clause, the bank can take the dispute to a private arbitrator instead of a civil court.
      </p>
      <p className="mb-4">
        The notice may arrive by SMS, email or WhatsApp, often through an online dispute resolution (ODR) platform. If you ignore it, the arbitrator can decide without hearing you, and ICICI Bank can ask a court to enforce the award against your accounts or part of your salary. A timely reply keeps your defence open, and you can still ask for a <Link href="/loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">loan settlement</Link>.
      </p>
      <p className="mb-4">
        Our banking lawyers at AMA Legal Solutions, led by Advocate Anuj Anand Malik, represent borrowers in ICICI Bank matters. We draft objections to an arbitrator the bank chose alone, prepare replies to online notices and negotiate settlements.
      </p>
      <p className="mb-4">
        We check the bank's figures against your statements and tell you plainly what can be argued and what cannot.
      </p>
      <p className="mb-4">
        If you want to settle, your hardship needs proof. We put it into a written proposal, and ICICI Bank decides whether to accept it.
      </p>
    
                </section>

                <ArbitrationHelpBox />

                {/* Section 1 */}
                <section id="sec1" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Virtual Summons and Sama ODR Protocols</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        On a platform such as Sama, ICICI Bank's claim and your reply sit in one online case file. You receive the link by email or message.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Case Access and Virtual Representation</h3>
      <p className="mb-4 text-gray-700">
        The bank uploads its statement of claim, you file a reply, and hearings are held by video call. If you do not take part, the arbitrator can go ahead and pass an award. For general guidance on replying, read our post <Link href="/got-an-arbitration-notice-dont-worry-we-got-you" className="text-[#D2A02A] hover:underline font-semibold">got an arbitration notice dont worry we got you</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        Our lawyers help you prepare a written defence that sets out what you dispute, what you have paid and why you fell behind.
      </p>
      <p className="mb-4 text-gray-700">
        Once the link works, check the claim for mistakes in the principal, the interest and the fees. Compare it with your card or loan statements.
      </p>
      <p className="mb-4 text-gray-700">
        File your objection to any wrong amount on the portal and by email, and keep proof of both.
      </p>
    
                </section>

                {/* Section 2 */}
                <section id="sec2" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Raising Neutrality Objections Against Panel Nominees</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        Check who chose the arbitrator. If ICICI Bank picked the person alone, the appointment is invalid under Section 12(5) of the <a href="https://indiankanoon.org/doc/1306164/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Arbitration Act</a>, unless you agreed to it in writing after the dispute started.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Challenging ICICI Appointees</h3>
      <p className="mb-4 text-gray-700">
        The Supreme Court settled this in <em>Perkins Eastman Architects DPC v. HSCC (India) Ltd.</em> (2019): a party with a stake in the case cannot pick the sole arbitrator. In January 2026, <a href="https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Bhadra International</a> added that attending the hearings does not count as agreeing to the arbitrator. If your dispute is about a personal loan, our <Link href="/personal-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">personal loan settlement</Link> page explains the settlement steps.
      </p>
      <p className="mb-4 text-gray-700">
        Put your objection in writing, on the portal and by email, within 15 days of finding out who the arbitrator is. If the case goes on regardless, Section 14 lets you ask the court to end the arbitrator's role.
      </p>
      <p className="mb-4 text-gray-700">
        Be realistic about what this achieves. The loan is still due, and the bank can begin a fresh arbitration in the correct way. The objection protects your right to an independent decision, and it matters later if you need to challenge the award.
      </p>
      <p className="mb-4 text-gray-700">
        A 2026 case shows the point. In <a href="https://courtkutchehry.com/judgments/ajazul-haque-khan-vs-icici-bank-limited" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Ajazul Haque Khan v ICICI Bank</a> (Bombay High Court, 7 May 2026), an arbitrator from an online platform picked by the bank had frozen a personal loan borrower's accounts. The order was cancelled with both sides' agreement, after ICICI Bank said it would withdraw that arbitration.
      </p>
    
                </section>

                {/* Section 3 */}
                <section id="sec3" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Securing Compromise Settlement and Interest Reductions</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        In a One-Time Settlement (OTS), ICICI Bank agrees to close the account for less than the full amount due. It is the bank's choice, not a right. It normally comes up only after the loan has been overdue for more than 90 days and is classified as a Non-Performing Asset (NPA).
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Waivers on Interest and Penalties</h3>
      <p className="mb-4 text-gray-700">
        Any reduction depends on your case, so treat a promised percentage as a warning sign. Give ICICI Bank proof of what changed: salary slips showing a pay cut, a termination letter, medical bills or business accounts showing a loss. Our Hindi guide <Link href="/loan-settlement-kya-hota-hai" className="text-[#D2A02A] hover:underline font-semibold">loan settlement kya hota hai</Link> explains the basics, and you can use our <Link href="/loan-settlement-letter-from-bank" className="text-[#D2A02A] hover:underline font-semibold">loan settlement letter from bank</Link> checklist to test the letter you receive.
      </p>
      <p className="mb-4 text-gray-700">
        An ICICI Bank settlement letter should be on the bank's letterhead, signed by an authorised officer, and show your account number, the amount and the payment dates.
      </p>
      <p className="mb-4 text-gray-700">
        Fake settlement calls are common. Confirm the letter with the bank through its official phone number or branch, and never pay into a personal account or a recovery agent's account.
      </p>
      <p className="mb-4 text-gray-700">
        Make sure the letter also deals with the arbitration, so that the case does not continue after you have paid.
      </p>
    
                </section>

                {/* Section 4 */}
                <section id="sec4" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Stopping Intimidating Calls from ICICI Collection Teams</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        Agents working for ICICI Bank must follow RBI's rules. They may contact you only between 8 am and 7 pm. They cannot threaten or abuse you, or harass your relatives, references or co-workers.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Filing Nodal Officer Complaints</h3>
      <p className="mb-4 text-gray-700">
        Save the call log, the messages and any recording. Write to the bank's grievance or nodal officer first, and go to the RBI Ombudsman if you get no proper answer within 30 days. If the loan is for a business, see <Link href="/business-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">business loan settlement</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        From 1 January 2027, <a href="https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13665&Mode=0" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">updated RBI directions</a> also require banks to record recovery calls and to tell you which agency they have hired before its first visit.
      </p>
      <p className="mb-4 text-gray-700">
        Remember that a harassment complaint and the arbitration run separately. Reply to the arbitration on time even if your complaint is still open.
      </p>
      <p className="mb-4 text-gray-700">
        If the first reply does not help, escalate to ICICI Bank's Principal Nodal Officer. List the dates, times and numbers of the calls, and attach recordings or screenshots.
      </p>
    
                </section>

                {/* Section 5 */}
                <section id="sec5" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Petitions under Section 34 to Set Aside ICICI Awards</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        An award in favour of ICICI Bank can be challenged under Section 34 of the Arbitration Act within 3 months of the day you receive the signed copy. The court can add up to 30 days if you had a good reason for the delay, and not a day more.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Obtaining an Execution Stay</h3>
      <p className="mb-4 text-gray-700">
        The challenge alone does not pause anything. You need a separate application for a stay under Section 36. The court decides the conditions, which can include depositing part of the award amount.
      </p>
      <p className="mb-4 text-gray-700">
        Until a stay is granted, the bank can go to court to attach accounts and property. The law shields part of a salary, as explained on our <Link href="/bank-arbitration-notice-lawyer-india" className="text-[#D2A02A] hover:underline font-semibold">bank arbitration notice lawyer</Link> page.
      </p>
      <p className="mb-4 text-gray-700">
        You can rely on grounds such as missing or improper notice, no real chance to present your case, or an arbitrator chosen by the bank alone.
      </p>
      <p className="mb-4 text-gray-700">
        The court will not decide the loan dispute afresh. It checks whether the process was fair and lawful, which is why your earlier written objections matter.
      </p>
    
                </section>

                {/* Section 6 */}
                <section id="sec6" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Rebuilding Credit Score After ICICI Debt Settlement</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        A settled ICICI Bank account appears as 'Settled' on your credit report. It shows that you paid less than the full amount, and some lenders will turn you down because of it.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Rebuilding Your Credit Rating</h3>
      <p className="mb-4 text-gray-700">
        Steady repayment on your other accounts matters most. Our guide on <Link href="/how-to-improve-cibil-score-after-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">how to improve CIBIL score after loan settlement</Link> covers the steps, and <Link href="/credit-card-settlement" className="text-[#D2A02A] hover:underline font-semibold">credit card settlement</Link> explains what changes for card dues.
      </p>
      <p className="mb-4 text-gray-700">
        Download your credit report after ICICI Bank issues the No Dues Certificate. If the account still shows an amount due, raise a dispute with the credit bureau and send the bank a copy.
      </p>
      <p className="mb-4 text-gray-700">
        No one can promise a date by which your score will recover. It depends on the rest of your credit history.
      </p>
    
                </section>

                {/* Step-by-Step Guide */}
                
      <section className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-200 mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Settle ICICI Loan Under Arbitration: 5 Step Guide</h2>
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
              <p className="text-sm text-gray-600">If the bank alone chose the arbitrator, object in writing under Section 12(5) within 15 days of finding out.</p>
            </div>
          </li>
          <li className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D2A02A] text-white flex items-center justify-center font-bold">3</span>
            <div>
              <h4 className="font-bold text-gray-900">Negotiate the OTS</h4>
              <p className="text-sm text-gray-600">Send ICICI Bank a written settlement proposal with proof of financial hardship.</p>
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
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Time Limits for an ICICI Bank Arbitration Notice</h2>
                  <ArbitrationTimeLimits lender="ICICI Bank" />
                </section>

                {/* FAQs Section */}
                <section id="faqs" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
                  <div className="space-y-6">
                    {iciciFaqs.map((faq, index) => (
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
                    <h2 className="text-2xl md:text-4xl font-bold">Need help with an ICICI Bank arbitration notice?</h2>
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
