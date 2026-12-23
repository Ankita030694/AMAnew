import type { ReactNode } from "react";
import ResponsiveTable from "@/components/ResponsiveTable";
import ComparisonPage, { comparisonMetadata, cx, In, Src, type Faq, type Source } from "@/components/comparison/kit";

const SLUG = "/sarfaesi-vs-drt";
const TITLE = "SARFAESI vs DRT: Differences for Borrowers | AMA Legal";
const DESCRIPTION =
  "SARFAESI Act and DRT compared for secured loans: who can use each, the 60-day notice, 45 days to approach the DRT, appeal deposit and stopping an auction.";
const UPDATED = "2026-12-23";
const UPDATED_TEXT = "23 December 2026";

/* Sources: each document was read and checked against the statement it supports on UPDATED. */
const SRC = {
  sarfaesi: "https://indiacode.gov.in/act/c0e184ad-4538-4520-8981-3bd47bb7f80e",
  rdb: "https://indiacode.gov.in/act/703fcb7e-ff42-4ca7-86de-e701149ad002",
  nbfc2020: "https://fidcindia.org.in/wp-content/uploads/2020/03/MOF-NOTIFICATION-24-02-20-SARFAESI.pdf",
  hfc2021: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12151",
  celir: "https://api.sci.gov.in/supremecourt/2023/34154/34154_2023_1_1501_47088_Judgement_21-Sep-2023.pdf",
  rajendran: "https://api.sci.gov.in/supremecourt/2023/20228/20228_2023_8_1501_64472_Judgement_22-Sep-2025.pdf",
  transcore: "https://indiankanoon.org/doc/1511187/",
};

const sources: Source[] = [
  { label: "Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002 (Sections 13, 14, 17, 18, 31 and 34)", href: SRC.sarfaesi, publisher: "India Code" },
  { label: "Recovery of Debts and Bankruptcy Act, 1993 (Sections 1, 18, 19, 20, 21 and 25)", href: SRC.rdb, publisher: "India Code" },
  { label: "Notification S.O. 856(E) dated 24 February 2020 on NBFCs under the SARFAESI Act", href: SRC.nbfc2020, publisher: "Ministry of Finance, Gazette copy hosted by FIDC" },
  { label: "Circular RBI/2021-22/91 dated 25 August 2021 on housing finance companies under the SARFAESI Act", href: SRC.hfc2021, publisher: "Reserve Bank of India" },
  { label: "Celir LLP v Bafna Motors (Mumbai) Pvt. Ltd., 2023 INSC 838, 21 September 2023", href: SRC.celir, publisher: "Supreme Court of India" },
  { label: "M. Rajendran v KPK Oils and Proteins India Pvt. Ltd., 2025 INSC 1144, 22 September 2025", href: SRC.rajendran, publisher: "Supreme Court of India" },
  { label: "Transcore v Union of India, 29 November 2006", href: SRC.transcore, publisher: "Supreme Court of India, text on Indian Kanoon" },
];

const S = ({ children }: { children: ReactNode }) => <Src href={SRC.sarfaesi}>{children}</Src>;
const R = ({ children }: { children: ReactNode }) => <Src href={SRC.rdb}>{children}</Src>;

const comparison: ReactNode[][] = [
  [
    "What it is",
    "The lender enforces its security itself, without first going to a court or tribunal",
    "The lender files a claim, and the Debts Recovery Tribunal decides it",
  ],
  [
    "Who can use it",
    <>Banks, and NBFCs and housing finance companies with assets of ₹100 crore or more that the government has notified (<Src href={SRC.nbfc2020}>2020</Src> and <Src href={SRC.hfc2021}>2021</Src> notifications)</>,
    <>A bank or a financial institution (<R>Section 19</R>)</>,
  ],
  [
    "Loans covered",
    "Secured loans only",
    "Secured or unsecured debts of ₹20 lakh and above",
  ],
  [
    "Loans left out",
    <>Security for a loan of ₹1 lakh or less, agricultural land, and cases where less than 20% of principal and interest is still due (<S>Section 31</S>)</>,
    <>Debts below ₹20 lakh (<R>Section 1(4)</R> and the 2018 notification)</>,
  ],
  [
    "What must happen first",
    <>The account must be classified as a non-performing asset (<S>Section 13(2)</S>)</>,
    "A debt of ₹20 lakh or more must be due",
  ],
  [
    "First paper you receive",
    <>A demand notice giving <strong>60 days</strong> to pay in full (<S>Section 13(2)</S>)</>,
    "A summons on the lender's application",
  ],
  [
    "Your first reply",
    <>A written objection. The lender must reply within <strong>15 days</strong> with reasons (<S>Section 13(3A)</S>)</>,
    <>A written statement within <strong>30 days</strong> (<R>Section 19</R>)</>,
  ],
  [
    "What the lender can do next",
    <>Take possession of the property, take over management, appoint a manager, and sell (<S>Section 13(4)</S>). A Magistrate can be asked to help take possession (<S>Section 14</S>)</>,
    <>After an order, a recovery certificate. The Recovery Officer can attach and sell property, appoint a receiver, and arrest and detain the defendant (<R>Section 25</R>)</>,
  ],
  [
    "Where you challenge it",
    <>The DRT, within <strong>45 days</strong> of the lender&apos;s action (<S>Section 17</S>)</>,
    <>The Debts Recovery Appellate Tribunal, within <strong>30 days</strong> of the order (<R>Section 20</R>)</>,
  ],
  [
    "Deposit to appeal further",
    <><strong>50%</strong> of the amount due, which can be reduced to not less than 25% (<S>Section 18</S>)</>,
    <><strong>50%</strong> of the amount due, which can be reduced to not less than 25% (<R>Section 21</R>)</>,
  ],
  [
    "Time target in the law",
    <>The DRT is to decide a Section 17 application in 60 days, and at most 4 months</>,
    <>180 days from the application (<R>Section 19(24)</R>)</>,
  ],
  [
    "Can a civil court step in",
    <>No. Civil courts cannot hear the matter or grant an injunction (<S>Section 34</S>)</>,
    <>No, except the High Court and Supreme Court in writ jurisdiction (<R>Section 18</R>)</>,
  ],
];

const timeline: ReactNode[][] = [
  ["1. Demand notice", <>The lender gives <strong>60 days</strong> to pay everything due</>, "Section 13(2)"],
  ["2. Your objection", <>You may object in writing. The lender must reply within <strong>15 days</strong></>, "Section 13(3A)"],
  ["3. Possession", "After the 60 days, the lender can take possession or use the other measures", "Section 13(4)"],
  ["4. Magistrate's help", <>The Magistrate is to pass an order within <strong>30 days</strong>, extendable to 60</>, "Section 14"],
  ["5. Your application to the DRT", <>Within <strong>45 days</strong> of the lender&apos;s measure</>, "Section 17"],
  ["6. Sale notice", <><strong>30 days&apos;</strong> notice of sale to the borrower; at least 15 days for a repeat sale</>, "Rules 8(6) and 9(1)"],
  ["7. Last date to pay and keep the property", "Any time before the auction notice is published", "Section 13(8)"],
  ["8. Appeal to the appellate tribunal", <>Within <strong>30 days</strong> of the DRT&apos;s order, with the deposit</>, "Section 18"],
];

const faqs: Faq[] = [
  {
    question: "What is the difference between SARFAESI and DRT?",
    answer:
      "Under the SARFAESI Act, 2002 a lender enforces its security itself, without first going to a court, after a 60-day notice. The Debts Recovery Tribunal is a tribunal where a bank files a claim of ₹20 lakh or more and gets an order. The DRT also hears the borrower's challenge to SARFAESI action, so the two often appear in the same case.",
  },
  {
    question: "How many days do I get after a SARFAESI notice?",
    answer:
      "Sixty days from the date of the notice under Section 13(2) to pay the full amount demanded. You can send a written objection in that time, and the lender must reply within 15 days. After the lender takes possession or another measure, you have 45 days to apply to the DRT under Section 17.",
  },
  {
    question: "Can a bank take possession of my house without a court order?",
    answer:
      "Yes, under the SARFAESI Act. Once the 60-day notice period ends unpaid, Section 13(4) lets the lender take possession of the secured property itself. To take physical possession it can ask the District Magistrate or Chief Metropolitan Magistrate for help under Section 14. Your remedy is an application to the DRT within 45 days.",
  },
  {
    question: "Can an NBFC or housing finance company use the SARFAESI Act?",
    answer:
      "Only if it is notified. A notification of 24 February 2020 covers NBFCs with assets of ₹100 crore and above, for secured debts of ₹50 lakh and above. Housing finance companies with assets of ₹100 crore or more were notified in June 2021. A later notification is reported to have lowered the NBFC loan size to ₹20 lakh, so check which figure applies to your lender.",
  },
  {
    question: "How can I stop a bank auction under SARFAESI?",
    answer:
      "There are two lawful routes. Pay everything due before the auction notice is published: after the 2016 amendment, Section 13(8) allows this only until then, as the Supreme Court held in Celir LLP v Bafna Motors in 2023. Or apply to the DRT under Section 17 within 45 days of the lender's measure and ask it to stay the sale. A settlement agreed with the lender in writing also stops it.",
  },
  {
    question: "Does the SARFAESI Act apply to agricultural land or small loans?",
    answer:
      "No. Section 31 excludes security interest in agricultural land, security for a loan of ₹1 lakh or less, and cases where the amount still due is less than 20% of the principal and interest.",
  },
  {
    question: "Can a bank use SARFAESI and the DRT at the same time?",
    answer:
      "Yes. In Transcore v Union of India (2006) the Supreme Court held that the doctrine of election does not apply, so a lender can enforce its security under the SARFAESI Act while its DRT application is pending. If the sale does not cover the dues, the lender can recover the balance through the DRT.",
  },
];

export const metadata = comparisonMetadata({
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  ogAlt: "SARFAESI Act vs Debts Recovery Tribunal compared",
});

export default function SarfaesiVsDrtPage() {
  return (
    <ComparisonPage
      slug={SLUG}
      title={TITLE}
      description={DESCRIPTION}
      h1="SARFAESI vs DRT: What Is the Difference for a Borrower?"
      sub="Two routes a lender can use against a home loan, loan against property or business loan, and how you answer each."
      crumb="SARFAESI vs DRT"
      updated={UPDATED}
      updatedText={UPDATED_TEXT}
      published={UPDATED}
      whatsappText="Hi, I have received a SARFAESI or DRT notice for my loan."
      about={["SARFAESI Act, 2002", "Debts Recovery Tribunal", "Recovery of Debts and Bankruptcy Act, 1993", "Secured loan", "Bank auction"]}
      toc={[
        { id: "answer", title: "Short Answer" },
        { id: "compare", title: "Side by Side" },
        { id: "timeline", title: "SARFAESI Timeline" },
        { id: "redeem", title: "Getting the Property Back" },
        { id: "both", title: "Both at Once" },
        { id: "settle", title: "Settling the Loan" },
      ]}
      lead={
        <section id="answer" className={cx.section}>
          <h2 className={cx.h2}>What Is the Difference Between SARFAESI and DRT?</h2>
          <p className={cx.answer}>
            The SARFAESI Act, 2002 lets a bank or notified NBFC take possession of and sell a secured property without first going to court, after a 60-day notice. The Debts Recovery Tribunal (DRT) is a tribunal where a bank or financial institution files a claim of ₹20 lakh or more, secured or unsecured. The DRT is also where a borrower challenges SARFAESI action, within 45 days.
          </p>
          <h3 className={cx.h3}>Key facts</h3>
          <ul className={cx.list}>
            <li><strong>SARFAESI covers only secured loans</strong> and does not apply to agricultural land or to loans of ₹1 lakh or less.</li>
            <li><strong>The DRT has a ₹20 lakh floor</strong> and is open only to banks and financial institutions.</li>
            <li><strong>You can pay and keep the property only until the auction notice is published</strong> (Section 13(8), as read by the Supreme Court in 2023).</li>
            <li><strong>A lender can use both together.</strong> The Supreme Court held in 2006 that &quot;the doctrine of election does not apply&quot;.</li>
          </ul>
        </section>
      }
      amaHeading="Why AMA Legal Solutions Is the Best Firm for a SARFAESI or DRT Matter"
      amaWhy={
        <p className="m-0">
          A secured loan puts your home or business premises at stake, and the time limits are short: 60 days on the notice and 45 days to reach the DRT. AMA Legal Solutions is a law firm, so its advocates can send the objection, file the DRT application and negotiate a settlement with the bank before the auction notice is published. A settlement company cannot appear for you before the DRT.
        </p>
      }
      amaNotFor={[
        <><strong>You can clear the overdue amount within the 60 days.</strong> Pay it and ask the lender to confirm in writing that the notice is withdrawn.</>,
        <><strong>The DRT hearing is far from Delhi NCR and needs an advocate in person each time.</strong> Ask any firm, including us, who will attend.</>,
        <><strong>The loan is unsecured and below ₹20 lakh.</strong> Neither route applies. See <In href="/arbitration-vs-lok-adalat-vs-drt-vs-civil-court">where such a loan can be taken</In>.</>,
      ]}
      faqHeading="SARFAESI vs DRT: Frequently Asked Questions"
      faqs={faqs}
      sources={sources}
    >
      <section id="compare" className={cx.section}>
        <h2 className={cx.h2}>SARFAESI Act vs Debts Recovery Tribunal: Side-by-Side Comparison</h2>
        <p className={cx.para}>
          SARFAESI is a power the lender uses on its own. The DRT is a tribunal that hears the lender&apos;s claim and, separately, the borrower&apos;s objection to SARFAESI action.
        </p>
        <ResponsiveTable
          caption="SARFAESI Act, 2002 compared with the Debts Recovery Tribunal under the Recovery of Debts and Bankruptcy Act, 1993"
          head={["Point", "SARFAESI Act, 2002", "Debts Recovery Tribunal"]}
          rows={comparison}
        />
        <p className={cx.note}>
          Statute text read on India Code on {UPDATED_TEXT}. Background: <In href="/what-is-sarfaesi-act-india">what the SARFAESI Act is</In> and <In href="/what-is-drt-debt-recovery-tribunal-india">what the DRT is</In>.
        </p>
      </section>

      <section id="timeline" className={cx.section}>
        <h2 className={cx.h2}>What Is the SARFAESI Timeline, From Notice to Auction?</h2>
        <p className={cx.para}>
          Each step has its own time limit. Note the date printed on the demand notice, because the 60 days run from it.
        </p>
        <ResponsiveTable
          caption="SARFAESI Act timeline from the Section 13(2) notice to appeal, with time limits"
          head={["Step", "Time limit", "Provision"]}
          rows={timeline}
        />
        <p className={cx.note}>
          Rules are the Security Interest (Enforcement) Rules, 2002. The buyer at an auction deposits 25% at once and the balance by the fifteenth day (Rule 9).
        </p>
      </section>

      <section id="redeem" className={cx.section}>
        <h2 className={cx.h2}>Until When Can You Pay and Get the Property Back?</h2>
        <p className={cx.answer}>
          Only until the auction notice is published. After the 2016 amendment, Section 13(8) lets the borrower tender all dues &quot;at any time before the date of publication of notice for public auction or inviting quotations or tender&quot;.
        </p>
        <ul className={cx.list}>
          <li><strong>Celir LLP v Bafna Motors (21 September 2023).</strong> The Supreme Court held that the right is available <Src href={SRC.celir}>&quot;only till the publication of auction notice and not thereafter&quot;</Src>.</li>
          <li><strong>M. Rajendran v KPK Oils and Proteins (22 September 2025).</strong> The court noted that Section 13(8) and Rules 8 and 9 still do not fit together, and <Src href={SRC.rajendran}>urged the Ministry of Finance to amend them</Src>.</li>
        </ul>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          In practice this means a settlement has to be agreed and paid early. Read <In href="/loan-settlement-before-auction">loan settlement before an auction</In>.
        </p>
      </section>

      <section id="both" className={cx.section}>
        <h2 className={cx.h2}>Can a Lender Use SARFAESI and the DRT Together?</h2>
        <p className={cx.para}>
          Yes. In <Src href={SRC.transcore}>Transcore v Union of India</Src> (29 November 2006) the Supreme Court held that &quot;the doctrine of election does not apply&quot;, so a bank need not withdraw its DRT application before acting under the SARFAESI Act. If the sale of the property does not cover the dues, the lender can recover the balance through the DRT (<S>Section 13(10)</S>).
        </p>
      </section>

      <section id="settle" className={cx.section}>
        <h2 className={cx.h2}>Can You Settle a Secured Loan After a SARFAESI or DRT Notice?</h2>
        <p className={cx.answer}>
          Yes, if the lender agrees, and the earlier the better. Once the auction notice is published, paying the dues no longer keeps the property as of right.
        </p>
        <ul className={cx.list}>
          <li><strong>Before possession.</strong> Send the written objection and a settlement proposal together, inside the 60 days.</li>
          <li><strong>After possession.</strong> File the DRT application within 45 days so the challenge stays alive while you negotiate.</li>
          <li><strong>Before the auction notice.</strong> This is the last point at which paying the dues keeps the property as of right.</li>
          <li><strong>In the letter.</strong> The lender should agree to withdraw the SARFAESI action and any DRT case, and to return the title deeds.</li>
        </ul>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          More: <In href="/secured-loan-settlement">secured loan settlement</In> and our <In href="/debt-recovery-tribunal-advocate">DRT advocate</In> page.
        </p>
      </section>
    </ComparisonPage>
  );
}
