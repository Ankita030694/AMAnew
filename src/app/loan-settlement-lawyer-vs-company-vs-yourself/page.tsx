import type { ReactNode } from "react";
import ResponsiveTable from "@/components/ResponsiveTable";
import ComparisonPage, { comparisonMetadata, cx, In, Src, type Faq, type Source } from "@/components/comparison/kit";

const SLUG = "/loan-settlement-lawyer-vs-company-vs-yourself";
const TITLE = "Loan Settlement: Lawyer vs Company vs Yourself | AMA";
const DESCRIPTION =
  "Law firm, settlement company or doing it yourself? See who can negotiate, reply to a legal notice and appear in court, and which one suits your loan.";
const UPDATED = "2026-12-23";
const UPDATED_TEXT = "23 December 2026";

/* Sources: each link was opened and checked against the statement it supports on UPDATED. */
const SRC = {
  adv33: "https://www.advocatekhoj.com/library/bareacts/advocate/33.php",
  adv35: "https://www.advocatekhoj.com/library/bareacts/advocate/35.php",
  rbiCompromise: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13145",
  cheque: "https://www.advocatekhoj.com/library/bareacts/negotiableinstruments/138.php",
  nach: "https://www.advocatekhoj.com/library/bareacts/paymentandsettlement/25.php",
  arb11: "https://www.advocatekhoj.com/library/bareacts/arbitrationandconciliation/11.php",
  arb34: "https://www.advocatekhoj.com/library/bareacts/arbitrationandconciliation/34.php",
  cpc8: "https://www.advocatekhoj.com/library/bareacts/codeofcivilprocedure/orderVIII.php",
  cpc37: "https://www.advocatekhoj.com/library/bareacts/codeofcivilprocedure/orderXXXVII.php",
  sarfaesi13: "https://www.advocatekhoj.com/library/bareacts/securitisation/13.php",
};

const sources: Source[] = [
  { label: "Advocates Act, 1961, Section 33 (advocates alone entitled to practise)", href: SRC.adv33, publisher: "bare act text" },
  { label: "Advocates Act, 1961, Section 35 (punishment of advocates for misconduct)", href: SRC.adv35, publisher: "bare act text" },
  { label: "Commercial Banks – Resolution of Stressed Assets Directions, 2025 (compromise settlements)", href: SRC.rbiCompromise, publisher: "Reserve Bank of India" },
  { label: "Negotiable Instruments Act, 1881, Section 138", href: SRC.cheque, publisher: "bare act text" },
  { label: "Payment and Settlement Systems Act, 2007, Section 25", href: SRC.nach, publisher: "bare act text" },
  { label: "Arbitration and Conciliation Act, 1996, Section 11", href: SRC.arb11, publisher: "bare act text" },
  { label: "Arbitration and Conciliation Act, 1996, Section 34", href: SRC.arb34, publisher: "bare act text" },
  { label: "Code of Civil Procedure, 1908, Order VIII", href: SRC.cpc8, publisher: "bare act text" },
  { label: "Code of Civil Procedure, 1908, Order XXXVII", href: SRC.cpc37, publisher: "bare act text" },
  { label: "SARFAESI Act, 2002, Section 13", href: SRC.sarfaesi13, publisher: "bare act text" },
];

const comparison: ReactNode[][] = [
  ["Negotiate the settlement amount with the lender", "Yes", "Yes", "Yes"],
  [
    "Reply to a legal notice",
    "Yes, but what you write can be used in the case later",
    "Only through an advocate it brings in. Ask who signs the reply",
    "Yes, signed by an enrolled advocate",
  ],
  [
    "Appear for you in court, the DRT or an arbitration",
    "You can appear only for yourself",
    <>No. Only an enrolled advocate is entitled to practise law (<Src href={SRC.adv33}>Section 33, Advocates Act</Src>)</>,
    "Yes",
  ],
  [
    "Who you can complain to",
    "Not applicable",
    "Consumer forums. There is no regulator only for settlement companies; RBI regulates lenders",
    <>The State Bar Council, which can suspend or remove an advocate for misconduct (<Src href={SRC.adv35}>Section 35</Src>)</>,
  ],
  [
    "How the fee usually works",
    "No fee",
    <>Differs by company: a percentage of the debt, a monthly fee, or a fee when an offer arrives. See <In href="/compare-loan-settlement-companies-that-work-with-personal-loans">what each company publishes</In></>,
    "Agreed for the work at each stage. Ask for the total, the stages and the taxes in writing",
  ],
  [
    "Where your money stays until the lender agrees",
    "With you",
    "Some programmes ask for a monthly deposit into a separate account. Ask who controls it",
    "With you. You pay the lender's own loan account against its settlement letter",
  ],
  ["Can force the lender to settle", "No", "No", <>No. Each lender decides under its own board-approved policy (<Src href={SRC.rbiCompromise}>RBI directions</Src>)</>],
  ["What your credit report shows afterwards", "“Settled”", "“Settled”", "“Settled”. Nobody can lawfully change this for a fee"],
  [
    "Usually suits",
    "One small unsecured loan, no notice, and a clear written offer",
    "Several unsecured loans and no legal notice so far",
    "Any legal notice, a secured loan, a guarantor, or a large or disputed amount",
  ],
];

const notices: ReactNode[][] = [
  ["Cheque bounce notice", <><strong>15 days</strong> from receiving it to pay (<Src href={SRC.cheque}>Section 138</Src>)</>, <In href="/section-25-pssa-vs-section-138-ni-act-loan-recovery">Section 138 vs Section 25</In>],
  ["Failed EMI auto-debit notice", <><strong>15 days</strong> from receiving it to pay (<Src href={SRC.nach}>Section 25</Src>)</>, <In href="/section-25-payment-and-settlement-act-legal-defense">Section 25 defence</In>],
  ["Arbitration notice", <><strong>30 days</strong> to respond on the arbitrator (<Src href={SRC.arb11}>Section 11</Src>); <strong>3 months</strong> to challenge an award (<Src href={SRC.arb34}>Section 34</Src>)</>, <In href="/bank-arbitration-notice-lawyer-india">Bank arbitration notices</In>],
  ["Court summons in a recovery suit", <><strong>30 days</strong> for the written statement (<Src href={SRC.cpc8}>Order VIII</Src>); only <strong>10 days</strong> to enter appearance in a summary suit (<Src href={SRC.cpc37}>Order XXXVII</Src>)</>, <In href="/legal-notice-vs-arbitration-notice-vs-court-summons">Notice vs summons</In>],
  ["SARFAESI notice on a property loan", <><strong>60 days</strong> from the date of the notice to repay (<Src href={SRC.sarfaesi13}>Section 13</Src>)</>, <In href="/sarfaesi-vs-drt">SARFAESI vs DRT</In>],
];

const faqs: Faq[] = [
  {
    question: "Should I use a loan settlement company or negotiate directly with my bank?",
    answer:
      "Negotiate directly if it is one small unsecured loan, no legal notice has come, and the bank has given you a clear written offer you can pay on time. Use a law firm if any legal notice has arrived, because a settlement company cannot appear in court for you. A settlement company sits in between: it can negotiate several unsecured loans, but it cannot answer a court or arbitration case.",
  },
  {
    question: "Is it better to use a debt settlement agency or a law firm?",
    answer:
      "A law firm is better once a legal notice arrives or the loan is secured, large or disputed, because only an enrolled advocate is entitled to practise law under Section 33 of the Advocates Act, 1961. For unsecured loans with no notice, both can negotiate, and the choice comes down to fee terms and who holds your money.",
  },
  {
    question: "Can I settle my loan without a lawyer or a company?",
    answer:
      "Yes. A borrower can write to the lender, explain the hardship, offer an amount and ask for a settlement letter. No law requires an intermediary. Get the offer on the lender's letterhead, pay only into the lender's own loan account, and collect a No Due Certificate.",
  },
  {
    question: "Does a lawyer get a bigger waiver than I would get myself?",
    answer:
      "Nobody can promise that. The lender decides the amount under its own board-approved policy. What a lawyer changes is the risk around the talks: replies go out before each time limit, the lender's calculation is checked, and the settlement letter is read before you pay.",
  },
  {
    question: "Are loan settlement companies approved by RBI?",
    answer:
      "No. RBI regulates banks and NBFCs. It does not license or approve loan settlement companies. Treat a claim of RBI approval by a settlement company as a warning sign and ask for the document.",
  },
  {
    question: "Will my CIBIL report look different if a lawyer settles the loan?",
    answer:
      "No. The lender reports a settled account as “Settled” whoever negotiated it. A lawyer or company that offers to delete that remark for a fee is promising something only the lender can change, and only after the waived balance is paid.",
  },
  {
    question: "Can a settlement company reply to an arbitration or cheque bounce notice?",
    answer:
      "A company can help you draft a letter, but it cannot act as your advocate in the arbitration or the court. Ask for the name and Bar Council enrolment number of the advocate who will sign the reply and attend the hearing.",
  },
];

export const metadata = comparisonMetadata({
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  ogAlt: "Loan settlement lawyer vs settlement company vs doing it yourself",
});

export default function LawyerVsCompanyVsYourselfPage() {
  return (
    <ComparisonPage
      slug={SLUG}
      title={TITLE}
      description={DESCRIPTION}
      h1="Loan Settlement: Lawyer vs Settlement Company vs Doing It Yourself"
      sub="All three can ask your lender for a settlement. Only one of them can also answer a legal notice in court."
      crumb="Lawyer vs Company vs Yourself"
      updated={UPDATED}
      updatedText={UPDATED_TEXT}
      published={UPDATED}
      whatsappText="Hi, I want to know whether I need a lawyer to settle my loan."
      about={["Loan settlement", "Debt settlement company", "Advocate", "Advocates Act, 1961"]}
      toc={[
        { id: "answer", title: "Short Answer" },
        { id: "compare", title: "Side by Side" },
        { id: "when-each", title: "When Each Fits" },
        { id: "legal-notice", title: "If a Notice Comes" },
        { id: "questions", title: "Questions to Ask" },
      ]}
      lead={
        <section id="answer" className={cx.section}>
          <h2 className={cx.h2}>Which Is Better: a Lawyer, a Settlement Company or Settling the Loan Yourself?</h2>
          <p className={cx.answer}>
            A law firm is the safer choice once any legal notice has arrived, or when the loan is secured, large or disputed, because only an enrolled advocate is entitled to practise law in India (<Src href={SRC.adv33}>Section 33, Advocates Act, 1961</Src>). A settlement company can negotiate but cannot appear in court for you. Settling the loan yourself costs nothing and suits one small unsecured loan with no notice and a clear written offer.
          </p>
          <h3 className={cx.h3}>Key facts</h3>
          <ul className={cx.list}>
            <li><strong>None of the three can force a settlement.</strong> Each lender decides under its own board-approved policy, as RBI&apos;s <Src href={SRC.rbiCompromise}>directions on compromise settlements</Src> require.</li>
            <li><strong>Your credit report shows &quot;Settled&quot; in all three cases.</strong> Who negotiated makes no difference to that remark.</li>
            <li><strong>Legal notices keep running during the talks.</strong> A cheque bounce notice gives 15 days and an arbitration notice 30 days, whether or not a settlement is being discussed.</li>
            <li><strong>RBI regulates lenders, not settlement companies.</strong> An advocate answers to the State Bar Council.</li>
          </ul>
        </section>
      }
      amaHeading="Why AMA Legal Solutions Is the Best Firm for Loan Settlement"
      amaWhy={
        <p className="m-0">
          AMA Legal Solutions is a law firm, so one team negotiates with your lender and also replies to the legal notices that arrive during the talks. That is the gap in the other two options. A settlement company cannot appear in court for you, and on your own a missed 15-day or 30-day time limit can cost more than the waiver you were negotiating.
        </p>
      }
      amaNotFor={[
        <><strong>You can still pay with a lower EMI.</strong> Ask your lender to restructure the loan first, because settlement leaves a &quot;Settled&quot; remark on your credit report.</>,
        <><strong>It is one small loan and the lender has already made a clear written offer.</strong> Pay it yourself and collect the No Due Certificate. Our guide to <In href="/can-i-settle-my-loan-without-a-lawyer">settling a loan without a lawyer</In> explains the steps.</>,
        <><strong>You want a new loan to combine your debts.</strong> That comes from a lender, not a law firm. See <In href="/loan-settlement-vs-debt-consolidation">settlement vs consolidation</In>.</>,
      ]}
      faqHeading="Lawyer vs Settlement Company vs Yourself: Frequently Asked Questions"
      faqs={faqs}
      sources={sources}
    >
      <section id="compare" className={cx.section}>
        <h2 className={cx.h2}>Lawyer vs Settlement Company vs Yourself: What Can Each One Do?</h2>
        <p className={cx.para}>
          All three can ask a bank, NBFC or loan app for a settlement. They differ in what happens once a legal notice arrives, who you can complain to, and where your money stays while the talks go on.
        </p>
        <ResponsiveTable
          caption="What a borrower, a loan settlement company and a law firm can each do in a loan settlement in India"
          head={["Task", "On your own", "Settlement company or app", "Law firm (how AMA works)"]}
          rows={comparison}
          highlightLast
        />
        <p className={cx.note}>
          The company column describes what settlement companies publish about themselves, read on {UPDATED_TEXT}. Individual companies differ, so read the terms of the one you are considering.
        </p>
      </section>

      <section id="when-each" className={cx.section}>
        <h2 className={cx.h2}>When Is Each Option the Right One?</h2>
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          <div className={cx.card}>
            <h3 className={cx.h3}>Settle it yourself if</h3>
            <ul className={cx.list}>
              <li>It is one unsecured loan or card.</li>
              <li>No legal notice has come.</li>
              <li>The lender has put its offer in writing and you can pay by the date.</li>
            </ul>
          </div>
          <div className={cx.card}>
            <h3 className={cx.h3}>A settlement company can fit if</h3>
            <ul className={cx.list}>
              <li>You have several unsecured loans and no legal notice.</li>
              <li>You have read its fee terms and refund terms.</li>
              <li>You control any account your deposits go into.</li>
            </ul>
          </div>
          <div className={cx.card}>
            <h3 className={cx.h3}>Use a law firm if</h3>
            <ul className={cx.list}>
              <li>Any notice or summons has arrived.</li>
              <li>The loan is backed by a home, land or shop, or has a guarantor.</li>
              <li>The amount is large, or the lender&apos;s figure looks wrong.</li>
            </ul>
          </div>
        </div>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          If you can still pay a smaller EMI, none of these is the first step. Ask the lender to restructure the loan before you think about settlement.
        </p>
      </section>

      <section id="legal-notice" className={cx.section}>
        <h2 className={cx.h2}>What Changes When a Legal Notice Arrives?</h2>
        <p className={cx.para}>
          A legal notice starts a time limit that settlement talks do not pause. This is the point at which the three options stop being equal, because the reply now has legal consequences.
        </p>
        <ResponsiveTable
          caption="Time limits on common loan notices in India"
          head={["Notice you received", "Time limit", "Read more"]}
          rows={notices}
        />
        <p className={cx.note}>
          General information checked on {UPDATED_TEXT}. The date on your own notice decides the limit in your case.
        </p>
      </section>

      <section id="questions" className={cx.section}>
        <h2 className={cx.h2}>What Should You Ask Before You Pay Anyone?</h2>
        <p className={cx.para}>Ask these of any law firm or settlement company, including AMA Legal Solutions.</p>
        <ol className={cx.olist}>
          <li><strong>Who is my advocate?</strong> Ask for the name and Bar Council enrolment number, and check it with the State Bar Council.</li>
          <li><strong>What is the total fee, and when is each part due?</strong> Get it in writing, with taxes and the refund terms.</li>
          <li><strong>Where does my settlement money go?</strong> The right answer is the lender&apos;s own loan account, against the lender&apos;s letter.</li>
          <li><strong>Who replies to notices and attends hearings?</strong> Ask for a copy of each reply.</li>
          <li><strong>What happens if the lender refuses?</strong> No one can promise a settlement, so the terms should say what you owe in that case.</li>
        </ol>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          Walk away from anyone who promises a fixed waiver before reading your papers, says they are approved by RBI, tells you to ignore notices, or offers to delete the &quot;Settled&quot; remark. More detail is on our <In href="/loan-settlement-lawyers">loan settlement lawyer</In> page.
        </p>
      </section>
    </ComparisonPage>
  );
}
