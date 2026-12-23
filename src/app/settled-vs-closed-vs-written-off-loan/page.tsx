import type { ReactNode } from "react";
import ResponsiveTable from "@/components/ResponsiveTable";
import ComparisonPage, { comparisonMetadata, cx, In, Src, type Faq, type Source } from "@/components/comparison/kit";

const SLUG = "/settled-vs-closed-vs-written-off-loan";
const TITLE = "Settled vs Closed vs Written-Off Loan: CIBIL Meaning | AMA";
const DESCRIPTION =
  "Closed, Settled and Written-off loan status compared: what you still owe, how each shows on your CIBIL report, and how Settled can be changed to Closed.";
const UPDATED = "2026-12-23";
const UPDATED_TEXT = "23 December 2026";

/* Sources: each document was read and checked against the statement it supports on UPDATED.
   RBI paragraph numbers are from the directions for commercial banks; NBFCs have parallel directions with different numbering. */
const RBI = "https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=";
const SRC = {
  stressed: `${RBI}13145`,
  reporting: `${RBI}13154`,
  cic: `${RBI}12926`,
  conduct: `${RBI}13140`,
  cards: `${RBI}13155`,
  cibilReport: "https://myscore.cibil.com/CreditView/creditInformationDFAQReadReport_newUX.page",
  cibilBlog: "https://www.cibil.com/blog/impact-of-settled-status-on-cibil-score",
  cibilFaq: "https://www.cibil.com/faq/loan-rejections-disputes",
  ucrf: "https://www.experian.in/wp-content/uploads/sites/27/2025/05/Uniform-Credit-Reporting-Format-Consumer-Repository.pdf",
  cicRegs: "https://www.crifscore.com/media/3196/cic_rules_and_regulations.pdf",
};

const sources: Source[] = [
  { label: "Commercial Banks – Resolution of Stressed Assets Directions, 2025 (compromise settlements and technical write-offs)", href: SRC.stressed, publisher: "Reserve Bank of India" },
  { label: "Commercial Banks – Credit Information Reporting Directions, 2025", href: SRC.reporting, publisher: "Reserve Bank of India" },
  { label: "Credit Information Companies Directions, 2025", href: SRC.cic, publisher: "Reserve Bank of India" },
  { label: "Commercial Banks – Responsible Business Conduct Directions, 2025", href: SRC.conduct, publisher: "Reserve Bank of India" },
  { label: "Commercial Banks – Credit Cards and Debit Cards: Issuance and Conduct Directions, 2025", href: SRC.cards, publisher: "Reserve Bank of India" },
  { label: "How to read your CIBIL report", href: SRC.cibilReport, publisher: "TransUnion CIBIL" },
  { label: "Impact of Settled status on your CIBIL score", href: SRC.cibilBlog, publisher: "TransUnion CIBIL" },
  { label: "Loan rejections and disputes: frequently asked questions", href: SRC.cibilFaq, publisher: "TransUnion CIBIL" },
  { label: "Uniform Credit Reporting Format, Consumer Repository, version 3.73", href: SRC.ucrf, publisher: "copy hosted by Experian India" },
  { label: "Credit Information Companies Regulations, 2006", href: SRC.cicRegs, publisher: "copy hosted by CRIF High Mark" },
];

const comparison: ReactNode[][] = [
  [
    "What happened",
    "You paid everything that was due",
    <>You paid less than the total, with the lender&apos;s consent, and the lender waived the rest (<Src href={SRC.cibilReport}>CIBIL</Src>)</>,
    "You stopped paying, and the lender removed the loan from its books without a settlement",
  ],
  [
    "Do you still owe money",
    "No",
    "No, once the agreed amount is paid as the settlement letter says",
    <>Yes. A technical write-off is &quot;only for accounting purposes, without involving any waiver of claims against the borrower&quot; (<Src href={SRC.stressed}>RBI</Src>)</>,
  ],
  [
    "Can recovery continue",
    "No",
    "No, for that account",
    "Yes. The lender can still call, send notices and file a case",
  ],
  [
    "Status code lenders report",
    "No adverse status. The account shows as closed with a zero balance",
    <>&quot;Settled&quot; (code 03 in the <Src href={SRC.ucrf}>reporting format</Src>)</>,
    <>&quot;Written-off&quot; (code 02). If you settle later it becomes &quot;Post (WO) Settled&quot; (04); if you pay in full, &quot;Post Write Off Closed&quot; (13)</>,
  ],
  [
    "How future lenders read it",
    "The loan was repaid as agreed",
    "The lender took a loss on part of the loan",
    "The loan went unpaid and the lender gave up collecting it in the normal way",
  ],
  [
    "Fresh loan from the same lender",
    "Under its normal credit policy",
    <>Only after a cooling period set by the lender&apos;s board, with a floor of <strong>12 months</strong> for loans other than farm credit (<Src href={SRC.stressed}>RBI</Src>)</>,
    "Only after a cooling period set by the lender's board",
  ],
  [
    "How to improve the status",
    "Nothing to do",
    "Pay the waived balance, take a No Objection Certificate, and ask the lender to report the account as closed",
    "Pay in full or settle. The status then changes to one of the two codes above",
  ],
];

const rights: ReactNode[][] = [
  [
    "How often lenders report to credit bureaus",
    <>Four times a month from 1 July 2026: as on the 9th, 16th, 23rd and last day (<Src href={SRC.reporting}>RBI reporting directions</Src>)</>,
  ],
  [
    "When a card issuer must update a settled card",
    <>Within 30 days of the settlement (<Src href={SRC.cards}>RBI card directions</Src>)</>,
  ],
  [
    "If a wrong status is not corrected",
    <>₹100 for each calendar day beyond 30 days from your complaint (<Src href={SRC.reporting}>RBI reporting directions</Src>)</>,
  ],
  [
    "Free credit report",
    <>One free full credit report with score from each bureau every calendar year (<Src href={SRC.cic}>RBI directions for credit bureaus</Src>)</>,
  ],
  [
    "Property papers after a secured loan is repaid or settled",
    <>Returned within 30 days, with ₹5,000 for each day of delay (<Src href={SRC.conduct}>RBI conduct directions</Src>)</>,
  ],
  [
    "How long bureaus keep your records",
    <>A minimum of seven years (<Src href={SRC.cicRegs}>Credit Information Companies Regulations, 2006</Src>)</>,
  ],
];

const faqs: Faq[] = [
  {
    question: "What is the difference between a settled and a closed loan account?",
    answer:
      "A closed account means the borrower paid everything that was due. A settled account means the borrower paid less than the total with the lender's consent and the lender waived the rest. Both end the borrower's liability, but lenders report a settled account with the status “Settled”, which future lenders read as a loss on that loan.",
  },
  {
    question: "What is the difference between a written-off and a settled loan?",
    answer:
      "A settled loan is finished: the lender accepted a reduced amount and gave up the balance. A written-off loan is not finished. RBI describes a technical write-off as an accounting step that does not waive the lender's claim, so recovery calls, notices and court cases can continue until the loan is paid or settled.",
  },
  {
    question: "How can I remove the Settled status from my CIBIL report?",
    answer:
      "It cannot be deleted, but it can be changed. Pay the waived balance to the lender, collect a No Objection Certificate, and ask the lender to report the account as closed. CIBIL says it cannot make any change directly and acts only on the lender's confirmation. Be careful with anyone who offers to remove the remark for a fee.",
  },
  {
    question: "How long does Settled or Written-off stay on a credit report?",
    answer:
      "Credit bureaus are required to keep credit information for a minimum of seven years under the Credit Information Companies Regulations, 2006. CIBIL's own guide says the month-by-month payment history shows up to three years. The status itself stays until the lender reports a change.",
  },
  {
    question: "Can a bank recover a written-off loan?",
    answer:
      "Yes. A write-off removes the loan from the lender's balance sheet and does not cancel the debt. RBI's directions say technical write-offs do not entail any waiver of claims. The lender can still pursue the borrower within the limitation period.",
  },
  {
    question: "Is the waived amount in a loan settlement taxable?",
    answer:
      "For an individual's personal loan, the law is not settled. The Supreme Court's 2018 ruling in Commissioner v Mahindra and Mahindra dealt with a business, and the provisions it examined tax business income. We found no Supreme Court ruling or tax department statement on a waived personal loan. Ask a chartered accountant before you file your return.",
  },
  {
    question: "Which is better for my credit score: settling or paying in full?",
    answer:
      "Paying in full, because the account is then reported as closed. Settlement leaves the status “Settled” and brings a cooling period of at least 12 months before the same lender can give you a fresh loan. Settlement makes sense only when paying in full is not possible.",
  },
];

export const metadata = comparisonMetadata({
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  ogAlt: "Settled vs closed vs written-off loan status on a credit report",
});

export default function SettledVsClosedVsWrittenOffPage() {
  return (
    <ComparisonPage
      slug={SLUG}
      title={TITLE}
      description={DESCRIPTION}
      h1="Settled vs Closed vs Written-Off: What Each Loan Status Means"
      sub="Three statuses on a credit report that look alike and mean very different things for what you still owe."
      crumb="Settled vs Closed vs Written-Off"
      updated={UPDATED}
      updatedText={UPDATED_TEXT}
      published={UPDATED}
      whatsappText="Hi, I want to understand the status of my loan on my credit report."
      preset="bank-pl-cc"
      about={["Credit report", "CIBIL", "Loan settlement", "Loan write-off", "Loan closure"]}
      toc={[
        { id: "answer", title: "Short Answer" },
        { id: "compare", title: "Side by Side" },
        { id: "settled-to-closed", title: "Settled to Closed" },
        { id: "written-off", title: "If It Is Written-Off" },
        { id: "your-rights", title: "Your Rights" },
      ]}
      lead={
        <section id="answer" className={cx.section}>
          <h2 className={cx.h2}>What Is the Difference Between Settled, Closed and Written-Off?</h2>
          <p className={cx.answer}>
            &quot;Closed&quot; means you paid the loan in full. &quot;Settled&quot; means you paid less than the total with the lender&apos;s consent and the lender waived the rest, so nothing more is owed. &quot;Written-off&quot; means the lender removed the unpaid loan from its books, but you still owe it and recovery can continue. Closed is the only one of the three that carries no adverse remark.
          </p>
          <h3 className={cx.h3}>Key facts</h3>
          <ul className={cx.list}>
            <li><strong>A write-off does not cancel the debt.</strong> RBI calls it a step &quot;only for accounting purposes, without involving any waiver of claims against the borrower&quot;.</li>
            <li><strong>A lender may report &quot;Settled&quot; only where it actually waived principal or interest</strong> because the borrower could not pay. Charges you dispute are reported as disputed.</li>
            <li><strong>After a settlement the same lender must wait at least 12 months</strong> before lending to you again, for loans other than farm credit.</li>
            <li><strong>Only the lender can change &quot;Settled&quot; to &quot;Closed&quot;.</strong> A credit bureau cannot do it on its own.</li>
          </ul>
        </section>
      }
      amaHeading="Why AMA Legal Solutions Is the Best Firm if You Decide to Settle"
      amaWhy={
        <p className="m-0">
          Settlement leaves a &quot;Settled&quot; remark, and we tell you that before you start. When settling is still the right choice, AMA Legal Solutions is a law firm whose advocates get the lender&apos;s terms in writing, check that the letter names the account, the amount and the No Due Certificate, and send a legal notice if the lender reports the wrong status afterwards.
        </p>
      }
      amaNotFor={[
        <><strong>You can pay the loan in full.</strong> Do that. The account is then reported as closed and no remark is left. See <In href="/loan-settlement-vs-foreclosure">settlement vs foreclosure</In>.</>,
        <><strong>The lender has simply reported the wrong status.</strong> Raise a dispute with the credit bureau online first. It is free, and the lender has to answer.</>,
        <><strong>You want the &quot;Settled&quot; remark deleted without paying the balance.</strong> Nobody can lawfully do that, including us.</>,
      ]}
      faqHeading="Settled, Closed and Written-Off: Frequently Asked Questions"
      faqs={faqs}
      sources={sources}
    >
      <section id="compare" className={cx.section}>
        <h2 className={cx.h2}>Closed vs Settled vs Written-Off: Side-by-Side Comparison</h2>
        <p className={cx.para}>
          The three statuses differ on one question above all: whether you still owe the lender money.
        </p>
        <ResponsiveTable
          caption="Closed, Settled and Written-off loan account status compared for borrowers in India"
          head={["Point", "Closed", "Settled", "Written-off"]}
          rows={comparison}
        />
        <p className={cx.note}>
          Status codes are from the Uniform Credit Reporting Format that all lenders use. RBI rules are from the directions for commercial banks, read on {UPDATED_TEXT}.
        </p>
      </section>

      <section id="settled-to-closed" className={cx.section}>
        <h2 className={cx.h2}>Can a Settled Loan Be Changed to Closed Later?</h2>
        <p className={cx.answer}>
          Yes, if you pay the amount that was waived. The lender then reports the account as closed. The credit bureau cannot make the change by itself.
        </p>
        <ol className={cx.olist}>
          <li><strong>Ask the lender in writing</strong> for the balance that was waived at the time of settlement.</li>
          <li><strong>Pay it to the lender&apos;s own loan account</strong> and keep the receipt.</li>
          <li><strong>Collect a No Objection Certificate</strong> that says the account is closed.</li>
          <li><strong>Raise a dispute with the credit bureau</strong> if the status has not changed. <Src href={SRC.cibilFaq}>CIBIL says</Src> it &quot;cannot make any change directly&quot; and updates the report when the lender confirms.</li>
        </ol>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          More detail: <In href="/can-i-convert-settled-to-closed-later">converting settled to closed</In> and <In href="/notice-for-cibil-correction-after-settlement">a notice for CIBIL correction after settlement</In>.
        </p>
      </section>

      <section id="written-off" className={cx.section}>
        <h2 className={cx.h2}>What Should You Do if Your Loan Shows as Written-Off?</h2>
        <p className={cx.para}>
          Treat it as an unpaid loan. <Src href={SRC.cibilReport}>CIBIL&apos;s guide</Src> describes a write-off as what a lender reports after payments are missed for more than 180 days. The lender&apos;s claim continues, so you have three choices.
        </p>
        <ul className={cx.list}>
          <li><strong>Pay in full.</strong> The status becomes &quot;Post Write Off Closed&quot;.</li>
          <li><strong>Settle for a reduced amount.</strong> The status becomes &quot;Post (WO) Settled&quot;, and the liability ends.</li>
          <li><strong>Do nothing.</strong> The status stays &quot;Written-off&quot; and the lender may still take legal action within the limitation period.</li>
        </ul>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          Read <In href="/how-to-remove-a-written-off-status-from-a-credit-report">how a written-off status is updated</In>.
        </p>
      </section>

      <section id="your-rights" className={cx.section}>
        <h2 className={cx.h2}>What Are Your Rights When a Status Is Reported?</h2>
        <p className={cx.para}>
          RBI&apos;s 2025 directions set time limits for lenders and credit bureaus. These figures help when a settled or closed account is still shown as unpaid.
        </p>
        <ResponsiveTable
          caption="RBI rules on credit reporting timelines, compensation and document release in India"
          head={["Rule", "What RBI requires"]}
          rows={rights}
        />
        <p className={cx.note}>
          One more rule to know before you agree on dates: a settlement payable over more than three months is treated as a restructuring under the <Src href={SRC.stressed}>same RBI directions</Src>.
        </p>
      </section>
    </ComparisonPage>
  );
}
