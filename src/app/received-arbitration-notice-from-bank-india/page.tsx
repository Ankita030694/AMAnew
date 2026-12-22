import Link from "next/link";
import Image from "next/image";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArbitrationHelpBox from "@/components/ArbitrationHelpBox";
import ArbitrationTimeLimits from "@/components/ArbitrationTimeLimits";

// JSON-LD schemas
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
      "name": "Received Arbitration Notice from Bank India",
      "item": "https://www.amalegalsolutions.com/received-arbitration-notice-from-bank-india"
    }
  ]
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Received Arbitration Notice from Bank in India? Complete Legal Guide",
  "description": "Received an arbitration notice from a bank in India? Check if it is genuine, see your time limits, and learn how to reply, object and settle.",
  "image": "https://www.amalegalsolutions.com/services/3.png",
  "author": {
    "@type": "Person",
    "name": "Anuj Anand Malik",
    "url": "https://www.amalegalsolutions.com/author/anuj-anand-malik",
    "image": "https://www.amalegalsolutions.com/anujbhiya.png"
  },
  "publisher": {
    "@type": "Organization",
    "name": "AMA Legal Solutions",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.amalegalsolutions.com/ama-legal-solutions-logo.png"
    }
  },
  "datePublished": "2026-06-29",
  "dateModified": "2026-12-22"
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What should I do first when I receive an arbitration notice from a bank?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Note the date you received it, then check who sent it, the amount claimed and who chose the arbitrator. Reply in writing. You have 30 days from receiving the notice to agree on an arbitrator, and 15 days to object once you learn who has been appointed."
      }
    },
    {
      "@type": "Question",
      "name": "Can the bank legally appoint a sole arbitrator without my consent?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. The Supreme Court held in Perkins Eastman (2019), and again in Bhadra International (January 2026), that a party with a stake in the result cannot appoint the sole arbitrator alone. Only your written agreement, given after the dispute has started, can cure it."
      }
    },
    {
      "@type": "Question",
      "name": "What happens if I simply ignore the arbitration notice?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The arbitrator can go ahead and pass an award without hearing you. After the time to challenge it has passed, the bank can ask a court to attach your bank accounts, property or part of your salary. A short written reply is far safer than silence."
      }
    },
    {
      "@type": "Question",
      "name": "How much does it cost to fight an arbitration case in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on the amount claimed and the stage. A reply to a notice is less work than a full defence or a court challenge. Ask the lawyer to put the total fee, what it covers and the taxes in writing. The arbitrator also decides who pays the cost of the arbitration."
      }
    },
    {
      "@type": "Question",
      "name": "Is it possible to settle the loan after arbitration has started?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, at any stage, if the lender agrees. The arbitrator must then end the case, and can record your settlement as an award on agreed terms if both sides ask. Keep replying until you have the settlement in writing, because talks do not pause the case."
      }
    },
    {
      "@type": "Question",
      "name": "Does an arbitration notice mean there is a criminal case against me?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Arbitration is a civil process, and being unable to repay a loan is not a crime. A bounced cheque or a failed auto-debit is different, because the lender can file a separate criminal complaint for it."
      }
    },
    {
      "@type": "Question",
      "name": "Can I challenge the arbitral award if I lost the case?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Apply to a court under Section 34 of the Arbitration Act within 3 months of receiving the award. The court can allow up to 30 more days for a good reason. It will not hear the whole case again, so raise your objections early."
      }
    }
  ]
};

export const metadata = {
  title: "Received Arbitration Notice from Bank? What To Do",
  description: "Received an arbitration notice from a bank in India? Check if it is genuine, see your time limits, and learn how to reply, object and settle.",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  keywords: [
    "Received arbitration notice from bank India",
    "Arbitration notice for personal loan default",
    "Credit card arbitration notice from bank",
    "Arbitration notice under loan agreement",
    "Arbitration notice for unpaid credit card dues",
    "How to reply to arbitration notice from bank in India",
    "Bank arbitration notice for loan recovery",
    "Arbitration notice from NBFC",
    "Arbitration proceedings for loan default",
    "Personal loan dispute arbitration lawyer",
    "ICICI Bank arbitration notice",
    "HDFC Bank arbitration notice",
    "SBI arbitration notice",
    "Axis Bank arbitration notice",
    "Kotak Mahindra Bank arbitration notice",
    "loan settlement"
  ],
  alternates: {
    canonical: 'https://www.amalegalsolutions.com/received-arbitration-notice-from-bank-india',
  },
};

export default function ArbitrationNoticePage() {
  const tocSections = [
    { id: "genuine-or-scare-tactic", title: "Is Your Bank Arbitration Notice Genuine or a Scare Tactic?" },
    { id: "verify-arbitrator", title: "How to Verify the Arbitrator's Details" },
    { id: "legal-steps", title: "The Exact Legal Steps to Reply to an Arbitration Notice in India" },
    { id: "time-limits", title: "Time Limits" },
    { id: "drafting-objection", title: "Drafting Your Objection to the Sole Arbitrator" },
    { id: "statement-of-defense", title: "Filing Your Statement of Defense" },
    { id: "ignore-proceedings", title: "What Happens If You Ignore the Arbitration Proceedings?" },
    { id: "settle-during-arbitration", title: "How to Settle Your Loan During the Arbitration Process" },
    { id: "timeline-costs", title: "Timeline and Costs Involved in Bank Arbitration" },
    { id: "expert-advice", title: "Handling Credit Card Arbitration Notices" },
    { id: "faqs", title: "Frequently Asked Questions" },
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Received Arbitration Notice from Bank India", href: "/received-arbitration-notice-from-bank-india" },
  ];

  return (
    <>
      {/* Plain script tags so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <main className="bg-gray-50 min-h-screen font-sans text-gray-800">
        <header className="relative bg-[#1a202c] text-white">
          <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
          <div className="relative z-20 container mx-auto px-4 py-12 md:py-32 text-center">
            <h1 className="text-2xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight mt-10">
              Received Arbitration Notice from <span className="text-[#D2A02A]">Bank in India?</span> Complete Legal Guide
            </h1>
            <p className="text-sm md:text-xl mb-6 md:mb-10 max-w-3xl mx-auto text-gray-200">
              Check whether the notice is genuine, see how long you have, and learn how to reply, object to the arbitrator and ask for a settlement.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/contact">
                <button className="bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-lg w-full sm:w-auto">
                  Get Immediate Legal Help
                </button>
              </Link>
              <a href="https://wa.me/919289622596" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-lg w-full sm:w-auto">
                <svg className="w-5 h-5 md:w-6 md:h-6 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.437-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 max-w-[1600px] py-8">
          <Breadcrumbs items={breadcrumbItems} />
          
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_280px] gap-8 items-start">
            <nav className="hidden lg:block sticky top-24">
              <TableOfContents sections={tocSections} orientation="vertical" />
            </nav>

            <article className="min-w-0 bg-white p-3 md:p-12 rounded-2xl shadow-sm space-y-6 md:space-y-12">
              <nav className="lg:hidden mb-6 sticky top-20 z-10">
                <TableOfContents sections={tocSections} />
              </nav>

              <section className="scroll-mt-32">
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700 font-medium">
                  If you have received an arbitration notice for an unpaid personal loan or credit card, reply in writing as soon as you can. You have 30 days from receiving the notice to agree on an arbitrator, and a written challenge to an arbitrator is due within 15 days of learning about the appointment.
                </p>

                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  The notice means the bank or NBFC wants a private arbitrator to decide what you owe, using the arbitration clause in your loan or card agreement. It is not a court order, and nothing has been decided yet. But the final decision, called an award, can be enforced like a court decree.
                </p>

                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  The arbitrator has to be neutral. If the bank alone chose the person, the appointment is invalid under Section 12(5) of the <a href="https://indiankanoon.org/doc/1306164/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Arbitration Act</a>, unless you agree to it in writing after the dispute has started. Object early, because the time limits are short.
                </p>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  This guide takes the steps in order. If you mainly want to close the loan, start with <Link href="/bank-arbitration-settlement" className="text-[#D2A02A] hover:underline font-semibold">bank arbitration settlement</Link>.
                </p>
              </section>

              <ArbitrationHelpBox />

              {/* Section 1: Genuine or Scare Tactic */}
              <section id="genuine-or-scare-tactic" className="scroll-mt-32">
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Is Your Bank Arbitration Notice Genuine or a Scare Tactic?</h2>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  Some letters from collection agencies are written to look like legal notices. Others are real and start a case. Judge a notice by what it says, not by how it looks or how it arrived.
                </p>

                {/* Section Type: Warning signs vs genuine signs */}
                <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                    <h4 className="text-red-800 font-bold text-xl mb-3 flex items-center">
                      <span className="mr-2 text-2xl">❌</span> Warning Signs
                    </h4>
                    <p className="text-gray-700">
                      It threatens immediate arrest or a police visit. It asks for money into a person's account or UPI ID. It gives no account number, arbitration clause or arbitrator's name.
                    </p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                    <h4 className="text-green-800 font-bold text-xl mb-3 flex items-center">
                      <span className="mr-2 text-2xl">✅</span> Signs It Is Genuine
                    </h4>
                    <p className="text-gray-700">
                      It names the lender, your account and the arbitration clause in your agreement. It names an arbitrator, institution or platform you can contact. The bank confirms it when you call the number on its own website or your card.
                    </p>
                  </div>
                </div>

                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  A genuine notice can come by post, email or WhatsApp. Some lenders use online arbitration platforms. If you are unsure, treat it as real until it is checked. The time limits run either way.
                </p>
              </section>

              {/* Section 2: Verify Arbitrator */}
              <section id="verify-arbitrator" className="scroll-mt-32">
                <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">How to Verify the Arbitrator's Details</h3>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  Find out who chose the arbitrator. If the notice does not say, ask the bank in writing. If the case is on an online platform, ask who chose the platform too.
                </p>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  The law requires an arbitrator to disclose in writing anything that could raise doubts about their independence, such as past work with the bank. Ask for this disclosure, look up the name and note any link you find. If there is a real doubt, object in writing within 15 days of learning about it.
                </p>
              </section>

              {/* Section 3: Legal Steps */}
              <section id="legal-steps" className="scroll-mt-32">
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">The Exact Legal Steps to Reply to an Arbitration Notice in India</h2>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  Two time limits matter first. You have 30 days from receiving the notice to agree on an arbitrator, and 15 days to challenge one after you learn of the appointment. If the notice gives an earlier date, reply by that date to be safe.
                </p>

                {/* Section Type: Legal Process Map */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 md:p-8 my-8 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-full bg-[#D2A02A]"></div>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Legal Process Map: Replying to the Notice</h3>
                  
                  <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
                    
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-[#D2A02A] text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">1</div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-gray-200 bg-gray-50 shadow-sm">
                        <h4 className="font-bold text-lg text-gray-900 mb-1">Read the Notice</h4>
                        <p className="text-gray-700 text-sm">Note the date you received it, the amount claimed, the agreement it refers to and who chose the arbitrator.</p>
                      </div>
                    </div>
                    
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-[#1a202c] text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">2</div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-gray-200 bg-gray-50 shadow-sm">
                        <h4 className="font-bold text-lg text-gray-900 mb-1">Get the Reply Checked</h4>
                        <p className="text-gray-700 text-sm">You can reply yourself. Ask a lawyer to check it if the amount is large, the claim looks wrong or an account has been frozen. Be accurate about what you borrowed and paid.</p>
                      </div>
                    </div>

                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-[#D2A02A] text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">3</div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-gray-200 bg-gray-50 shadow-sm">
                        <h4 className="font-bold text-lg text-gray-900 mb-1">Send the Formal Objection</h4>
                        <p className="text-gray-700 text-sm">If the bank alone chose the arbitrator, say in writing that you do not agree, under Section 12(5). Send it to the bank and the arbitrator, and keep proof.</p>
                      </div>
                    </div>

                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-[#1a202c] text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">4</div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-gray-200 bg-gray-50 shadow-sm">
                        <h4 className="font-bold text-lg text-gray-900 mb-1">Ask for a Settlement</h4>
                        <p className="text-gray-700 text-sm">If you want to settle, send a written proposal with proof of hardship. Keep replying to the case while you wait.</p>
                      </div>
                    </div>

                  </div>
                </div>

                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  A phone call to customer care does not count as a reply. You can call to check that the notice is genuine, but put your answer in writing by email or registered post and keep a copy.
                </p>
              </section>

              {/* Time limits under the Arbitration Act */}
              <section id="time-limits" className="scroll-mt-32">
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Time Limits at Each Stage</h2>
                <ArbitrationTimeLimits lender="a bank in India" />
              </section>

              {/* Section 4: Drafting Objection */}
              <section id="drafting-objection" className="scroll-mt-32">
                <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Drafting Your Objection to the Sole Arbitrator</h3>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  The Supreme Court held in <em>Perkins Eastman Architects DPC v. HSCC (India) Ltd.</em> (2019) that a party with a stake in the result cannot appoint the sole arbitrator. In <a href="https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Bhadra International</a> (5 January 2026), it held that such an appointment is invalid from the start, and that attending the hearings does not cure it.
                </p>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  In your letter, say that you do not agree to the arbitrator and why. Ask for someone chosen by both sides. If you cannot agree within 30 days, either side can ask the court to appoint one under Section 11. The objection does not cancel the loan or stop the case by itself. If the arbitrator continues, you can apply to a court under Section 14.
                </p>
              </section>

              {/* Section 5: Statement of Defense */}
              <section id="statement-of-defense" className="scroll-mt-32">
                <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Filing Your Statement of Defense</h3>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  Once a case goes ahead, you file a statement of defence by the date the arbitrator sets. Say which parts of the claim you accept and which you dispute. List missing payments, charges you do not recognise and interest you cannot explain. For loans other than credit cards, <a href="https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13140" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">RBI rules</a> do not let a bank add penal interest to the loan rate or charge interest on penal charges.
                </p>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  Attach proof, such as bank statements, payment receipts and your emails to the bank. If illness or job loss caused the default, add those papers too, because they help with a settlement. Hardship does not cancel the debt. For the lawful ways a case can end, see how to <Link href="/bank-arbitration-notice-lawyer-india" className="text-[#D2A02A] hover:underline font-semibold">stop bank arbitration proceedings</Link>.
                </p>
              </section>

              {/* Section 6: Ignore Proceedings */}
              <section id="ignore-proceedings" className="scroll-mt-32">
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">What Happens If You Ignore the Arbitration Proceedings?</h2>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  The case goes on without you. Section 25 of the Act says your silence is not an admission of the claim. But the arbitrator can decide on the bank's evidence alone, and can treat your right to file a defence as lost.
                </p>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  The result is called an ex-parte award. You have 3 months from receiving it to challenge it in court. After that, the bank can ask a court to enforce it like a court decree.
                </p>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  The court can attach your bank accounts, property or part of your salary. The first ₹1,000 and two-thirds of the rest of your salary are <a href="https://lawrato.com/indian-kanoon/cpc/section-60" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">protected by law</a>. The bank cannot do this on its own.
                </p>
              </section>

              {/* Section 7: Settle During Arbitration */}
              <section id="settle-during-arbitration" className="scroll-mt-32">
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">How to Settle Your Loan During the Arbitration Process</h2>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  You can ask for a One-Time Settlement (OTS) at any stage. The bank accepts less than the full amount and closes the account, but it does not have to agree. There is no fixed percentage, and no one can promise you one.
                </p>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  Send a written proposal that says what you can pay and by when, with proof of hardship. Offer only what you can really arrange. Keep replying to the case while you talk, because negotiations do not pause it.
                </p>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  The same steps apply to an <Link href="/arbitration-for-icici-bank" className="text-[#D2A02A] hover:underline font-semibold">ICICI Bank arbitration notice</Link>, an <Link href="/arbitration-for-hdfc-bank" className="text-[#D2A02A] hover:underline font-semibold">HDFC Bank arbitration notice</Link>, an <Link href="/arbitration-for-sbi-bank" className="text-[#D2A02A] hover:underline font-semibold">SBI arbitration notice</Link>, an <Link href="/arbitration-for-axis-bank" className="text-[#D2A02A] hover:underline font-semibold">Axis Bank arbitration notice</Link> or a <Link href="/arbitration-for-kotak-mahindra-bank" className="text-[#D2A02A] hover:underline font-semibold">Kotak Mahindra Bank arbitration notice</Link>. If you reach a <strong>loan settlement</strong>, get a signed letter that gives the amount and the dates, and says the arbitration will be withdrawn. The arbitrator must then end the case. If both sides ask, the settlement can be recorded as an award on agreed terms, which binds both of you.
                </p>
              </section>

              {/* Section 8: Timeline and Costs */}
              <section id="timeline-costs" className="scroll-mt-32">
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Timeline and Costs Involved in Bank Arbitration</h2>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  Every case moves at its own speed. The arbitrator sets most of the dates, so use this as the order of events and not a calendar.
                </p>

                {/* Section Type: Timeline */}
                <div className="my-8 ml-4 border-l-4 border-[#D2A02A] pl-6 space-y-8">
                  <div className="relative">
                    <span className="absolute -left-9 top-1 w-5 h-5 rounded-full bg-[#1a202c] border-4 border-white shadow"></span>
                    <h4 className="text-lg font-bold text-gray-900">Stage 1: The Notice</h4>
                    <p className="text-gray-700 mt-2 text-sm md:text-base">The lender asks for arbitration. You have 30 days to agree on an arbitrator, and 15 days to object once you know who was appointed.</p>
                  </div>
                  <div className="relative">
                    <span className="absolute -left-9 top-1 w-5 h-5 rounded-full bg-[#1a202c] border-4 border-white shadow"></span>
                    <h4 className="text-lg font-bold text-gray-900">Stage 2: First Hearing</h4>
                    <p className="text-gray-700 mt-2 text-sm md:text-base">The arbitrator sets the dates for papers and hearings. An objection to the arbitrator's power to decide goes in under Section 16, no later than your defence.</p>
                  </div>
                  <div className="relative">
                    <span className="absolute -left-9 top-1 w-5 h-5 rounded-full bg-[#1a202c] border-4 border-white shadow"></span>
                    <h4 className="text-lg font-bold text-gray-900">Stage 3: Claim and Defence</h4>
                    <p className="text-gray-700 mt-2 text-sm md:text-base">The bank files its claim, and you file your defence with proof. You can add a claim of your own if you have one.</p>
                  </div>
                  <div className="relative">
                    <span className="absolute -left-9 top-1 w-5 h-5 rounded-full bg-[#1a202c] border-4 border-white shadow"></span>
                    <h4 className="text-lg font-bold text-gray-900">Stage 4: Evidence and Award</h4>
                    <p className="text-gray-700 mt-2 text-sm md:text-base">Both sides file documents, and the arbitrator gives a written award. The limit is 12 months from the date the claim and the defence are complete, and both sides can agree to add up to six months.</p>
                  </div>
                </div>

                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  The arbitrator decides who pays the cost of the arbitration, and it can be added to the award. Your own cost depends on the stage and the amount claimed. Ask your lawyer to put the total fee and what it covers in writing.
                </p>
              </section>

              {/* Section 9: Expert Advice */}
              <section id="expert-advice" className="scroll-mt-32">
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Handling Credit Card Arbitration Notices</h2>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  A <Link href="/credit-card-arbitration-notice-from-bank" className="text-[#D2A02A] hover:underline font-semibold">credit card arbitration notice from a bank</Link> follows the same steps, but the amount needs a closer look. Interest is charged on the unpaid balance every month, so the claim can be much larger than what you spent.
                </p>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  Ask for every statement since the first missed payment. Check the interest rate against your card terms, and look for payments that were not counted and fees you do not recognise. List each entry you dispute.
                </p>
                <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                  A large claim is not always a correct one, and you do not have to pay it all at once to reply. Answer within the time limit, state what you dispute, and put any settlement request in writing. No one can promise you a discount in advance.
                </p>
              </section>

            </article>

            <aside className="space-y-8">
              {/* Author Bio */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-2 border-[#D2A02A]">
                  <Image src="/anujbhiya.png" alt="Anuj Anand Malik Legal Expert" fill className="object-cover" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Anuj Anand Malik</h3>
                <p className="text-sm text-[#D2A02A] font-semibold mb-3">Advocate & Founder</p>
                <p className="text-gray-600 text-sm mb-4">
                  Represents borrowers in arbitration, One-Time Settlements (OTS) and other disputes with banks and NBFCs.
                </p>
                <Link href="/author/anuj-anand-malik" className="text-[#1a202c] font-semibold text-sm hover:underline">
                  View Profile →
                </Link>
              </div>

              {/* CTA Widget */}
              <div className="bg-[#1a202c] text-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold mb-3">Need Help With Your Notice?</h3>
                <p className="text-gray-300 text-sm mb-6">We can check your notice, tell you which time limits apply and help you reply.</p>
                <Link href="/contact" className="block w-full bg-[#D2A02A] hover:bg-[#b88a22] text-white text-center font-bold py-3 rounded-xl transition-colors">
                  Contact Us Now
                </Link>
              </div>
            </aside>
          </div>
        </div>

        {/* FAQs */}
        <div id="faqs" className="bg-white py-16 scroll-mt-32">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl md:text-4xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqSchema.mainEntity.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow bg-gray-50">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.name}</h3>
                  <p className="text-gray-700 text-sm md:text-base">{faq.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>
    </>
  );
}
