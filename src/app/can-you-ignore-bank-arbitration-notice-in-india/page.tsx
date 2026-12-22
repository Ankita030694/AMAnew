import Link from "next/link";
import Image from "next/image";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArbitrationHelpBox from "@/components/ArbitrationHelpBox";
import ArbitrationTimeLimits from "@/components/ArbitrationTimeLimits";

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
      "name": "Can You Ignore Bank Arbitration Notice",
      "item": "https://www.amalegalsolutions.com/can-you-ignore-bank-arbitration-notice-in-india"
    }
  ]
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Can You Ignore a Bank Arbitration Notice? Legal Reality in India",
  "description": "Ignoring a bank arbitration notice in India does not stop the case. Learn what the law says, how an award is enforced and how to reply in time.",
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
      "name": "What happens if I simply ignore the bank's arbitration notice?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The case continues without you. The arbitrator can decide on the bank's papers and pass an award, which a court can enforce once the time to challenge it has passed. The law does not treat your silence as admitting the debt, but you can lose the chance to file a defence."
      }
    },
    {
      "@type": "Question",
      "name": "Is the arbitration notice legally binding or just a scare tactic?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It is a formal legal step if it is a request for arbitration under Section 21 of the Arbitration Act. Unless you agreed otherwise, the arbitration starts on the day you receive it. Some letters only look like legal notices, so check that it names the lender, your account and the arbitration clause, and confirm it with the bank."
      }
    },
    {
      "@type": "Question",
      "name": "Can the bank attach my salary based on an arbitration award?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not directly. The bank has to ask a court to enforce the award. The court can then order your employer to deduct part of your salary. The first ₹1,000 and two-thirds of the rest are protected by law."
      }
    },
    {
      "@type": "Question",
      "name": "How long do I have to respond to an arbitration notice?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You have 30 days from receiving the notice to agree on an arbitrator, and 15 days to challenge one after you learn of the appointment. The arbitrator sets the date for your defence. If the notice gives an earlier date, reply by that date to be safe."
      }
    },
    {
      "@type": "Question",
      "name": "Can I challenge an ex-parte arbitration award after it is passed?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Apply under Section 34 of the Arbitration Act within 3 months of receiving the award. The court can add up to 30 days for a good reason. Grounds include no proper notice, no fair chance to present your case and an arbitrator chosen by the bank alone."
      }
    },
    {
      "@type": "Question",
      "name": "Can the bank appoint an arbitrator without my consent?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, not as the sole arbitrator. The Supreme Court held in January 2026 that a sole arbitrator appointed by one side alone is invalid from the start, unless both sides agree in writing after the dispute has begun. A clause in your loan agreement is not enough."
      }
    },
    {
      "@type": "Question",
      "name": "Should I attend the arbitration hearings in person?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Attend, or send a lawyer for you. Cases on an online platform are heard by video call. If a hearing is fixed far from you, ask in writing for a video hearing. If you do not attend, the arbitrator can go ahead and decide on the evidence already filed."
      }
    }
  ]
};

export const metadata = {
  title: "Can You Ignore a Bank Arbitration Notice? Legal Reality",
  description: "Ignoring a bank arbitration notice in India does not stop the case. Learn what the law says, how an award is enforced and how to reply in time.",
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
    "ex-parte arbitration award",
    "Section 21 arbitration notice",
    "bank arbitration proceedings",
    "legal consequences of ignoring arbitration",
    "how to reply to arbitration notice",
    "unilateral appointment of arbitrator",
    "attachment of salary court decree"
  ],
  alternates: {
    canonical: 'https://www.amalegalsolutions.com/can-you-ignore-bank-arbitration-notice-in-india',
  },
};

export default function CanYouIgnoreBankArbitrationNoticePage() {
  const tocSections = [
    { id: "understanding-bank-arbitration", title: "Understanding Bank Arbitration Notices in India" },
    { id: "can-you-legally-ignore", title: "Can You Legally Ignore the Arbitration Notice?" },
    { id: "danger-of-ex-parte", title: "The Danger of Ex-Parte Arbitration Awards" },
    { id: "execution-of-awards", title: "How Banks Execute Arbitration Awards" },
    { id: "valid-grounds-challenge", title: "Valid Grounds to Challenge or Respond" },
    { id: "step-by-step-defense", title: "Step-by-Step Defense Strategy" },
    { id: "time-limits", title: "Time Limits" },
    { id: "faqs", title: "Frequently Asked Questions" },
  ];

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Can You Ignore Bank Arbitration Notice", href: "/can-you-ignore-bank-arbitration-notice-in-india" },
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
              Can You Ignore a <span className="text-[#D2A02A]">Bank Arbitration Notice?</span>
            </h1>
            <p className="text-sm md:text-xl mb-6 md:mb-10 max-w-3xl mx-auto text-gray-200">
              The case can go on without you. Learn what the law says about silence, how an award is enforced, and how to reply in time.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/contact">
                <button className="bg-[#D2A02A] hover:bg-[#b88a22] text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-lg w-full sm:w-auto">
                  Get Immediate Legal Help
                </button>
              </Link>
              <a href="https://wa.me/919289622596" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3 px-6 md:py-4 md:px-10 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm md:text-lg w-full sm:w-auto">
                <svg className="w-5 h-5 md:w-6 md:h-6 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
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

            <article className="min-w-0">
              <div className="lg:hidden mb-6 sticky top-20 z-10">
                <TableOfContents sections={tocSections} />
              </div>

              <div className="bg-white p-3 md:p-12 rounded-2xl shadow-sm space-y-6 md:space-y-12">
                
                <section id="understanding-bank-arbitration" className="scroll-mt-32">
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700 font-bold">
                    Nothing forces you to reply to a bank arbitration notice, but the case will not stop if you do not. Under Section 25 of the Arbitration Act, the arbitrator can continue without you and decide on the bank's evidence. Reply in writing, even if you cannot pay right now.
                  </p>
                  
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    An arbitrator is not a judge, so it is easy to think the letter has no legal weight. It does. If your loan agreement has an arbitration clause, both sides have agreed that a private arbitrator can decide disputes. The decision is called an award, and it can be enforced through a court.
                  </p>
                  
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Replying does not commit you to paying the full amount. It protects your right to dispute the claim, and you can still ask for a <Link href="/loan-settlement" className="text-[#D2A02A] hover:underline font-semibold">loan settlement</Link> at any stage.
                  </p>

                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Understanding Bank Arbitration Notices in India</h2>
                  
                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">The Legal Nature of the Notice</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    The notice is the lender's formal request to send your dispute to arbitration. It is different from an EMI reminder or a call from a collection agent. Look for three things in it: the agreement, the arbitration clause, and the amount the lender says you owe.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    It may also name an arbitrator, or an online platform that will run the case. Check who chose them. The notice can come after the loan has been classed as a Non-Performing Asset. Our guide explains <Link href="/understanding-non-performing-assets-npa-what-happens-next-your-complete-guide" className="text-[#D2A02A] hover:underline font-semibold">what happens when an account becomes a Non Performing Asset</Link>.
                  </p>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Section 21 of the Arbitration and Conciliation Act</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    <Link href="/what-is-section-21-of-arbitration-and-conciliation-act" className="text-[#D2A02A] hover:underline font-semibold">Section 21 of the Arbitration and Conciliation Act</Link> decides when the case begins. Unless both sides agreed otherwise, it begins on the date you receive the request for arbitration, not on the date of the first hearing.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    The time limits follow from there. You have 30 days from receiving the request to agree on an arbitrator (Section 11), and 15 days to challenge one after you learn of the appointment (Section 13). Write the date of receipt on the notice, and keep the envelope, email or message.
                  </p>
                </section>

                <ArbitrationHelpBox />

                <section id="can-you-legally-ignore" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Can You Legally Ignore the Arbitration Notice?</h2>
                  
                  <div className="bg-[#fcf8f2] border-l-4 border-[#D2A02A] p-6 rounded-r-xl my-8">
                    <h4 className="text-lg font-bold text-gray-900 mb-4">Myth vs Fact: Ignoring Arbitration Notices</h4>
                    <div className="space-y-4">
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <p className="text-red-600 font-bold mb-1">Myth:</p>
                        <p className="text-gray-700">&ldquo;Arbitration is a private process, not a real court. If I ignore the letters, they cannot get a decision against me.&rdquo;</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <p className="text-green-600 font-bold mb-1">Fact:</p>
                        <p className="text-gray-700">Arbitration is private, but it is backed by law. The arbitrator can continue without you, and a court can enforce the award like its own decree once the time to challenge it has passed.</p>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Refusing the Letter Does Not Help</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Refusing the courier, or leaving the letter unopened, does not stop the case. Under Section 3 of the <a href="https://indiankanoon.org/doc/1306164/" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Arbitration Act</a>, a notice counts as received when it is delivered to you in person, or to your home, place of business or mailing address.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    If none of these addresses can be found after a reasonable search, a registered letter to your last known address is enough. So tell the lender in writing if you move. If you never received the notice, keep proof of where you were living. Lack of proper notice is a ground to challenge an award.
                  </p>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">The Consequences of Non Appearance</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    If you do not appear, the arbitrator hears only the bank. The bank files the agreement, the account statement and its calculation, and no one questions them.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    This is not treated as admitting the debt. Section 25 says so directly, and the bank must still prove its claim. But you can lose the right to file a defence, and an objection to the arbitrator can be harder to raise later.
                  </p>
                </section>

                <section id="danger-of-ex-parte" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">The Danger of Ex-Parte Arbitration Awards</h2>
                  
                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">What is an Ex-Parte Award?</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    An ex-parte award is a decision made when only one side took part. In a loan case, it means the arbitrator looked at the bank's evidence and decided without hearing you.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    It can include the loan balance, interest and the cost of the arbitration. Ask for a signed copy if you have not received one. The time to challenge the award runs from the day you receive it.
                  </p>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Enforceability as a Court Decree</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Under Section 36 of the Act, an award can be enforced like a court decree once the time to challenge it has expired. If you file a challenge, you must also ask for a stay, because the challenge alone does not stop enforcement.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    The bank does not have to prove the loan again at that stage. You can still object in the court that is enforcing the award, for example if the bank alone chose the arbitrator. Courts have <a href="https://delhihighcourt.nic.in/app/showFileJudgment/68014052026OMPENFCOMM2152019_153513.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">refused to enforce</a> such awards, but not every court accepts a late objection.
                  </p>
                </section>

                <section id="execution-of-awards" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">How Banks Execute Arbitration Awards</h2>
                  
                  <div className="my-8">
                    <h4 className="text-lg font-bold text-gray-900 mb-4">From Ignored Notice to Enforcement: The Order of Events</h4>
                    <div className="relative border-l-2 border-[#D2A02A] ml-3 md:ml-6 space-y-8 py-4">
                      <div className="relative pl-6 md:pl-8">
                        <div className="absolute w-4 h-4 bg-[#D2A02A] rounded-full -left-[9px] top-1"></div>
                        <h5 className="font-bold text-gray-900">Stage 1: You Receive the Notice</h5>
                        <p className="text-sm text-gray-700 mt-1">The arbitration starts on this day, unless you agreed otherwise. You have 30 days to agree on an arbitrator.</p>
                      </div>
                      <div className="relative pl-6 md:pl-8">
                        <div className="absolute w-4 h-4 bg-[#D2A02A] rounded-full -left-[9px] top-1"></div>
                        <h5 className="font-bold text-gray-900">Stage 2: An Arbitrator Is Appointed</h5>
                        <p className="text-sm text-gray-700 mt-1">Both sides can agree on a person, or a court can appoint one. If the bank chose alone, you have 15 days from finding out to object.</p>
                      </div>
                      <div className="relative pl-6 md:pl-8">
                        <div className="absolute w-4 h-4 bg-[#D2A02A] rounded-full -left-[9px] top-1"></div>
                        <h5 className="font-bold text-gray-900">Stage 3: Hearings Without You</h5>
                        <p className="text-sm text-gray-700 mt-1">The bank files its claim. If you do not reply, the arbitrator can continue and decide on the bank's papers.</p>
                      </div>
                      <div className="relative pl-6 md:pl-8">
                        <div className="absolute w-4 h-4 bg-[#D2A02A] rounded-full -left-[9px] top-1"></div>
                        <h5 className="font-bold text-gray-900">Stage 4: The Award</h5>
                        <p className="text-sm text-gray-700 mt-1">The arbitrator must send you a signed copy. You have 3 months from receiving it to challenge it, and the court can add 30 days for a good reason.</p>
                      </div>
                      <div className="relative pl-6 md:pl-8">
                        <div className="absolute w-4 h-4 bg-red-600 rounded-full -left-[9px] top-1 shadow-[0_0_10px_rgba(220,38,38,0.8)]"></div>
                        <h5 className="font-bold text-red-600">Stage 5: Enforcement</h5>
                        <p className="text-sm text-gray-700 mt-1">After that time, the bank can ask a court to attach your bank accounts, property or part of your salary.</p>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Attachment of Salary and Bank Accounts</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    The bank has to apply to a court first. The court can attach money in your bank accounts, and it can order your employer to deduct part of your salary. The bank cannot give that order itself.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    The law protects the first ₹1,000 of your salary and two-thirds of the rest, so at most about one-third can be taken. The full list is in <a href="https://lawrato.com/indian-kanoon/cpc/section-60" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Section 60 of the Code of Civil Procedure</a>. An account can also be frozen before the award if the arbitrator or a court passes an interim order. You can ask for that order to be lifted.
                  </p>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Seizure of Movable and Immovable Assets</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    A court can also attach and sell property you own, such as a vehicle, a house or land. Some things cannot be taken, including basic clothing, cooking vessels, bedding and an artisan's tools.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    This happens only under a court order. A recovery agent cannot take your belongings on the strength of an award alone.
                  </p>
                </section>

                <section id="valid-grounds-challenge" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Valid Grounds to Challenge or Respond</h2>
                  
                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Unilateral Appointment of Arbitrators</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Start with the arbitrator. A sole arbitrator chosen by the bank alone is invalid under Section 12(5) of the Act, unless you agree to it in writing after the dispute has started. This is true even if your loan agreement gives the bank the power to appoint.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    The Supreme Court held this in <em>Perkins Eastman</em> (2019) and again in <a href="https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">Bhadra International</a> (5 January 2026), where it added that taking part in the hearings does not cure the problem. In November 2026, the RBI told banks and NBFCs to appoint arbitrators according to the law. The objection does not cancel the loan. The bank can start again with a properly appointed arbitrator.
                  </p>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Disputing the Loan Amount and Interest</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Check the figure in the notice against your own statements. Look for payments that were not counted, charges you were never told about and interest you cannot explain. Ask the lender for a full statement of the account.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    For loans, RBI rules let a bank levy reasonable penal charges. It cannot add penal interest to the loan rate, or charge further interest on those penal charges. This is in <a href="https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13140" target="_blank" rel="noopener noreferrer" className="text-[#D2A02A] hover:underline font-semibold">paragraph 351 of the RBI directions</a>, and it does not cover credit cards. List each entry you dispute and attach proof.
                  </p>
                </section>

                <section id="step-by-step-defense" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Step-by-Step Defense Strategy</h2>
                  
                  <div className="bg-[#fcf8f2] border-l-4 border-[#D2A02A] p-6 rounded-r-xl my-8">
                    <h4 className="text-lg font-bold text-gray-900 mb-4">Three Steps After You Get the Notice</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center text-center">
                        <div className="w-10 h-10 bg-[#D2A02A] text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">1</div>
                        <h5 className="font-bold text-gray-900 mb-2">Read the Notice</h5>
                        <p className="text-sm text-gray-600">Note the date you received it, the amount claimed, who chose the arbitrator and any date for your reply.</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center text-center">
                        <div className="w-10 h-10 bg-[#D2A02A] text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">2</div>
                        <h5 className="font-bold text-gray-900 mb-2">Reply in Writing</h5>
                        <p className="text-sm text-gray-600">Say whether you accept the arbitrator, list what you dispute and ask for a full statement of the account.</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center text-center">
                        <div className="w-10 h-10 bg-[#D2A02A] text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">3</div>
                        <h5 className="font-bold text-gray-900 mb-2">Object in the Case</h5>
                        <p className="text-sm text-gray-600">If hearings start anyway, file your objection under Section 16 no later than your defence.</p>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Writing Your Reply</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Keep the reply short and accurate. Give the date you received the notice, say whether you agree to arbitration and to the arbitrator, and state what you dispute about the amount. Do not deny a payment or a signature that you know is yours.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    Send it to the lender and to the arbitrator, and keep proof of when and how you sent it. If you are not sure which document started the case, read <Link href="/what-is-meant-by-invocation-of-arbitration" className="text-[#D2A02A] hover:underline font-semibold">what is meant by invocation of arbitration</Link>.
                  </p>

                  <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-3 mt-6">Filing an Application under Section 16</h3>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    If the arbitrator continues after your objection, you can raise it again inside the case. Section 16 lets an arbitrator decide whether they have the power to hear the dispute. File this no later than your defence.
                  </p>
                  <p className="text-sm md:text-lg leading-relaxed mb-4 text-gray-700">
                    If the arbitrator accepts your objection, they cannot go on to decide the claim. If they reject it, the case continues, and you can raise the point again when you challenge the award under Section 34. A Section 16 application does not pause the case by itself. Where the bank alone chose the arbitrator, you can also apply to a court under Section 14 to end the appointment.
                  </p>
                </section>
                
                {/* Time limits under the Arbitration Act */}
                <section id="time-limits" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Time Limits After a Bank Arbitration Notice in India</h2>
                  <ArbitrationTimeLimits lender="a bank or NBFC" />
                </section>

                {/* FAQs Section */}
                <section id="faqs" className="mt-12 scroll-mt-32 border-t border-gray-100 pt-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-4">
                    {faqSchema.mainEntity.map((faq, index) => (
                      <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm transition-shadow hover:shadow-md">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.name}</h3>
                        <p className="text-gray-600 leading-relaxed text-sm md:text-base">{faq.acceptedAnswer.text}</p>
                      </div>
                    ))}
                  </div>
                </section>

              </div>
            </article>

            <aside className="hidden lg:block sticky top-24">
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 text-center">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-2 border-[#D2A02A]">
                  <Image 
                    src="/anujbhiya.png" 
                    alt="Anuj Anand Malik Legal Expert" 
                    width={96} 
                    height={96} 
                    className="object-cover w-full h-full"
                  />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-1">Anuj Anand Malik</h3>
                <p className="text-[#D2A02A] font-medium text-sm mb-4">Advocate & Founder</p>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Represents borrowers in arbitration, One-Time Settlements (OTS) and other disputes with banks and NBFCs.
                </p>
                <Link href="/contact" className="block w-full bg-gray-900 hover:bg-black text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm">
                  Consult Anuj
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
