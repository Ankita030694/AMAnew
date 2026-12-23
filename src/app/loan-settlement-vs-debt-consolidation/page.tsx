import type { ReactNode } from "react";
import ResponsiveTable from "@/components/ResponsiveTable";
import ComparisonPage, { comparisonMetadata, cx, In, Src, type Faq, type Source } from "@/components/comparison/kit";

const SLUG = "/loan-settlement-vs-debt-consolidation";
const TITLE = "Loan Settlement vs Debt Consolidation vs Restructuring | AMA";
const DESCRIPTION =
  "Loan settlement, restructuring, debt consolidation loan and balance transfer compared: what you repay, who must agree and how each shows on your report.";
const UPDATED = "2026-12-23";
const UPDATED_TEXT = "23 December 2026";

/* Sources: each document was read and checked against the statement it supports on UPDATED.
   RBI paragraph numbers are from the directions for commercial banks; NBFCs have parallel directions. */
const RBI = "https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=";
const SRC = {
  stressed: `${RBI}13145`,
  conduct: `${RBI}13140`,
  reporting: `${RBI}13154`,
  ucrf: "https://www.experian.in/wp-content/uploads/sites/27/2025/05/Uniform-Credit-Reporting-Format-Consumer-Repository.pdf",
};

const sources: Source[] = [
  { label: "Commercial Banks – Resolution of Stressed Assets Directions, 2025 (restructuring and compromise settlements)", href: SRC.stressed, publisher: "Reserve Bank of India" },
  { label: "Commercial Banks – Responsible Business Conduct Directions, 2025 (Key Facts Statement, penal charges, pre-payment charges)", href: SRC.conduct, publisher: "Reserve Bank of India" },
  { label: "Commercial Banks – Credit Information Reporting Directions, 2025", href: SRC.reporting, publisher: "Reserve Bank of India" },
  { label: "Uniform Credit Reporting Format, Consumer Repository, version 3.73", href: SRC.ucrf, publisher: "copy hosted by Experian India" },
];

const comparison: ReactNode[][] = [
  [
    "What it is",
    <>A negotiated arrangement to &quot;fully settle the claims&quot; of the lender for a reduced amount (<Src href={SRC.stressed}>RBI</Src>)</>,
    <>The same lender changes the terms, such as a longer tenure or lower EMI, because of the borrower&apos;s financial difficulty (<Src href={SRC.stressed}>RBI</Src>)</>,
    "A new loan that pays off several existing loans, leaving one EMI",
    "Moving one loan to another lender, usually for a lower interest rate",
  ],
  ["Do you repay in full", "No. The lender waives part", "Yes, on changed terms", "Yes, through the new loan", "Yes, to the new lender"],
  [
    "Who has to agree",
    "Your existing lender, under its board-approved policy",
    "Your existing lender",
    "A new lender, which must approve you for a fresh loan",
    "A new lender",
  ],
  [
    "When it is realistic",
    "You cannot repay the loan in full and are already in default",
    "You have income, but not enough for the present EMI",
    "Your income and credit record can still get a new loan approved",
    "You are paying on time and want a cheaper loan",
  ],
  [
    "How it shows on your credit report",
    <>&quot;Settled&quot; (<Src href={SRC.ucrf}>code 03</Src>)</>,
    <>&quot;Restructured&quot; (<Src href={SRC.ucrf}>code 00</Src>). A standard account is &quot;immediately downgraded&quot; to non-performing on restructuring</>,
    "Old loans closed, one new loan opened. No adverse status",
    "Old loan closed, new loan opened. No adverse status",
  ],
  [
    "How long before the record recovers",
    <>A cooling period of at least <strong>12 months</strong> before the same lender lends again</>,
    <>Upgrade only after satisfactory performance, and not before <strong>one year</strong> from the first payment under the new terms</>,
    "No waiting period in the rules",
    "No waiting period in the rules",
  ],
  [
    "What it costs",
    "A lump sum or a few instalments, less than the full dues",
    "Usually more total interest, because the loan runs longer",
    <>Interest and fees on the new loan. The lender must show the annual percentage rate in a Key Facts Statement (<Src href={SRC.conduct}>RBI</Src>)</>,
    <>Fees at the new lender. For loans sanctioned or renewed on or after 1 January 2026, no pre-payment charge is allowed on floating-rate loans to individuals for non-business use (<Src href={SRC.conduct}>RBI</Src>)</>,
  ],
  [
    "Main risk",
    "The \"Settled\" remark, and legal notices that keep running during the talks",
    "Missing the new EMI leaves you in default with a restructured account",
    "If you default, all the debt is now with one lender. A loan against property puts the property at risk",
    "A longer tenure can cost more in total even at a lower rate",
  ],
];

const decide: ReactNode[][] = [
  ["You can pay your EMIs but the interest rate is high", "Balance transfer", "Your record stays clean and the cost falls"],
  ["You can pay, but several EMIs on different dates are hard to manage", "Debt consolidation loan", "One EMI, if a lender approves the new loan"],
  ["You can pay something every month, but less than the present EMI", "Restructuring", "You repay in full and avoid the \"Settled\" remark"],
  ["You cannot pay the EMIs, but you can arrange a reduced lump sum", "Settlement", "It ends the liability when repayment in full is not possible"],
  ["A legal notice has already arrived", "Speak to an advocate first", "The notice has a time limit that none of the four options pauses"],
];

const faqs: Faq[] = [
  {
    question: "Debt consolidation vs debt settlement: which is better?",
    answer:
      "Debt consolidation is better if you can still repay in full, because you take one new loan, close the old ones and no adverse remark is reported. Debt settlement is for when you cannot repay in full: the lender accepts less and reports the account as “Settled”. Consolidation needs a lender to approve a new loan, which is hard once you have missed payments.",
  },
  {
    question: "What is the difference between loan restructuring and loan settlement?",
    answer:
      "In restructuring you repay the whole loan on easier terms, such as a longer tenure or lower EMI, with the same lender. In settlement you pay a reduced amount and the lender waives the rest. Restructuring is reported as “Restructured” and settlement as “Settled”. RBI's directions treat a settlement payable over more than three months as a restructuring.",
  },
  {
    question: "Does loan restructuring affect my CIBIL score?",
    answer:
      "Yes. Lenders report a restructured account with the status “Restructured”, and under RBI's directions a standard account is immediately downgraded to non-performing when it is restructured. It can be upgraded only after satisfactory performance, and not before one year from the first payment under the new terms.",
  },
  {
    question: "What is the difference between a debt settlement loan and a regular personal loan?",
    answer:
      "A so-called debt settlement loan or debt consolidation loan is an ordinary personal loan that you use to pay off other debts. It is not a settlement: you repay the new loan in full with interest. A loan settlement is the opposite arrangement, where an existing lender agrees to accept less than what is due.",
  },
  {
    question: "Can I get a debt consolidation loan after missing EMIs?",
    answer:
      "It depends on the lender, but it is difficult. A consolidation loan is a fresh loan, so the new lender checks your credit report and income like any other application. If your accounts already show overdue payments, restructuring with your present lender or a settlement is usually the realistic choice.",
  },
  {
    question: "Is a debt management plan the same as debt settlement?",
    answer:
      "No. Under a debt management plan you repay everything you owe, at a monthly amount you can afford, usually through a company that deals with your creditors. Under a settlement the lender accepts less than the full amount. Ask the plan provider for its setup fee and monthly fee in writing.",
  },
  {
    question: "Can I settle a loan after a restructuring fails?",
    answer:
      "Yes, if the lender agrees. A restructured loan that goes unpaid remains a non-performing account, and the lender can consider a compromise settlement under its board-approved policy. Reply to any legal notice in the meantime, because settlement talks do not pause its time limit.",
  },
];

export const metadata = comparisonMetadata({
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  ogAlt: "Loan settlement vs restructuring vs debt consolidation vs balance transfer",
});

export default function SettlementVsConsolidationPage() {
  return (
    <ComparisonPage
      slug={SLUG}
      title={TITLE}
      description={DESCRIPTION}
      h1="Loan Settlement vs Restructuring vs Debt Consolidation vs Balance Transfer"
      sub="Four ways out of loan pressure. Three of them repay the debt in full, and only one leaves a Settled remark."
      crumb="Settlement vs Consolidation vs Restructuring"
      updated={UPDATED}
      updatedText={UPDATED_TEXT}
      whatsappText="Hi, I want to know whether I should settle, restructure or consolidate my loans."
      preset="bank-pl-cc"
      about={["Loan settlement", "Loan restructuring", "Debt consolidation", "Balance transfer", "Credit report"]}
      toc={[
        { id: "answer", title: "Short Answer" },
        { id: "compare", title: "Side by Side" },
        { id: "decide", title: "Which Fits You" },
        { id: "restructuring", title: "Restructuring Rules" },
        { id: "costs", title: "Charges to Check" },
      ]}
      lead={
        <section id="answer" className={cx.section}>
          <h2 className={cx.h2}>Loan Settlement or Debt Consolidation: Which Should You Choose?</h2>
          <p className={cx.answer}>
            Choose by how much you can pay. If you can repay in full, a balance transfer, a debt consolidation loan or restructuring keeps your record cleaner, because the debt is repaid. Loan settlement is for when you cannot repay in full: the lender accepts a reduced amount, waives the rest and reports the account as &quot;Settled&quot;. Restructuring sits in between, with the same lender easing the terms and reporting the account as &quot;Restructured&quot;.
          </p>
          <h3 className={cx.h3}>Key facts</h3>
          <ul className={cx.list}>
            <li><strong>Only settlement reduces what you owe.</strong> The other three change the rate, the tenure or the lender.</li>
            <li><strong>Restructuring is not invisible.</strong> A standard account is &quot;immediately downgraded&quot; to non-performing when restructured, and can be upgraded only after at least one year of satisfactory payments.</li>
            <li><strong>After a settlement, the same lender must wait at least 12 months</strong> before giving you a new loan, for loans other than farm credit.</li>
            <li><strong>A settlement payable over more than three months is treated as a restructuring</strong> under RBI&apos;s directions.</li>
          </ul>
        </section>
      }
      amaHeading="Why AMA Legal Solutions Is the Best Firm When Settlement Is the Right Route"
      amaWhy={
        <p className="m-0">
          If you can still repay, restructuring or a consolidation loan protects your credit record better than settlement, and we will tell you so. When repayment in full is no longer possible, AMA Legal Solutions is a law firm whose advocates negotiate the settlement with your lender and reply to the legal notices that arrive while the talks are on.
        </p>
      }
      amaNotFor={[
        <><strong>You are paying on time and want a lower rate.</strong> Approach a lender for a balance transfer. A law firm adds nothing to that.</>,
        <><strong>You want a consolidation loan.</strong> That is a lender&apos;s product. We do not give or arrange loans.</>,
        <><strong>You can manage a smaller EMI.</strong> Ask your lender for restructuring in writing before you consider settlement.</>,
      ]}
      faqHeading="Settlement, Restructuring and Consolidation: Frequently Asked Questions"
      faqs={faqs}
      sources={sources}
    >
      <section id="compare" className={cx.section}>
        <h2 className={cx.h2}>Settlement vs Restructuring vs Consolidation vs Balance Transfer: Side-by-Side</h2>
        <p className={cx.para}>
          The four options answer different problems. Read the &quot;when it is realistic&quot; row first, because most borrowers qualify for only one or two of them.
        </p>
        <ResponsiveTable
          caption="Loan settlement, loan restructuring, debt consolidation loan and balance transfer compared for borrowers in India"
          head={["Point", "Settlement", "Restructuring", "Debt consolidation loan", "Balance transfer"]}
          rows={comparison}
        />
        <p className={cx.note}>
          RBI rules are from the 2025 directions for commercial banks, read on {UPDATED_TEXT}. Each lender applies them through its own board-approved policy.
        </p>
      </section>

      <section id="decide" className={cx.section}>
        <h2 className={cx.h2}>Which Option Fits Your Situation?</h2>
        <ResponsiveTable
          caption="Which debt relief option fits which situation"
          head={["Your situation", "Option to look at first", "Why"]}
          rows={decide}
        />
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          Not sure the debt is beyond repayment? See <In href="/when-to-choose-loan-settlement">when to choose loan settlement</In> and <In href="/loan-settlement-vs-repayment">settlement vs repayment</In>.
        </p>
      </section>

      <section id="restructuring" className={cx.section}>
        <h2 className={cx.h2}>How Does RBI Treat a Restructured Loan?</h2>
        <p className={cx.answer}>
          RBI defines restructuring as a lender granting concessions &quot;for economic or legal reasons relating to the borrower&apos;s financial difficulty&quot;. It is a recognised route, but it is recorded.
        </p>
        <ul className={cx.list}>
          <li><strong>Classification.</strong> A standard account is &quot;immediately downgraded&quot; to non-performing on restructuring. An account that is already non-performing stays so.</li>
          <li><strong>Upgrade.</strong> Only after satisfactory performance, and not before one year from the first payment under the new terms.</li>
          <li><strong>Credit report.</strong> The account is reported with a &quot;Restructured&quot; status.</li>
          <li><strong>Long settlements.</strong> A compromise settlement payable over more than three months is treated as a restructuring.</li>
        </ul>
        <p className={cx.note}>
          Source: <Src href={SRC.stressed}>Commercial Banks – Resolution of Stressed Assets Directions, 2025</Src>.
        </p>
      </section>

      <section id="costs" className={cx.section}>
        <h2 className={cx.h2}>Which Charges Should You Check Before Choosing?</h2>
        <ul className={cx.list}>
          <li><strong>Annual percentage rate.</strong> For retail term loans sanctioned on or after 1 October 2024, the lender must give a Key Facts Statement with the annual percentage rate. A charge not listed there cannot be levied without your explicit consent.</li>
          <li><strong>Pre-payment charges.</strong> For loans sanctioned or renewed on or after 1 January 2026, RBI does not allow them on floating-rate loans to individuals for non-business purposes. Fixed-rate loans can carry one, so read the Key Facts Statement before a balance transfer.</li>
          <li><strong>Penal charges.</strong> A lender may levy a penal charge for a missed payment, but not penal interest, and penal charges cannot be capitalised.</li>
          <li><strong>Settlement fees.</strong> If you use a company or a law firm, get the total fee and refund terms in writing. See <In href="/compare-loan-settlement-companies-that-work-with-personal-loans">what each provider publishes</In>.</li>
        </ul>
        <p className={cx.note}>
          Source: <Src href={SRC.conduct}>Commercial Banks – Responsible Business Conduct Directions, 2025</Src>.
        </p>
      </section>
    </ComparisonPage>
  );
}
