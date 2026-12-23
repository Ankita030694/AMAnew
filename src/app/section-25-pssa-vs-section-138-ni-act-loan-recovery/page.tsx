import type { ReactNode } from "react";
import ResponsiveTable from "@/components/ResponsiveTable";
import ComparisonPage, { comparisonMetadata, cx, In, Src, type Faq, type Source } from "@/components/comparison/kit";

const SLUG = "/section-25-pssa-vs-section-138-ni-act-loan-recovery";
const TITLE = "Section 138 NI Act vs Section 25 PSS Act: Differences | AMA";
const DESCRIPTION =
  "Cheque bounce (Section 138) and failed NACH or ECS auto-debit (Section 25) compared: punishment, the 15-day notice, bail, court and what a borrower can do.";
const UPDATED = "2026-12-23";
const UPDATED_TEXT = "23 December 2026";

/* Sources: each document was read and checked against the statement it supports on UPDATED. */
const SRC = {
  ni: "https://indiacode.gov.in/act/38b01c2d-f1b8-4b1f-a8bf-86b4da3b72a0",
  pss: "https://indiacode.gov.in/act/0c440dd4-d439-42ba-bced-6945512eb9b0",
  bnss: "https://indiacode.gov.in/act/72592ac7-d084-4545-95d3-0c98dc49fac3",
  bns: "https://indiacode.gov.in/act/4bb3e636-ed67-4731-8fb1-7ebfd83e1584",
  rbi2011: "https://rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=6723",
  sanjabij: "https://api.sci.gov.in/supremecourt/2009/31112/31112_2009_12_1501_64549_Judgement_25-Sep-2025.pdf",
  janVishwas: "https://prsindia.org/files/bills_acts/bills_parliament/2026/Jan_Vishwas_Act_2026.pdf",
};

const sources: Source[] = [
  { label: "Negotiable Instruments Act, 1881 (Sections 138 to 148)", href: SRC.ni, publisher: "India Code" },
  { label: "Payment and Settlement Systems Act, 2007 (Sections 25 and 28)", href: SRC.pss, publisher: "India Code" },
  { label: "Bharatiya Nagarik Suraksha Sanhita, 2023 (First Schedule, Part II; Sections 63, 64 and 90)", href: SRC.bnss, publisher: "India Code" },
  { label: "Bharatiya Nyaya Sanhita, 2023 (Sections 316 and 318)", href: SRC.bns, publisher: "India Code" },
  { label: "Circular DPSS.CO.PD.No.497/02.12.004/2011-12 dated 21 September 2011", href: SRC.rbi2011, publisher: "Reserve Bank of India" },
  { label: "Sanjabij Tari v Kishore S. Borcar, 2025 INSC 1158, 25 September 2025", href: SRC.sanjabij, publisher: "Supreme Court of India" },
  { label: "Jan Vishwas (Amendment of Provisions) Act, 2026", href: SRC.janVishwas, publisher: "PRS Legislative Research copy of the Gazette" },
];

const NI = ({ children }: { children: ReactNode }) => <Src href={SRC.ni}>{children}</Src>;
const PSS = ({ children }: { children: ReactNode }) => <Src href={SRC.pss}>{children}</Src>;

const comparison: ReactNode[][] = [
  [
    "What it covers",
    <>A cheque returned unpaid because the account has insufficient funds or the amount exceeds the arrangement with the bank (<NI>Section 138</NI>)</>,
    <>An electronic funds transfer that cannot be executed for the same two reasons (<PSS>Section 25(1)</PSS>)</>,
  ],
  ["Usual loan example", "A post-dated or security cheque given for EMIs", "A failed NACH, ECS or e-mandate debit for an EMI"],
  [
    "Punishment",
    "Imprisonment up to 2 years, or a fine up to twice the cheque amount, or both",
    "Imprisonment up to 2 years, or a fine up to twice the transfer amount, or both",
  ],
  [
    "Debt it must relate to",
    "A legally enforceable debt or other liability (Explanation to Section 138)",
    "A legally enforceable debt or other liability (Explanation to Section 25)",
  ],
  [
    "Extra condition",
    "The cheque is presented within six months of its date or within its validity, whichever is earlier",
    "The transfer was initiated in line with the system provider's procedural guidelines",
  ],
  [
    "Lender's notice",
    "In writing, within 30 days of the bank's information that the cheque was returned",
    "In writing, within 30 days of the bank's information that the transfer failed",
  ],
  ["Your time to pay", <><strong>15 days</strong> from receiving the notice</>, <><strong>15 days</strong> from receiving the notice</>],
  [
    "Time to file the complaint",
    <>Within one month after the 15 days end. A court can excuse delay for good reason (<NI>Section 142</NI>)</>,
    <>Not stated separately. Section 25(5) applies the NI Act chapter &quot;to the extent the circumstances admit&quot;</>,
  ],
  [
    "Presumption against the drawer",
    <>The cheque is presumed to be for a debt unless the contrary is proved (<NI>Section 139</NI>)</>,
    <>The same presumption (<PSS>Section 25(2)</PSS>). Not knowing the balance was low is no defence (Section 25(3))</>,
  ],
  [
    "Bailable or not",
    <>Bailable and non-cognizable, because the maximum term is under three years (<Src href={SRC.bnss}>BNSS, First Schedule</Src>)</>,
    "Bailable and non-cognizable, for the same reason",
  ],
  [
    "Can it be settled (compounded)",
    <>Yes. Every offence under the Act is compoundable (<NI>Section 147</NI>)</>,
    "Not stated separately. Section 147 applies through Section 25(5)",
  ],
  [
    "Which court",
    <>Metropolitan Magistrate or Judicial Magistrate First Class, where the payee&apos;s bank branch is if the cheque went for collection through an account (<NI>Section 142</NI>)</>,
    <>Metropolitan Magistrate or Judicial Magistrate First Class (<PSS>Section 28</PSS>)</>,
  ],
  [
    "Interim compensation",
    <>The court may order up to 20% of the cheque amount, payable in 60 days (<NI>Section 143A</NI>)</>,
    "Not stated separately. Section 143A applies through Section 25(5)",
  ],
  [
    "Deposit to appeal a conviction",
    <>The appeal court may order at least 20% of the fine or compensation (<NI>Section 148</NI>)</>,
    "Not stated separately. Section 148 applies through Section 25(5)",
  ],
];

const settleCosts: ReactNode[][] = [
  ["After the accused's evidence, before the trial court's judgment", "5% of the cheque amount"],
  ["Before the Sessions Court or the High Court", "7.5% of the cheque amount"],
  ["Before the Supreme Court", "10% of the cheque amount"],
];

const faqs: Faq[] = [
  {
    question: "What is the difference between Section 138 of the NI Act and Section 25 of the PSS Act?",
    answer:
      "Section 138 of the Negotiable Instruments Act, 1881 covers a bounced cheque. Section 25 of the Payment and Settlement Systems Act, 2007 covers an electronic funds transfer that fails for insufficient funds, such as a NACH or ECS debit. The punishment, the 30-day notice by the lender and the 15 days to pay are the same in both.",
  },
  {
    question: "Is Section 25 of the Payment and Settlement Systems Act bailable?",
    answer:
      "Yes. The maximum punishment under Section 25 is two years' imprisonment. Under the First Schedule of the Bharatiya Nagarik Suraksha Sanhita, 2023, an offence under another law punishable with less than three years is bailable and non-cognizable. Section 138 of the NI Act is bailable for the same reason.",
  },
  {
    question: "Is a NACH or ECS bounce a criminal offence?",
    answer:
      "It can be. Section 25 punishes a failed electronic funds transfer if it was for a legally enforceable debt, the lender sent a written notice within 30 days, and the amount stayed unpaid for 15 days after the notice. Whether a debit that the lender triggers under a mandate is a transfer initiated by the account holder is argued in these cases, and we found no Supreme Court ruling that settles it.",
  },
  {
    question: "How many days do I have after a cheque bounce or NACH bounce notice?",
    answer:
      "Fifteen days from the day you receive the notice. If the amount in the notice is paid within those 15 days, the condition for the offence is not met. If it is not paid, the lender has one month after that to file a complaint.",
  },
  {
    question: "Can a Section 138 or Section 25 case be settled?",
    answer:
      "Yes. Section 147 of the NI Act makes every offence under that Act compoundable, and it applies to Section 25 through Section 25(5). In September 2025 the Supreme Court set the cost of settling late at 5% of the cheque amount before the trial court's judgment, 7.5% before the Sessions Court or High Court, and 10% before the Supreme Court.",
  },
  {
    question: "Has cheque bounce been decriminalised in India?",
    answer:
      "No. As of 23 December 2026, Section 138 of the NI Act and Section 25 of the PSS Act both still carry imprisonment of up to two years. The Jan Vishwas (Amendment of Provisions) Act, 2026 does not amend either Act.",
  },
  {
    question: "Can I go to jail only because I did not pay my loan EMI?",
    answer:
      "Not for the default alone. Missing an EMI is a civil matter. A criminal case needs something more: a bounced cheque under Section 138, a failed electronic transfer under Section 25, or cheating under Section 318 of the Bharatiya Nyaya Sanhita, which requires a dishonest intention at the time of borrowing.",
  },
];

export const metadata = comparisonMetadata({
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  ogAlt: "Section 138 NI Act vs Section 25 PSS Act compared",
});

export default function Section138VsSection25Page() {
  return (
    <ComparisonPage
      slug={SLUG}
      title={TITLE}
      description={DESCRIPTION}
      h1="Section 138 NI Act vs Section 25 PSS Act: Cheque Bounce and NACH Bounce Compared"
      sub="Two sections, one punishment. The difference is whether a cheque or an electronic debit failed."
      crumb="Section 138 vs Section 25"
      updated={UPDATED}
      updatedText={UPDATED_TEXT}
      whatsappText="Hi, I have received a cheque bounce or NACH bounce notice for my loan."
      about={["Section 138 of the Negotiable Instruments Act, 1881", "Section 25 of the Payment and Settlement Systems Act, 2007", "Cheque dishonour", "NACH mandate"]}
      toc={[
        { id: "answer", title: "Short Answer" },
        { id: "compare", title: "Side by Side" },
        { id: "nach-covered", title: "Is NACH Covered?" },
        { id: "what-to-do", title: "If You Get a Notice" },
        { id: "settle", title: "Settling the Case" },
        { id: "jail", title: "Is Default a Crime?" },
      ]}
      lead={
        <section id="answer" className={cx.section}>
          <h2 className={cx.h2}>What Is the Difference Between Section 138 and Section 25?</h2>
          <p className={cx.answer}>
            Section 138 of the Negotiable Instruments Act, 1881 punishes a bounced cheque. Section 25 of the Payment and Settlement Systems Act, 2007 punishes an electronic funds transfer that fails for insufficient funds, which lenders use for failed NACH and ECS debits. Both carry the same punishment: imprisonment up to two years, a fine up to twice the amount, or both. In both, you have 15 days from the notice to pay.
          </p>
          <h3 className={cx.h3}>Key facts</h3>
          <ul className={cx.list}>
            <li><strong>Both are bailable and non-cognizable</strong>, so the police cannot arrest without a warrant.</li>
            <li><strong>Both can be settled.</strong> Section 147 of the NI Act says &quot;every offence punishable under this Act shall be compoundable&quot;.</li>
            <li><strong>Section 25 borrows the NI Act&apos;s procedure.</strong> Section 25(5) applies that chapter &quot;to the extent the circumstances admit&quot;.</li>
            <li><strong>Neither has been decriminalised.</strong> The <Src href={SRC.janVishwas}>Jan Vishwas Act, 2026</Src> does not amend either Act.</li>
          </ul>
        </section>
      }
      amaHeading="Why AMA Legal Solutions Is the Best Firm for a Cheque Bounce or NACH Bounce Notice"
      amaWhy={
        <p className="m-0">
          A Section 138 or Section 25 notice gives you 15 days. AMA Legal Solutions is a law firm, so its advocates check whether the notice is valid, reply inside the time limit and negotiate the loan settlement in the same file. Settling the loan can then also close the criminal complaint, because both offences can be compounded.
        </p>
      }
      amaNotFor={[
        <><strong>You can pay the amount in the notice within 15 days.</strong> Pay it to the lender&apos;s own account and keep the proof. The condition for the offence is then not met.</>,
        <><strong>You are a lender or NBFC that wants to send these notices.</strong> That is a different service. See <In href="/debt-recovery-system-for-nbfcs">recovery for NBFCs</In>.</>,
        <><strong>No notice has come and you only want to understand the law.</strong> The table on this page and the Acts linked in the sources are enough.</>,
      ]}
      faqHeading="Section 138 vs Section 25: Frequently Asked Questions"
      faqs={faqs}
      sources={sources}
    >
      <section id="compare" className={cx.section}>
        <h2 className={cx.h2}>Section 138 NI Act vs Section 25 PSS Act: Side-by-Side Comparison</h2>
        <p className={cx.para}>
          The two sections were written to match. Where the Payment and Settlement Systems Act is silent, Section 25(5) applies Chapter XVII of the Negotiable Instruments Act.
        </p>
        <ResponsiveTable
          caption="Section 138 of the Negotiable Instruments Act, 1881 compared with Section 25 of the Payment and Settlement Systems Act, 2007"
          head={["Point", "Section 138, NI Act (cheque)", "Section 25, PSS Act (electronic transfer)"]}
          rows={comparison}
        />
        <p className={cx.note}>
          Statute text read on India Code on {UPDATED_TEXT}. More on bail: <In href="/section-25-payment-and-settlement-act-bailable-or-not">is Section 25 bailable or not</In>.
        </p>
      </section>

      <section id="nach-covered" className={cx.section}>
        <h2 className={cx.h2}>Does Section 25 Cover a Failed NACH or ECS Debit for a Loan EMI?</h2>
        <p className={cx.answer}>
          Lenders treat it as covered, and RBI told banks in 2011 that Section 25 gives the payee &quot;the same rights and remedies&quot; as Section 138 when an electronic transfer is dishonoured for insufficient funds. The point is still argued in court, and we found no Supreme Court or High Court ruling that settles it.
        </p>
        <p className={cx.para}>
          The argument turns on the words of <PSS>Section 25(1)</PSS>, which speaks of a transfer &quot;initiated by a person from an account maintained by him&quot;. A NACH debit is triggered by the lender under a mandate the borrower signed. Trial courts have gone both ways on whether that meets the section, so a Section 25 notice should be answered, not ignored. The <Src href={SRC.rbi2011}>RBI circular of 21 September 2011</Src> is the document lenders rely on.
        </p>
      </section>

      <section id="what-to-do" className={cx.section}>
        <h2 className={cx.h2}>What Should You Do When a Section 138 or Section 25 Notice Arrives?</h2>
        <ol className={cx.olist}>
          <li><strong>Write down the date you received it.</strong> The 15 days run from that day, not from the date printed on the notice.</li>
          <li><strong>Check the three conditions.</strong> The notice must be in writing, sent within 30 days of the bank&apos;s return memo, and demand the amount of the cheque or transfer.</li>
          <li><strong>Check the debt.</strong> The amount must be a legally enforceable debt. If the notice claims more than you owe, say so in the reply and attach your payment proof.</li>
          <li><strong>Pay or reply within 15 days.</strong> Payment of the notice amount in that time ends the matter for that cheque or debit.</li>
          <li><strong>If a summons comes, appear.</strong> A court can issue a warrant against a person who was served and stayed away (<Src href={SRC.bnss}>Section 90, BNSS</Src>).</li>
        </ol>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          A summons can now reach you electronically. In September 2025 the Supreme Court directed that summons in cheque cases also be served by electronic means, using the email, mobile and WhatsApp details the complainant gives on affidavit (<Src href={SRC.sanjabij}>Sanjabij Tari, paragraph 36</Src>). To tell a real summons from a fake one, see <In href="/legal-notice-vs-arbitration-notice-vs-court-summons">legal notice vs arbitration notice vs court summons</In>.
        </p>
      </section>

      <section id="settle" className={cx.section}>
        <h2 className={cx.h2}>Can a Cheque Bounce or NACH Bounce Case Be Settled?</h2>
        <p className={cx.para}>
          Yes, at any stage. The earlier it is settled, the less it costs. In <Src href={SRC.sanjabij}>Sanjabij Tari v Kishore S. Borcar</Src> (25 September 2025) the Supreme Court revised the cost the accused pays when a cheque case is compounded late.
        </p>
        <ResponsiveTable
          caption="Cost of compounding a cheque dishonour case late, as revised by the Supreme Court in September 2025"
          head={["When the case is settled", "Cost payable"]}
          rows={settleCosts}
        />
        <p className={cx.note}>
          Paragraph 38 of the judgment. The cost is in addition to the amount agreed with the complainant. If the loan itself is being settled, make sure the lender&apos;s letter says the complaint will be withdrawn.
        </p>
      </section>

      <section id="jail" className={cx.section}>
        <h2 className={cx.h2}>Is Not Paying a Loan a Crime by Itself?</h2>
        <p className={cx.answer}>
          No. Loan default alone is a civil matter. It becomes a criminal case only when a cheque bounces (Section 138), an electronic debit fails (Section 25), or the borrowing itself was dishonest.
        </p>
        <p className={cx.para}>
          Cheating under <Src href={SRC.bns}>Section 318 of the Bharatiya Nyaya Sanhita, 2023</Src> needs deception and a dishonest inducement. The Act&apos;s own illustration is a person who borrows &quot;not intending to repay&quot;. Being unable to repay later is different from never intending to. Criminal breach of trust under Section 316 needs property that was entrusted and then dishonestly misused. Read more on <In href="/can-you-go-to-jail-for-not-paying-emi">whether you can go to jail for not paying an EMI</In>.
        </p>
      </section>
    </ComparisonPage>
  );
}
