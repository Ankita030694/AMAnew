import type { ReactNode } from "react";
import Link from "next/link";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import InteractiveLeadFunnel from "@/components/InteractiveLeadFunnel";

const SITE = "https://www.amalegalsolutions.com";
const PAGE_URL = `${SITE}/loan-settlement-lawyers`;
const PAGE_TITLE = "Loan Settlement Lawyer & Advocate in India | AMA Legal";
const PAGE_DESCRIPTION =
  "A loan settlement lawyer negotiates with your bank and answers its legal notices. See lawyer vs agency compared, and the time limit on each notice.";
const LAST_UPDATED = "2026-12-22";
const LAST_UPDATED_TEXT = "22 December 2026";

const WHATSAPP_HREF = `https://wa.me/919289622596?text=${encodeURIComponent("Hi, I need a loan settlement lawyer.")}`;

/* Sources: each link was opened and checked against the statement it supports on LAST_UPDATED. */
const SRC = {
  advocatesAct: "https://www.advocatekhoj.com/library/bareacts/advocate/33.php",
  cheque: "https://www.advocatekhoj.com/library/bareacts/negotiableinstruments/138.php",
  nach: "https://www.advocatekhoj.com/library/bareacts/paymentandsettlement/25.php",
  sarfaesi13: "https://www.advocatekhoj.com/library/bareacts/securitisation/13.php",
  sarfaesi17: "https://www.advocatekhoj.com/library/bareacts/securitisation/17.php",
  arbitration11: "https://www.advocatekhoj.com/library/bareacts/arbitrationandconciliation/11.php",
  arbitration34: "https://www.advocatekhoj.com/library/bareacts/arbitrationandconciliation/34.php",
  cpc8: "https://www.advocatekhoj.com/library/bareacts/codeofcivilprocedure/orderVIII.php",
  cpc37: "https://www.advocatekhoj.com/library/bareacts/codeofcivilprocedure/orderXXXVII.php",
  drt: "https://www.oquilia.com/news/oquilia-research-rddb-act-section-19-written-statement-30-day-deadline",
  rbiCompromise: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12513",
  rbiRecovery: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12378",
  rbiOmbudsman: "https://rbi.org.in/Scripts/FAQView.aspx?Id=153",
};

const linkClass = "text-[#9A6F0B] font-semibold underline decoration-[#D2A02A]/50 underline-offset-2 hover:decoration-[#D2A02A]";
const Src = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}</a>
);

const comparison = [
  {
    task: "Negotiate the settlement amount",
    self: "Yes",
    agency: "Yes",
    lawyer: "Yes",
  },
  {
    task: "Reply to a legal notice",
    self: "Yes, but your reply can be used in the case later",
    agency: "Ask who signs it. It should be a named advocate",
    lawyer: "Yes, signed by an advocate",
  },
  {
    task: "Appear in court for you",
    self: "You can appear for yourself",
    agency: "No, unless it brings in an advocate",
    lawyer: "Yes",
  },
  {
    task: "Answers to a professional regulator",
    self: "Not applicable",
    agency: "No separate regulator for settlement companies",
    lawyer: "Yes, the State Bar Council",
  },
  {
    task: "Force the lender to settle",
    self: "No",
    agency: "No",
    lawyer: "No. The lender decides under its own policy",
  },
  {
    task: "Effect on your credit report",
    self: "“Settled”",
    agency: "“Settled”",
    lawyer: "“Settled”. A lawyer does not change this",
  },
  {
    task: "Usually suits",
    self: "One small loan, no notice, and a clear written offer",
    agency: "Several unsecured loans, no legal notice yet",
    lawyer: "Any legal notice, a secured loan, or a large or disputed amount",
  },
];

const notices: { name: string; limit: ReactNode; does: string; more: { href: string; label: string } }[] = [
  {
    name: "Cheque bounce notice (Section 138)",
    limit: <><strong>15 days</strong> from receiving the notice to pay (<Src href={SRC.cheque}>Section 138</Src>)</>,
    does: "Checks whether the notice is valid, and settles or replies before a criminal complaint can be filed.",
    more: { href: "/138-case-if-accused-not-received-legal-notice", label: "Section 138 notices" },
  },
  {
    name: "Failed EMI auto-debit notice (Section 25)",
    limit: <><strong>15 days</strong> from receiving the notice to pay (<Src href={SRC.nach}>Section 25</Src>)</>,
    does: "Handles it like a cheque bounce notice. The penalty can also be criminal.",
    more: { href: "/section-25-payment-and-settlement-act-legal-defense", label: "Section 25 defence" },
  },
  {
    name: "Arbitration notice",
    limit: <><strong>30 days</strong> to respond on the arbitrator (<Src href={SRC.arbitration11}>Section 11</Src>). An award can be challenged within <strong>3 months</strong> (<Src href={SRC.arbitration34}>Section 34</Src>)</>,
    does: "Files your defence, objects if the lender chose the arbitrator alone, and keeps settlement talks open.",
    more: { href: "/bank-arbitration-notice-lawyer-india", label: "Bank arbitration notices" },
  },
  {
    name: "Court summons in a recovery suit",
    limit: <><strong>30 days</strong> to file your written statement; the court may allow up to 90 (<Src href={SRC.cpc8}>Order 8</Src>). In a summary suit, only <strong>10 days</strong> to enter appearance (<Src href={SRC.cpc37}>Order 37</Src>)</>,
    does: "Enters appearance and files your defence so the case is not decided without you.",
    more: { href: "/can-bank-file-case-for-personal-loan", label: "Bank cases on personal loans" },
  },
  {
    name: "Debt Recovery Tribunal (DRT) summons",
    limit: <><strong>30 days</strong> to file your written statement (<Src href={SRC.drt}>Section 19</Src>)</>,
    does: "Files your reply, checks the bank’s calculation and raises any counterclaim.",
    more: { href: "/debt-recovery-tribunal-advocate", label: "DRT advocate" },
  },
  {
    name: "SARFAESI notice on a home or property loan",
    limit: <><strong>60 days</strong> from the date of the notice to repay (<Src href={SRC.sarfaesi13}>Section 13</Src>), then <strong>45 days</strong> to approach the DRT after the bank acts (<Src href={SRC.sarfaesi17}>Section 17</Src>)</>,
    does: "Sends a written objection, negotiates a settlement and applies to the DRT if the bank moves on the property.",
    more: { href: "/secured-loan-settlement", label: "Secured loan settlement" },
  },
  {
    name: "Loan recall or demand notice",
    limit: <>The date printed in the notice</>,
    does: "Replies on the record and opens settlement talks before the lender picks a legal route.",
    more: { href: "/what-happens-after-bank-issues-recall-notice", label: "Loan recall notices" },
  },
];

const steps = [
  { stage: "1. Case review", we: "Read your loan papers, statements and notices", you: "A clear answer on whether settlement suits you" },
  { stage: "2. Deadlines first", we: "Note the last date on every notice and reply to the urgent ones", you: "A copy of each reply" },
  { stage: "3. Proposal", we: "Send the lender your hardship documents and an amount you can really pay", you: "The proposal in writing" },
  { stage: "4. Negotiation", we: "Deal with the collections or legal team on amount and dates", you: "Updates by phone, WhatsApp or the AMA Connect app" },
  { stage: "5. Settlement letter", we: "Check the lender’s letter line by line before you pay", you: "A letter on the lender’s letterhead" },
  { stage: "6. Payment and closure", we: "Follow up for the No Due Certificate and the credit bureau update", you: "Proof that nothing more is owed" },
];

const loanTypes = [
  { label: "Credit card dues", href: "/credit-card-settlement", note: "Unsecured. Interest and late fees are often the largest part of the bill." },
  { label: "Personal loan", href: "/personal-loan-settlement", note: "Unsecured. Arbitration and auto-debit notices are common." },
  { label: "Business or MSME loan", href: "/business-loan-settlement", note: "Check for personal guarantees and security before making an offer." },
  { label: "Home or property loan", href: "/secured-loan-settlement", note: "The lender can act against the property, so get advice at the first notice." },
  { label: "Car loan", href: "/car-loan-settlement", note: "Repossession and the sale of the car change what you still owe." },
  { label: "Loan app dues", href: "/app-loan-settlement", note: "First check that a registered lender stands behind the app." },
];

const cities = [
  { name: "Gurugram", href: "/lawyer-by-city/gurgaon" },
  { name: "Delhi", href: "/lawyer-by-city/delhi" },
  { name: "Noida", href: "/services/loan-settlement/noida" },
  { name: "Ghaziabad", href: "/lawyer-by-city/ghaziabad" },
  { name: "Faridabad", href: "/lawyer-by-city/faridabad" },
  { name: "Mumbai", href: "/lawyer-by-city/mumbai" },
  { name: "Pune", href: "/lawyer-by-city/pune" },
  { name: "Bangalore", href: "/lawyer-by-city/bangalore" },
  { name: "Hyderabad", href: "/lawyer-by-city/hyderabad" },
  { name: "Chennai", href: "/lawyer-by-city/chennai" },
  { name: "Kolkata", href: "/lawyer-by-city/kolkata" },
  { name: "Ahmedabad", href: "/lawyer-by-city/ahmedabad" },
  { name: "Jaipur", href: "/lawyer-by-city/jaipur" },
  { name: "Lucknow", href: "/lawyer-by-city/lucknow" },
  { name: "Chandigarh", href: "/lawyer-by-city/chandigarh" },
];

const faqs = [
  {
    question: "Do I need a lawyer to settle a loan?",
    answer:
      "No. You can negotiate with your lender yourself, and no rule requires a lawyer. A lawyer becomes useful once you receive a legal notice, when property or a guarantor is involved, or when the lender's figures are in dispute.",
  },
  {
    question: "Is a loan settlement lawyer better than a settlement agency?",
    answer:
      "It depends on the stage. Both can negotiate, and neither can force the lender to agree. If a notice, arbitration or court case has started, you need an advocate, because only an enrolled advocate is entitled to practise in court on your behalf.",
  },
  {
    question: "Can a lawyer guarantee how much of my loan will be waived?",
    answer:
      "No. Each lender settles under its own board-approved policy and can refuse. Treat any promise of a fixed waiver percentage made before your papers are read as a warning sign.",
  },
  {
    question: "Can a lawyer stop recovery agents from calling or visiting?",
    answer:
      "A lawyer cannot stop lawful recovery, but can act on harassment. RBI's rules do not allow recovery calls before 8 am or after 7 pm, threats, or pressure through your family and friends. A lawyer sends the lender a written complaint, and if it does not reply within 30 days, or the reply is unsatisfactory, the complaint can go to the RBI Ombudsman.",
  },
  {
    question: "Should I pay the settlement amount to the lawyer?",
    answer:
      "No. Pay the settlement amount directly to the lender's official loan account, and only after you hold the lender's settlement letter. The lawyer's fee is separate and should be agreed in writing.",
  },
  {
    question: "How long does loan settlement take with a lawyer?",
    answer:
      "There is no fixed time. It depends on the lender's approval process, how old the default is, whether a case is pending, and how soon you can arrange the money. Legal deadlines keep running during the talks, so notices still have to be answered on time.",
  },
  {
    question: "Will my CIBIL score fall if a lawyer settles my loan?",
    answer:
      "Yes, as it would with any settlement. The lender reports the account as 'Settled' instead of 'Closed', and future lenders can see it. If you can pay in full, even over a longer period, that is better for your credit record.",
  },
  {
    question: "Do I have to visit the office in Gurugram?",
    answer:
      "No. AMA Legal Solutions reviews papers and negotiates by phone, WhatsApp, email and the AMA Connect app for clients across India. You may still need to attend in person if your own case requires it, and we tell you in advance.",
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
      "name": "Loan Settlement Lawyer",
      "alternateName": "Loan Settlement Advocate",
      "serviceType": "Loan settlement and legal defence for borrowers",
      "description":
        "Advocates who negotiate loan and credit card settlements with banks, NBFCs and lending apps, and reply to the legal notices that arrive during the talks.",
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
        { "@type": "ListItem", "position": 3, "name": "Loan Settlement Lawyer", "item": PAGE_URL },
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
    images: [{ url: "/services/3.png", width: 1200, height: 630, alt: "Loan settlement lawyer in India" }],
  },
};

const tocSections = [
  { id: "what-is", title: "What the Lawyer Does" },
  { id: "lawyer-vs-agency", title: "Lawyer vs Agency" },
  { id: "notice-deadlines", title: "Notice Deadlines" },
  { id: "when-to-hire", title: "When You Need One" },
  { id: "process", title: "How We Work" },
  { id: "loan-types", title: "Loan Types" },
  { id: "how-to-choose", title: "How to Choose" },
  { id: "near-me", title: "Advocate Near Me" },
  { id: "about-ama", title: "About AMA" },
  { id: "faqs", title: "FAQs" },
];

const section = "scroll-mt-32";
const h2 = "text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-5";
const h3 = "text-base md:text-xl font-bold text-gray-900 mb-3";
const para = "text-base md:text-lg leading-relaxed mb-4 text-gray-700";
const list = "list-disc pl-5 space-y-2.5 text-base md:text-lg leading-relaxed text-gray-700";
/* A real <table> on larger screens; on phones each row stacks as a card so nothing is cut off sideways. */
const th = "p-4 text-left border-b border-gray-200 text-base font-bold text-gray-900";
const td =
  "p-4 align-top border-b border-gray-100 text-base leading-relaxed text-gray-700 max-md:block max-md:border-0 max-md:px-4 max-md:py-1.5 max-md:before:block max-md:before:text-xs max-md:before:font-semibold max-md:before:text-gray-500 max-md:before:content-[attr(data-label)]";

function DataTable({ caption, head, rows, highlightLast = false }: { caption: string; head: string[]; rows: ReactNode[][]; highlightLast?: boolean }) {
  const lastCol = head.length - 1;
  return (
    <div className="md:rounded-lg md:border md:border-gray-200 md:overflow-hidden">
      <table className="w-full border-collapse max-md:block">
        <caption className="sr-only">{caption}</caption>
        <thead className="max-md:sr-only">
          <tr className="bg-gray-100">
            {head.map((h, i) => (
              <th key={h} scope="col" className={`${th} ${highlightLast && i === lastCol ? "bg-[#F6EBD0]" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block max-md:space-y-3">
          {rows.map((cells, r) => (
            <tr key={r} className="max-md:block max-md:border max-md:border-gray-200 max-md:rounded-xl max-md:overflow-hidden max-md:pb-2">
              <th scope="row" className="p-4 align-top text-left border-b border-gray-100 text-base font-semibold text-gray-900 md:w-[24%] max-md:block max-md:bg-gray-100 max-md:py-3 max-md:mb-1.5">
                {cells[0]}
              </th>
              {cells.slice(1).map((c, i) => (
                <td key={i} data-label={head[i + 1]} className={`${td} ${highlightLast && i + 1 === lastCol ? "md:bg-[#FDFAF2] max-md:font-medium max-md:text-gray-900" : ""}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function LoanSettlementLawyerPage() {
  return (
    <>
      {/* Plain script tag so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        <div className="bg-[#F6F1E6] border-b border-[#30261C]/10">
          <div className="container mx-auto px-4 pt-28 pb-10 md:pt-40 md:pb-16 text-center">
            <h1 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight text-[#30261C]">
              Loan Settlement Lawyer in India
            </h1>
            <p className="text-base md:text-2xl mb-6 md:mb-9 max-w-3xl mx-auto text-[#554E45]">
              Advocates who negotiate with your bank and answer its legal notices, so a deadline is not missed while you talk.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#D2A02A] hover:bg-[#c09022] text-black font-bold py-3.5 px-8 md:py-4 md:px-10 rounded-full transition-colors text-base md:text-lg"
              >
                Send your notice on WhatsApp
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
              { label: "Loan Settlement Lawyer", href: "/loan-settlement-lawyers" },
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
                  <h2 className={h2}>What Does a Loan Settlement Lawyer Do?</h2>
                  <p className="text-base md:text-lg leading-relaxed mb-4 text-gray-800 font-medium bg-[#FAF8F5] p-4 md:p-5 rounded-xl border-l-4 border-[#D2A02A]">
                    A loan settlement lawyer is an enrolled advocate who negotiates with your bank, NBFC or loan app to close an overdue loan for a reduced amount, and answers the legal notices that arrive while the talks are on. A settlement company can also negotiate, but only an enrolled advocate is <Src href={SRC.advocatesAct}>entitled to practise in court</Src>.
                  </p>
                  <p className={para}>
                    That difference matters because the two things happen together. While one team at the bank discusses a settlement, another may be sending a cheque bounce, arbitration or court notice, and those notices have fixed time limits. Talks do not pause them.
                  </p>
                  <p className="text-sm text-gray-500">
                    Last updated: {LAST_UPDATED_TEXT}. New to the topic? Read <Link href="/loan-settlement" className={linkClass}>how loan settlement works</Link> first.
                  </p>
                </section>

                <InteractiveLeadFunnel preset="settlement-lawyer" />

                <section id="lawyer-vs-agency" className={section}>
                  <h2 className={h2}>Loan Settlement Lawyer vs Agency vs Doing It Yourself</h2>
                  <p className={para}>
                    All three can ask the lender for a settlement, and none of them can force one. They differ in what happens once a legal notice arrives.
                  </p>
                  <DataTable
                    caption="What you, a settlement agency and a loan settlement lawyer can each do"
                    head={["Task", "On your own", "Settlement agency or app", "Loan settlement lawyer"]}
                    rows={comparison.map((r) => [r.task, r.self, r.agency, r.lawyer])}
                    highlightLast
                  />
                  <p className="text-sm md:text-base text-gray-600 mt-4">
                    Comparing companies instead? See our list of <Link href="/best-loan-settlement-agencies-in-india" className={linkClass}>loan settlement agencies in India</Link>.
                  </p>
                </section>

                <section id="notice-deadlines" className={section}>
                  <h2 className={h2}>Which Notice Did You Get, and How Long Do You Have?</h2>
                  <p className={para}>
                    Find the notice in your hand. The clock starts from the date described in the table, not from the day you find a lawyer.
                  </p>
                  <DataTable
                    caption="Time limits for common loan notices in India"
                    head={["Notice", "Your time limit", "What the lawyer does"]}
                    rows={notices.map((n) => [
                      n.name,
                      n.limit,
                      <>{n.does} <Link href={n.more.href} className={linkClass}>{n.more.label}</Link></>,
                    ])}
                  />
                  <p className="text-sm text-gray-500 mt-3">
                    General information checked on {LAST_UPDATED_TEXT}. Your facts can change the date, so have the notice itself read before you rely on this table.
                  </p>
                </section>

                <section id="when-to-hire" className={section}>
                  <h2 className={h2}>When You Need a Lawyer, and When You Don&apos;t</h2>
                  <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                    <div className="border border-gray-200 rounded-xl p-4 md:p-6">
                      <h3 className={h3}>Speak to a lawyer now if</h3>
                      <ul className={list}>
                        <li>You have received any notice or summons listed above.</li>
                        <li>The loan is backed by your home, land or shop.</li>
                        <li>Someone has guaranteed your loan, or you guaranteed theirs.</li>
                        <li>The bank&apos;s figure looks wrong, or you did not take the loan.</li>
                        <li>Agents threaten you or contact your family or office.</li>
                      </ul>
                    </div>
                    <div className="border border-gray-200 rounded-xl p-4 md:p-6">
                      <h3 className={h3}>You may not need one if</h3>
                      <ul className={list}>
                        <li>You can still pay with a lower EMI. Ask the bank to restructure the loan first, because settlement hurts your credit record.</li>
                        <li>It is one small loan and no notice has come.</li>
                        <li>The lender has already sent a clear settlement letter and you can pay it on time.</li>
                      </ul>
                      <p className="text-base text-gray-700 mt-4 mb-0">
                        Our guide explains <Link href="/can-i-settle-my-loan-without-a-lawyer" className={linkClass}>settling a loan without a lawyer</Link>.
                      </p>
                    </div>
                  </div>
                </section>

                <section id="process" className={section}>
                  <h2 className={h2}>How AMA&apos;s Lawyers Handle a Loan Settlement</h2>
                  <p className={para}>
                    Lenders settle under their own <Src href={SRC.rbiCompromise}>board-approved policy</Src>, so a settlement is the lender&apos;s decision and not a right. Our work is to protect your position while that decision is made, and to get the result in writing.
                  </p>
                  <DataTable
                    caption="Stages of a loan settlement handled by AMA Legal Solutions"
                    head={["Stage", "What we do", "What you get"]}
                    rows={steps.map((x) => [x.stage, x.we, x.you])}
                  />
                  <h3 className={`${h3} mt-6`}>Keep these papers ready</h3>
                  <ul className={list}>
                    <li>The loan agreement or card statement, and the latest outstanding amount.</li>
                    <li>Every notice, email and message from the lender, with the envelope or date received.</li>
                    <li>Proof of what went wrong: job loss letter, medical bills, or business accounts.</li>
                    <li>Bank statements for the last six months.</li>
                  </ul>
                  <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
                    To see a rough range before you call, use the <Link href="/loan-settlement-amount-calculator" className={linkClass}>loan settlement calculator</Link>. Before paying, check <Link href="/how-to-know-if-the-settlement-letter-is-valid" className={linkClass}>whether the settlement letter is valid</Link>.
                  </p>
                </section>

                <section id="loan-types" className={section}>
                  <h2 className={h2}>What Changes With the Type of Loan</h2>
                  <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                    {loanTypes.map((l) => (
                      <Link key={l.href} href={l.href} className="block border border-gray-200 rounded-xl p-4 hover:border-[#D2A02A] transition-colors">
                        <span className="block font-bold text-gray-900 text-base">{l.label}</span>
                        <span className="block text-gray-600 text-sm md:text-base mt-1">{l.note}</span>
                      </Link>
                    ))}
                  </div>
                </section>

                <section id="how-to-choose" className={section}>
                  <h2 className={h2}>How to Choose a Loan Settlement Lawyer</h2>
                  <p className={para}>
                    Ask these questions of anyone you are thinking of hiring, including us.
                  </p>
                  <ul className={`${list} mb-6`}>
                    <li><strong>Who is my advocate?</strong> Ask for the name and Bar Council enrolment number, and check it with the State Bar Council.</li>
                    <li><strong>What does the fee cover?</strong> Get the total, the stages, taxes, and what happens if the lender refuses, in writing.</li>
                    <li><strong>Who replies to notices and attends hearings?</strong> Some cases need a local advocate as well.</li>
                    <li><strong>Where does my settlement money go?</strong> The only right answer is the lender&apos;s own loan account.</li>
                  </ul>
                  <h3 className={h3}>Walk away if someone</h3>
                  <ul className={list}>
                    <li>Promises a fixed waiver before reading your papers.</li>
                    <li>Says they are approved by RBI. RBI regulates lenders, not settlement firms.</li>
                    <li>Tells you to stop paying and ignore notices.</li>
                    <li>Offers to delete the &quot;Settled&quot; remark from your credit report.</li>
                  </ul>
                  <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
                    More on this: <Link href="/loan-settlement-agency-fees-and-charges-in-india" className={linkClass}>how settlement fees work</Link>.
                  </p>
                </section>

                <section id="near-me" className={section}>
                  <h2 className={h2}>Loan Settlement Advocate Near Me</h2>
                  <p className={para}>
                    Your lawyer does not have to be in your city for the negotiation, because lenders settle by email and phone. Location matters when a hearing is fixed, so ask who will attend it.
                  </p>
                  <div className="bg-[#FAF8F5] border border-[#D2A02A]/40 rounded-xl p-4 md:p-6 mb-5">
                    <p className="text-base text-gray-800 m-0">
                      <strong>AMA Legal Solutions, Gurugram.</strong> 2493AP, Block G, Sushant Lok 2, Sector 57, Gurugram 122011. Open every day, 10 am to 7:30 pm. Convenient for Delhi, Gurugram, Faridabad and Noida; clients elsewhere are served by phone and WhatsApp.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
                    {cities.map((c) => (
                      <Link key={c.href} href={c.href} className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm md:text-base text-gray-800 hover:border-[#D2A02A] transition-colors">
                        Loan settlement in {c.name}
                      </Link>
                    ))}
                  </div>
                  <p className="text-base text-gray-700 mt-4 mb-0">
                    Find other places in the <Link href="/lawyer-by-city" className={linkClass}>full city list</Link>.
                  </p>
                </section>

                <section id="about-ama" className={section}>
                  <h2 className={h2}>About AMA Legal Solutions</h2>
                  <p className={para}>
                    AMA Legal Solutions is a law firm in Gurugram founded by <Link href="/who-is-anuj-anand-malik" className={linkClass}>advocate Anuj Anand Malik</Link>. It acts for borrowers in loan settlement, bank notices, arbitration and recovery harassment, and works with clients across India.
                  </p>
                  <p className={para}>
                    You can read <Link href="/ama-legal-solutions-reviews" className={linkClass}>client reviews</Link>, or check <Link href="/which-one-is-the-real-amalegalsolutions" className={linkClass}>that you are dealing with the real AMA Legal Solutions</Link> before you share documents or pay anyone.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#D2A02A] text-black font-semibold text-base hover:bg-[#b88a22] transition-colors">
                      Send your notice on WhatsApp
                    </a>
                    <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-gray-400 text-gray-900 font-semibold text-base hover:border-[#D2A02A] transition-colors">
                      Get a call back from an associate
                    </Link>
                  </div>
                </section>

                <section id="faqs" className={section}>
                  <h2 className={h2}>Loan Settlement Lawyer: Frequently Asked Questions</h2>
                  <div className="divide-y divide-gray-200">
                    {faqs.map((f) => (
                      <div key={f.question} className="py-5 first:pt-0 last:pb-0">
                        <h3 className="text-base md:text-xl font-bold text-gray-900 mb-2">{f.question}</h3>
                        <p className="text-base md:text-lg text-gray-700 leading-relaxed m-0">{f.answer}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-6 mb-0">
                    RBI sources: <Src href={SRC.rbiRecovery}>recovery agent rules</Src>, <Src href={SRC.rbiOmbudsman}>Ombudsman scheme</Src> and <Src href={SRC.rbiCompromise}>compromise settlement framework</Src>. This page is general information, not advice on your case.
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
