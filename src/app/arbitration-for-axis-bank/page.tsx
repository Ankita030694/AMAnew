import Link from "next/link";
import Image from "next/image";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArbitrationHelpBox from "@/components/ArbitrationHelpBox";
import ArbitrationTimeLimits from "@/components/ArbitrationTimeLimits";

// 15 unique FAQs for this bank
const axisFaqs = [
  {
    "question": "Can Axis Bank nominate a sole arbitrator unilaterally?",
    "answer": "No. Axis Bank can suggest an arbitrator, but it cannot impose one. A sole arbitrator chosen by one side alone is invalid under Section 12(5) of the Arbitration Act, as the Supreme Court confirmed in January 2026 in the Bhadra International case. Only a clear written agreement that you sign after the dispute has started can cure this."
  },
  {
    "question": "What is the typical settlement waiver for Flipkart Axis credit cards?",
    "answer": "There is no fixed percentage. Axis Bank decides case by case, looking at the type of loan, how long it has been unpaid and your proof of hardship. Be careful with anyone who promises a figure in advance, and get any offer in writing before you pay."
  },
  {
    "question": "What are the risks of ignoring an Axis Bank ODR notice?",
    "answer": "If you do not respond, the arbitrator can go ahead without you and pass an award. Axis Bank can then ask a court to enforce it against your bank accounts or part of your salary. Staying silent does not count as admitting the debt, but you can lose the chance to file your defence."
  },
  {
    "question": "Can I settle my Axis Bank loan while arbitration is ongoing?",
    "answer": "Yes. You can ask for a One-Time Settlement (OTS) at any stage, including during arbitration, but Axis Bank does not have to agree. If it does, get the offer in writing and make sure it says the arbitration will be withdrawn or closed on the agreed terms."
  },
  {
    "question": "What is the typical timeline for an Axis ODR arbitration?",
    "answer": "Section 29A of the Arbitration Act gives the arbitrator 12 months from the date the claim and the defence are complete. Both sides can agree to add up to six months, and after that only a court can extend it. An award can come much sooner, so do not count on having a year."
  },
  {
    "question": "How do I challenge a biased arbitral award issued to Axis Bank?",
    "answer": "File an application under Section 34 of the Arbitration Act within 3 months of receiving the signed award. The court can allow up to 30 more days for a good reason, but no longer. Ask for a stay separately under Section 36, because filing the challenge does not stop Axis Bank from enforcing the award."
  },
  {
    "question": "Where are virtual hearings for Axis Bank disputes conducted?",
    "answer": "Look at the arbitration clause in your loan agreement. It names the seat, which decides the court you would go to. Hearings on an online platform are held by video call."
  },
  {
    "question": "Will Axis Bank file a police case if I default on an EMI?",
    "answer": "No. Being unable to repay a loan is a civil matter, and the police cannot arrest you for it. A bounced payment is different. Axis Bank can file a criminal complaint for a bounced cheque under Section 138 of the Negotiable Instruments Act, and for a failed auto-debit under Section 25 of the Payment and Settlement Systems Act."
  },
  {
    "question": "What is the exact role of the arbitrator on Sama ODR?",
    "answer": "The arbitrator acts as an independent adjudicator who reviews the bank's claims and the borrower's reply, subsequently passing a binding arbitral award based on the merits of the case."
  },
  {
    "question": "Can Axis Bank freeze my accounts directly without a court order?",
    "answer": "Not by itself at another bank. It needs an order, but that order can come before the case ends. The arbitrator can pass one under Section 17 of the Arbitration Act, and a court can under Section 9. After an award, a court can attach your accounts. For money kept with Axis Bank itself, it may claim a right of set-off, so check your account terms."
  },
  {
    "question": "What documents should I prepare for an Axis Bank settlement?",
    "answer": "Prepare documents proving financial distress, such as salary slips showing pay cuts, employment termination letters, medical bills, or audited financial statements displaying business losses."
  },
  {
    "question": "What must be included in a valid Axis Bank OTS letter?",
    "answer": "The official settlement letter must detail the total outstanding dues, the waived portion, the final compromise amount, and the exact payment schedule. Verify it directly with the bank's asset recovery branch."
  },
  {
    "question": "Can Axis Bank sue the guarantor in arbitration?",
    "answer": "Yes, if the guarantor signed an agreement that has an arbitration clause. Under Section 128 of the Indian Contract Act, a guarantor is liable for as much as the borrower, unless the guarantee says otherwise. Axis Bank can then include both in one case."
  },
  {
    "question": "Is the Sama ODR portal legally recognized in India?",
    "answer": "Yes. Holding an arbitration online is legal. The arbitrator must still be appointed properly, and both sides must get a fair chance to present their case. Using a platform does not fix an arbitrator who was chosen by the bank alone."
  },
  {
    "question": "How can I improve my CIBIL score after settling with Axis Bank?",
    "answer": "First check that your report shows the settled account correctly. Then pay every remaining EMI and card bill on time and keep card balances low. A small secured credit card against a fixed deposit can help you build a fresh record. There is no fixed time for a score to recover."
  }
];

// Schemas
const axisBreadcrumbSchema = {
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
      "name": "Axis Bank Arbitration",
      "item": "https://www.amalegalsolutions.com/arbitration-for-axis-bank"
    }
  ]
};

const axisArticleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Axis Bank Arbitration: Settle Outstanding Loans & Card Debt",
  "description": "Get clear legal information about Axis Bank virtual arbitration on Sama. Learn how to stop agent calls, object to unilateral arbiters, and negotiate settlements.",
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

const axisFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": axisFaqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

const axisLegalServiceSchema = {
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

const axisHowToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Settle an Axis Bank Loan Under Arbitration",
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
      "text": "Send Axis Bank a written settlement proposal with proof of financial hardship."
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

const axisPersonSchema = {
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
  title: "Axis Bank Arbitration: Settle Outstanding Loans & Card Debt",
  description: "Get legal guidance on Axis Bank arbitration notices on Sama. Learn how to stop agent harassment, challenge unilateral arbiters, and negotiate debt settlements.",
  keywords: ["loan settlement","axis bank arbitration","axis credit card settlement","sama arbitration notice axis","flipkart axis card default","banking dispute lawyers","ama legal solutions"],
  alternates: {
    canonical: "https://www.amalegalsolutions.com/arbitration-for-axis-bank",
  },
  openGraph: {
    title: "Axis Bank Arbitration: Settle Outstanding Loans & Card Debt",
    description: "Get legal guidance on Axis Bank arbitration notices on Sama. Learn how to stop agent harassment, challenge unilateral arbiters, and negotiate debt settlements.",
    url: "https://www.amalegalsolutions.com/arbitration-for-axis-bank",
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

export default function AxisArbitrationPage() {
  const tocSections = [
    { id: "intro", title: "Retail Credit Defaults & Axis Bank Overdraft Claims" },
    { id: "sec1", title: "Case Access: Resolving Axis disputes on Sama ODR" },
    { id: "sec2", title: "Objecting to Unilateral Sole Arbitrators Nominated by Axis" },
    { id: "sec3", title: "OTS Negotiations for Axis Cards and Flipkart Axis Cards" },
    { id: "sec4", title: "Legal Defenses Against Aggressive Axis Collection Agencies" },
    { id: "sec5", title: "Appealing Axis Arbitral Awards in Civil Courts" },
    { id: "sec6", title: "Restoring CIBIL Rating Following Axis OTS Closure" },
    { id: "time-limits", title: "Time Limits for Your Reply" },
    { id: "faqs", title: "Frequently Asked Questions" }
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Axis Bank Arbitration", href: "/arbitration-for-axis-bank" }
  ];

  return (
    <>
      {/* Plain script tags so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(axisBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(axisArticleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(axisFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(axisLegalServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(axisHowToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(axisPersonSchema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        
        {/* Hero Section */}
        <div className="relative bg-[#1a202c] text-white">
          <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
          <div className="relative z-20 container mx-auto px-4 py-16 md:py-32 text-center">
            <h1 className="text-2xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight mt-10">
              Struggling with Axis Bank Arbitration Notices or Recovery Actions?
            </h1>
            <p className="text-sm md:text-xl mb-6 md:mb-10 max-w-3xl mx-auto text-gray-200">
              Understand your legal rights when Axis Bank sends an online arbitration notice. Learn how to object to an arbitrator the bank chose alone, and how credit card and personal loan settlements work.
            </p>
            <Link href="/contact">
              <button className="bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-lg">
                Request Free Banking Legal Help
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
                  
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Retail Credit Defaults & Axis Bank Overdraft Claims</h2>
      <p className="mb-4">
        Missed payments on an Axis Bank personal loan, overdraft or credit card, including the Flipkart Axis Bank card, can lead to an arbitration notice. The bank can use this route if your agreement has an arbitration clause.
      </p>
      <p className="mb-4">
        The notice may reach you by WhatsApp, SMS or email, with a link to an online dispute resolution (ODR) platform such as Sama. If you ignore it, the arbitrator can pass an award after hearing only the bank. Axis Bank can then ask a court to enforce it against your savings or part of your salary. If you reply early, you can raise your objections and still ask for a <Link href="/loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">loan settlement</Link>.
      </p>
      <p className="mb-4">
        Our team at AMA Legal Solutions, led by its founder, Advocate Anuj Anand Malik, represents borrowers in Axis Bank disputes. We help clients object to arbitrators the bank chose alone, reply to online notices and negotiate settlements.
      </p>
      <p className="mb-4">
        We look at your statements and your income first. Then we tell you whether to dispute the claim, ask for a settlement or do both.
      </p>
      <p className="mb-4">
        Card dues can grow quickly, because interest and late fees keep adding up. Ask Axis Bank for a full statement of the account before you discuss an amount.
      </p>
    
                </section>

                <ArbitrationHelpBox />

                {/* Section 1 */}
                <section id="sec1" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Case Access: Resolving Axis disputes on Sama ODR</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        Axis Bank cases on an online platform such as Sama run through a website. The notice carries a link to your case file.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Accessing the Virtual Dashboard</h3>
      <p className="mb-4 text-gray-700">
        The bank uploads its statement of claim, you upload your written defence, and hearings are held by video call. If you stay away, the arbitrator can decide on the bank's papers alone. For general guidance, you can read <Link href="/got-an-arbitration-notice-dont-worry-we-got-you" className="text-[#D2A02A] hover:underline font-semibold">got an arbitration notice dont worry we got you</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        We help you collect your payment records and file a reply that disputes any wrong amount and explains your situation.
      </p>
      <p className="mb-4 text-gray-700">
        Check that each document you upload appears in the case file before the date set by the arbitrator, and take a screenshot.
      </p>
      <p className="mb-4 text-gray-700">
        Our advocates can draft the reply to the claim and represent you in the video hearings.
      </p>
    
                </section>

                {/* Section 2 */}
                <section id="sec2" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Objecting to Unilateral Sole Arbitrators Nominated by Axis</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        Under Section 12(5) of the <a href="https://indiankanoon.org/doc/1306164/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Arbitration Act</a>, a sole arbitrator chosen by Axis Bank alone is invalid. The only exception is a clear written agreement that you sign after the dispute has started. The clause in your original loan agreement is not enough.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Objections to Panel Nominees</h3>
      <p className="mb-4 text-gray-700">
        In <em>Perkins Eastman Architects DPC v. HSCC (India) Ltd.</em> (2019), the Supreme Court held that a person with an interest in the result cannot choose the sole arbitrator. In <a href="https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Bhadra International</a> (5 January 2026), it held that such an appointment is invalid from the start, and that taking part in the hearings does not cure it. For the settlement side of an unsecured loan, see <Link href="/personal-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">personal loan settlement</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        Raise the objection in writing within 15 days of learning who the arbitrator is. Send it to the bank and to the arbitrator, and keep proof of sending. If the arbitrator continues anyway, you can apply to the court under Section 14 to end the appointment.
      </p>
      <p className="mb-4 text-gray-700">
        An objection does not cancel the debt, and it does not stop the case automatically. The bank can start again with a properly appointed arbitrator. What it gives you is a fair hearing, and a ground to challenge an award passed by the wrong person.
      </p>
      <p className="mb-4 text-gray-700">
        An Axis Bank case shows how seriously courts take this. In <a href="https://delhihighcourt.nic.in/app/showFileJudgment/PMS30092026FAOC912025_163538.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Shikha Ghosh v Axis Bank</a> (30 September 2026), the Delhi High Court declared an award against a borrower unenforceable. The same arbitrator had been appointed in 4,155 of the bank's cases. The bank was left free to start again lawfully. The matter was listed again in November 2026, so ask a lawyer for its latest position.
      </p>
    
                </section>

                {/* Section 3 */}
                <section id="sec3" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">OTS Negotiations for Axis Cards and Flipkart Axis Cards</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        A One-Time Settlement (OTS) closes the account for an agreed amount that is lower than the total due. Banks usually consider it once the account is a Non-Performing Asset (NPA), which means a payment has been overdue for more than 90 days. Axis Bank decides whether to offer one.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Waivers on Interest and Penalties</h3>
      <p className="mb-4 text-gray-700">
        There is no fixed waiver percentage, and no one can promise you one. Axis Bank looks at how long the loan has been unpaid, whether it is secured and the proof you give, such as salary slips showing a pay cut, a termination letter or medical bills. Hindi readers can start with <Link href="/loan-settlement-kya-hota-hai" className="text-[#D2A02A] hover:underline font-semibold">loan settlement kya hota hai</Link>, and our checklist on the <Link href="/loan-settlement-letter-from-bank" className="text-[#D2A02A] hover:underline font-semibold">loan settlement letter from bank</Link> shows what a valid letter must say.
      </p>
      <p className="mb-4 text-gray-700">
        Credit card dues, including on the Flipkart Axis Bank card, are unsecured, so there is no asset for the bank to sell. That does not mean it has to settle. The bank still decides, and it can continue the arbitration.
      </p>
      <p className="mb-4 text-gray-700">
        Do not pay on the strength of a phone call or a WhatsApp message. Wait for a signed settlement letter, confirm it with the bank directly, and pay only into your own loan or card account.
      </p>
      <p className="mb-4 text-gray-700">
        Ask for the letter to cover the arbitration too. It should say that the case will be withdrawn once you pay.
      </p>
    
                </section>

                {/* Section 4 */}
                <section id="sec4" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Legal Defenses Against Aggressive Axis Collection Agencies</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        RBI rules bar recovery agents from using threats or abusive language, and from harassing you, your relatives, your references or your co-workers. They may call or visit only between 8 am and 7 pm. This applies to agents working for Axis Bank.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Stopping Recovery Harassment</h3>
      <p className="mb-4 text-gray-700">
        Keep call logs, messages and recordings. Complain to the bank in writing first. If it does not resolve the complaint within 30 days, you can go to the RBI Ombudsman. For business loan defaults, read our guide on <Link href="/business-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">business loan settlement</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        <a href="https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13665&Mode=0" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Updated RBI directions</a> take effect on 1 January 2027. They keep the 8 am to 7 pm limit and require banks to record recovery calls.
      </p>
      <p className="mb-4 text-gray-700">
        A complaint about agents is separate from the debt. It can stop the behaviour, but it does not reduce what you owe or pause the arbitration.
      </p>
      <p className="mb-4 text-gray-700">
        We can write to the bank and handle the complaint for you. The bank may still contact you about the loan.
      </p>
    
                </section>

                {/* Section 5 */}
                <section id="sec5" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Appealing Axis Arbitral Awards in Civil Courts</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        If Axis Bank already has an award against you, you have 3 months from receiving the signed copy to challenge it under Section 34 of the Arbitration Act. The court can allow up to 30 more days for a good reason. After that, it cannot accept the challenge.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Obtaining an Execution Stay</h3>
      <p className="mb-4 text-gray-700">
        Filing the challenge does not stop the bank from enforcing the award. You must ask for a stay separately under Section 36, and the court can ask you to deposit money or give security before it grants one.
      </p>
      <p className="mb-4 text-gray-700">
        Without a stay, the bank can ask a court to attach your bank accounts or other property. Part of your salary is protected by law. Our <Link href="/bank-arbitration-notice-lawyer-india" className="text-[#D2A02A] hover:underline font-semibold">bank arbitration notice lawyer</Link> page explains how much.
      </p>
      <p className="mb-4 text-gray-700">
        Common grounds are that you never received proper notice, that you could not present your case, or that the bank alone chose the arbitrator.
      </p>
      <p className="mb-4 text-gray-700">
        The court looks at how the award was made. It does not hear the whole loan dispute again, so do not wait for this stage to raise your defence.
      </p>
    
                </section>

                {/* Section 6 */}
                <section id="sec6" className="scroll-mt-32 border-t pt-8">
                  
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Restoring CIBIL Rating Following Axis OTS Closure</h2>
      <p className="mb-6 font-semibold text-gray-800 bg-gray-50 p-4 border-l-4 border-[#D2A02A]">
        After a settlement, Axis Bank reports the account as 'Settled', not 'Closed'. Lenders read this as a loan that was not repaid in full, so new credit can be harder to get while it is on your report.
      </p>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Rebuilding Your Credit Rating</h3>
      <p className="mb-4 text-gray-700">
        Pay every other EMI and card bill on time and keep card balances low. A small secured credit card against a fixed deposit can help you build a fresh record. For card dues, see our page on <Link href="/credit-card-settlement" className="text-[#D2A02A] hover:underline font-semibold">credit card settlement</Link>, and follow the checklist in <Link href="/how-to-improve-cibil-score-after-loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">how to improve CIBIL score after loan settlement</Link>.
      </p>
      <p className="mb-4 text-gray-700">
        Check your credit report a month or two after the final payment. If Axis Bank has not updated it, write to the bank and to the credit bureau, and attach your No Dues Certificate.
      </p>
      <p className="mb-4 text-gray-700">
        There is no fixed timeline for a score to recover. It depends on your other accounts and on how you repay from here.
      </p>
    
                </section>

                {/* Step-by-Step Guide */}
                
      <section className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-200 mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Settle Axis Loan Under Arbitration: 5 Step Guide</h2>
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
              <p className="text-sm text-gray-600">Send Axis Bank a written settlement proposal with proof of financial hardship.</p>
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
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Time Limits for an Axis Bank Arbitration Notice</h2>
                  <ArbitrationTimeLimits lender="Axis Bank" />
                </section>

                {/* FAQs Section */}
                <section id="faqs" className="scroll-mt-32 border-t pt-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
                  <div className="space-y-6">
                    {axisFaqs.map((faq, index) => (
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
                    <h2 className="text-2xl md:text-4xl font-bold">Need help with an Axis Bank arbitration notice?</h2>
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
