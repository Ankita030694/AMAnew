import type { ReactNode } from "react";
import Link from "next/link";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import InteractiveLeadFunnel from "@/components/InteractiveLeadFunnel";
import ResponsiveTable from "@/components/ResponsiveTable";
import { RBI } from "@/data/rbiSources";
import { creditCardBanks } from "@/data/creditCardBanks";
import { resolveConsolidatedPath } from "@/lib/consolidation";

const SITE = "https://www.amalegalsolutions.com";
const PAGE_URL = `${SITE}/credit-card-settlement`;
const PAGE_TITLE = "Credit Card Settlement Agency & Lawyers in India | AMA";
const PAGE_DESCRIPTION =
  "Settle credit card dues with a law firm: what happens at each stage of default, interest and contacts for 8 banks, and when not to settle.";
const LAST_UPDATED = "2026-12-22";
const LAST_UPDATED_TEXT = "22 December 2026";

const WHATSAPP_HREF = `https://wa.me/919289622596?text=${encodeURIComponent("Hi, I need help with my credit card dues.")}`;

const linkClass = "text-[#9A6F0B] font-semibold underline decoration-[#D2A02A]/50 underline-offset-2 hover:decoration-[#D2A02A]";
const Src = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}</a>
);

const stages: ReactNode[][] = [
  [
    "Up to 3 days late",
    <>No late fee yet, and the bank cannot report you as past due (<Src href={RBI.cards}>RBI, para 23</Src>)</>,
    "Pay at least the minimum amount due now.",
  ],
  [
    "4 to 30 days late",
    "Late fee and interest apply, and the delay can reach your credit report",
    "Ask the bank to turn the dues into EMIs. It is too early to talk about settlement.",
  ],
  [
    "31 to 90 days late",
    "Recovery calls and visits usually increase",
    "Send the bank a written note on what went wrong, with proof. Keep every message.",
  ],
  [
    "After 90 days",
    <>The account becomes a bad loan (NPA) if the minimum due is still unpaid (<Src href={RBI.npa}>RBI, para 42</Src>)</>,
    "Settlement becomes a realistic request. Each bank sets its own conditions, including how old the default must be.",
  ],
  [
    "Legal, arbitration or Lok Adalat notice",
    "Can come at any stage, with its own deadline",
    <>Reply before the deadline and keep negotiating. See <Link href="/loan-settlement-lawyers#notice-deadlines" className={linkClass}>how long each notice gives you</Link>.</>,
  ],
];

const options: ReactNode[][] = [
  ["Pay in full", "Nothing is waived, but interest stops", "Can be closed with no “Settled” remark", "You can clear it within a few months"],
  ["Convert the dues into EMIs", "The bank spreads the balance, often at a lower rate than the card", "No “Settled” remark if you pay on time", "You have a steady income"],
  ["Settle", "The bank accepts less than the full dues", "Reported as “Settled”", "You cannot repay even with EMIs, and can show why"],
];

/* Rates and contacts come from each issuer's own terms, kept in creditCardBanks. */
const banks = creditCardBanks.filter((b) => b.cardTerms);

/* These two have a stronger page than their /credit-card-settlement/<bank> page. */
const guides: Record<string, string> = {
  indusind: "/indusind-bank-credit-card-settlement",
  rbl: "/services/loan-settlement/rbl-bank",
};

const helpers: ReactNode[][] = [
  ["Talk to the bank about the amount", "Yes", "Yes", "Yes"],
  ["Check the settlement letter", "You check it yourself", "Ask who checks it", "Yes, by an advocate"],
  ["Answer an arbitration or court notice", "Yes, for yourself", "Ask who signs the reply", "Yes, signed by an advocate"],
  ["Make the bank agree", "No", "No", "No"],
  ["Usually suits", "One card, no notice, a clear written offer", "Several cards, no notice yet", "Any notice, a large amount or a disputed bill"],
];

const faqs = [
  {
    question: "Should I stop paying my credit card to get a settlement?",
    answer:
      "No. Missing payments on purpose adds interest and late fees, damages your credit report and can bring legal notices, and the bank can still refuse to settle. If you can pay, even through EMIs, that is the better route.",
  },
  {
    question: "Can the bank refuse to settle my credit card?",
    answer:
      "Yes. RBI's directions say a compromise settlement is not available to borrowers as a matter of right. It is the bank's decision, based on its own policy and commercial judgement.",
  },
  {
    question: "What percentage do banks accept in a credit card settlement?",
    answer:
      "There is no official percentage. RBI does not set one, and banks do not publish one. The offer depends on how old the default is, your proof of hardship, how much of the bill is interest and fees, and how quickly you can pay.",
  },
  {
    question: "Can I pay the settlement amount in instalments?",
    answer:
      "Sometimes. If the payment is spread over more than three months, RBI's rules make the bank treat it as a restructured loan, so expect a single payment or a short schedule.",
  },
  {
    question: "Can I get a new credit card after a settlement?",
    answer:
      "Not soon from the same bank. RBI requires banks to wait at least 12 months before giving new credit to a borrower who has settled, and a bank can choose a longer period. Other lenders will see the 'Settled' remark and decide for themselves.",
  },
  {
    question: "Can I go to jail for not paying a credit card bill?",
    answer:
      "Not for being unable to pay. Unpaid card dues are a civil matter. A bounced cheque or a failed auto-debit is different, because it can lead to a criminal complaint if you ignore the notice, and so can fraud.",
  },
  {
    question: "How long does credit card settlement take?",
    answer:
      "There is no fixed time. It depends on the bank's approval process, the age of the default, whether a legal case is pending and how soon you can arrange the money.",
  },
  {
    question: "Which is the best credit card settlement agency in India?",
    answer:
      "No official ranking exists. Choose one that names the person handling your case, puts its full fee in writing, has your settlement paid directly to the bank and never promises a fixed waiver. If you have a legal notice, choose one with advocates.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      "url": PAGE_URL,
      "name": PAGE_TITLE,
      "description": PAGE_DESCRIPTION,
      "inLanguage": "en-IN",
      "dateModified": LAST_UPDATED,
      "publisher": { "@id": `${SITE}/` },
      "mainEntity": { "@id": `${PAGE_URL}#service` },
      "breadcrumb": { "@id": `${PAGE_URL}#breadcrumb` },
    },
    /* provider is the firm declared site-wide in layout.tsx (Attorney, @id = site root) */
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      "name": "Credit Card Settlement",
      "serviceType": "Credit card debt settlement and legal defence for cardholders",
      "description":
        "Advocates who negotiate credit card settlements with banks, check the settlement letter, and reply to arbitration, legal and Lok Adalat notices.",
      "url": PAGE_URL,
      "provider": { "@id": `${SITE}/` },
      "areaServed": { "@type": "Country", "name": "India" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE },
        { "@type": "ListItem", "position": 2, "name": "Loan Settlement", "item": `${SITE}/loan-settlement` },
        { "@type": "ListItem", "position": 3, "name": "Credit Card Settlement", "item": PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faqs`,
      "mainEntity": faqs.map((f) => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": { "@type": "Answer", "text": f.answer },
      })),
    },
  ],
};

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    images: [{ url: "/services/3.png", width: 1200, height: 630, alt: "Credit card settlement in India" }],
  },
};

const tocSections = [
  { id: "what-is", title: "What It Means" },
  { id: "stages", title: "Stages of Default" },
  { id: "options", title: "Should You Settle?" },
  { id: "process", title: "Settlement Steps" },
  { id: "how-much", title: "How Much Is Waived" },
  { id: "banks", title: "Bank by Bank" },
  { id: "agency-or-lawyer", title: "Agency or Lawyer" },
  { id: "calls-and-notices", title: "Calls and Notices" },
  { id: "several-cards", title: "Several Cards" },
  { id: "about-ama", title: "About AMA" },
  { id: "faqs", title: "FAQs" },
];

const section = "scroll-mt-32";
const h2 = "text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-5";
const h3 = "text-base md:text-xl font-bold text-gray-900 mb-3";
const para = "text-base md:text-lg leading-relaxed mb-4 text-gray-700";
const list = "list-disc pl-5 space-y-2.5 text-base md:text-lg leading-relaxed text-gray-700";
const note = "text-sm md:text-base text-gray-600 mt-4 mb-0";

/* Banks already linked in the main table are left out of the "other banks" list. */
const otherBanks = creditCardBanks.filter((b) => !b.cardTerms);

export default function CreditCardSettlementPage() {
  return (
    <>
      {/* Plain script tag so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        <div className="bg-[#F6F1E6] border-b border-[#30261C]/10">
          <div className="container mx-auto px-4 pt-28 pb-10 md:pt-40 md:pb-16 text-center">
            <h1 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight text-[#30261C]">
              Credit Card Settlement in India
            </h1>
            <p className="text-base md:text-2xl mb-6 md:mb-9 max-w-3xl mx-auto text-[#554E45]">
              A law firm that negotiates your card dues with the bank, checks the settlement letter and answers legal notices.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#D2A02A] hover:bg-[#c09022] text-black font-bold py-3.5 px-8 md:py-4 md:px-10 rounded-full transition-colors text-base md:text-lg"
              >
                Ask about your card on WhatsApp
              </a>
              <a
                href="tel:+918700343611"
                className="border border-[#30261C]/50 hover:bg-white text-[#30261C] font-bold py-3.5 px-8 md:py-4 md:px-10 rounded-full transition-colors text-base md:text-lg"
              >
                Call +91-8700343611
              </a>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-[1400px] py-8">
          <Breadcrumbs
            items={[
              { label: "Loan Settlement", href: "/loan-settlement" },
              { label: "Credit Card Settlement", href: "/credit-card-settlement" },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8 items-start">
            <div className="hidden lg:block sticky top-24">
              <TableOfContents sections={tocSections} orientation="vertical" />
            </div>

            <div className="min-w-0">
              <div className="lg:hidden mb-6 sticky top-20 z-10">
                <TableOfContents sections={tocSections} />
              </div>

              <div className="bg-white p-4 md:p-12 rounded-2xl shadow-sm space-y-10 md:space-y-14">
                <section id="what-is" className={section}>
                  <h2 className={h2}>What Is Credit Card Settlement?</h2>
                  <p className="text-base md:text-lg leading-relaxed mb-4 text-gray-800 font-medium bg-[#FAF8F5] p-4 md:p-5 rounded-xl border-l-4 border-[#D2A02A]">
                    Credit card settlement, also called credit card debt settlement, is a written agreement in which your bank accepts less than the full dues and closes its claim. It is the bank&apos;s choice: RBI&apos;s directions say settlement is <Src href={RBI.settlement}>not available to borrowers as a matter of right</Src>. The account is then reported as &quot;Settled&quot;, which makes new credit harder to get.
                  </p>
                  <p className={para}>
                    Card dues grow fast. At 3.75% a month, the rate on many Indian cards, ₹1 lakh of unpaid dues adds about ₹3,750 in interest every month, before late fees and GST. So it helps to act early, even if settlement itself comes later.
                  </p>
                  <p className="text-sm text-gray-500">Last updated: {LAST_UPDATED_TEXT}.</p>
                </section>

                <InteractiveLeadFunnel preset="credit-card" />

                <section id="stages" className={section}>
                  <h2 className={h2}>What Happens at Each Stage of a Missed Card Payment?</h2>
                  <p className={para}>Find how late your payment is. The right step changes with each stage.</p>
                  <ResponsiveTable
                    caption="Stages of a missed credit card payment and what to do"
                    head={["How late", "What happens", "What to do"]}
                    rows={stages}
                  />
                </section>

                <section id="options" className={section}>
                  <h2 className={h2}>Should You Settle, or Is There a Better Option?</h2>
                  <p className={para}>
                    Settlement is for people who really cannot repay. If you can manage EMIs, ask for those first, because a &quot;Settled&quot; remark costs you later.
                  </p>
                  <ResponsiveTable
                    caption="Paying in full, EMIs and settlement compared"
                    head={["Option", "What it does", "Credit report", "Choose it if"]}
                    rows={options}
                  />
                </section>

                <section id="process" className={section}>
                  <h2 className={h2}>How to Settle Credit Card Dues, Step by Step</h2>
                  <ol className="list-decimal pl-5 space-y-3 text-base md:text-lg leading-relaxed text-gray-700 marker:font-bold marker:text-gray-900">
                    <li><strong>Ask for a break-up of the bill.</strong> Get spending, interest, late fees and GST separately. The bank cannot charge interest on <Src href={RBI.cards}>unpaid fees, charges and taxes</Src>, so check for it.</li>
                    <li><strong>Write down what went wrong.</strong> Attach proof such as a job loss letter, medical bills or business accounts.</li>
                    <li><strong>Offer an amount you can really pay.</strong> Keep the schedule short. If payment runs past three months, the bank must treat it as a <Src href={RBI.settlement}>restructured loan</Src>.</li>
                    <li><strong>Get the settlement letter before you pay.</strong> It should show your card, the amount, the last date and that the payment is full and final. See <Link href="/how-to-know-if-the-settlement-letter-is-valid" className={linkClass}>how to check the letter</Link>.</li>
                    <li><strong>Pay the bank directly.</strong> Use the card account named in the letter, never an agent&apos;s personal account or UPI ID.</li>
                    <li><strong>Collect the No Dues letter and check your credit report.</strong> The bank must update the credit bureau <Src href={RBI.cards}>within 30 days of settlement</Src>.</li>
                  </ol>
                </section>

                <section id="how-much" className={section}>
                  <h2 className={h2}>How Much Will the Bank Waive?</h2>
                  <p className={para}>
                    <strong>There is no official settlement percentage.</strong> RBI does not set one and banks do not publish one, so be careful with anyone who quotes a figure before reading your bill. These things usually move the offer:
                  </p>
                  <ul className={list}>
                    <li>How old the default is.</li>
                    <li>How much of the bill is interest and late fees, not spending.</li>
                    <li>How strong your proof of hardship is.</li>
                    <li>Whether you can pay in one go.</li>
                  </ul>
                  <p className={note}>
                    More detail: <Link href="/loan-settlement-percentage" className={linkClass}>how settlement percentages work</Link>.
                  </p>
                </section>

                <section id="banks" className={section}>
                  <h2 className={h2}>Credit Card Interest and Contacts, Bank by Bank</h2>
                  <p className={para}>
                    Call the number on your card first and ask for the collections team. If you get no clear written answer, write to the contact below. These are complaint desks, not settlement departments.
                  </p>
                  <ResponsiveTable
                    caption="Monthly credit card interest and escalation contact for eight Indian card issuers"
                    head={["Card issuer", "Interest a month", "Where to write", "Our guide"]}
                    rows={banks.map(({ slug, cardTerms }) => [
                      cardTerms!.issuer,
                      <Src key="rate" href={cardTerms!.url}>{cardTerms!.interest}</Src>,
                      <span key="contact" className="break-words [overflow-wrap:anywhere]">{cardTerms!.contact}</span>,
                      <Link key="guide" href={guides[slug] ?? resolveConsolidatedPath(`/credit-card-settlement/${slug}`)} className={linkClass}>{cardTerms!.issuer} settlement</Link>,
                    ])}
                  />
                  <p className={note}>
                    Rates are from each issuer&apos;s own terms, checked on {LAST_UPDATED_TEXT}. Premium and secured cards can be lower, and banks can change them, so check your latest statement.
                  </p>
                  <details className="mt-5 border border-gray-200 rounded-xl p-4">
                    <summary className="cursor-pointer font-bold text-gray-900 text-base">Other banks and card issuers</summary>
                    <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-3 mt-4 text-base">
                      {otherBanks.map((b) => (
                        <li key={b.slug}>
                          <Link href={resolveConsolidatedPath(`/credit-card-settlement/${b.slug}`)} className={linkClass}>{b.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </section>

                <section id="agency-or-lawyer" className={section}>
                  <h2 className={h2}>Credit Card Settlement Agency, Lawyer or Do It Yourself?</h2>
                  <p className={para}>
                    You can settle a card yourself, and no rule requires an agency. Help is worth paying for when there is a notice, a large amount, or a bill you dispute. AMA Legal Solutions is a law firm, so the negotiation and the legal replies are handled together.
                  </p>
                  <ResponsiveTable
                    caption="Settling a credit card yourself, through an agency or with a lawyer"
                    head={["Task", "On your own", "Settlement agency", "Lawyer"]}
                    rows={helpers}
                    highlightLast
                  />
                  <p className={note}>
                    Compare further: <Link href="/best-loan-settlement-agencies-in-india" className={linkClass}>loan settlement agencies in India</Link> and <Link href="/loan-settlement-lawyers" className={linkClass}>what a loan settlement lawyer does</Link>.
                  </p>
                </section>

                <section id="calls-and-notices" className={section}>
                  <h2 className={h2}>Recovery Calls and Legal Notices on a Credit Card</h2>
                  <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                    <div className="border border-gray-200 rounded-xl p-4 md:p-6">
                      <h3 className={h3}>Calls and visits</h3>
                      <ul className={list}>
                        <li>Allowed only <Src href={RBI.recovery}>between 8 am and 7 pm</Src>, without threats or pressure on your family and friends.</li>
                        <li>From 1 January 2027, banks must share the agency&apos;s details <Src href={RBI.recovery2027}>at least one day before the first visit</Src>, and record recovery calls.</li>
                        <li>Agents must then carry an identity card and an authorisation letter when they visit.</li>
                      </ul>
                    </div>
                    <div className="border border-gray-200 rounded-xl p-4 md:p-6">
                      <h3 className={h3}>Legal notices</h3>
                      <ul className={list}>
                        <li><Link href="/credit-card-arbitration-notice-from-bank" className={linkClass}>Arbitration notice</Link>: reply within the time given, even while you negotiate.</li>
                        <li><Link href="/section-25-payment-and-settlement-act-legal-defense" className={linkClass}>Failed auto-debit notice</Link>: you have 15 days from receiving it to pay.</li>
                        <li><Link href="/special-lok-adalat-for-loan-settlement" className={linkClass}>Lok Adalat notice</Link>: a chance to settle on record, not a punishment.</li>
                      </ul>
                    </div>
                  </div>
                  <p className={note}>
                    The full list is in <Link href="/credit-card-settlement-process-india" className={linkClass}>RBI guidelines for credit card settlement</Link>. These rules are for banks. SBI Card is a finance company (NBFC) and follows RBI&apos;s separate NBFC directions.
                  </p>
                </section>

                <section id="several-cards" className={section}>
                  <h2 className={h2}>If You Owe on Several Cards</h2>
                  <ul className={list}>
                    <li><strong>Start with the card that has a legal notice.</strong> Its deadline will not wait for the others.</li>
                    <li><strong>Settle one at a time</strong> if you cannot fund them all. A missed settlement date can cancel the offer.</li>
                    <li><strong>Do not use one card to pay another.</strong> It moves the debt and adds fees.</li>
                  </ul>
                  <p className={note}>
                    Read more on <Link href="/multiple-credit-card-loan-settlement" className={linkClass}>settling multiple credit cards</Link>.
                  </p>
                </section>

                <section id="about-ama" className={section}>
                  <h2 className={h2}>About AMA Legal Solutions</h2>
                  <p className={para}>
                    AMA Legal Solutions is a law firm founded by <Link href="/who-is-anuj-anand-malik" className={linkClass}>advocate Anuj Anand Malik</Link>. The office is at 2493AP, Block G, Sushant Lok 2, Sector 57, Gurugram 122011, open every day from 10 am to 7:30 pm. We work with cardholders across India by phone and WhatsApp.
                  </p>
                  <p className={para}>
                    You can read <Link href="/ama-legal-solutions-reviews" className={linkClass}>client reviews</Link> or see <Link href="/loan-settlement-agency-fees-and-charges-in-india" className={linkClass}>how settlement fees work</Link> before you decide.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#D2A02A] text-black font-semibold text-base hover:bg-[#c09022] transition-colors">
                      Ask about your card on WhatsApp
                    </a>
                    <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-gray-400 text-gray-900 font-semibold text-base hover:border-[#D2A02A] transition-colors">
                      Get a call back from an associate
                    </Link>
                  </div>
                </section>

                <section id="faqs" className={section}>
                  <h2 className={h2}>Credit Card Settlement: Frequently Asked Questions</h2>
                  <div className="divide-y divide-gray-200">
                    {faqs.map((f) => (
                      <div key={f.question} className="py-5 first:pt-0 last:pb-0">
                        <h3 className="text-base md:text-xl font-bold text-gray-900 mb-2">{f.question}</h3>
                        <p className="text-base md:text-lg text-gray-700 leading-relaxed m-0">{f.answer}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-6 mb-0">
                    RBI sources: <Src href={RBI.settlement}>settlement of stressed loans</Src>, <Src href={RBI.cards}>credit cards</Src>, <Src href={RBI.npa}>bad loan classification</Src>, <Src href={RBI.creditReport}>credit reporting</Src>, <Src href={RBI.recovery}>recovery conduct</Src>. This page is general information, not advice on your case.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
