import Link from "next/link";
import Image from "next/image";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArbitrationHelpBox from "@/components/ArbitrationHelpBox";
import ArbitrationTimeLimits from "@/components/ArbitrationTimeLimits";

// 15 unique FAQs for Yes Bank
const yesFaqs = [
  {
    question: "Is a unilateral sole arbitrator appointed by Yes Bank legally valid?",
    answer: "No. Yes Bank can suggest an arbitrator, but it cannot impose one. A sole arbitrator chosen by one side alone is invalid under Section 12(5) of the Arbitration Act, as the Supreme Court confirmed in January 2026 in the Bhadra International case. Only a clear written agreement that you sign after the dispute has started can cure this."
  },
  {
    question: "What waiver can I expect for a Yes Bank credit card settlement?",
    answer: "There is no fixed percentage. Yes Bank decides case by case, looking at the type of loan, how long it has been unpaid and your proof of hardship. Be careful with anyone who promises a figure in advance, and get any offer in writing before you pay."
  },
  {
    question: "What happens if I do not respond to a Sama ODR notice from Yes Bank?",
    answer: "The case continues without you. The arbitrator can pass an award after hearing only the lender, and Yes Bank can ask a court to enforce it, which can include attaching bank accounts or part of your salary. Reply in writing even if you cannot pay right now."
  },
  {
    question: "Can I negotiate a settlement with Yes Bank after arbitration starts?",
    answer: "Yes, you can propose a settlement at any time before or after the award. Yes Bank decides whether to accept. Keep replying to the case while you talk, because negotiations do not pause the arbitration."
  },
  {
    question: "What is the timeline for Yes Bank arbitration cases?",
    answer: "Section 29A of the Arbitration Act gives the arbitrator 12 months from the date the claim and the defence are complete. Both sides can agree to add up to six months, and after that only a court can extend it. An award can come much sooner, so do not count on having a year."
  },
  {
    question: "How do I challenge a Yes Bank arbitral award in court?",
    answer: "File an application under Section 34 of the Arbitration Act within 3 months of receiving the signed award. The court can allow up to 30 more days for a good reason, but no longer. Ask for a stay separately under Section 36, because filing the challenge does not stop Yes Bank from enforcing the award."
  },
  {
    question: "Where are virtual hearings conducted for Yes Bank disputes?",
    answer: "Look at the arbitration clause in your loan agreement. It names the seat, which decides the court you would go to. Hearings on an online platform are held by video call."
  },
  {
    question: "Can Yes Bank file a criminal complaint for loan defaults?",
    answer: "Not for the missed payment itself, which is a civil dispute. If a cheque bounces, Yes Bank can file a complaint under Section 138 of the Negotiable Instruments Act. If a NACH auto-debit fails for lack of money, a separate law applies: Section 25 of the Payment and Settlement Systems Act. Do not ignore a demand notice under either law."
  },
  {
    question: "What is the exact role of the arbitrator on Sama ODR?",
    answer: "The arbitrator acts as an independent adjudicator who reviews the bank's claims and the borrower's reply, subsequently passing a binding arbitral award based on the merits of the case."
  },
  {
    question: "Can Yes Bank freeze my accounts directly without a court order?",
    answer: "Yes Bank needs an order to freeze an account you hold elsewhere. An arbitrator can pass an interim order during the case under Section 17, and a court can do so under Section 9, so do not assume you are safe until the final award. Money kept with Yes Bank itself can also be subject to its right of set-off, if your account terms allow it."
  },
  {
    question: "What documents should I prepare for a Yes Bank settlement?",
    answer: "Prepare documents proving financial distress, such as salary slips showing pay cuts, employment termination letters, medical bills, or audited financial statements displaying business losses."
  },
  {
    question: "What must be included in a valid Yes Bank OTS letter?",
    answer: "The official settlement letter must detail the total outstanding dues, the waived portion, the final compromise amount, and the exact payment schedule. Verify it directly with the bank's asset recovery branch."
  },
  {
    question: "Can Yes Bank sue the guarantor in arbitration?",
    answer: "It can, if the guarantee or the loan agreement signed by the guarantor has an arbitration clause. Section 128 of the Indian Contract Act makes a guarantor liable to the same extent as the borrower, unless the contract limits it. A guarantor who receives a notice should send a separate reply."
  },
  {
    question: "Is the Sama ODR portal legally recognized in India?",
    answer: "Yes. Holding an arbitration online is legal. The arbitrator must still be appointed properly, and both sides must get a fair chance to present their case. Using a platform does not fix an arbitrator who was chosen by the bank alone."
  },
  {
    question: "How can I improve my CIBIL score after settling with Yes Bank?",
    answer: "Pay all your other loans and cards on time, use only a small part of your card limits, and avoid applying for many loans at once. A secured credit card against a fixed deposit can help. How long it takes depends on the rest of your credit history."
  }
];

// Schemas
const yesBreadcrumbSchema = {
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
      "name": "Yes Bank Arbitration",
      "item": "https://www.amalegalsolutions.com/arbitration-for-yes-bank"
    }
  ]
};

const yesArticleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Yes Bank Arbitration: Defend Your Rights and Settle Dues",
  "description": "Facing Yes Bank arbitration via Sama ODR? Learn how to dispute unilateral arbitrators, stop recovery harassment, and negotiate a loan settlement.",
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

const yesFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": yesFaqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

const yesLegalServiceSchema = {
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

const yesHowToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Resolve Yes Bank Arbitration and Debt Dues",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Examine the ODR Notice",
      "text": "Check who sent the notice, the amount claimed, the arbitrator's name and the date you received it."
    },
    {
      "@type": "HowToStep",
      "name": "Draft Impartiality Objections",
      "text": "If the bank alone chose the arbitrator, object in writing under Section 12(5) within 15 days of finding out."
    },
    {
      "@type": "HowToStep",
      "name": "Negotiate OTS Agreement",
      "text": "Send Yes Bank a written settlement proposal with proof of financial hardship."
    },
    {
      "@type": "HowToStep",
      "name": "Verify the Settlement Letter",
      "text": "Check the letter for an authorised signature, the exact amount, the payment dates and what happens to the arbitration."
    },
    {
      "@type": "HowToStep",
      "name": "Clear Payment and Secure NOC",
      "text": "Pay the settled amount, get your No Dues Certificate, and check that the arbitration has been withdrawn."
    }
  ]
};

const yesPersonSchema = {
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
  title: "Yes Bank Arbitration: Defend Your Rights and Settle Dues",
  description: "Facing Yes Bank arbitration via Sama ODR? Learn how to dispute unilateral arbitrators, stop recovery harassment, and negotiate a loan settlement.",
  keywords: [
    "loan settlement",
    "yes bank arbitration",
    "yes bank loan settlement",
    "sama odr notice yes bank",
    "unilateral arbitrator yes bank",
    "credit card settlement yes bank",
    "recovery agent harassment help",
    "banking lawyers delhi",
    "ama legal solutions"
  ],
  alternates: {
    canonical: 'https://www.amalegalsolutions.com/arbitration-for-yes-bank',
  },
  openGraph: {
    title: "Yes Bank Arbitration: Defend Your Rights and Settle Dues",
    description: "Facing Yes Bank arbitration via Sama ODR? Learn how to dispute unilateral arbitrators, stop recovery harassment, and negotiate a loan settlement.",
    url: 'https://www.amalegalsolutions.com/arbitration-for-yes-bank',
    siteName: 'AMA Legal Solutions',
    images: [
      {
        url: 'https://www.amalegalsolutions.com/newAssets/bhiya.png',
        width: 800,
        height: 600,
        alt: 'Advocate Anuj Anand Malik resolving Yes Bank loan arbitration',
      }
    ],
    locale: 'en_IN',
    type: 'article',
  }
};

export default function YesBankArbitrationPage() {
  const tocSections = [
    { id: "intro", title: "Navigating Unpaid Dues with Yes Bank" },
    { id: "sama-odr", title: "How Yes Bank Uses Sama ODR Platform" },
    { id: "arbitrator-legality", title: "Legal Challenges to Unilateral Arbitrators" },
    { id: "compromise-settlement", title: "Negotiating a Yes Bank One-Time Settlement (OTS)" },
    { id: "harassment-protection", title: "Protecting Yourself Against Harassing Calls" },
    { id: "award-challenge", title: "How to Challenge a Yes Bank Arbitral Award" },
    { id: "cibil-impact", title: "Rebuilding Credit After Settling Dues" },
    { id: "time-limits", title: "Time Limits for Your Reply" },
    { id: "faqs", title: "Common Questions" }
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Yes Bank Arbitration", href: "/arbitration-for-yes-bank" }
  ];

  return (
    <>
      {/* Plain script tags so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(yesBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(yesArticleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(yesFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(yesLegalServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(yesHowToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(yesPersonSchema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        
        {/* Hero Section */}
        <div className="relative bg-[#1a202c] text-white">
          <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
          <div className="relative z-20 container mx-auto px-4 py-16 md:py-32 text-center">
            <h1 className="text-2xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight mt-10">
              Facing Yes Bank Loan Default or Arbitration Notices?
            </h1>
            <p className="text-sm md:text-xl mb-6 md:mb-10 max-w-3xl mx-auto text-gray-200">
              Understand how a Yes Bank arbitration notice works. Learn how to settle personal loan or credit card dues, object to an arbitrator the bank chose alone, and deal with recovery calls.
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
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Navigating Unpaid Dues with Yes Bank</h2>
                  <p className="mb-4">
                    A salary delay, a health emergency or a business downturn can leave you behind on a Yes Bank credit card or personal loan. If your agreement has an arbitration clause, the bank can take the dispute to an arbitrator, often online, instead of a court.
                  </p>
                  <p className="mb-4">
                    Do not ignore the notice. If you do not reply, the arbitrator can go ahead and pass an award against you. The bank can then ask a court to enforce it against your bank accounts, property or part of your salary. If you take part, you can dispute wrong amounts, object to the arbitrator and still ask for a One-Time Settlement (OTS).
                  </p>
                  <p className="mb-4">
                    Our banking lawyers, led by Advocate Anuj Anand Malik, founder of AMA Legal Solutions, represent borrowers in Yes Bank disputes. We help you object to an arbitrator the bank chose alone, deal with recovery harassment and check whether a settlement letter is genuine.
                  </p>
                </section>

                <ArbitrationHelpBox />

                {/* Section 1 */}
                <section id="sama-odr" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">How Yes Bank Uses Sama ODR Platform</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    Yes Bank cases may run on an online dispute resolution (ODR) platform such as Sama. The notice comes by email, WhatsApp or SMS with a link to your case file. The bank files its claim, you file your reply and objections, and hearings are held by video call.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Understanding the Digital Procedure</h3>
                  <p className="mb-4 text-gray-700">
                    Read the notice carefully, because these platforms also offer mediation. In mediation nothing is decided unless you agree. In arbitration the arbitrator can decide against you. For an overview, read our article <Link href="/got-an-arbitration-notice-dont-worry-we-got-you" className="text-[#D2A02A] hover:underline font-semibold">got an arbitration notice dont worry we got you</Link>.
                  </p>
                </section>

                {/* Section 2 */}
                <section id="arbitrator-legality" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Legal Challenges to Unilateral Arbitrators</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    Check who chose the arbitrator. If Yes Bank picked the person alone, the appointment is invalid under Section 12(5) of the <a href="https://indiankanoon.org/doc/1306164/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Arbitration Act</a>, unless you agreed to it in writing after the dispute started. File the objection in writing within 15 days of finding out, and send it to the bank and the arbitrator.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Supreme Court Judgments</h3>
                  <p className="mb-4 text-gray-700">
                    The Supreme Court first said this in <em>TRF Ltd. v. Energo Engineering Projects</em> (2017) and <em>Perkins Eastman Architects</em> (2019). In <a href="https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Bhadra International</a> (5 January 2026), it held that such an appointment is invalid from the start, and that attending the hearings does not cure it. The debt itself remains, and the bank can start again properly. For the settlement side, see <Link href="/personal-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">personal loan settlement</Link>.
                  </p>
                </section>

                {/* Section 3 */}
                <section id="compromise-settlement" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Negotiating a Yes Bank One-Time Settlement (OTS)</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    In a One-Time Settlement (OTS), Yes Bank agrees to close the account for less than the full amount due. It is the bank's choice, not a right. It normally comes up only after the loan has been overdue for more than 90 days and is classified as a Non-Performing Asset (NPA). There is no fixed waiver percentage. Support your request with medical records, a job termination letter or income tax returns that show a drop in income.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Preparing Your Hardship Case</h3>
                  <p className="mb-4 text-gray-700">
                    State what you can pay and by when, and attach the proof. Offer only an amount you can actually arrange, because a missed settlement payment can cancel the offer. For a Hindi explanation, visit <Link href="/loan-settlement-kya-hota-hai" className="text-[#D2A02A] hover:underline font-semibold">loan settlement kya hota hai</Link>.
                  </p>
                  <p className="mb-4 text-gray-700">
                    Wait for a signed settlement letter on the bank's letterhead before you pay. Our checklist on the <Link href="/loan-settlement-letter-from-bank" className="text-[#D2A02A] hover:underline font-semibold">loan settlement letter from bank</Link> helps you spot a fake one.
                  </p>
                </section>

                {/* Section 4 */}
                <section id="harassment-protection" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Protecting Yourself Against Harassing Calls</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    RBI rules bar recovery agents from using threats or abusive language, and from harassing you, your relatives, your references or your co-workers. They may call or visit only between 8 am and 7 pm. This applies to agents working for Yes Bank. Complain to the bank's nodal officer in writing first. If the bank does not resolve it within 30 days, you can go to the RBI Ombudsman.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Rights Under RBI Rules</h3>
                  <p className="mb-4 text-gray-700">
                    Keep call logs, messages and recordings as evidence. <a href="https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13665&Mode=0" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Updated RBI directions</a> take effect on 1 January 2027 and also require banks to record recovery calls. If the loan is for a business, read our guide on <Link href="/business-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">business loan settlement</Link>.
                  </p>
                </section>

                {/* Section 5 */}
                <section id="award-challenge" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">How to Challenge a Yes Bank Arbitral Award</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    An award in favour of Yes Bank can be challenged under Section 34 of the Arbitration Act within 3 months of the day you receive the signed copy. The court can add up to 30 days if you had a good reason for the delay, and not a day more. Common grounds are that you never received proper notice, that you could not present your case, or that the bank alone chose the arbitrator.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Obtaining an Execution Stay</h3>
                  <p className="mb-4 text-gray-700">
                    The challenge alone does not pause anything. You need a separate application for a stay under Section 36. The court decides the conditions, which can include depositing part of the award amount. Until then, the bank can ask a court to attach your accounts or part of your salary.
                  </p>
                </section>

                {/* Section 6 */}
                <section id="cibil-impact" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Rebuilding Credit After Settling Dues</h2>
                  
                  <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
                    A settled Yes Bank account appears as 'Settled' on your credit report. It shows that you paid less than the full amount, and some lenders will turn you down because of it. Pay your other EMIs and card bills on time, and consider a small secured card against a fixed deposit.
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Restoring Credit Rating</h3>
                  <p className="mb-4 text-gray-700">
                    Check your credit report a month or two after the final payment. If Yes Bank has not updated it, write to the bank and to the credit bureau, and attach your No Dues Certificate. For card dues, read our page on <Link href="/credit-card-settlement" className="text-[#D2A02A] hover:underline font-semibold">credit card settlement</Link>.
                  </p>
                  <p className="mb-4 text-gray-700">
                    For the full steps, read <Link href="/how-to-improve-cibil-score-after-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">how to improve CIBIL score after loan settlement</Link>.
                  </p>
                </section>

                {/* Time limits under the Arbitration Act */}
                <section id="time-limits" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Time Limits for a Yes Bank Arbitration Notice</h2>
                  <ArbitrationTimeLimits lender="Yes Bank" />
                </section>

                {/* FAQs Section */}
                <section id="faqs" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
                  <div className="space-y-6">
                    {yesFaqs.map((faq, index) => (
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
                      alt="Advocate Anuj Anand Malik resolving Yes Bank loan arbitration"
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
                    <h2 className="text-2xl md:text-4xl font-bold">Need help with a Yes Bank arbitration notice?</h2>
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
