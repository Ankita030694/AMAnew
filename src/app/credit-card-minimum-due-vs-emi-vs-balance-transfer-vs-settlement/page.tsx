import type { ReactNode } from "react";
import ResponsiveTable from "@/components/ResponsiveTable";
import ComparisonPage, { comparisonMetadata, cx, In, Src, type Faq, type Source } from "@/components/comparison/kit";

const SLUG = "/credit-card-minimum-due-vs-emi-vs-balance-transfer-vs-settlement";
const TITLE = "Credit Card Debt: Minimum Due vs EMI vs Settlement | AMA";
const DESCRIPTION =
  "Minimum due, EMI conversion, balance transfer, personal loan and settlement compared for credit card debt, with issuers' finance charges for 2026.";
const UPDATED = "2026-12-23";
const UPDATED_TEXT = "23 December 2026";

/* Sources: each document was read and checked against the statement it supports on UPDATED.
   Finance charges are from each issuer's own Most Important Terms and Conditions; re-read them before changing a figure. */
const RBI = "https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=";
const SRC = {
  cards: `${RBI}13155`,
  stressed: `${RBI}13145`,
  reporting: `${RBI}13154`,
  conduct: `${RBI}13140`,
  recovery2027: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13665&Mode=0",
  ombudsman: "https://www.rbi.org.in/scripts/FS_FAQs.aspx?Id=153",
  hdfc: "https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/personal-mitc/mitc-in-english.pdf",
  sbi: "https://www.sbicard.com/en/most-important-terms-and-conditions.page",
  icici: "https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/revamp-page-images/docs/pdf/mitc_cc.pdf",
  axis: "https://www.axis.bank.in/docs/default-source/default-document-library/mitc-credit-cards.pdf",
};

const sources: Source[] = [
  { label: "Commercial Banks – Credit Cards and Debit Cards: Issuance and Conduct Directions, 2025", href: SRC.cards, publisher: "Reserve Bank of India" },
  { label: "Commercial Banks – Resolution of Stressed Assets Directions, 2025 (compromise settlements)", href: SRC.stressed, publisher: "Reserve Bank of India" },
  { label: "Commercial Banks – Credit Information Reporting Directions, 2025", href: SRC.reporting, publisher: "Reserve Bank of India" },
  { label: "Commercial Banks – Responsible Business Conduct Directions, 2025", href: SRC.conduct, publisher: "Reserve Bank of India" },
  { label: "Responsible Business Conduct (Fourth Amendment) Directions, 2026 on recovery conduct, 6 August 2026", href: SRC.recovery2027, publisher: "Reserve Bank of India" },
  { label: "Reserve Bank – Integrated Ombudsman Scheme, 2026: frequently asked questions", href: SRC.ombudsman, publisher: "Reserve Bank of India" },
  { label: "Credit card Most Important Terms and Conditions, version 4.25, December 2026", href: SRC.hdfc, publisher: "HDFC Bank" },
  { label: "Most Important Terms and Conditions", href: SRC.sbi, publisher: "SBI Card" },
  { label: "Credit card Most Important Terms and Conditions, updated 22 December 2026", href: SRC.icici, publisher: "ICICI Bank" },
  { label: "Credit card Most Important Terms and Conditions", href: SRC.axis, publisher: "Axis Bank" },
];

const comparison: ReactNode[][] = [
  [
    "What it is",
    "You pay only the minimum amount on the bill and carry the rest forward",
    "The issuer turns the balance into fixed monthly instalments",
    "Another card issuer takes over the balance",
    "A lender gives you a loan and you clear the card with it",
    "The issuer accepts a reduced amount and waives the rest",
  ],
  ["Do you repay in full", "Yes, slowly", "Yes", "Yes", "Yes", "No"],
  [
    "Interest you pay",
    <>The card&apos;s finance charge on what is left, up to 3.75% a month on standard cards of the four issuers below. The interest-free period is lost (<Src href={SRC.cards}>RBI</Src>)</>,
    "The rate and processing fee in the issuer's EMI offer",
    "The rate and fee in the new issuer's offer. Check what rate applies when the offer period ends",
    <>The loan&apos;s annual percentage rate, which the lender must show in a Key Facts Statement (<Src href={SRC.conduct}>RBI</Src>)</>,
    "None after the settlement is paid",
  ],
  ["Who has to agree", "Nobody", "Your card issuer", "Another card issuer", "A lender", "Your card issuer, under its board-approved policy"],
  [
    "Effect on your credit report",
    "None, if the minimum is paid on time",
    "None, if the instalments are paid",
    "None, if payments are made on time",
    "A new loan appears. The card shows as paid",
    <>The card is reported as &quot;Settled&quot; (<Src href={SRC.reporting}>RBI</Src>)</>,
  ],
  [
    "Best when",
    "You are short for a month or two and will clear the bill soon",
    "You can repay in full over a fixed number of months",
    "Another issuer will approve you and the offer is cheaper",
    "You qualify for a loan at a rate well below the card's",
    "You cannot repay in full and the card is already overdue",
  ],
  [
    "Main risk",
    "The balance hardly falls, because most of the payment goes to interest and tax",
    "You still owe the whole amount, plus EMI interest and fees",
    "You need approval for a new card, and the debt only moves",
    "Card debt becomes a loan with a fixed EMI. Using the card again adds new debt on top of the loan",
    <>The &quot;Settled&quot; remark, and at least 12 months before the same issuer lends again (<Src href={SRC.stressed}>RBI</Src>)</>,
  ],
];

const financeCharges: ReactNode[][] = [
  ["HDFC Bank", "3.75% a month, 45% a year", "1.99% a month, 23.88% a year on some premium cards", <Src href={SRC.hdfc}>MITC version 4.25, December 2026</Src>],
  ["SBI Card", "Up to 3.75% a month, 45% a year", "2.75% a month, 33% a year on secured and some defence cards", <Src href={SRC.sbi}>MITC page</Src>],
  ["ICICI Bank", "3.75% a month, 45% a year", "1.67% a month, 20% a year on one premium card", <Src href={SRC.icici}>MITC updated 22 December 2026</Src>],
  ["Axis Bank", "3.75% a month, 55.55% a year as the bank annualises it", "3.0% a month on some premium cards; 3.4% on secured cards", <Src href={SRC.axis}>MITC</Src>],
];

const rules: ReactNode[][] = [
  ["Minimum amount due", "Must be set so that there is \"no negative amortization\", which means paying it cannot leave your debt growing"],
  ["What interest is charged on", "\"Only on the outstanding amount, adjusted for payments / refunds / reversed transactions\""],
  ["Late payment", "The issuer can report the card as past due and charge a late fee only after more than three days past the due date"],
  ["Before reporting a default", "The issuer must tell you first"],
  ["After a settlement", "The issuer must update the status with credit bureaus within 30 days"],
  ["Closing a card", "Within seven working days of your request, or ₹500 for each calendar day of delay"],
];

const faqs: Faq[] = [
  {
    question: "What is the difference between minimum amount due and total amount due on a credit card?",
    answer:
      "The total amount due is everything you owe on the bill. The minimum amount due is the smallest payment that keeps the card from being reported as past due. If you pay only the minimum, the rest is carried forward, the interest-free period is lost, and the issuer charges its finance rate on what remains, up to 3.75% a month on standard cards of HDFC Bank, SBI Card, ICICI Bank and Axis Bank.",
  },
  {
    question: "What happens if I pay only the minimum amount due every month?",
    answer:
      "The card stays regular and no late fee is charged, but the debt falls very slowly. On ₹1,00,000 carried for a month at 3.75%, the finance charge is ₹3,750 and GST at 18% adds ₹675, so about ₹4,425 goes to interest and tax before the balance reduces at all. New purchases also start attracting interest from the day you make them.",
  },
  {
    question: "Is it better to convert credit card dues to EMI or take a personal loan?",
    answer:
      "Compare the total cost of each. Add up the EMI interest and processing fee in the issuer's offer, and compare it with the personal loan's annual percentage rate from its Key Facts Statement. Either is cheaper than carrying the balance at around 45% a year, provided you stop adding to the card.",
  },
  {
    question: "Should I take a personal loan to pay off my credit card?",
    answer:
      "It helps only if the loan's annual percentage rate is clearly lower than the card's finance charge and you can pay the EMI every month. It does not reduce what you owe. If you are already missing payments, a lender may not approve the loan, and settlement or a restructured repayment with the card issuer is the realistic route.",
  },
  {
    question: "Does credit card settlement affect my CIBIL score?",
    answer:
      "Yes. The issuer reports a settled card with the status “Settled”, and RBI's directions set a cooling period of at least 12 months before the same lender can give you fresh credit. The issuer must update the status within 30 days of the settlement. Paying the full amount is reported as closed, with no remark.",
  },
  {
    question: "When can I complain to the RBI Ombudsman about my credit card?",
    answer:
      "Complain to the card issuer first. If it does not reply in 30 days, or the reply is unsatisfactory, you can file with the RBI Ombudsman at cms.rbi.org.in within 90 days. It is free. Under the Integrated Ombudsman Scheme, 2026 the Ombudsman can award up to ₹30 lakh for loss and up to ₹3 lakh for time, expenses and harassment.",
  },
  {
    question: "Can credit card recovery agents call at night or contact my family?",
    answer:
      "No. RBI's rules bar calls to the borrower before 8 am and after 7 pm, and bar intimidation or harassment of any kind. From 1 January 2027, new RBI directions also bar harassing relatives, referees, friends or co-workers, require the agency's details to be shared at least one day before a first visit, and require calls to be recorded.",
  },
];

export const metadata = comparisonMetadata({
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  ogAlt: "Credit card debt options compared: minimum due, EMI, balance transfer, personal loan and settlement",
});

export default function CreditCardOptionsPage() {
  return (
    <ComparisonPage
      slug={SLUG}
      title={TITLE}
      description={DESCRIPTION}
      h1="Credit Card Debt: Minimum Due vs EMI vs Balance Transfer vs Personal Loan vs Settlement"
      sub="Five ways to deal with a card balance you cannot clear this month, and what each one costs."
      crumb="Credit Card Debt Options Compared"
      updated={UPDATED}
      updatedText={UPDATED_TEXT}
      published={UPDATED}
      whatsappText="Hi, I cannot clear my credit card dues and want to know my options."
      preset="bank-pl-cc"
      about={["Credit card debt", "Minimum amount due", "EMI conversion", "Balance transfer", "Credit card settlement"]}
      toc={[
        { id: "answer", title: "Short Answer" },
        { id: "compare", title: "Side by Side" },
        { id: "finance-charges", title: "Finance Charges" },
        { id: "minimum-due-cost", title: "Cost of Minimum Due" },
        { id: "rbi-rules", title: "RBI Card Rules" },
        { id: "when-settlement", title: "When to Settle" },
      ]}
      lead={
        <section id="answer" className={cx.section}>
          <h2 className={cx.h2}>What Is the Best Way to Deal With Credit Card Debt You Cannot Pay in Full?</h2>
          <p className={cx.answer}>
            If you can repay the whole amount over some months, converting the balance to EMIs or clearing it with a cheaper personal loan costs less than paying only the minimum due, which carries a finance charge of up to 3.75% a month on standard cards of the four issuers listed below. A balance transfer moves the debt to another issuer. Settlement is for when you cannot repay in full: the issuer waives part of the dues and reports the card as &quot;Settled&quot;.
          </p>
          <h3 className={cx.h3}>Key facts</h3>
          <ul className={cx.list}>
            <li><strong>3.75% a month is 45% a year</strong>, the standard finance charge published by HDFC Bank, SBI Card and ICICI Bank. Axis Bank states the same monthly rate as 55.55% a year.</li>
            <li><strong>GST at 18% is charged on the interest and fees</strong>, so the real cost is higher than the finance charge alone.</li>
            <li><strong>Paying less than the total due ends the interest-free period.</strong></li>
            <li><strong>Only settlement reduces what you owe</strong>, and only settlement leaves a &quot;Settled&quot; remark.</li>
          </ul>
        </section>
      }
      amaHeading="Why AMA Legal Solutions Is the Best Firm for Credit Card Settlement"
      amaWhy={
        <p className="m-0">
          When a card balance is past repaying in full, the issuer may start arbitration or send a legal notice while a settlement is still being discussed. AMA Legal Solutions is a law firm, so its advocates negotiate the settlement with the issuer, reply to those notices inside their time limits, and act on recovery calls that break RBI&apos;s rules.
        </p>
      }
      amaNotFor={[
        <><strong>You can repay in full within some months.</strong> Ask your issuer for an EMI plan or look at a cheaper loan. That keeps your credit record clean.</>,
        <><strong>The dispute is about a wrong charge on the bill.</strong> Write to the issuer, then the RBI Ombudsman. It is free.</>,
        <><strong>You want a new loan or a balance transfer.</strong> Those come from a lender. We do not give or arrange loans.</>,
      ]}
      faqHeading="Credit Card Debt Options: Frequently Asked Questions"
      faqs={faqs}
      sources={sources}
    >
      <section id="compare" className={cx.section}>
        <h2 className={cx.h2}>Minimum Due vs EMI vs Balance Transfer vs Personal Loan vs Settlement: Side-by-Side</h2>
        <p className={cx.para}>
          Four of the five options repay the debt in full and differ only in what the delay costs. Settlement is the only one that reduces the amount, and the only one that marks your credit report.
        </p>
        <ResponsiveTable
          caption="Five ways to handle credit card debt in India compared: minimum due, EMI conversion, balance transfer, personal loan and settlement"
          head={["Point", "Pay the minimum due", "Convert to EMI", "Balance transfer", "Personal loan", "Settlement"]}
          rows={comparison}
        />
        <p className={cx.note}>
          RBI rules are from the 2025 directions for commercial banks, read on {UPDATED_TEXT}. EMI and balance transfer terms differ by issuer and by offer.
        </p>
      </section>

      <section id="finance-charges" className={cx.section}>
        <h2 className={cx.h2}>What Finance Charge Do the Major Card Issuers Publish?</h2>
        <p className={cx.para}>
          These are the rates each issuer states in its own Most Important Terms and Conditions (MITC). This is the rate you pay on any balance you carry forward.
        </p>
        <ResponsiveTable
          caption="Credit card finance charges published by HDFC Bank, SBI Card, ICICI Bank and Axis Bank, as read on 23 December 2026"
          head={["Issuer", "Standard finance charge", "Lower rate on some cards", "Document read"]}
          rows={financeCharges}
        />
        <p className={cx.note}>
          Read on {UPDATED_TEXT}. Issuers revise these documents, so check the MITC for your own card. GST at 18% applies to interest and fees.
        </p>
      </section>

      <section id="minimum-due-cost" className={cx.section}>
        <h2 className={cx.h2}>What Does Paying Only the Minimum Due Cost?</h2>
        <p className={cx.answer}>
          On a balance of ₹1,00,000 at 3.75% a month, one month&apos;s finance charge is ₹3,750. GST at 18% on that is ₹675. So about ₹4,425 a month goes to interest and tax, and only the part of your payment above that reduces the debt.
        </p>
        <ul className={cx.list}>
          <li><strong>Over a year</strong>, if the balance stayed at ₹1,00,000, interest would be ₹45,000 and GST ₹8,100: ₹53,100 in all.</li>
          <li><strong>New purchases</strong> lose the interest-free period while a balance is carried, so they attract interest as well.</li>
          <li><strong>Your credit report is not affected</strong> as long as the minimum is paid by the due date.</li>
        </ul>
        <p className={cx.note}>
          An illustration at the standard rate above. Issuers calculate interest daily on each transaction, so your bill will differ. See <In href="/minimum-amount-due-in-credit-card-meaning">what minimum amount due means</In>.
        </p>
      </section>

      <section id="rbi-rules" className={cx.section}>
        <h2 className={cx.h2}>What Do RBI&apos;s Credit Card Rules Say About Dues and Defaults?</h2>
        <ResponsiveTable
          caption="RBI rules on credit card minimum due, interest, late payment reporting, settlement and closure"
          head={["Subject", "Rule"]}
          rows={rules}
        />
        <p className={cx.note}>
          Source: <Src href={SRC.cards}>Commercial Banks – Credit Cards and Debit Cards: Issuance and Conduct Directions, 2025</Src>. NBFC card issuers have parallel directions.
        </p>
      </section>

      <section id="when-settlement" className={cx.section}>
        <h2 className={cx.h2}>When Does Credit Card Settlement Make Sense?</h2>
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          <div className={cx.card}>
            <h3 className={cx.h3}>Consider settlement if</h3>
            <ul className={cx.list}>
              <li>You cannot pay even the minimum due and the card is overdue.</li>
              <li>Your income has fallen and an EMI plan is out of reach.</li>
              <li>You can arrange a reduced amount in one or a few payments.</li>
            </ul>
          </div>
          <div className={cx.card}>
            <h3 className={cx.h3}>Avoid settlement if</h3>
            <ul className={cx.list}>
              <li>You can repay in full through EMIs or a cheaper loan.</li>
              <li>You plan to apply for a home loan soon.</li>
              <li>The only problem is a disputed charge.</li>
            </ul>
          </div>
        </div>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          How it works step by step: <In href="/credit-card-settlement">credit card settlement</In> and the <In href="/credit-card-settlement-process-india">RBI rules on card settlement</In>. If a notice has come, see <In href="/credit-card-arbitration-notice-from-bank">credit card arbitration notices</In>.
        </p>
      </section>
    </ComparisonPage>
  );
}
