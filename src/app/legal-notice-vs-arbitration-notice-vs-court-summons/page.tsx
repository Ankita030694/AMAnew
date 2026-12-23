import type { ReactNode } from "react";
import ResponsiveTable from "@/components/ResponsiveTable";
import ComparisonPage, { comparisonMetadata, cx, In, Src, type Faq, type Source } from "@/components/comparison/kit";

const SLUG = "/legal-notice-vs-arbitration-notice-vs-court-summons";
const TITLE = "Legal Notice vs Arbitration Notice vs Court Summons | AMA";
const DESCRIPTION =
  "Lawyer's notice, arbitration notice, court summons and Lok Adalat notice for a loan: who sends each, your time limit and how to check it is real.";
const UPDATED = "2026-12-23";
const UPDATED_TEXT = "23 December 2026";

/* Sources: each document was read and checked against the statement it supports on UPDATED. */
const SRC = {
  ni: "https://indiacode.gov.in/act/38b01c2d-f1b8-4b1f-a8bf-86b4da3b72a0",
  sarfaesi: "https://indiacode.gov.in/act/c0e184ad-4538-4520-8981-3bd47bb7f80e",
  arb: "https://indiacode.gov.in/act/51601006-0e76-4a81-83ce-739f3a021112",
  cpc: "https://indiacode.gov.in/act/3d38ec80-965e-4df0-a2d2-3d97cb1dc702",
  bnss: "https://indiacode.gov.in/act/72592ac7-d084-4545-95d3-0c98dc49fac3",
  lsa: "https://indiacode.gov.in/act/a742f03e-3129-4b8d-8dda-af2a36190b18",
  bhadra: "https://indiankanoon.org/doc/23027026/",
  ghosh: "https://indiankanoon.org/doc/127694842/",
  sanjabij: "https://api.sci.gov.in/supremecourt/2009/31112/31112_2009_12_1501_64549_Judgement_25-Sep-2025.pdf",
  ecourts: "https://services.ecourts.gov.in/",
  ecourtsHome: "https://ecourts.gov.in/ecourts_home/",
  nalsa: "https://nalsa.gov.in/permanent-lok-adalat/",
};

const sources: Source[] = [
  { label: "Negotiable Instruments Act, 1881 (Section 138)", href: SRC.ni, publisher: "India Code" },
  { label: "SARFAESI Act, 2002 (Section 13)", href: SRC.sarfaesi, publisher: "India Code" },
  { label: "Arbitration and Conciliation Act, 1996 (Sections 3, 12, 13, 16, 21, 25, 34 and 36)", href: SRC.arb, publisher: "India Code" },
  { label: "Code of Civil Procedure, 1908 (Orders V, VIII, IX and XXXVII)", href: SRC.cpc, publisher: "India Code" },
  { label: "Bharatiya Nagarik Suraksha Sanhita, 2023 (Sections 63, 64, 70 and 90)", href: SRC.bnss, publisher: "India Code" },
  { label: "Legal Services Authorities Act, 1987 (Sections 19 to 21)", href: SRC.lsa, publisher: "India Code" },
  { label: "Bhadra International v Airports Authority of India, 2026 INSC 6, 5 January 2026", href: SRC.bhadra, publisher: "Supreme Court of India, text on Indian Kanoon" },
  { label: "Shikha Ghosh v Axis Bank, FAO(COMM) 91/2025, 30 September 2026", href: SRC.ghosh, publisher: "Delhi High Court, text on Indian Kanoon" },
  { label: "Sanjabij Tari v Kishore S. Borcar, 2025 INSC 1158, 25 September 2025", href: SRC.sanjabij, publisher: "Supreme Court of India" },
  { label: "eCourts Services: case status search", href: SRC.ecourts, publisher: "eCommittee, Supreme Court of India" },
  { label: "eCourts: SMS and other services", href: SRC.ecourtsHome, publisher: "eCommittee, Supreme Court of India" },
  { label: "Lok Adalat information and the 15100 helpline", href: SRC.nalsa, publisher: "National Legal Services Authority" },
];

const ARB = ({ children }: { children: ReactNode }) => <Src href={SRC.arb}>{children}</Src>;
const CPC = ({ children }: { children: ReactNode }) => <Src href={SRC.cpc}>{children}</Src>;

const comparison: ReactNode[][] = [
  [
    "Lawyer's legal notice or loan recall notice",
    "The lender or its advocate",
    "A demand. It is not an order and no court has seen it",
    <>No general time limit in law. Two notices do carry one: <strong>15 days</strong> to pay after a cheque bounce notice (<Src href={SRC.ni}>Section 138</Src>) and <strong>60 days</strong> after a SARFAESI notice (<Src href={SRC.sarfaesi}>Section 13(2)</Src>)</>,
    "Nothing happens automatically. The lender chooses its next step: arbitration, a court case or a criminal complaint",
  ],
  [
    "Arbitration notice",
    "The lender, then the arbitrator or an arbitration institution",
    <>It starts a legal process. Arbitration begins on the day you receive the request (<ARB>Section 21</ARB>)</>,
    <><strong>15 days</strong> to challenge the arbitrator after learning of the appointment (<ARB>Section 13</ARB>). <strong>3 months</strong>, plus 30 days for good reason, to challenge an award (<ARB>Section 34</ARB>)</>,
    <>The arbitrator can continue without you and pass an award (<ARB>Section 25</ARB>), which is enforced like a court decree (<ARB>Section 36</ARB>)</>,
  ],
  [
    "Court summons in a civil recovery suit",
    "A civil or commercial court, under its seal",
    "An order to appear and answer the claim",
    <><strong>30 days</strong> for the written statement, which the court can extend to 90, or 120 in a commercial suit (<CPC>Order VIII</CPC>). In a summary suit, only <strong>10 days</strong> to enter appearance (<CPC>Order XXXVII</CPC>)</>,
    <>The court can hear the case without you (<CPC>Order IX</CPC>). In a summary suit the claim is treated as admitted and a decree follows</>,
  ],
  [
    "Court summons in a cheque bounce or NACH bounce case",
    "A Magistrate's court, signed and sealed",
    "An order to appear in a criminal case",
    "The date written on the summons",
    <>The court may issue a warrant against a person who was served and did not appear (<Src href={SRC.bnss}>Section 90, BNSS</Src>)</>,
  ],
  [
    "Lok Adalat or pre-litigation notice",
    "A Legal Services Authority, usually at the lender's request",
    <>An invitation to settle. A Lok Adalat can only record a &quot;compromise or settlement&quot; (<Src href={SRC.lsa}>Section 20</Src>)</>,
    "The date written on the notice",
    "No order can be passed against you for staying away. The lender remains free to use any other route",
  ],
];

const verify: ReactNode[][] = [
  [
    "Court summons",
    <>Search the case number or CNR on <Src href={SRC.ecourts}>eCourts Services</Src>, or SMS <strong>ECOURTS</strong> followed by the CNR number to <strong>9766899899</strong> (<Src href={SRC.ecourtsHome}>eCourts</Src>)</>,
    "No case number, no court seal, or a demand to pay a person to cancel the case",
  ],
  [
    "Arbitration notice",
    "Check that it names your loan account, the arbitration clause in your agreement, and an arbitrator or institution you can contact. Confirm with the lender on the number printed on its own website",
    "No arbitrator's name, no clause, or payment asked into a personal account or UPI ID",
  ],
  [
    "Lok Adalat notice",
    <>Call the District Legal Services Authority named on it, or the NALSA helpline <strong>15100</strong> (<Src href={SRC.nalsa}>NALSA</Src>)</>,
    "A threat of arrest. A Lok Adalat cannot order one",
  ],
  [
    "Lawyer's notice",
    "Check the advocate's name and enrolment number with the State Bar Council, and the amount against your own statement",
    "No advocate's name or address, or a threat of immediate arrest",
  ],
];

const faqs: Faq[] = [
  {
    question: "What is the difference between a legal notice and a court summons?",
    answer:
      "A legal notice is a demand sent by the lender or its advocate before any case is filed. A court summons is issued by a court, under its seal, after a case has been filed, and it orders you to appear or reply by a date. Ignoring a legal notice has no automatic result. Ignoring a summons can lead to a decision in your absence.",
  },
  {
    question: "Is an arbitration notice the same as a court notice?",
    answer:
      "No. An arbitration notice starts a private process before an arbitrator, not a judge. It still has legal force: under Section 21 of the Arbitration and Conciliation Act, 1996 the arbitration begins the day you receive the request, and an award can be enforced like a court decree.",
  },
  {
    question: "How do I check whether a court notice or summons is real or fake?",
    answer:
      "A real summons carries a case number and the court's seal. Search the case number or CNR on the eCourts Services website, or SMS ECOURTS followed by the CNR number to 9766899899. If no case appears, call the court office named on the paper before you pay anyone.",
  },
  {
    question: "Can a legal notice or summons be sent on WhatsApp or email?",
    answer:
      "Yes, in many cases. The civil procedure rules allow service by email under High Court rules, and the criminal procedure code allows electronic service of summons. In September 2025 the Supreme Court directed that summons in cheque bounce cases also be served through the email, mobile and WhatsApp details given by the complainant. So do not treat a paper as fake only because it came on WhatsApp.",
  },
  {
    question: "What happens if I ignore a legal notice from a bank?",
    answer:
      "Nothing happens automatically, because a legal notice is not a court order. The risk is what comes next. After a cheque bounce notice the lender can file a criminal complaint once 15 days pass, and after a SARFAESI notice it can take possession of the property after 60 days. A written reply also puts your side on record.",
  },
  {
    question: "Do I have to attend a Lok Adalat if I get a notice?",
    answer:
      "No one can be forced to settle in a Lok Adalat, and it cannot pass an order against you for not coming. It can only record a settlement that both sides accept. Attending can still be useful, because a settlement recorded there is final and cannot be appealed.",
  },
  {
    question: "Can a bank appoint its own arbitrator and send me an award?",
    answer:
      "Not validly. In January 2026 the Supreme Court held in Bhadra International v Airports Authority of India that a sole arbitrator appointed by one side alone is invalid from the start, and that only an express written agreement after the dispute begins can cure it. In September 2026 the Delhi High Court refused to enforce an award where one arbitrator had handled 4,155 of the same bank's cases.",
  },
];

export const metadata = comparisonMetadata({
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  ogAlt: "Legal notice vs arbitration notice vs court summons for a loan",
});

export default function NoticeVsSummonsPage() {
  return (
    <ComparisonPage
      slug={SLUG}
      title={TITLE}
      description={DESCRIPTION}
      h1="Legal Notice vs Arbitration Notice vs Court Summons vs Lok Adalat Notice"
      sub="Four papers a borrower can receive for an unpaid loan. Each has a different sender, force and time limit."
      crumb="Legal Notice vs Arbitration Notice vs Summons"
      updated={UPDATED}
      updatedText={UPDATED_TEXT}
      published={UPDATED}
      whatsappText="Hi, I have received a notice for my loan and want to know what it is."
      about={["Legal notice", "Arbitration notice", "Court summons", "Lok Adalat", "Loan default"]}
      toc={[
        { id: "answer", title: "Short Answer" },
        { id: "compare", title: "Side by Side" },
        { id: "real-or-fake", title: "Real or Fake?" },
        { id: "whatsapp", title: "WhatsApp and Email" },
        { id: "arbitrator", title: "Bank's Arbitrator" },
        { id: "first-steps", title: "First Steps" },
      ]}
      lead={
        <section id="answer" className={cx.section}>
          <h2 className={cx.h2}>What Is the Difference Between a Legal Notice, an Arbitration Notice and a Court Summons?</h2>
          <p className={cx.answer}>
            A legal notice is a demand from the lender or its advocate, and no court has seen it. An arbitration notice starts a private case before an arbitrator, whose award is enforced like a court decree. A court summons comes from a court after a case is filed and orders you to appear or reply by a date. A Lok Adalat notice is an invitation to settle and cannot lead to an order against you.
          </p>
          <h3 className={cx.h3}>Key facts</h3>
          <ul className={cx.list}>
            <li><strong>The shortest time limit is 10 days</strong>, to enter appearance in a summary suit under Order XXXVII of the Code of Civil Procedure.</li>
            <li><strong>An arbitration starts the day you receive the request</strong>, even if you never reply (Section 21, Arbitration and Conciliation Act, 1996).</li>
            <li><strong>A real court summons can be checked online</strong> on eCourts with its case or CNR number.</li>
            <li><strong>A paper is not fake only because it came by WhatsApp or email.</strong> Courts and arbitrators both use electronic service.</li>
          </ul>
        </section>
      }
      amaHeading="Why AMA Legal Solutions Is the Best Firm When a Loan Notice Arrives"
      amaWhy={
        <p className="m-0">
          Each of these papers needs a different reply, and most of them carry a time limit. AMA Legal Solutions is a law firm, so its advocates can tell you which paper you hold, reply to it in time, and negotiate a loan settlement that also closes the arbitration or court case. A settlement company cannot file that reply for you.
        </p>
      }
      amaNotFor={[
        <><strong>It is a Lok Adalat notice and you are happy with the amount offered.</strong> You can attend and settle on your own. See <In href="/lok-adalat-notice-from-bank">Lok Adalat notices from banks</In>.</>,
        <><strong>The paper turns out to be fake.</strong> Report it on the cyber crime portal and to the lender. No reply is needed.</>,
        <><strong>You can pay the full amount demanded before the date.</strong> Pay the lender&apos;s own account and keep the receipt.</>,
      ]}
      faqHeading="Loan Notices and Summons: Frequently Asked Questions"
      faqs={faqs}
      sources={sources}
    >
      <section id="compare" className={cx.section}>
        <h2 className={cx.h2}>Which Paper Did You Receive, and How Long Do You Have?</h2>
        <p className={cx.para}>
          Find the paper in your hand in the first column. Write down the date it reached you, because most time limits run from that day.
        </p>
        <ResponsiveTable
          caption="Legal notice, arbitration notice, court summons and Lok Adalat notice compared for a loan default in India"
          head={["Paper", "Who sends it", "What it is", "Your time limit", "If you ignore it"]}
          rows={comparison}
        />
        <p className={cx.note}>
          Statute text read on India Code on {UPDATED_TEXT}. Your loan agreement and the paper itself can set other dates, so have both read together.
        </p>
      </section>

      <section id="real-or-fake" className={cx.section}>
        <h2 className={cx.h2}>How Can You Check Whether a Notice or Summons Is Real or Fake?</h2>
        <p className={cx.para}>
          Check the contents with the body that is supposed to have issued it. How the paper looks proves little, because genuine notices are now sent as PDFs and fake ones copy court letterheads.
        </p>
        <ResponsiveTable
          caption="How to verify a court summons, arbitration notice, Lok Adalat notice or lawyer's notice in India"
          head={["Paper", "How to verify it", "Warning signs"]}
          rows={verify}
        />
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          If you cannot confirm it either way, treat it as real until it is checked. The time limits run whether or not you believed the paper. More on <In href="/bank-arbitration-notice-lawyer-india">arbitration notices from banks</In>.
        </p>
      </section>

      <section id="whatsapp" className={cx.section}>
        <h2 className={cx.h2}>Is a Notice or Summons Sent by WhatsApp or Email Valid?</h2>
        <p className={cx.answer}>
          It can be. Civil summons may be served by email under High Court rules, criminal summons may be served electronically, and an arbitration notice is treated as received when it is delivered to your address or sent by a method that records the attempt.
        </p>
        <ul className={cx.list}>
          <li><strong>Civil cases.</strong> Order V Rule 9 of the <CPC>Code of Civil Procedure</CPC> allows service by speed post with proof of delivery, approved courier, or fax or email under High Court rules.</li>
          <li><strong>Criminal cases.</strong> Under the <Src href={SRC.bnss}>BNSS</Src> a summons may be in electronic form with the court&apos;s seal or digital signature, and electronic service under State rules counts as service (Sections 63, 64 and 70).</li>
          <li><strong>Cheque bounce cases.</strong> In September 2025 the Supreme Court directed service by electronic means as well, using the email, mobile and WhatsApp details the complainant gives on affidavit (<Src href={SRC.sanjabij}>Sanjabij Tari, paragraph 36</Src>).</li>
          <li><strong>Arbitration.</strong> A communication is treated as received if it is delivered to you personally, or at your place of business, home or mailing address (<ARB>Section 3</ARB>).</li>
        </ul>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          Related: <In href="/is-an-email-or-whatsApp-message-considered-a-valid-legal-notice-in-indian-courts">is an email or WhatsApp message a valid legal notice</In>.
        </p>
      </section>

      <section id="arbitrator" className={cx.section}>
        <h2 className={cx.h2}>Is an Arbitration Notice Valid if the Bank Chose the Arbitrator Alone?</h2>
        <p className={cx.answer}>
          The notice still starts the time limits, but an arbitrator chosen by the lender alone can be challenged. The Supreme Court held on 5 January 2026 that such an appointment is invalid from the start unless you agree to it in writing after the dispute has begun.
        </p>
        <ul className={cx.list}>
          <li><strong>Taking part is not consent.</strong> In <Src href={SRC.bhadra}>Bhadra International v Airports Authority of India</Src> the court held that only an express written agreement counts, and that the objection can be raised at any stage.</li>
          <li><strong>Mass appointments have been struck down.</strong> In <Src href={SRC.ghosh}>Shikha Ghosh v Axis Bank</Src> (30 September 2026) the Delhi High Court found that one arbitrator had handled 4,155 of the bank&apos;s cases and held the award unenforceable.</li>
          <li><strong>The challenge has its own time limit.</strong> A written challenge goes to the arbitrator within 15 days of learning of the appointment (<ARB>Section 13</ARB>).</li>
        </ul>
      </section>

      <section id="first-steps" className={cx.section}>
        <h2 className={cx.h2}>What Should You Do in the First 48 Hours?</h2>
        <ol className={cx.olist}>
          <li><strong>Keep the envelope, email or message.</strong> It proves the date you received the paper.</li>
          <li><strong>Identify the paper</strong> using the table above, and note its time limit.</li>
          <li><strong>Verify it</strong> with the court, arbitrator, Legal Services Authority or lender.</li>
          <li><strong>Do not sign or reply &quot;accepted&quot;</strong> to any message about an arbitrator before taking advice.</li>
          <li><strong>Have the paper and your loan agreement read together</strong>, and reply in writing before the limit.</li>
        </ol>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          Where the case can go next is explained in <In href="/arbitration-vs-lok-adalat-vs-drt-vs-civil-court">arbitration vs Lok Adalat vs DRT vs civil court</In>.
        </p>
      </section>
    </ComparisonPage>
  );
}
