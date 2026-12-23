import type { ReactNode } from "react";
import ResponsiveTable from "@/components/ResponsiveTable";
import ComparisonPage, { comparisonMetadata, cx, In, Src, type Faq, type Source } from "@/components/comparison/kit";

const SLUG = "/arbitration-vs-lok-adalat-vs-drt-vs-civil-court";
const TITLE = "Arbitration vs Lok Adalat vs DRT vs Civil Court | AMA";
const DESCRIPTION =
  "Where can a bank take an unpaid loan? Arbitration, Lok Adalat, DRT and civil court compared on amount limits, time, appeal and whether you must agree.";
const UPDATED = "2026-12-23";
const UPDATED_TEXT = "23 December 2026";

/* Sources: each document was read and checked against the statement it supports on UPDATED. */
const SRC = {
  arb: "https://indiacode.gov.in/act/51601006-0e76-4a81-83ce-739f3a021112",
  lsa: "https://indiacode.gov.in/act/a742f03e-3129-4b8d-8dda-af2a36190b18",
  rdb: "https://indiacode.gov.in/act/703fcb7e-ff42-4ca7-86de-e701149ad002",
  cca: "https://indiacode.gov.in/act/14782d77-dfa1-494f-a277-ac0006c05b7f",
  cpc: "https://indiacode.gov.in/act/3d38ec80-965e-4df0-a2d2-3d97cb1dc702",
  limitation: "https://indiacode.gov.in/act/5e69d11a-63e7-4a63-b86f-e063bcdeaee2",
  ni: "https://indiacode.gov.in/act/38b01c2d-f1b8-4b1f-a8bf-86b4da3b72a0",
  nalsaNla: "https://nalsa.gov.in/national-lok-adalat/",
  nalsa2027: "https://haryana.nalsa.gov.in/?p=6551",
  bhadra: "https://indiankanoon.org/doc/23027026/",
};

const sources: Source[] = [
  { label: "Arbitration and Conciliation Act, 1996 (Sections 21, 29A, 34, 36, 37 and 43)", href: SRC.arb, publisher: "India Code" },
  { label: "Legal Services Authorities Act, 1987 (Sections 19 to 21)", href: SRC.lsa, publisher: "India Code" },
  { label: "Recovery of Debts and Bankruptcy Act, 1993 (Sections 1, 2, 18, 19, 20, 21 and 25)", href: SRC.rdb, publisher: "India Code" },
  { label: "Commercial Courts Act, 2015 (Sections 2, 12A and 13)", href: SRC.cca, publisher: "India Code" },
  { label: "Code of Civil Procedure, 1908 (Orders VIII and XXXVII)", href: SRC.cpc, publisher: "India Code" },
  { label: "Limitation Act, 1963 (Sections 18 and 19; Articles 19, 37, 62 and 136)", href: SRC.limitation, publisher: "India Code" },
  { label: "Negotiable Instruments Act, 1881 (Sections 138 and 143)", href: SRC.ni, publisher: "India Code" },
  { label: "National Lok Adalat reports for 2026", href: SRC.nalsaNla, publisher: "National Legal Services Authority" },
  { label: "National Lok Adalat calendar for 2027 (NALSA letter dated 15 December 2026)", href: SRC.nalsa2027, publisher: "Haryana State Legal Services Authority" },
  { label: "Bhadra International v Airports Authority of India, 2026 INSC 6, 5 January 2026", href: SRC.bhadra, publisher: "Supreme Court of India, text on Indian Kanoon" },
];

const ARB = ({ children }: { children: ReactNode }) => <Src href={SRC.arb}>{children}</Src>;
const LSA = ({ children }: { children: ReactNode }) => <Src href={SRC.lsa}>{children}</Src>;
const RDB = ({ children }: { children: ReactNode }) => <Src href={SRC.rdb}>{children}</Src>;
const CCA = ({ children }: { children: ReactNode }) => <Src href={SRC.cca}>{children}</Src>;

const comparison: ReactNode[][] = [
  [
    "Who decides",
    "An arbitrator, not a judge",
    "Nobody decides. A bench helps both sides agree",
    "The Debts Recovery Tribunal",
    "A civil judge, or a commercial court for commercial disputes",
  ],
  [
    "Who can start it",
    "Either side, if the loan agreement has an arbitration clause",
    "Either side can ask; a court can also refer a pending case",
    <>Only a bank or a financial institution (<RDB>Section 19</RDB>)</>,
    "Any lender",
  ],
  [
    "Amount limits",
    "None in the Act",
    "None for a regular Lok Adalat",
    <><strong>₹20 lakh and above</strong> (<RDB>Section 1(4)</RDB> and the 2018 notification)</>,
    <>Commercial courts hear commercial disputes of <strong>₹3 lakh and above</strong> (<CCA>Section 2</CCA>)</>,
  ],
  [
    "Does the borrower have to agree",
    "Agreement is in the loan contract. The choice of arbitrator needs both sides",
    <>Yes. It can only record a &quot;compromise or settlement&quot; (<LSA>Section 20</LSA>)</>,
    "No",
    "No",
  ],
  [
    "Borrower's time to reply",
    <>The date the arbitrator sets. <strong>15 days</strong> to challenge the arbitrator (<ARB>Section 13</ARB>)</>,
    "The hearing date on the notice",
    <><strong>30 days</strong> for the written statement (<RDB>Section 19</RDB>)</>,
    <><strong>30 days</strong>, extendable to 90, or 120 in a commercial suit; <strong>10 days</strong> to appear in a summary suit (<Src href={SRC.cpc}>CPC</Src>)</>,
  ],
  [
    "Time target in the law",
    <>Award within <strong>12 months</strong> of pleadings being complete, plus 6 by consent (<ARB>Section 29A</ARB>)</>,
    "No period in the Act. Matters are taken up on the Lok Adalat day",
    <>Disposal in <strong>180 days</strong> (<RDB>Section 19(24)</RDB>)</>,
    "No fixed limit for an ordinary suit",
  ],
  [
    "Result",
    <>An award, enforced like a court decree (<ARB>Section 36</ARB>)</>,
    <>An award deemed to be a civil court decree, &quot;final and binding&quot; (<LSA>Section 21</LSA>)</>,
    <>A recovery certificate. The Recovery Officer can attach and sell property (<RDB>Section 25</RDB>)</>,
    "A decree, executed by the court",
  ],
  [
    "Appeal or challenge",
    <>Application to set aside within <strong>3 months</strong>, plus 30 days (<ARB>Section 34</ARB>)</>,
    <>&quot;No appeal shall lie&quot; (<LSA>Section 21</LSA>)</>,
    <>Appeal to the DRAT within <strong>30 days</strong>, with a deposit of 50% of the amount, which can be reduced to 25% (<RDB>Sections 20 and 21</RDB>)</>,
    <>Appeal under the Code; <strong>60 days</strong> from a commercial court (<CCA>Section 13</CCA>)</>,
  ],
  [
    "Best for the borrower when",
    "The arbitrator is neutral and you file a defence",
    "You can pay a reduced amount and want the matter closed",
    "The bank's calculation is wrong and you want it tested",
    "You have a real defence that needs evidence",
  ],
];

const lokAdalatDates: ReactNode[][] = [
  ["2026", "14 March, 9 May and 12 September", <Src href={SRC.nalsaNla}>NALSA reports</Src>],
  ["2027", "13 March, 8 May, 11 September and 11 December", <Src href={SRC.nalsa2027}>NALSA letter of 15 December 2026</Src>],
];

const limitation: ReactNode[][] = [
  ["Money lent", "3 years from the loan", "Article 19"],
  ["Loan repayable in instalments with a default clause", "3 years from the default", "Article 37"],
  ["Money secured by a mortgage", "12 years", "Article 62"],
  ["Executing a decree already passed", "12 years", "Article 136"],
];

const faqs: Faq[] = [
  {
    question: "What is the difference between arbitration and Lok Adalat for a loan?",
    answer:
      "In arbitration an arbitrator decides the dispute and passes an award, whether or not the borrower agrees with it. In a Lok Adalat nobody decides: it can only record a settlement that both the lender and the borrower accept. An arbitration award can be challenged within three months. A Lok Adalat award cannot be appealed.",
  },
  {
    question: "Can a bank file a DRT case for a personal loan or credit card?",
    answer:
      "Only if the amount is ₹20 lakh or more. The Recovery of Debts and Bankruptcy Act, 1993 does not apply below the notified amount, which has been ₹20 lakh since 2018. Below that, banks use arbitration, a civil suit, a Lok Adalat or a cheque bounce complaint.",
  },
  {
    question: "Can an NBFC file a case in the DRT?",
    answer:
      "Section 19 of the Recovery of Debts and Bankruptcy Act, 1993 lets only a bank or a financial institution apply to the DRT, and the definition of financial institution does not name NBFCs. An NBFC usually relies on arbitration, a civil suit or, if it is notified for the purpose, the SARFAESI Act for secured loans.",
  },
  {
    question: "Is a Lok Adalat award final?",
    answer:
      "Yes. Under Section 21 of the Legal Services Authorities Act, 1987 a Lok Adalat award is deemed to be a decree of a civil court, is final and binding on the parties, and no appeal lies against it. That is why you should agree only to an amount and dates you can actually meet.",
  },
  {
    question: "Which is faster for the bank: arbitration, DRT or civil court?",
    answer:
      "On paper, the DRT has a target of 180 days and an arbitration award is due within 12 months of pleadings being complete. An ordinary civil suit has no fixed limit, though a summary suit under Order XXXVII gives the borrower only 10 days to appear.",
  },
  {
    question: "Can a bank use more than one of these at the same time?",
    answer:
      "Yes, in several combinations. A cheque bounce complaint is a criminal case and can run alongside arbitration or a civil claim for the same loan. For secured loans, the Supreme Court has held that a lender can use the SARFAESI Act and the DRT together. A settlement letter should therefore name every case that is to be withdrawn.",
  },
  {
    question: "How long does a bank have to file a case for an unpaid loan?",
    answer:
      "Generally three years. Under the Limitation Act, 1963 a suit for money lent must be filed within three years, and for an instalment loan with a default clause within three years of the default. A written acknowledgment of the debt or a part-payment made within that period starts it again, and a decree can be executed for 12 years.",
  },
];

export const metadata = comparisonMetadata({
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  ogAlt: "Arbitration vs Lok Adalat vs DRT vs civil court for loan recovery",
});

export default function ForumsComparisonPage() {
  return (
    <ComparisonPage
      slug={SLUG}
      title={TITLE}
      description={DESCRIPTION}
      h1="Arbitration vs Lok Adalat vs DRT vs Civil Court for Loan Recovery"
      sub="Four places a lender can take an unpaid loan, and what each one means for the borrower."
      crumb="Arbitration vs Lok Adalat vs DRT vs Civil Court"
      updated={UPDATED}
      updatedText={UPDATED_TEXT}
      published={UPDATED}
      whatsappText="Hi, my lender has started a case for my loan and I want to know my options."
      about={["Arbitration", "Lok Adalat", "Debts Recovery Tribunal", "Civil suit", "Loan recovery in India"]}
      toc={[
        { id: "answer", title: "Short Answer" },
        { id: "compare", title: "Side by Side" },
        { id: "which-forum", title: "Which One the Bank Picks" },
        { id: "lok-adalat-dates", title: "Lok Adalat Dates" },
        { id: "limitation", title: "Time Limit to Sue" },
        { id: "settle", title: "Settling in Each" },
      ]}
      lead={
        <section id="answer" className={cx.section}>
          <h2 className={cx.h2}>Where Can a Bank Take an Unpaid Loan: Arbitration, Lok Adalat, DRT or Civil Court?</h2>
          <p className={cx.answer}>
            A lender can use four routes to recover an unpaid loan. Arbitration is a private case decided by an arbitrator under the loan agreement. A Lok Adalat only records a settlement that both sides accept. The Debts Recovery Tribunal hears claims of ₹20 lakh and above by banks and financial institutions. A civil court hears any other recovery suit. A cheque bounce complaint is a separate criminal case that can run alongside any of them.
          </p>
          <h3 className={cx.h3}>Key facts</h3>
          <ul className={cx.list}>
            <li><strong>Only the Lok Adalat needs your agreement</strong> to the outcome. The other three can decide against you in your absence.</li>
            <li><strong>The DRT is not open to every lender or every loan.</strong> It takes claims of ₹20 lakh and above from banks and financial institutions.</li>
            <li><strong>A Lok Adalat award cannot be appealed.</strong> The Act says &quot;no appeal shall lie&quot;.</li>
            <li><strong>A DRT appeal needs a deposit</strong> of 50% of the amount due, which the appellate tribunal can reduce to 25%.</li>
          </ul>
        </section>
      }
      amaHeading="Why AMA Legal Solutions Is the Best Firm Whichever Route the Lender Takes"
      amaWhy={
        <p className="m-0">
          The lender chooses the route, and each one has its own reply and time limit. AMA Legal Solutions is a law firm, so its advocates can file your defence in an arbitration, the DRT or a court, attend a Lok Adalat with you, and negotiate the settlement that ends the case. One settlement letter can then name every proceeding that must be withdrawn.
        </p>
      }
      amaNotFor={[
        <><strong>The lender has offered a figure in a Lok Adalat that you can pay.</strong> You can accept it yourself. Read the terms first, because the award is final.</>,
        <><strong>No case has started and you can still pay a lower EMI.</strong> Ask the lender to restructure the loan. See <In href="/loan-settlement-vs-debt-consolidation">settlement vs restructuring</In>.</>,
        <><strong>The hearing is in a distant city and needs a local advocate in person.</strong> Ask any firm, including us, who will attend.</>,
      ]}
      faqHeading="Arbitration, Lok Adalat, DRT and Civil Court: Frequently Asked Questions"
      faqs={faqs}
      sources={sources}
    >
      <section id="compare" className={cx.section}>
        <h2 className={cx.h2}>Arbitration vs Lok Adalat vs DRT vs Civil Court: Side-by-Side Comparison</h2>
        <p className={cx.para}>
          The table compares the four routes on the points that matter to a borrower: whether you must agree, how long you have to reply, and whether the result can be challenged.
        </p>
        <ResponsiveTable
          caption="Arbitration, Lok Adalat, Debts Recovery Tribunal and civil court compared for loan recovery in India"
          head={["Point", "Arbitration", "Lok Adalat", "Debts Recovery Tribunal", "Civil court"]}
          rows={comparison}
        />
        <p className={cx.note}>
          Statute text read on India Code on {UPDATED_TEXT}. Court fees differ by State and are not shown.
        </p>
      </section>

      <section id="which-forum" className={cx.section}>
        <h2 className={cx.h2}>Which Route Is a Lender Likely to Use for Your Loan?</h2>
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          <div className={cx.card}>
            <h3 className={cx.h3}>Personal loan or credit card below ₹20 lakh</h3>
            <p className="text-base md:text-lg text-gray-700 m-0">Arbitration under the loan agreement, a civil suit, a Lok Adalat notice, or a cheque bounce or NACH bounce complaint. The DRT is not available below ₹20 lakh.</p>
          </div>
          <div className={cx.card}>
            <h3 className={cx.h3}>Bank loan of ₹20 lakh or more</h3>
            <p className="text-base md:text-lg text-gray-700 m-0">The DRT, in addition to the routes above. Other courts cannot hear what the DRT can (<RDB>Section 18</RDB>).</p>
          </div>
          <div className={cx.card}>
            <h3 className={cx.h3}>Home loan or loan against property</h3>
            <p className="text-base md:text-lg text-gray-700 m-0">The SARFAESI Act, which needs no court at the first stage, and the DRT. See <In href="/sarfaesi-vs-drt">SARFAESI vs DRT</In>.</p>
          </div>
          <div className={cx.card}>
            <h3 className={cx.h3}>NBFC or loan app</h3>
            <p className="text-base md:text-lg text-gray-700 m-0">Arbitration under the loan agreement, or a civil suit. The DRT is open only to banks and financial institutions. If the lender alone chose the arbitrator, the Supreme Court&apos;s <Src href={SRC.bhadra}>January 2026 ruling</Src> lets you object.</p>
          </div>
        </div>
      </section>

      <section id="lok-adalat-dates" className={cx.section}>
        <h2 className={cx.h2}>When Are the National Lok Adalats in 2026 and 2027?</h2>
        <ResponsiveTable
          caption="National Lok Adalat dates in India for 2026 and 2027"
          head={["Year", "National Lok Adalat dates", "Source"]}
          rows={lokAdalatDates}
        />
        <p className={cx.note}>
          State authorities can change a date locally. Confirm with your District Legal Services Authority. More: <In href="/special-lok-adalat-for-loan-settlement">Lok Adalat for loan settlement</In>.
        </p>
      </section>

      <section id="limitation" className={cx.section}>
        <h2 className={cx.h2}>How Long Does a Lender Have to Start a Case?</h2>
        <p className={cx.para}>
          The <Src href={SRC.limitation}>Limitation Act, 1963</Src> sets the period. It applies to arbitration and the DRT as well as courts. A written acknowledgment or a part-payment made before the period ends starts it again (Sections 18 and 19).
        </p>
        <ResponsiveTable
          caption="Limitation periods for loan recovery under the Limitation Act, 1963"
          head={["Type of claim", "Period", "Provision"]}
          rows={limitation}
        />
      </section>

      <section id="settle" className={cx.section}>
        <h2 className={cx.h2}>Can You Still Settle the Loan After a Case Starts?</h2>
        <p className={cx.answer}>
          Yes, in all four, if the lender agrees. What changes is how the settlement is recorded and whether it can be reopened.
        </p>
        <ul className={cx.list}>
          <li><strong>Arbitration.</strong> The arbitrator ends the case and can record the settlement as an award on agreed terms.</li>
          <li><strong>Lok Adalat.</strong> The settlement becomes the award, which is final. Court fee already paid in a referred case is refunded (<LSA>Section 21</LSA>).</li>
          <li><strong>DRT and civil court.</strong> The lender files the settlement and withdraws the claim, or a consent order is passed.</li>
          <li><strong>Commercial suits.</strong> Mediation before filing is required unless urgent relief is sought, and a settlement there has the status of an arbitral award (<CCA>Section 12A</CCA>).</li>
        </ul>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          Before you pay, check <In href="/how-to-know-if-the-settlement-letter-is-valid">whether the settlement letter is valid</In> and that it lists each case to be closed.
        </p>
      </section>
    </ComparisonPage>
  );
}
