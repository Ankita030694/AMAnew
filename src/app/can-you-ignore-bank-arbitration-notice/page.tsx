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
      "name": "Can You Ignore a Bank Arbitration Notice?",
      "item": "https://www.amalegalsolutions.com/can-you-ignore-bank-arbitration-notice"
    }
  ]
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Can You Ignore a Bank Arbitration Notice? What Happens Next",
  "description": "Ignoring a bank arbitration notice does not stop the case. See what happens next, how long you have to reply, and what to do after an award.",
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
      "name": "What happens if I completely ignore the bank arbitration notice?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The arbitrator can continue without you and pass an award on the bank's papers alone. Once the time to challenge it has passed, a court can enforce the award like its own decree. Your silence is not treated as admitting the debt, but you can lose the right to file a defence."
      }
    },
    {
      "@type": "Question",
      "name": "Can I go to jail for not responding to an arbitration notice?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Arbitration is a civil process, and an arbitrator cannot send anyone to jail. A bounced cheque or a failed auto-debit is different, because the bank can file a criminal complaint for it. If you get a summons from a criminal court, do not ignore it."
      }
    },
    {
      "@type": "Question",
      "name": "Will my property be attached if the bank wins the arbitration?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It can be, but only through a court. If the award is not paid or challenged in time, the bank can ask a court to enforce it against your bank accounts, property or part of your salary. The law protects some things, such as basic clothing, cooking vessels and bedding, and about two-thirds of your salary."
      }
    },
    {
      "@type": "Question",
      "name": "Can I challenge an ex-parte arbitration award?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Apply to a court under Section 34 of the Arbitration Act within 3 months of receiving the award. The court can allow up to 30 more days for a good reason. Common grounds are that you never received proper notice, or that the bank alone chose the arbitrator."
      }
    },
    {
      "@type": "Question",
      "name": "Is it possible to settle the loan after an arbitration notice is sent?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can propose a One-Time Settlement (OTS) before or after the award, and the bank decides whether to accept. Keep replying to the case while you talk, because negotiations do not pause it. Get the offer in a signed letter before you pay."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need a lawyer to reply to a bank arbitration notice?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, you can reply and take part yourself. A lawyer helps most when the bank chose the arbitrator, the amount looks wrong, your account has been frozen or an award has already been passed."
      }
    }
  ]
};

export const metadata = {
  title: "Can You Ignore a Bank Arbitration Notice? What Happens Next",
  description: "Ignoring a bank arbitration notice does not stop the case. See what happens next, how long you have to reply, and what to do after an award.",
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
    "Can You Ignore a Bank Arbitration Notice?",
    "loan settlement",
    "ex parte arbitration award",
    "bank arbitration process",
    "legal notice from bank",
    "asset attachment bank loan",
    "arbitration and conciliation act 1996"
  ],
  alternates: {
    canonical: 'https://www.amalegalsolutions.com/can-you-ignore-bank-arbitration-notice',
  },
};

export default function CanYouIgnoreBankArbitrationNoticePage() {
  const tocSections = [
    { id: "truth-about-ignoring", title: "The Truth About Ignoring a Bank Arbitration Notice" },
    { id: "why-borrowers-ignore", title: "Why Borrowers Often Choose to Ignore These Legal Notices" },
    { id: "will-you-go-to-jail", title: "Will You Go to Jail for Ignoring an Arbitration Notice?" },
    { id: "ripple-effect", title: "The Ripple Effect on Your Financial Life and CIBIL Score" },
    { id: "timeline-of-events", title: "Timeline of Events After Missing the Arbitration Deadline" },
    { id: "immediate-steps", title: "Immediate Steps to Take Instead of Hiding" },
    { id: "time-limits", title: "Time Limits" },
    { id: "faqs", title: "Frequently Asked Questions" },
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Can You Ignore a Bank Arbitration Notice?", href: "/can-you-ignore-bank-arbitration-notice" },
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
          <div className="relative z-20 container mx-auto px-4 py-12 md:py-32 text-center">
            <h1 className="text-2xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight mt-10">
              Can You Ignore a Bank Arbitration Notice? <span className="text-[#D2A02A]">What's Next</span>
            </h1>
            <p className="text-sm md:text-xl mb-6 md:mb-10 max-w-3xl mx-auto text-gray-200">
              The case goes on without you, and the result can be enforced through a court. See what happens at each stage, and what to do instead.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/contact">
                <button className="bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-lg w-full sm:w-auto">
                  Consult a Defense Expert Today
                </button>
              </Link>
              <a href="https://wa.me/919289622596" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-lg w-full sm:w-auto">
                <svg className="w-5 h-5 md:w-6 md:h-6 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <main className="container mx-auto px-4 max-w-[1600px] py-8">
          <Breadcrumbs items={breadcrumbItems} />
          
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_280px] gap-8 items-start">
            {/* Left Sidebar - TOC (Desktop) */}
            <div className="hidden lg:block sticky top-24">
              <TableOfContents sections={tocSections} orientation="vertical" />
            </div>

            {/* Main Content Area */}
            <article className="min-w-0">
              {/* TOC (Mobile) */}
              <div className="lg:hidden mb-6 sticky top-20 z-10">
                <TableOfContents sections={tocSections} />
              </div>

              <div className="bg-white p-3 md:p-12 rounded-2xl shadow-sm space-y-6 md:space-y-12">
                
                {/* 1. Truth About Ignoring */}
                <section id="truth-about-ignoring" className="scroll-mt-32">
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    No, it is not safe to ignore a bank arbitration notice. The arbitrator can decide the case on the bank's papers alone, and a court can then enforce the decision against your bank accounts, property or part of your salary. You have 30 days to agree on an arbitrator, and 15 days to object once you know who was appointed.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    It is tempting to put the letter away when you cannot pay, or when it did not come from a court. But this is not a collection call. It means the bank wants a private, neutral person, called an arbitrator, to decide what you owe.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    The bank can do this only if you agreed to it. Many loan and card agreements contain an arbitration clause, usually near the end. Check that yours has one, because without it the bank would have to use another route, such as a court.
                  </p>
                  
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">The Truth About Ignoring a Bank Arbitration Notice</h2>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Unless you agreed otherwise, the arbitration starts on the day you receive the notice. It does not wait for your reply. If you do not file a defence or attend, Section 25 of the <a href="https://indiankanoon.org/doc/1306164/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Arbitration Act</a> lets the arbitrator continue and decide on the evidence available.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    The same section says that silence is not an admission of the claim. The bank must still prove its case with the agreement and the account statement. But nobody will point out a missing payment, a wrong charge or a mistake in the interest.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    You can also run out of time. The limit for objecting to an arbitrator is 15 days, and the arbitrator can treat your right to file a defence as lost if you miss the date for it.
                  </p>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">What Happens During an Ex-Parte Proceeding</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    An <strong>ex-parte proceeding</strong> is a hearing where only one side takes part. The arbitrator records that you did not appear and looks at the bank's papers.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    The arbitrator then gives a written decision, called an <strong>ex-parte award</strong>. It can cover the loan balance, interest and the cost of the arbitration. There is no fixed date for it. An award can come well within the 12 months the law allows.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    An award is binding. Once the time to challenge it has passed, Section 36 lets a court enforce it like a court decree. The court will not decide the loan dispute again at that stage.
                  </p>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">The Enforcement of the Arbitral Award</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    To recover the money, the bank applies to a court. This is called an execution petition. The court can attach your bank accounts, vehicle or other property. It can also order your employer to deduct part of your salary.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    There are limits. The first ₹1,000 of your salary and two-thirds of the rest are <a href="https://lawrato.com/indian-kanoon/cpc/section-60" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">protected by law</a>. So are basic household items such as clothing, cooking vessels and bedding.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    The bank cannot do this on its own. It needs a court order, and you can raise objections there. It is much easier to dispute the claim before the award than after it.
                  </p>
                </section>

                <ArbitrationHelpBox />

                {/* 2. Why Borrowers Ignore */}
                <section id="why-borrowers-ignore" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Why Borrowers Often Choose to Ignore These Legal Notices</h2>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Debt is stressful, and a legal notice can feel like one more threat. Here are two common reasons for waiting, and why neither one helps.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    <strong>&ldquo;I have no money, so there is no point.&rdquo;</strong> You do not have to pay anything to reply. A reply puts your dispute about the amount and your objection to the arbitrator on record. You can still ask for a settlement.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    <strong>&ldquo;It is just another recovery call.&rdquo;</strong> Calls from agents and an arbitration notice are separate things. If agents are abusing you, complain to the lender, as our guide on <Link href="/bajaj-recovery-agent-abusing" className="text-[#D2A02A] hover:underline font-semibold">Bajaj recovery agent abuse</Link> explains. For threats from illegal loan apps, see our page on <Link href="/loan-payment-schedule" className="text-[#D2A02A] hover:underline font-semibold">7-day loan app harassment</Link>. Reply to the arbitration notice as well, because blocking the calls does not stop the case.
                  </p>

                  <div className="bg-gray-100 p-6 rounded-xl my-8">
                    <h4 className="text-xl font-bold text-center text-gray-900 mb-6">Ignoring the Notice vs Replying to It</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-white p-5 rounded-lg border-l-4 border-red-500 shadow-sm">
                        <h5 className="font-bold text-red-600 mb-3 flex items-center">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                          If You Ignore It
                        </h5>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li>• The bank's choice of arbitrator goes unchallenged.</li>
                          <li>• Nobody corrects a wrong amount.</li>
                          <li>• An award can be passed without your side.</li>
                          <li>• After the challenge period, a court can enforce it.</li>
                        </ul>
                      </div>
                      <div className="bg-white p-5 rounded-lg border-l-4 border-green-500 shadow-sm">
                        <h5 className="font-bold text-green-600 mb-3 flex items-center">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                          If You Reply in Time
                        </h5>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li>• You can object if the bank alone chose the arbitrator.</li>
                          <li>• You can dispute interest and charges.</li>
                          <li>• The arbitrator has to consider your side.</li>
                          <li>• You can still ask for a settlement, if the bank agrees.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 3. Will You Go to Jail */}
                <section id="will-you-go-to-jail" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Will You Go to Jail for Ignoring an Arbitration Notice?</h2>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    No. Arbitration is a civil process, and an arbitrator cannot order your arrest. Being unable to repay a loan is not a crime. If someone sends you a &ldquo;police warrant&rdquo; on WhatsApp because you missed an arbitration, save the message and complain to the lender.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Missing the arbitration does not turn the case into a criminal one either. What can follow is an award, and then recovery through a civil court.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Some other situations connected with a loan are different, and they are worth knowing.
                  </p>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Understanding Civil Liability in Default Cases</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    An award is an order to pay money. The bank recovers it through a civil court, which looks at your bank accounts, property and income.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    A civil court can order detention over an unpaid award only in <a href="https://www.advocatekhoj.com/library/bareacts/codeofcivilprocedure/51.php" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">limited situations</a>, such as hiding property or refusing to pay when you have the means. Being genuinely unable to pay is not one of them.
                  </p>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">When a Warrant Is Possible</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    A bounced cheque is a separate matter. The bank can file a criminal complaint under Section 138 of the Negotiable Instruments Act. For a failed auto-debit, the law is Section 25 of the Payment and Settlement Systems Act.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    In those cases, a criminal court sends you a summons. If you do not appear, the court can issue a warrant. That risk comes from ignoring the court summons, not the arbitration notice, so read every paper to see who sent it.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Using false income papers or a fake identity to get a loan can also lead to a police case for fraud. That is very different from being unable to pay.
                  </p>
                </section>
                
                {/* 4. Ripple Effect */}
                <section id="ripple-effect" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">The Ripple Effect on Your Financial Life and CIBIL Score</h2>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    The missed payments affect your credit score first. Banks report them to the credit bureaus whether or not you reply to the notice. A loan that has been overdue for more than 90 days is classed as a Non-Performing Asset (NPA).
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    An award does not clear the default. Until the loan is paid or settled, it shows as unpaid on your credit report, and other lenders can see it. That can make a new loan or card hard to get.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Replying does not repair your score by itself. It keeps your options open, because you can dispute a wrong amount and ask for a settlement. A settled loan is reported as 'Settled', not 'Closed', so other lenders will still see it. If agents are calling you, read <Link href="/what-are-my-rights-as-a-borrower-when-dealing-with-collection-representatives" className="text-[#D2A02A] hover:underline font-semibold">what are my rights as a borrower</Link>.
                  </p>
                </section>

                {/* 5. Timeline */}
                <section id="timeline-of-events" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Timeline of Events After Missing the Arbitration Deadline</h2>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Cases move at different speeds, so treat this as the order of events and not a calendar. The time limits fixed by law are in the table further down.
                  </p>
                  
                  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm my-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
                    {/* Step 1 */}
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mb-8">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-[#D2A02A] text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                        <span className="font-bold">1</span>
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-gray-50 p-4 rounded border border-gray-200">
                        <h4 className="font-bold text-gray-900 mb-1">Stage 1: The Notice</h4>
                        <p className="text-sm text-gray-700">The arbitration starts on the day you receive it, unless you agreed otherwise. You have 30 days to agree on an arbitrator, and 15 days to object once you know who was appointed.</p>
                      </div>
                    </div>
                    {/* Step 2 */}
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mb-8">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-[#1a202c] text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                        <span className="font-bold">2</span>
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-gray-50 p-4 rounded border border-gray-200">
                        <h4 className="font-bold text-gray-900 mb-1">Stage 2: Hearings Without You</h4>
                        <p className="text-sm text-gray-700">The bank files its claim. If you do not file a defence or attend, the arbitrator can continue and decide on the bank's evidence.</p>
                      </div>
                    </div>
                    {/* Step 3 */}
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mb-8">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-[#D2A02A] text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                        <span className="font-bold">3</span>
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-gray-50 p-4 rounded border border-gray-200">
                        <h4 className="font-bold text-gray-900 mb-1">Stage 3: The Award</h4>
                        <p className="text-sm text-gray-700">The arbitrator gives a written decision and must send you a signed copy. You have 3 months from receiving it to challenge it in court.</p>
                      </div>
                    </div>
                    {/* Step 4 */}
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-red-600 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                        <span className="font-bold">4</span>
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-red-50 p-4 rounded border border-red-200">
                        <h4 className="font-bold text-red-700 mb-1">Stage 4: Enforcement</h4>
                        <p className="text-sm text-gray-700">If you do not challenge the award in time, the bank can ask a court to enforce it. The court can attach bank accounts, property or part of your salary.</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 6. Immediate Steps */}
                <section id="immediate-steps" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Immediate Steps to Take Instead of Hiding</h2>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    You can still act, whatever stage the case has reached. Note the date you received the notice, read who sent it and what it claims, and reply in writing before the time limit. Keep proof of what you send.
                  </p>
                  
                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Objecting to the Arbitrator</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Check who chose the arbitrator. The Supreme Court held in <em>Perkins Eastman Architects DPC v. HSCC (India) Ltd.</em> (2019), and again in <a href="https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Bhadra International</a> (January 2026), that a party with a stake in the result cannot appoint the sole arbitrator on its own. Only your written agreement, given after the dispute started, can cure it.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    If the bank chose alone, object in writing to the bank and the arbitrator within 15 days of finding out. If the arbitrator continues, you can apply to a court under Section 14. The objection does not stop the case automatically, and it does not cancel the loan. The bank can start again with a properly appointed arbitrator. Be careful with anyone who says your loan can simply be cancelled. The RBI has warned about <Link href="/rbi-beware-misleading-loan-waiver-campaigns" className="text-[#D2A02A] hover:underline font-semibold">misleading loan waiver campaigns</Link>.
                  </p>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Asking for a One-Time Settlement (OTS)</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    You can ask for a One-Time Settlement (OTS) at any stage. The bank accepts less than the full amount and closes the account, but only if it agrees. There is no fixed percentage, and no one can promise you one.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Send a written proposal with proof of hardship, such as a termination letter, medical records or accounts that show a business loss. Keep replying to the case while you wait, because talks do not pause it. Pay only after you have a signed letter that gives the amount, the dates and a line saying the arbitration will be withdrawn.
                  </p>
                </section>

                {/* Time limits under the Arbitration Act */}
                <section id="time-limits" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6 border-b pb-4">Time Limits After a Bank Arbitration Notice</h2>
                  <ArbitrationTimeLimits lender="a bank" />
                </section>

                {/* 7. FAQs */}
                <section id="faqs" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6 border-b pb-4">Frequently Asked Questions</h2>
                  <div className="space-y-4 mt-6">
                    {faqSchema.mainEntity.map((faq, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 md:p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3">{faq.name}</h3>
                        <p className="text-gray-700 text-sm md:text-base leading-relaxed">{faq.acceptedAnswer.text}</p>
                      </div>
                    ))}
                  </div>
                </section>

              </div>
            </article>

            {/* Right Sidebar - Author Bio & CTA */}
            <aside className="hidden lg:flex flex-col space-y-8 sticky top-24">
              {/* Author Bio */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 border-4 border-gray-50">
                  <Image
                    src="/anujbhiya.png"
                    alt="Anuj Anand Malik - Legal Expert"
                    width={128}
                    height={128}
                    className="object-cover w-full h-full"
                  />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-1">Anuj Anand Malik</h3>
                <p className="text-[#D2A02A] font-medium text-sm mb-4">Advocate & Founder</p>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  Represents borrowers in arbitration, One-Time Settlements (OTS) and other disputes with banks and NBFCs.
                </p>
                <Link href="/author/anuj-anand-malik" className="text-sm text-[#1a202c] font-bold hover:text-[#D2A02A] transition-colors flex items-center justify-center">
                  View Full Profile
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </Link>
              </div>

              {/* Consultation CTA */}
              <div className="bg-[#1a202c] rounded-2xl p-6 text-white text-center shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#D2A02A] rounded-full filter blur-[60px] opacity-20 -mr-10 -mt-10"></div>
                <h3 className="font-bold text-lg mb-2 relative z-10">Received a Notice?</h3>
                <p className="text-gray-300 text-sm mb-6 relative z-10">Reply before the time limit. We can check the notice and explain your options.</p>
                <Link href="/contact" className="block w-full bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-4 rounded-xl transition-colors text-sm mb-3 relative z-10 shadow-md">
                  Book Free Case Evaluation
                </Link>
                <a href="tel:+918700343611" className="block w-full bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-4 rounded-xl transition-colors text-sm relative z-10">
                  Call: +91 8700343611
                </a>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </>
  );
}
