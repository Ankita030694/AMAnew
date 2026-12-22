import Link from "next/link";
import Image from "next/image";
import GenericStatesGrid from "@/components/GenericStatesGrid";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArbitrationHelpBox from "@/components/ArbitrationHelpBox";
import ArbitrationTimeLimits from "@/components/ArbitrationTimeLimits";

// FAQ data for rendering and Schema
const faqs = [
  {
    question: "What happens if I ignore a Section 21 arbitration notice from a bank?",
    answer: "The case continues without you. The arbitrator can pass an award after hearing only the lender, and the bank can ask a court to enforce it, which can include attaching bank accounts or part of your salary. Reply in writing even if you cannot pay right now."
  },
  {
    question: "Can a bank unilaterally appoint a sole arbitrator under Indian law?",
    answer: "No. A lender with a stake in the result cannot pick the sole arbitrator on its own. The Supreme Court said so in Perkins Eastman (2019) and again in Bhadra International (January 2026). A bank needs your written agreement, given after the dispute has started, or a court must appoint the arbitrator."
  },
  {
    question: "Can I challenge an ex-parte arbitration award in court?",
    answer: "Yes. Apply to the court under Section 34 of the Arbitration Act within 3 months of receiving the signed award. The court can allow up to 30 more days for a good reason. Common grounds are that you never received proper notice, that you could not present your case, or that the lender alone chose the arbitrator."
  },
  {
    question: "What should I do immediately after receiving an arbitration notice in India?",
    answer: "Note the date you received it and how it came. Check who sent it, the amount claimed and whether your loan agreement has an arbitration clause. Then reply in writing. You have 30 days to agree on an arbitrator, and 15 days to object once you know who has been appointed."
  },
  {
    question: "Can I settle the dispute after receiving the arbitration notice?",
    answer: "Yes. You can ask for a One-Time Settlement (OTS) at any stage, but the lender does not have to agree. Keep replying to the case while you talk, because negotiations do not pause it. Get any offer in a signed letter before you pay."
  }
];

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
      "name": "Got an Arbitration Notice",
      "item": "https://www.amalegalsolutions.com/got-an-arbitration-notice-dont-worry-we-got-you"
    }
  ]
};

// Article Schema
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Received Arbitration Notice? Here's What to Do Next",
  "description": "Received an arbitration notice from a bank or NBFC? Learn how to challenge biased arbitrator appointments, respond legally, and settle your loan debts.",
  "image": "https://www.amalegalsolutions.com/newAssets/logo/ama-white.svg",
  "author": {
    "@type": "Organization",
    "name": "AMA Legal Solutions"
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

// FAQ Schema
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

export const metadata = {
  title: "Arbitration Notice Received? Here's What to Do Next",
  description: "Received a bank or NBFC arbitration notice? Learn how to challenge biased appointments, respond legally, and settle your debt. Read our expert guide.",
  keywords: [
    "got an arbitration notice dont worry we got you",
    "arbitration notice India",
    "how to respond to arbitration notice",
    "arbitration notice from bank",
    "Section 21 arbitration notice",
    "unilateral appointment of arbitrator",
    "arbitration defense lawyer India",
    "NBFC arbitration notice help",
    "fintech loan arbitration",
    "AMA legal solutions arbitration"
  ],
  alternates: {
    canonical: 'https://www.amalegalsolutions.com/got-an-arbitration-notice-dont-worry-we-got-you',
  },
};

export default function ArbitrationNoticePage() {
  const tocSections = [
    { id: "introduction", title: "Don't Panic: Read the Notice First" },
    { id: "what-is-notice", title: "Understanding the Arbitration Notice" },
    { id: "legal-framework", title: "The Legal Blueprint: Sections 21 & 11" },
    { id: "immediate-steps", title: "Critical First Steps to Take" },
    { id: "time-limits", title: "Time Limits" },
    { id: "unilateral-appointment", title: "Challenging Biased Arbitrators" },
    { id: "perils-of-ignoring", title: "If You Ignore the Notice" },
    { id: "response-strategy", title: "Drafting Your Response" },
    { id: "process-walkthrough", title: "Arbitration Process Explained" },
    { id: "section-34-challenge", title: "Challenging the Arbitral Award" },
    { id: "leveraging-settlement", title: "Settlement During Arbitration" },
    { id: "rights-and-protections", title: "Your Rights as a Borrower" },
    { id: "why-ama-legal", title: "How AMA Legal Solutions Helps" },
    { id: "pan-india-availability", title: "Cities We Serve" },
    { id: "frequently-asked-questions", title: "FAQs on Arbitration" },
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Got an Arbitration Notice", href: "/got-an-arbitration-notice-dont-worry-we-got-you" },
  ];

  return (
    <>
      {/* Plain script tags so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        {/* Hero Section */}
        <div className="relative bg-[#1a202c] text-white">
          <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
          <div 
            className="absolute inset-0 bg-cover bg-center z-0" 
            style={{ background: "black" }}
          ></div>
          <div className="relative z-20 container mx-auto px-4 py-12 md:py-32 text-center">
            <h1 className="text-2xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight mt-10">
              Got an Arbitration Notice? <span className="text-[#D2A02A]">Don't Worry, We Got You</span>
            </h1>
            <p className="text-sm md:text-2xl mb-6 md:mb-10 max-w-4xl mx-auto text-gray-200">
              We represent borrowers in disputes with banks and fintech lenders. We help you check the notice, object to an arbitrator the lender chose alone, reply to the claim and negotiate a settlement.
            </p>
            <Link href="/contact">
              <button className="bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-lg">
                Talk to an Arbitration Expert Now
              </button>
            </Link>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-[1600px] py-8">
          <Breadcrumbs items={breadcrumbItems} />
          
          {/* Mobile App Store Links */}
          <div className="lg:hidden flex flex-col gap-3 mb-6 mt-2">
            <p className="text-sm font-semibold mb-2" style={{ color: 'rgba(210, 158, 13, 0.8)' }}>Download Our Legal Protection App</p>
            <div className="flex gap-4">
              <Link 
                href="https://play.google.com/store/apps/details?id=com.ama.ama_legal_solutions" 
                target="_blank"
                className="hover:opacity-80 transition-opacity"
              >
                <Image 
                  src="/newAssets/appstore.svg" 
                  alt="Get it on Google Play" 
                  width={130} 
                  height={36}
                  className="w-[120px] h-auto"
                />
              </Link>
              <Link 
                href="https://apps.apple.com/in/app/ama-legal-solutions/id6755156186" 
                target="_blank"
                className="hover:opacity-80 transition-opacity"
              >
                <Image 
                  src="/newAssets/playstore.svg" 
                  alt="Download on App Store" 
                  width={130} 
                  height={36}
                  className="w-[120px] h-auto"
                />
              </Link>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_280px] gap-8 items-start">
            {/* Left Sidebar Table Of Contents */}
            <div className="hidden lg:block sticky top-24">
              <TableOfContents sections={tocSections} orientation="vertical" />
            </div>

            {/* Main Content Area */}
            <div className="min-w-0">
              {/* Mobile Table Of Contents */}
              <div className="lg:hidden mb-6 sticky top-20 z-10">
                <TableOfContents sections={tocSections} />
              </div>

              <div className="bg-white p-3 md:p-12 rounded-2xl shadow-sm space-y-6 md:space-y-12">
                
                {/* Section: Introduction */}
                <section id="introduction" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Don't Panic: Read the Notice First</h2>
                  
                  {/* Direct Answer Box for Answer Engines */}
                  <div className="bg-[#f0fdf4] border-l-4 border-[#16a34a] p-5 mb-8 rounded-r-lg">
                    <p className="text-sm md:text-base text-gray-800 font-medium leading-relaxed">
                      If you received an arbitration notice, do not ignore it. Check who sent it and note the date. Object in writing if the lender alone chose the arbitrator, and file your reply by the date given. You can ask for a One-Time Settlement (OTS) at any stage.
                    </p>
                  </div>

                  <p className="text-sm md:text-lg leading-relaxed mb-3 md:mb-6 text-gray-700">
                    An arbitration notice can be frightening, especially if it is the first legal document you have received. It means the lender wants a private arbitrator to decide the loan dispute. It is not a court order, and nothing has been decided yet. You still have time to check it and respond.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-3 md:mb-6 text-gray-700">
                    The law gives you clear protections. The arbitrator must be independent, you must get proper notice, and you must have a fair chance to present your case. At AMA Legal Solutions, we help borrowers use these rights and, where it makes sense, reach a settlement.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed text-gray-700">
                    The rules became clearer in 2026. In January, the Supreme Court held that an arbitrator appointed by one side alone is invalid from the start. In November, the RBI told banks and NBFCs to appoint arbitrators according to the law. Our <Link href="/bank-arbitration-notice-lawyer-india" className="text-[#D2A02A] hover:underline font-semibold">bank arbitration notice lawyer</Link> page lists these rulings with links.
                  </p>
                </section>

                <ArbitrationHelpBox />

                {/* Section: What is an Arbitration Notice? */}
                <section id="what-is-notice" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">What Exactly is an Arbitration Notice?</h2>
                  <div className="bg-[#fff9e6] border-l-4 border-[#D2A02A] p-4 md:p-6 mb-4 md:mb-8 rounded-r-lg">
                    <p className="text-sm md:text-lg text-gray-800 italic">
                      An arbitration notice is a formal legal communication sent by one party (the claimant) to another (the respondent) to signify the intent to resolve a dispute through arbitration instead of a traditional civil court. It is the legal mechanism that 'triggers' the dispute resolution clause in your original contract.
                    </p>
                  </div>
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    Many loan and credit card agreements have an arbitration clause. It says that disputes will be decided by a private, neutral person called an arbitrator and not by a civil court. The notice means that the lender is now using that clause.
                  </p>
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    It is more than a payment reminder. Unless you agreed otherwise, the arbitration starts on the date you receive the notice. The time limits for appointing and challenging the arbitrator follow from there, so keep the envelope, email or message as proof of the date.
                  </p>
                </section>

                {/* Section: Legal Framework */}
                <section id="legal-framework" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">The Legal Blueprint: Section 21 and Section 11</h2>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 md:mb-6 text-gray-700">
                    In India, arbitration is governed by the Arbitration and Conciliation Act, 1996. Two sections matter most when you have just received a notice:
                  </p>
                  <ul className="list-disc pl-6 space-y-4 text-gray-700 bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <li>
                      <strong className="text-gray-900">Section 21 (Commencement of Proceedings):</strong> Under this section, unless otherwise agreed, the arbitral proceedings in respect of a particular dispute commence on the date on which a request for that dispute to be referred to arbitration is received by the respondent. This is called the Section 21 notice, and the exact date of its receipt is crucial for establishing the timeline of the dispute.
                    </li>
                    <li>
                      <strong>Section 11 (Appointment of Arbitrators):</strong> If you and the lender cannot agree on an arbitrator within 30 days, either side can ask the court to appoint one. Section 11 is for appointing an arbitrator. To object to one who has already been named, use Section 13 within 15 days, and Section 14 if the law does not allow that person to act.
                    </li>
                  </ul>
                  <p className="text-lg leading-relaxed mt-6 text-gray-700">
                    Check both points early. A missing Section 21 notice or a one-sided appointment can be a ground to challenge the award later, but it is safer to object in writing now.
                  </p>
                </section>

                {/* Section: Immediate Steps */}
                <section id="immediate-steps" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Critical First Steps: What to Do in the First 24 Hours</h2>
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    You have 30 days to agree on an arbitrator, and the notice may set other dates. Do these four things first:
                  </p>
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl border-t-4 border-t-[#D2A02A] shadow-sm">
                      <h4 className="font-bold text-lg mb-2 text-gray-900">1. Verify the Receipt</h4>
                      <p className="text-gray-600">Note exactly how and when you received the notice. Was it by email, WhatsApp, or registered post? Keep everything, including the envelope or the screenshot of the delivery. This is your proof of when the clock started.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl border-t-4 border-t-[#D2A02A] shadow-sm">
                      <h4 className="font-bold text-lg mb-2 text-gray-900">2. Scan for Deadlines</h4>
                      <p className="text-gray-600">Look for specific dates mentioned in the notice. Often, there is a deadline for you to agree to a proposed arbitrator or to file your response. Highlight these dates and never miss them.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl border-t-4 border-t-[#D2A02A] shadow-sm">
                      <h4 className="font-bold text-lg mb-2 text-gray-900">3. Gather the Original Contract</h4>
                      <p className="text-gray-600">Find the original loan agreement. Compare its arbitration clause with the one quoted in the notice, including the seat and the way the arbitrator is to be appointed.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl border-t-4 border-t-[#D2A02A] shadow-sm">
                      <h4 className="font-bold text-lg mb-2 text-gray-900">4. Get the Reply Checked</h4>
                      <p className="text-gray-600">You can reply yourself, but ask a lawyer to check it if the amount is large or the claim looks wrong. Be accurate, and do not deny a payment or a signature that you know is yours.</p>
                    </div>
                  </div>
                </section>

                {/* Time limits under the Arbitration Act */}
                <section id="time-limits" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Time Limits After a Bank Arbitration Notice</h2>
                  <ArbitrationTimeLimits lender="a bank or NBFC" />
                </section>

                {/* Section: Unilateral Appointment */}
                <section id="unilateral-appointment" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">The Perkins Eastman Shield: Can Lenders Unilaterally Appoint Arbitrators?</h2>
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    Many notices say that an arbitrator has already been appointed. Ask one question first: who chose that person? If the lender chose alone, the appointment is invalid under Section 12(5) of the Arbitration Act, unless you agree to it in writing after the dispute has started.
                  </p>
                  <div className="bg-gray-900 text-white p-6 md:p-10 rounded-2xl mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl">⚖️</div>
                    <h4 className="text-[#D2A02A] font-bold text-2xl mb-4">The Perkins Eastman Judgment & Sole Arbitrator Bias</h4>
                    <p className="text-gray-300 leading-relaxed">
                      The Supreme Court held in <em>TRF Ltd. v. Energo Engineering Projects Ltd.</em> (2017) and <em>Perkins Eastman Architects DPC v. HSCC (India) Ltd.</em> (2019) that a party with a stake in the result cannot choose the sole arbitrator. In <a href="https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Bhadra International</a> (January 2026), it held that attending the hearings does not count as agreeing to the appointment.
                    </p>
                    <p className="text-gray-300 leading-relaxed mt-4">
                      If this applies to you, object in writing to the lender and the arbitrator within 15 days of finding out. If the arbitrator continues, you can apply to the court under Section 14. The objection does not cancel the loan. The lender can start again with a properly appointed arbitrator.
                    </p>
                    <p className="text-gray-300 leading-relaxed mt-4">
                      We have a separate guide for each of these lenders: <Link href="/arbitration-for-hdfc-bank" className="text-[#D2A02A] hover:underline font-semibold">HDFC Bank Arbitration</Link>, <Link href="/arbitration-for-icici-bank" className="text-[#D2A02A] hover:underline font-semibold">ICICI Bank Arbitration</Link>, <Link href="/arbitration-for-axis-bank" className="text-[#D2A02A] hover:underline font-semibold">Axis Bank Arbitration</Link>, <Link href="/arbitration-for-sbi-bank" className="text-[#D2A02A] hover:underline font-semibold">SBI Bank Arbitration</Link>, <Link href="/arbitration-for-bajaj-bank" className="text-[#D2A02A] hover:underline font-semibold">Bajaj Finance Arbitration</Link>, <Link href="/arbitration-for-idfc-bank" className="text-[#D2A02A] hover:underline font-semibold">IDFC Bank Arbitration</Link>, <Link href="/arbitration-for-kotak-mahindra-bank" className="text-[#D2A02A] hover:underline font-semibold">Kotak Mahindra Bank Arbitration</Link>, <Link href="/arbitration-for-yes-bank" className="text-[#D2A02A] hover:underline font-semibold">Yes Bank Arbitration</Link>, <Link href="/arbitration-for-rbl-bank" className="text-[#D2A02A] hover:underline font-semibold">RBL Bank Arbitration</Link> and <Link href="/arbitration-for-indusind-bank" className="text-[#D2A02A] hover:underline font-semibold">IndusInd Bank Arbitration</Link>.
                    </p>
                  </div>
                  <p className="text-lg leading-relaxed text-gray-700">
                    Why does this matter? An arbitrator who depends on the lender for work may not look closely at your side. A neutral arbitrator has to consider your payments, your dispute about the amount and the terms of your agreement.
                  </p>
                </section>

                {/* Section: Perils of Ignoring */}
                <section id="perils-of-ignoring" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">What Happens If You Ignore the Notice</h2>
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    It is tempting to put the letter away when you are already short of money. But the case goes on without you. Your silence does not count as admitting the claim, yet the arbitrator can still decide on the lender's papers.
                  </p>
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    If you ignore the notice:
                  </p>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start">
                      <span className="text-red-600 font-bold mr-3">✘</span>
                      <p className="text-gray-700"><strong>An award without your side:</strong> The arbitrator can hear only the lender and pass an award for the amount claimed, which can include interest and costs.</p>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 font-bold mr-3">✘</span>
                      <p className="text-gray-700"><strong>Lost chances to respond:</strong> You can lose the right to file your defence. Some objections also become harder to raise later, so put them in writing now.</p>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 font-bold mr-3">✘</span>
                      <p className="text-gray-700"><strong>Enforcement through a court:</strong> The lender can ask a court to attach your bank accounts, property or part of your salary. The court will not decide the loan dispute again at that stage.</p>
                    </li>
                  </ul>
                  <p className="text-lg leading-relaxed text-gray-700 font-bold text-red-700">
                    A short written reply is far better than none. Even if you cannot pay, it puts your dispute about the amount and your objection to the arbitrator on record.
                  </p>
                </section>

                {/* Section: Response Strategy */}
                <section id="response-strategy" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Drafting Your Response: What to Include</h2>
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    A good reply is short, accurate and complete. Keep proof of when and how you sent it. It should cover these points:
                  </p>
                  <div className="space-y-6">
                    <div className="flex flex-col md:flex-row gap-6 items-start bg-gray-50 p-6 rounded-xl border border-gray-200">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#D2A02A] rounded-full flex items-center justify-center text-white text-xl font-bold">A</div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Whether Arbitration Applies</h3>
                        <p className="text-gray-700">Check that your agreement has an arbitration clause and that it covers this dispute. For bank debts of ₹20 lakh or more, also check whether the case belongs before the Debts Recovery Tribunal instead.</p>
                      </div>
                    </div>
                    <div className="flex flex-col md:flex-row gap-6 items-start bg-gray-50 p-6 rounded-xl border border-gray-200">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#D2A02A] rounded-full flex items-center justify-center text-white text-xl font-bold">B</div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Challenging the Arbitrator</h3>
                        <p className="text-gray-700">Say clearly whether you accept the arbitrator. If the lender chose alone, say that you do not agree, and ask for one appointed by both sides or by the court.</p>
                      </div>
                    </div>
                    <div className="flex flex-col md:flex-row gap-6 items-start bg-gray-50 p-6 rounded-xl border border-gray-200">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#D2A02A] rounded-full flex items-center justify-center text-white text-xl font-bold">C</div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Dispute Over the Amount</h3>
                        <p className="text-gray-700">Ask for a full statement of the account. List each charge or interest entry you dispute and the reason, and attach proof of your payments.</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section: Process Walkthrough */}
                <section id="process-walkthrough" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">The Arbitration Journey: From Notice to Award</h2>
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    A case normally goes through these five stages. The arbitrator sets the dates, and some cases move quickly.
                  </p>
                  <div className="relative border-l-2 border-gray-200 ml-4 md:ml-8 space-y-10">
                    <div className="relative pl-8">
                      <div className="absolute -left-3 top-0 w-6 h-6 bg-[#D2A02A] rounded-full border-4 border-white shadow-sm"></div>
                      <h4 className="font-bold text-xl text-gray-900">Stage 1: The Notice</h4>
                      <p className="text-gray-600">The lender sends a notice asking for arbitration. You have 30 days to agree on the arbitrator.</p>
                    </div>
                    <div className="relative pl-8">
                      <div className="absolute -left-3 top-0 w-6 h-6 bg-[#D2A02A] rounded-full border-4 border-white shadow-sm"></div>
                      <h4 className="font-bold text-xl text-gray-900">Stage 2: Appointing the Arbitrator</h4>
                      <p className="text-gray-600">Both sides agree on a person, or the court appoints one. If you object to the person named, do it within 15 days of finding out.</p>
                    </div>
                    <div className="relative pl-8">
                      <div className="absolute -left-3 top-0 w-6 h-6 bg-[#D2A02A] rounded-full border-4 border-white shadow-sm"></div>
                      <h4 className="font-bold text-xl text-gray-900">Stage 3: Claim and Defence</h4>
                      <p className="text-gray-600">The lender files its claim, and you file your defence by the dates set. You can add a claim of your own if you have one.</p>
                    </div>
                    <div className="relative pl-8">
                      <div className="absolute -left-3 top-0 w-6 h-6 bg-[#D2A02A] rounded-full border-4 border-white shadow-sm"></div>
                      <h4 className="font-bold text-xl text-gray-900">Stage 4: Evidence and Hearings</h4>
                      <p className="text-gray-600">Both sides file documents. Loan cases are often heard by video call and decided mainly on written papers.</p>
                    </div>
                    <div className="relative pl-8">
                      <div className="absolute -left-3 top-0 w-6 h-6 bg-[#D2A02A] rounded-full border-4 border-white shadow-sm"></div>
                      <h4 className="font-bold text-xl text-gray-900">Stage 5: The Award</h4>
                      <p className="text-gray-600">The arbitrator gives a written decision. The limit is 12 months from the date the claim and the defence are complete, and both sides can agree to add up to six months.</p>
                    </div>
                  </div>
                </section>

                {/* Section: Section 34 Challenge */}
                <section id="section-34-challenge" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">What If the Award Is Unfair? Challenging It Under Section 34</h2>
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    You can ask the court to set aside an award under Section 34 within 3 months of receiving it. The court can allow up to 30 more days for a good reason. It will not hear the whole case again, and disagreeing with the result is not enough. Points that can support a challenge include:
                  </p>
                  <ul className="grid md:grid-cols-2 gap-4">
                    <li className="flex items-center bg-gray-50 p-4 rounded-lg border border-gray-100">
                      <span className="text-[#D2A02A] mr-3 font-bold text-xl">✓</span> Arbitrator chosen by the lender alone
                    </li>
                    <li className="flex items-center bg-gray-50 p-4 rounded-lg border border-gray-100">
                      <span className="text-[#D2A02A] mr-3 font-bold text-xl">✓</span> Notice not properly served
                    </li>
                    <li className="flex items-center bg-gray-50 p-4 rounded-lg border border-gray-100">
                      <span className="text-[#D2A02A] mr-3 font-bold text-xl">✓</span> Award violates public policy
                    </li>
                    <li className="flex items-center bg-gray-50 p-4 rounded-lg border border-gray-100">
                      <span className="text-[#D2A02A] mr-3 font-bold text-xl">✓</span> Fraud or corruption
                    </li>
                    <li className="flex items-center bg-gray-50 p-4 rounded-lg border border-gray-100">
                      <span className="text-[#D2A02A] mr-3 font-bold text-xl">✓</span> Arbitrator exceeded authority
                    </li>
                    <li className="flex items-center bg-gray-50 p-4 rounded-lg border border-gray-100">
                      <span className="text-[#D2A02A] mr-3 font-bold text-xl">✓</span> No fair chance to present your case
                    </li>
                  </ul>
                  <p className="text-lg leading-relaxed mt-6 text-gray-700">
                    Filing the challenge does not put the award on hold. You must ask for a stay separately under Section 36, and the court can ask you to deposit money first. Until a stay is granted, the lender can go ahead with enforcement.
                  </p>
                </section>

                {/* Section: Leveraging Settlement */}
                <section id="leveraging-settlement" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Settling the Loan During Arbitration</h2>
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    You can ask for a settlement at any stage of the case, and the lender decides whether to agree. A clear reply and honest proof of hardship help, because they show both what you dispute and what you can pay.
                  </p>
                  <div className="bg-blue-900 text-white p-8 rounded-3xl shadow-xl">
                    <h3 className="text-2xl font-bold mb-4 text-[#D2A02A]">What a Settlement Looks Like</h3>
                    <p className="text-lg opacity-90 leading-relaxed">
                      In a <strong>One-Time Settlement (OTS)</strong>, the lender accepts less than the full amount and closes the account. There is no fixed percentage, and no one can promise you one. Get a signed letter with the amount, the payment dates and a line saying that the arbitration will be withdrawn. Your credit report will show the account as 'Settled'.
                    </p>
                  </div>
                </section>

                {/* Section: Rights and Protections */}
                <section id="rights-and-protections" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Your Rights as a Borrower</h2>
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    An arbitration notice does not take away your protection against harassment. You still have these rights:
                  </p>
                  <div className="grid md:grid-cols-2 gap-6 mb-8 text-sm md:text-base">
                    <div className="p-5 bg-gray-50 rounded-xl border border-gray-100 shadow-sm">
                      <h5 className="font-bold text-gray-900 mb-2 underline decoration-[#D2A02A] decoration-2">Freedom From Harassment</h5>
                      <p className="text-gray-600">Recovery agents may call or visit only between 8 am and 7 pm, and they cannot threaten or abuse you. The bank may still contact you about the loan after you hire a lawyer.</p>
                    </div>
                    <div className="p-5 bg-gray-50 rounded-xl border border-gray-100 shadow-sm">
                      <h5 className="font-bold text-gray-900 mb-2 underline decoration-[#D2A02A] decoration-2">Right to Privacy</h5>
                      <p className="text-gray-600">Agents cannot harass or shame you in front of your relatives, references or co-workers. Keep messages and call logs, and complain to the lender first.</p>
                    </div>
                    <div className="p-5 bg-gray-50 rounded-xl border border-gray-100 shadow-sm">
                      <h5 className="font-bold text-gray-900 mb-2 underline decoration-[#D2A02A] decoration-2">Right to a Fair Hearing</h5>
                      <p className="text-gray-600">The arbitrator must give you a fair chance to present your side, including your reasons for disputing the amount.</p>
                    </div>
                    <div className="p-5 bg-gray-50 rounded-xl border border-gray-100 shadow-sm">
                      <h5 className="font-bold text-gray-900 mb-2 underline decoration-[#D2A02A] decoration-2">Right to Official Records</h5>
                      <p className="text-gray-600">You are entitled to copies of what the lender files with the arbitrator, and to a signed copy of the award.</p>
                    </div>
                  </div>
                </section>

                {/* Section: Why AMA Legal */}
                <section id="why-ama-legal" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">How AMA Legal Solutions Helps</h2>
                  <p className="text-lg leading-relaxed mb-8 text-gray-700">
                    We are a law firm in Gurugram. We represent borrowers in loan disputes, arbitration and settlement.
                  </p>
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="group bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                      <div className="text-5xl mb-6 grayscale group-hover:grayscale-0 transition-all">🎯</div>
                      <h4 className="text-xl font-bold mb-3 text-gray-900">A Reply Based on Your Papers</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">We read your notice, agreement and statements before we write anything.</p>
                    </div>
                    <div className="group bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                      <div className="text-5xl mb-6 grayscale group-hover:grayscale-0 transition-all">🛑</div>
                      <h4 className="text-xl font-bold mb-3 text-gray-900">Help With Harassment</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">We write to the lender, and help you complain to the RBI Ombudsman if agents break the rules.</p>
                    </div>
                    <div className="group bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                      <div className="text-5xl mb-6 grayscale group-hover:grayscale-0 transition-all">💰</div>
                      <h4 className="text-xl font-bold mb-3 text-gray-900">Settlement Support</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">We prepare your proposal and check the settlement letter before you pay. The lender decides the amount.</p>
                    </div>
                  </div>
                </section>

                {/* Section: Pan India Availability */}
                <section id="pan-india-availability" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Serving Clients Across India Online</h2>
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    Our office is in Gurugram. We work with clients across India by phone, email and video call. Many arbitration hearings are also held online, so you may not need to travel.
                  </p>
                  <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
                    <h5 className="font-bold text-lg mb-4 text-center text-gray-700">Cities We Serve</h5>
                    <div className="h-40 overflow-y-auto pr-4 text-xs md:text-sm text-gray-500 leading-loose scrollbar-thin scrollbar-thumb-[#D2A02A]">
                      <span className="font-bold text-gray-900">Metros & Tier 1:</span> Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad, Ahmedabad, Pune. <br/>
                      <span className="font-bold text-gray-900">Uttar Pradesh:</span> Lucknow, Kanpur, Ghaziabad, Agra, Varanasi, Meerut, Prayagraj, Bareilly, Aligarh, Moradabad, Saharanpur, Gorakhpur, Firozabad, Jhansi, Muzaffarnagar. <br/>
                      <span className="font-bold text-gray-900">Maharashtra:</span> Nagpur, Thane, Nashik, Kalyan-Dombivli, Vasai-Virar, Aurangabad, Navi Mumbai, Solapur, Amravati, Nanded, Kolhapur, Akola, Sangli. <br/>
                      <span className="font-bold text-gray-900">Gujarat:</span> Surat, Vadodara, Rajkot, Bhavnagar, Jamnagar, Junagadh, Gandhinagar, Anand, Bharuch. <br/>
                      <span className="font-bold text-gray-900">South India:</span> Visakhapatnam, Vijayawada, Guntur, Nellore, Kurnool, Rajahmundry, Tirupati, Mysore, Hubli-Dharwad, Mangalore, Belgaum, Gulbarga, Coimbatore, Madurai, Tiruchirappalli, Salem, Tirunelveli, Kochi, Thiruvananthapuram, Kozhikode. <br/>
                      <span className="font-bold text-gray-900">Rajasthan & Punjab:</span> Jaipur, Jodhpur, Kota, Bikaner, Ajmer, Udaipur, Ludhiana, Amritsar, Jalandhar, Patiala, Bathinda. <br/>
                      <span className="font-bold text-gray-900">East & Central:</span> Patna, Gaya, Bhagalpur, Muzaffarpur, Ranchi, Jamshedpur, Dhanbad, Bokaro, Raipur, Bhilai, Bilaspur, Bhopal, Indore, Jabalpur, Gwalior, Ujjain, Sagar. <br/>
                      <span className="font-bold text-gray-900">Uttarakhand & HP:</span> Dehradun, Haridwar, Roorkee, Haldwani, Shimla, Dharamshala. <br/>
                      <span className="font-bold text-gray-900">Other States:</span> Jammu, Srinagar, Guwahati, Agartala, Shillong, Imphal, Aizawl, Kohima, Gangtok, Panaji.
                    </div>
                  </div>
                </section>

                {/* Section: FAQs */}
                <section id="frequently-asked-questions" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions on Arbitration Defense</h2>
                  <div className="grid gap-4">
                    {faqs.map((faq, index) => (
                      <div key={index} className="group bg-gray-50 rounded-2xl p-6 border border-transparent hover:border-[#D2A02A] hover:bg-white transition-all duration-300">
                        <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-start">
                          <span className="text-[#D2A02A] mr-3 mt-1">Q.</span>
                          {faq.question}
                        </h3>
                        <p className="text-gray-700 leading-relaxed pl-7">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Final CTA Section */}
                <section className="bg-gradient-to-r from-[#1a202c] via-[#2d3748] to-[#1a202c] rounded-[2rem] p-8 md:p-20 text-center text-white relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                  <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                      </pattern>
                      <rect width="100" height="100" fill="url(#grid)" />
                    </svg>
                  </div>
                  <div className="relative z-10 max-w-4xl mx-auto">
                    <h2 className="text-2xl md:text-5xl font-bold mb-6 leading-tight">Your Financial Future Matters More Than a Legal Notice.</h2>
                    <p className="text-base md:text-xl opacity-80 mb-12 font-light leading-relaxed">
                      If you have received a notice, start with the dates and the name of the arbitrator. We can review the papers and explain your options.
                    </p>
                    <div className="flex flex-col md:flex-row gap-6 justify-center">
                      <Link href="/contact" className="contents">
                        <button className="bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-4 px-12 rounded-full transition-all transform hover:scale-105 shadow-[0_10px_20px_rgba(210,160,42,0.3)] text-lg">
                          Get a Free Legal Case Review Today
                        </button>
                      </Link>
                      <a href="tel:+918700343611" className="contents">
                        <button className="bg-white/10 backdrop-blur-md border-2 border-white/20 hover:bg-white/20 text-white font-bold py-4 px-12 rounded-full transition-all text-lg shadow-xl">
                          Urgent Helpline: +91-8700343611
                        </button>
                      </a>
                    </div>
                    <div className="mt-12 flex flex-wrap justify-center gap-8 opacity-60 text-xs md:text-sm uppercase tracking-[0.2em]">
                      <span>Gurugram Office</span>
                      <span>•</span>
                      <span>Clients Across India</span>
                      <span>•</span>
                      <span>Open Daily, 10 am to 7:30 pm</span>
                    </div>
                  </div>
                </section>

              </div>
            </div>

            {/* Sidebar */}
            <div className="hidden lg:block space-y-8 sticky top-24">
                {/* Contact Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Urgent Arbitration Help?</h3>
                  <p className="text-gray-600 mb-6 text-sm">
                    Speak to our senior arbitration defense lawyers today.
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

                {/* Quick Links */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Related Services</h3>
                  <ul className="space-y-3 text-sm">
                    <li>
                      <Link href="/services/loan-settlement" className="text-gray-600 hover:text-[#D2A02A] flex items-center">
                        <span className="mr-2">›</span> Loan Settlement
                      </Link>
                    </li>
                    <li>
                      <Link href="/rbi-new-recovery-guidelines-july-2026" className="text-gray-600 hover:text-[#D2A02A] flex items-center">
                        <span className="mr-2">›</span> RBI Recovery Rules
                      </Link>
                    </li>
                    <li>
                      <Link href="/loan-recovery-agent-harassment-complaint-online" className="text-gray-600 hover:text-[#D2A02A] flex items-center">
                        <span className="mr-2">›</span> Stop Agent Harassment
                      </Link>
                    </li>
                    <li>
                      <Link href="/services/civil" className="text-gray-600 hover:text-[#D2A02A] flex items-center">
                        <span className="mr-2">›</span> Civil Litigation
                      </Link>
                    </li>
                  </ul>
                  
                  {/* App Store Links */}
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <p className="text-sm font-semibold mb-3" style={{ color: 'rgba(210, 158, 13, 0.8)' }}>Download Our App Today</p>
                    <div className="flex flex-col gap-3">
                      <Link 
                        href="https://play.google.com/store/apps/details?id=com.ama.ama_legal_solutions" 
                        target="_blank"
                        className="hover:opacity-80 transition-opacity"
                      >
                        <Image 
                          src="/newAssets/appstore.svg" 
                          alt="Get it on Google Play" 
                          width={130} 
                          height={36}
                          className="w-full h-auto max-w-[130px]"
                        />
                      </Link>
                      <Link 
                        href="https://apps.apple.com/in/app/ama-legal-solutions/id6755156186" 
                        target="_blank"
                        className="hover:opacity-80 transition-opacity"
                      >
                        <Image 
                          src="/newAssets/playstore.svg" 
                          alt="Download on App Store" 
                          width={130} 
                          height={36}
                          className="w-full h-auto max-w-[130px]"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
            </div>
          </div>
          
          {/* Banks Grid */}
          <div className="mt-16">
            <section className="my-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
                Banks & Apps we handle Arbitration Defense against
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                <Link 
                  href="/services/loan-settlement/sbi-bank"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">SBI</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/hdfc-bank"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">HDFC</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/icici-bank"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">ICICI</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/kotak-mahindra"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Kotak Mahindra</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/idfc-bank"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">IDFC</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/yes-bank"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Yes Bank</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/bajaj-finserv"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Bajaj Finserv</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/axis-bank"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Axis Bank</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/bank-of-baroda"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Bank of Baroda</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/hero-fincorp"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Hero Fincorp</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/aditya-birla"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Aditya Birla</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/poonawalla-fincorp"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Poonawalla Fincorp</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/tata-capital"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Tata Capital</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/federal-bank"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Federal Bank</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/payu-finance"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">PayU Finance</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/krazybee"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">KrazyBee</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/au-small-finance"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">AU Small Finance Bank</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/northern-arc"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Northern Arc</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/dmi-finance"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">DMI Finance</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/piramal-finance"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Piramal Finance</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/dbs-bank"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">DBS Bank</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/south-indian-bank"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">South Indian Bank</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/si-creva"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Si Creva (Kissht/Ring)</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/stashfin"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Stashfin</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/l-and-t-finance"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">L&T Finance</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/american-express"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">American Express</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/standard-chartered"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Standard Chartered</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/true-credits"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">True Credits (TrueBalance)</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/moneyview"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Moneyview</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/vivriti-capital"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Vivriti Capital</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/kisetsu-saison-finance"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Kisetsu Saison Finance</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/indusind-bank"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">IndusInd Bank</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/smfg-india-credit"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">SMFG India Credit</span>
                </Link>
                <Link 
                  href="/services/loan-settlement/fibe"
                  className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:shadow-lg transition-all duration-300 hover:shadow-[#D2A02A]/20 hover:border-[#D2A02A]/30 hover:bg-[#D2A02A]/5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D2A02A]/30 focus:ring-offset-2"
                >
                  <span className="text-gray-800 font-medium text-sm leading-tight block">Fibe (EarlySalary)</span>
                </Link>
              </div>
              <div className="mt-8 text-center">
                <p className="text-lg text-gray-700">
                  Our arbitration defense services are available for all major banks and fintech lenders in India
                </p>
              </div>
            </section>
          </div>

          <div className="mt-16">
            <GenericStatesGrid 
              serviceName="Arbitration Defense" 
              servicePath="arbitration" 
            />
          </div>
        </div>
      </div>
    </>
  );
}
