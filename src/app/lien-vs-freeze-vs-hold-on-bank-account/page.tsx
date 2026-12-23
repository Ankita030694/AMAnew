import type { ReactNode } from "react";
import ResponsiveTable from "@/components/ResponsiveTable";
import ComparisonPage, { comparisonMetadata, cx, In, Src, type Faq, type Source } from "@/components/comparison/kit";

const SLUG = "/lien-vs-freeze-vs-hold-on-bank-account";
const TITLE = "Lien vs Freeze vs Hold on a Bank Account | AMA Legal";
const DESCRIPTION =
  "Lien, hold and freeze on a bank account compared: what is blocked, who can order each, your salary protection, and how to get the money released.";
const UPDATED = "2026-12-23";
const UPDATED_TEXT = "23 December 2026";

/* Sources: each document was read and checked against the statement it supports on UPDATED.
   The two 2026 High Court rulings were read in LiveLaw's reports, not the judgments, and are labelled that way.
   Order XXI Rule 46 and Order XXXVIII Rule 5 of the CPC are named but were not opened on India Code: have an advocate confirm them. */
const SRC = {
  contract171: "https://indiacode.gov.in/items/1be48152-dde7-452e-af7e-1df8b8d8e296",
  bnss: "https://indiacode.gov.in/act/72592ac7-d084-4545-95d3-0c98dc49fac3",
  cpc: "https://indiacode.gov.in/act/3d38ec80-965e-4df0-a2d2-3d97cb1dc702",
  rdb: "https://indiacode.gov.in/act/703fcb7e-ff42-4ca7-86de-e701149ad002",
  arb: "https://indiacode.gov.in/act/51601006-0e76-4a81-83ce-739f3a021112",
  achinto: "https://indiankanoon.org/doc/133080032/",
  bengaluru: "https://indiankanoon.org/doc/16131401/",
  kyc2026: "https://rbi.org.in/Scripts/NotificationUser.aspx?Id=13763&Mode=0",
  allahabad: "https://www.livelaw.in/high-court/allahabad-high-court/cyber-fraud-allahabad-hc-bank-lien-disputed-amount-mha-sop-545790",
  rajasthan: "https://www.livelaw.in/high-court/rajasthan-high-court/rajasthan-high-court-account-freeze-cyber-crime-546999",
  ombudsman: "https://www.rbi.org.in/scripts/FS_FAQs.aspx?Id=153",
};

const sources: Source[] = [
  { label: "Indian Contract Act, 1872, Section 171 (general lien of bankers)", href: SRC.contract171, publisher: "India Code" },
  { label: "Bharatiya Nagarik Suraksha Sanhita, 2023 (Sections 106 and 107)", href: SRC.bnss, publisher: "India Code" },
  { label: "Code of Civil Procedure, 1908 (Section 60)", href: SRC.cpc, publisher: "India Code" },
  { label: "Recovery of Debts and Bankruptcy Act, 1993 (Section 28)", href: SRC.rdb, publisher: "India Code" },
  { label: "Arbitration and Conciliation Act, 1996 (Section 17)", href: SRC.arb, publisher: "India Code" },
  { label: "Dr. Achinto Chakraborty v State Bank of India, W.P.(227) 375/2017, 22 August 2017", href: SRC.achinto, publisher: "Chhattisgarh High Court, text on Indian Kanoon" },
  { label: "O.S. 2786/2008, judgment of 30 June 2015 (set-off against credit card dues)", href: SRC.bengaluru, publisher: "City Civil Court, Bengaluru, text on Indian Kanoon" },
  { label: "Commercial Banks – Know Your Customer (Second Amendment) Directions, 2026, 27 November 2026", href: SRC.kyc2026, publisher: "Reserve Bank of India" },
  { label: "Report on Ritesh Yadav v RBI, Allahabad High Court, 14 August 2026", href: SRC.allahabad, publisher: "LiveLaw" },
  { label: "Report on Shree Balaji Enterprises v RBI, Rajasthan High Court, August 2026", href: SRC.rajasthan, publisher: "LiveLaw" },
  { label: "Reserve Bank – Integrated Ombudsman Scheme, 2026: frequently asked questions", href: SRC.ombudsman, publisher: "Reserve Bank of India" },
];

const comparison: ReactNode[][] = [
  [
    "What is blocked",
    "A specific amount. The rest of the balance can be used",
    "An amount or a transaction, for a short period, while something is checked",
    "Withdrawals from the whole account (debit freeze), or both withdrawals and deposits (total freeze)",
  ],
  [
    "Who usually orders it",
    "Your own bank for its dues, or the bank on an authority's instruction for a disputed sum",
    "Your own bank",
    "The police, a tax or enforcement authority, a court, a tribunal or an arbitrator",
  ],
  [
    "Common reason",
    "Unpaid loan or card dues with the same bank, or a cyber-fraud complaint about money that reached your account",
    "A suspicious transaction, or a cheque that has not cleared",
    "A criminal investigation, tax arrears, or an order in a recovery case",
  ],
  [
    "Legal basis",
    <>The banker&apos;s general lien (<Src href={SRC.contract171}>Section 171, Contract Act</Src>) and the right of set-off in your account agreement</>,
    <>The bank&apos;s own controls. RBI has set a procedure for debit holds that applies from 1 July 2027 (<Src href={SRC.kyc2026}>2026 directions</Src>)</>,
    <>The law the authority acts under, for example <Src href={SRC.bnss}>Section 106, BNSS</Src> for the police, or Order XXI Rule 46 of the Code of Civil Procedure for a court</>,
  ],
  ["Can you still use the account", "Yes, above the lien amount", "Yes, apart from the amount or transaction on hold", "No withdrawals until it is lifted"],
  [
    "How it is released",
    "Pay or dispute the dues with the bank, or get the authority that asked for it to withdraw the request",
    "Give the bank the explanation or document it asks for",
    "Only by the authority that ordered it, or by a court above it",
  ],
];

const whoFroze: ReactNode[][] = [
  [
    "Your own bank, for its loan or card dues",
    <>Lien under <Src href={SRC.contract171}>Section 171</Src>, or set-off under the account or card agreement</>,
    "Ask in writing for the clause relied on and the amount. If the reply is unsatisfactory or 30 days pass without one, complain to the RBI Ombudsman",
  ],
  [
    "Police or a cyber crime unit",
    <>Seizure of property suspected to be linked to an offence, which must be reported to the Magistrate at once (<Src href={SRC.bnss}>Section 106, BNSS</Src>)</>,
    "Get the complaint or acknowledgment number from the bank, write to the investigating officer, and apply to the Magistrate for release",
  ],
  [
    "GST department",
    "Provisional attachment under Section 83 of the Central Goods and Services Tax Act, 2017, which lapses after one year",
    "File an objection with the officer who passed the order",
  ],
  [
    "Enforcement Directorate",
    "A freezing order under Section 17(1A) of the Prevention of Money Laundering Act, 2002, a copy of which is served on you",
    "Reply to the order with an advocate",
  ],
  [
    "A civil court",
    "Attachment of money in the account to satisfy a decree (Order XXI Rule 46, Code of Civil Procedure), or before judgment in limited cases (Order XXXVIII Rule 5)",
    "Apply to the same court. Salary and pension protections under Section 60 apply",
  ],
  [
    "Debts Recovery Tribunal",
    <>The Recovery Officer can require the bank to pay over money held for the defendant (<Src href={SRC.rdb}>Section 28</Src>)</>,
    "Apply to the Recovery Officer, then appeal to the tribunal within 30 days",
  ],
  [
    "An arbitrator in a loan dispute",
    <>An interim order to protect the amount in dispute, enforceable like a court order (<Src href={SRC.arb}>Section 17</Src>)</>,
    <>Ask the arbitrator to lift it, or appeal to the court. See <In href="/bank-arbitration-notice-lawyer-india">bank arbitration notices</In></>,
  ],
];

const protectedMoney: ReactNode[][] = [
  ["Salary", "The first ₹1,000 and two-thirds of the rest, in a decree other than for maintenance", "Section 60(1)(i)"],
  ["Pension and gratuity of pensioners", "Fully exempt", "Section 60(1)(g)"],
  ["Wages of labourers", "Fully exempt", "Section 60(1)(h)"],
  ["Provident fund and Public Provident Fund", "Exempt", "Section 60(1)(k) and (ka)"],
];

const faqs: Faq[] = [
  {
    question: "What is the difference between a lien and a freeze on a bank account?",
    answer:
      "A lien blocks a specific amount and leaves the rest of the balance usable. A freeze stops withdrawals from the whole account, and a total freeze stops deposits as well. A lien is usually marked by your own bank, while a freeze is ordered by the police, a tax or enforcement authority, a court, a tribunal or an arbitrator.",
  },
  {
    question: "Can a bank mark a lien on my salary account for a personal loan or credit card default?",
    answer:
      "The same bank may claim a lien or set-off if your account or card agreement allows it and the amount is actually due, and courts look at the contract in each case. In 2017 the Chhattisgarh High Court ordered State Bank of India to re-credit a savings account with 8% interest where the conditions for set-off were not met. A different bank or NBFC does not hold your account, so it has to get an order first.",
  },
  {
    question: "Can an NBFC or loan app freeze my bank account?",
    answer:
      "Not by itself. A banker's lien under Section 171 of the Indian Contract Act, 1872 covers what that banker itself holds, and a lender you do not bank with holds nothing of yours. To reach your account it needs an order from a court, the Debts Recovery Tribunal or an arbitrator. An arbitrator's interim order under Section 17 of the Arbitration and Conciliation Act, 1996 can be enforced like a court order, which is why an arbitration notice should not be ignored.",
  },
  {
    question: "How do I find out who froze my bank account?",
    answer:
      "Ask your branch in writing for the name of the authority, the reference or complaint number, the date and the amount. The bank acts on an instruction and has these details. The remedy then lies with that authority: the Magistrate for a police seizure, the same court or tribunal for an attachment, and the bank itself for its own lien.",
  },
  {
    question: "Can the police freeze my whole account for a small disputed amount?",
    answer:
      "High Courts have said no. In August 2026 the Allahabad High Court held that a blanket freeze beyond the disputed ₹36,000 could not be sustained and limited the lien to that sum, as reported by LiveLaw. The Rajasthan High Court took a similar view the same month and said a wider freeze needs recorded reasons.",
  },
  {
    question: "How long can a bank account stay frozen?",
    answer:
      "It depends on who ordered it. A GST provisional attachment lapses after one year. Under RBI's 2026 directions, which apply from 1 July 2027 at the latest, a bank's own debit hold is lifted on day 31 unless the police direct otherwise. A police seizure has no fixed end date, so the remedy is an application to the Magistrate.",
  },
  {
    question: "How much of my salary can be taken after a court decree?",
    answer:
      "Under Section 60 of the Code of Civil Procedure, 1908 the first ₹1,000 of salary and two-thirds of the remainder cannot be attached in a decree other than for maintenance. So at most about one-third can be attached, and it needs a court order. Pensions and provident fund balances are exempt.",
  },
];

export const metadata = comparisonMetadata({
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  ogAlt: "Lien vs freeze vs hold on a bank account",
});

export default function LienVsFreezeVsHoldPage() {
  return (
    <ComparisonPage
      slug={SLUG}
      title={TITLE}
      description={DESCRIPTION}
      h1="Lien vs Freeze vs Hold on a Bank Account: What Is the Difference?"
      sub="Three ways money in your account can be blocked, who can do each, and how to get it released."
      crumb="Lien vs Freeze vs Hold"
      updated={UPDATED}
      updatedText={UPDATED_TEXT}
      published={UPDATED}
      whatsappText="Hi, my bank account has a lien or freeze because of a loan."
      about={["Banker's lien", "Bank account freeze", "Debit freeze", "Attachment of bank account", "Loan default"]}
      toc={[
        { id: "answer", title: "Short Answer" },
        { id: "compare", title: "Side by Side" },
        { id: "who-froze", title: "Who Blocked It" },
        { id: "loan-default", title: "For a Loan Default" },
        { id: "cyber", title: "Cyber-Fraud Freezes" },
        { id: "protected", title: "Protected Money" },
      ]}
      lead={
        <section id="answer" className={cx.section}>
          <h2 className={cx.h2}>What Is the Difference Between a Lien, a Hold and a Freeze on a Bank Account?</h2>
          <p className={cx.answer}>
            A lien blocks a specific amount in your account and leaves the rest usable. A hold is a short, temporary block on an amount or transaction while the bank checks something. A freeze stops withdrawals from the whole account, and is ordered by an authority such as the police, a tax department, a court, a tribunal or an arbitrator. Only the body that ordered the block, or a court above it, can lift it.
          </p>
          <h3 className={cx.h3}>Key facts</h3>
          <ul className={cx.list}>
            <li><strong>A lender you do not bank with holds nothing to mark a lien on.</strong> To reach your account it needs an order from a court, a tribunal or an arbitrator.</li>
            <li><strong>Part of your salary is protected.</strong> The first ₹1,000 and two-thirds of the rest cannot be attached in an ordinary money decree.</li>
            <li><strong>In cyber-fraud cases, High Courts have limited the block to the disputed amount</strong> and refused blanket freezes.</li>
            <li><strong>A GST attachment of a bank account lapses after one year.</strong></li>
          </ul>
        </section>
      }
      amaHeading="Why AMA Legal Solutions Is the Best Firm When a Loan Has Blocked Your Account"
      amaWhy={
        <p className="m-0">
          When the block comes from a lender, it is either the bank&apos;s own lien or an order in a recovery case. AMA Legal Solutions is a law firm, so its advocates can question a lien that the agreement does not support, ask an arbitrator or court to lift a freeze, claim the salary the law protects, and negotiate a loan settlement that requires the lender to release the account.
        </p>
      }
      amaNotFor={[
        <><strong>It is a short hold for a cheque or a routine check.</strong> Give the bank what it asks for and wait for the stated period.</>,
        <><strong>The block is for GST or income tax arrears.</strong> A tax professional should answer the department first.</>,
        <><strong>The lien is for an amount you agree you owe and can pay.</strong> Pay it and ask the bank to confirm in writing that the lien is removed.</>,
      ]}
      faqHeading="Lien, Hold and Freeze: Frequently Asked Questions"
      faqs={faqs}
      sources={sources}
    >
      <section id="compare" className={cx.section}>
        <h2 className={cx.h2}>Lien vs Hold vs Freeze: Side-by-Side Comparison</h2>
        <p className={cx.para}>
          Banks use these three words loosely, and a message from your bank may not use the right one. What matters is how much is blocked and who asked for it.
        </p>
        <ResponsiveTable
          caption="Lien, hold and freeze on a bank account in India compared"
          head={["Point", "Lien", "Hold", "Freeze"]}
          rows={comparison}
        />
        <p className={cx.note}>
          These are the meanings banks commonly give the terms. The law that applies depends on who ordered the block, as the next table shows.
        </p>
      </section>

      <section id="who-froze" className={cx.section}>
        <h2 className={cx.h2}>Who Can Block a Bank Account, and How Do You Get It Released?</h2>
        <p className={cx.para}>
          First ask the branch, in writing, who gave the instruction. The remedy lies with that body and not with the bank.
        </p>
        <ResponsiveTable
          caption="Authorities that can block a bank account in India, the legal power each uses and how to seek release"
          head={["Who ordered it", "Power used", "What you can do"]}
          rows={whoFroze}
        />
        <p className={cx.note}>
          Statute text read on India Code on {UPDATED_TEXT}. You can go to the RBI Ombudsman once the bank has given an unsatisfactory reply or 30 days have passed without one, and the complaint must then be filed within 90 days (<Src href={SRC.ombudsman}>RBI</Src>).
        </p>
      </section>

      <section id="loan-default" className={cx.section}>
        <h2 className={cx.h2}>Can a Lender Block Your Account Because of a Loan Default?</h2>
        <p className={cx.answer}>
          Your own bank may claim a lien or set-off for dues owed to it, if the agreement allows it and the amount is due. Any other lender has to get an order from a court, the DRT or an arbitrator, because it does not hold the account.
        </p>
        <ul className={cx.list}>
          <li><strong>Lien and set-off are different.</strong> In <Src href={SRC.achinto}>Dr. Achinto Chakraborty v SBI</Src> (2017) the Chhattisgarh High Court explained that a lien under Section 171 covers securities held by the bank, while set-off needs a debt that is due and mutual demands. It ordered the bank to re-credit the savings account with 8% interest.</li>
          <li><strong>The agreement matters.</strong> In 2015 a <Src href={SRC.bengaluru}>Bengaluru civil court</Src> upheld a bank setting off a savings balance against credit card dues, because the card agreement allowed it. Read the clause the bank relies on.</li>
          <li><strong>An arbitrator can order a freeze.</strong> An interim order under Section 17 is enforced like a court order, and it can be challenged.</li>
        </ul>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          Related: <In href="/can-a-bank-freeze-my-salary-account-for-personal-loan-default">can a bank freeze a salary account for a personal loan default</In>.
        </p>
      </section>

      <section id="cyber" className={cx.section}>
        <h2 className={cx.h2}>What if the Account Was Frozen Over a Cyber-Fraud Complaint?</h2>
        <p className={cx.para}>
          This happens when money traced to a fraud complaint lands in your account, often through a sale or a peer-to-peer trade. The police act under <Src href={SRC.bnss}>Section 106 of the BNSS</Src> and must report the seizure to the Magistrate.
        </p>
        <ul className={cx.list}>
          <li><strong>Only the disputed amount should be blocked.</strong> The Allahabad High Court held in August 2026 that a blanket freeze beyond the disputed ₹36,000 &quot;cannot be sustained&quot; (<Src href={SRC.allahabad}>LiveLaw report</Src>).</li>
          <li><strong>A wider freeze needs reasons.</strong> The Rajasthan High Court said the same month that a lien on the identifiable amount is the ordinary course (<Src href={SRC.rajasthan}>LiveLaw report</Src>).</li>
          <li><strong>Banks get a fixed procedure from 2027.</strong> RBI&apos;s <Src href={SRC.kyc2026}>November 2026 directions</Src> say that &quot;mechanical application of hold at account level shall be avoided&quot;, give the customer seven days to explain, and lift the hold on day 31 if the police give no direction to continue.</li>
        </ul>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          Related: <In href="/p2p-crypto-scam-unfreeze-bank-account">unfreezing an account after a P2P or crypto complaint</In>.
        </p>
      </section>

      <section id="protected" className={cx.section}>
        <h2 className={cx.h2}>Which Money Cannot Be Attached by a Court?</h2>
        <p className={cx.para}>
          <Src href={SRC.cpc}>Section 60 of the Code of Civil Procedure, 1908</Src> lists what a court cannot attach to satisfy a decree. The DRT&apos;s Recovery Officer must respect the same list.
        </p>
        <ResponsiveTable
          caption="Income and savings exempt from attachment under Section 60 of the Code of Civil Procedure, 1908"
          head={["Money", "Protection", "Provision"]}
          rows={protectedMoney}
        />
        <p className={cx.note}>
          The protection has to be claimed before the court or officer that passed the order. The bank does not apply it for you.
        </p>
      </section>
    </ComparisonPage>
  );
}
