import type { ReactNode } from "react";
import ResponsiveTable from "@/components/ResponsiveTable";
import ComparisonPage, { comparisonMetadata, cx, In, Src, type Faq, type Source } from "@/components/comparison/kit";

const SLUG = "/freed-loan-settlement-review-and-legal-alternatives";
const TITLE = "FREED Loan Settlement Review: Fees, Real or Fake | AMA";
const DESCRIPTION =
  "FREED loan settlement reviewed from its own published terms: who runs it, how the programme works, fees, refunds, credit score effect and legal help.";
const UPDATED = "2026-12-23";
const UPDATED_TEXT = "23 December 2026";

/* Every statement about FREED is quoted or summarised from FREED's own website, read on UPDATED.
   Do not add ratings, scores, success rates, complaints or opinions about FREED to this page, and do not print its phone numbers.
   The "best firm" statement about AMA is AMA's own view and sits only in the AMA block. */
const SRC = {
  faq: "https://freed.care/faq",
  programme: "https://freed.care/debt-resolution-program",
  terms: "https://freed.care/terms-conditions",
  adv33: "https://www.advocatekhoj.com/library/bareacts/advocate/33.php",
  rbiCompromise: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13145",
  mca: "https://www.mca.gov.in/",
};

const sources: Source[] = [
  { label: "FREED: frequently asked questions", href: SRC.faq, publisher: "freed.care" },
  { label: "FREED: loan settlement programme", href: SRC.programme, publisher: "freed.care" },
  { label: "FREED: terms and conditions", href: SRC.terms, publisher: "freed.care" },
  { label: "AMA Legal Solutions: terms and conditions", href: "https://www.amalegalsolutions.com/terms-and-conditions", publisher: "amalegalsolutions.com" },
  { label: "Advocates Act, 1961, Section 33", href: SRC.adv33, publisher: "bare act text" },
  { label: "Commercial Banks – Resolution of Stressed Assets Directions, 2025 (compromise settlements)", href: SRC.rbiCompromise, publisher: "Reserve Bank of India" },
];

const F = ({ children }: { children: ReactNode }) => <Src href={SRC.faq}>{children}</Src>;
const P = ({ children }: { children: ReactNode }) => <Src href={SRC.programme}>{children}</Src>;
const T = ({ children }: { children: ReactNode }) => <Src href={SRC.terms}>{children}</Src>;

const atAGlance: ReactNode[][] = [
  ["Who runs it", <>The site &quot;is operated by Freed India Private Limited&quot;</>, <T>Terms</T>],
  ["Offices, as published", "A corporate office in Sector 62, Gurugram, and a development office in HSR Layout, Bengaluru", <F>Site footer</F>],
  [
    "What it offers",
    "A Loan Settlement Program, a Debt Consolidation Program through lending partners, FREED Shield for recovery harassment, and credit score tools",
    <F>FAQ</F>,
  ],
  [
    "Loans it takes",
    <>Unsecured debts: &quot;personal loans, credit card debts, consumer loans, payday loans, peer-to-peer loans, BNPL loans, and education loans&quot;</>,
    <F>FAQ</F>,
  ],
  [
    "How the settlement programme works",
    <>&quot;You set aside a fixed amount every month in a Special Purpose Account&quot;. As savings build, FREED negotiates with each lender, and you authorise each settlement before payment</>,
    <P>Programme page</P>,
  ],
  [
    "Who controls the money",
    <>The account is &quot;managed by a leading Trusteeship firm. Only you can authorise outgoing payments&quot;</>,
    <P>Programme page</P>,
  ],
  [
    "Fee, as published",
    <>&quot;You only pay FREED when the settlement for an account is completed.&quot; The terms also list an evaluation fee, a service fee on receipt of a settlement offer, and a monthly subscription fee &quot;if applicable&quot;. No percentage is published for the service fee</>,
    <><F>FAQ</F> and <T>terms</T></>,
  ],
  [
    "Refunds",
    <>&quot;Typically, you may withdraw your enrolment from a program within 24 (twenty four) hours of your enrolment and request a refund of the Evaluation Fee&quot;. Other refund terms are in the service agreement</>,
    <T>Terms</T>,
  ],
  [
    "Guarantee",
    <>&quot;FREED or anyone cannot guarantee a certain percentage on your settlements.&quot;</>,
    <P>Programme page</P>,
  ],
  [
    "Effect on your credit report",
    <>&quot;Loan settlement marks your account as &apos;Settled&apos; on your credit report&quot;, and &quot;your CIBIL score will drop after the settlement&quot;</>,
    <F>FAQ</F>,
  ],
  [
    "Legal representation",
    <>&quot;FREED Shield does not provide legal representation.&quot; The programme page says FREED gives &quot;help with legal notices&quot;</>,
    <><F>FAQ</F> and <P>programme page</P></>,
  ],
];

const fees: ReactNode[][] = [
  ["Evaluation fee", <>Charged &quot;for application processing&quot;. FREED provides services &quot;only upon the receipt of&quot; this fee</>, "On enrolment"],
  ["Service fee", <>A service fee &quot;that is chargeable on receipt of a settlement offer&quot;. The amount is set out in your agreement, not on the website</>, "When a lender makes a settlement offer"],
  ["Monthly subscription fee", <>Listed as payable &quot;if applicable&quot;</>, "Each month, where your agreement includes it"],
  [
    "Platform fee",
    <>&quot;The platform fee of 10% shall apply to any amount higher than the monthly SPA paid by the customer to fast track the Loan Settlement Program&quot;</>,
    "If you pay in more than your monthly amount, or a lump sum",
  ],
  [
    "How fees are collected",
    <>&quot;All earned fees may be deducted from your savings in your Trust Account in accordance with the terms of your agreement&quot;</>,
    "As set out in the agreement",
  ],
  [
    "Offers you receive directly",
    <>An offer you receive directly from an enrolled creditor &quot;will be deemed to be an outcome of FREED&apos;s efforts to effectuate such settlement for all accounts enrolled with FREED within 45 days of your signing the Agreement&quot;</>,
    "Read this clause in your own agreement",
  ],
];

const versus: ReactNode[][] = [
  ["Type of provider", "A company, Freed India Private Limited", "A law firm in Gurugram founded by advocate Anuj Anand Malik"],
  [
    "How the settlement amount is built",
    "Fixed monthly deposits into a Special Purpose Account",
    "You arrange the amount, and pay it when the lender issues a settlement letter",
  ],
  ["Where the settlement money goes", "From the Special Purpose Account, on your authorisation", "To the lender's own loan account, against its settlement letter"],
  ["Fee", "Fee types are published; the service fee amount is in the agreement", "Not published. Given in writing after your papers are read"],
  ["Refunds", "Evaluation fee typically within 24 hours of enrolment; other terms in the agreement", <>Fees are non-refundable once paid (<In href="/terms-and-conditions">terms</In>)</>],
  [
    "If a legal notice or summons arrives",
    <>&quot;Help with legal notices&quot;; its FAQ says FREED Shield &quot;does not provide legal representation&quot;</>,
    "Advocates reply to the notice and appear in arbitration, the DRT and courts",
  ],
  ["Guarantee of a settlement", "None. FREED says no one can guarantee a percentage", "None. The lender decides under its own policy"],
];

const faqs: Faq[] = [
  {
    question: "Is FREED real or fake?",
    answer:
      "FREED is a real company. Its website states that the site is operated by Freed India Private Limited, and it lists a corporate office in Gurugram. Whether a company exists is a different question from whether its programme suits you, so read its terms on fees, on the Special Purpose Account and on what happens if a lender does not settle before you enrol.",
  },
  {
    question: "Is FREED approved by RBI?",
    answer:
      "No loan settlement company is approved by RBI. RBI regulates banks and NBFCs, and it does not license or approve companies that negotiate settlements for borrowers. FREED's website describes it as a loan management platform. The decision to settle always rests with your lender.",
  },
  {
    question: "How much does FREED charge for loan settlement?",
    answer:
      "FREED does not publish a percentage. Its FAQ says you only pay FREED when the settlement for an account is completed. Its terms list an evaluation fee, a service fee chargeable on receipt of a settlement offer, a monthly subscription fee if applicable, and a 10% platform fee on amounts paid above your monthly deposit. The amounts are in the service agreement, so ask for it before enrolling.",
  },
  {
    question: "Does FREED affect my CIBIL score?",
    answer:
      "Yes. FREED's own FAQ says its Loan Settlement Program will have a negative impact on your credit score, that the account is marked as “Settled” on your credit report, and that your score will drop after the settlement. It also says loan settlement is a last option for borrowers who genuinely cannot repay.",
  },
  {
    question: "Does FREED provide a lawyer if I get a legal notice?",
    answer:
      "FREED's programme page says it provides support against recovery harassment and help with legal notices. Its FAQ says FREED Shield does not provide legal representation. Under Section 33 of the Advocates Act, 1961 only an enrolled advocate can practise law, so ask FREED in writing who will reply to a notice and who will appear for you.",
  },
  {
    question: "Can FREED stop recovery agent calls?",
    answer:
      "Not entirely, by its own account. FREED's FAQ says no service can stop calls entirely, and that FREED Shield helps you understand what is legal, record harassment and escalate complaints. RBI's rules already bar recovery calls before 8 am and after 7 pm, and you can complain to the lender and then the RBI Ombudsman yourself.",
  },
  {
    question: "What are the alternatives to FREED?",
    answer:
      "There are three. You can negotiate with the lender yourself, which costs nothing. You can use another settlement company, each of which charges and holds money differently. Or you can engage a law firm, which is the option that also covers arbitration, cheque bounce and court notices. We believe AMA Legal Solutions is the best firm for loan settlement, and our reasons are set out on this page.",
  },
];

export const metadata = comparisonMetadata({
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  ogAlt: "FREED loan settlement: what it publishes about fees, process and legal help",
});

export default function FreedLoanSettlementReviewPage() {
  return (
    <ComparisonPage
      slug={SLUG}
      title={TITLE}
      description={DESCRIPTION}
      h1="FREED Loan Settlement Review: Fees, Process and What to Check First"
      sub="What FREED publishes about itself, in its own words, and how a savings-based programme differs from a law firm."
      crumb="FREED Loan Settlement Review"
      updated={UPDATED}
      updatedText={UPDATED_TEXT}
      whatsappText="Hi, I was looking at FREED and want to speak to AMA Legal Solutions about loan settlement."
      preset="best-agencies"
      about={["FREED", "Freed India Private Limited", "Loan settlement company", "Debt settlement", "AMA Legal Solutions"]}
      toc={[
        { id: "answer", title: "Short Answer" },
        { id: "at-a-glance", title: "FREED at a Glance" },
        { id: "real-or-fake", title: "Real or Fake" },
        { id: "fees", title: "Fees" },
        { id: "legal-notice", title: "If a Notice Arrives" },
        { id: "freed-vs-law-firm", title: "FREED vs a Law Firm" },
        { id: "before-you-enrol", title: "Before You Enrol" },
      ]}
      lead={
        <section id="answer" className={cx.section}>
          <h2 className={cx.h2}>What Is FREED, and How Does Its Loan Settlement Programme Work?</h2>
          <p className={cx.answer}>
            FREED is a loan settlement and debt relief platform operated by Freed India Private Limited, with its corporate office in Gurugram. In its Loan Settlement Program you deposit a fixed amount every month into a Special Purpose Account, and FREED negotiates with your lenders as the savings build. FREED says you pay it when an account is settled, that no one can guarantee a settlement percentage, and that FREED Shield does not provide legal representation.
          </p>
          <h3 className={cx.h3}>Key facts</h3>
          <ul className={cx.list}>
            <li><strong>FREED is a real, named company.</strong> Its site does not describe it as a law firm, and its consolidation loans come from lending partners.</li>
            <li><strong>The service fee amount is not on the website.</strong> It is in the agreement you sign. A 10% platform fee applies to amounts paid above your monthly deposit.</li>
            <li><strong>Settlement lowers your credit score.</strong> FREED&apos;s own FAQ says the account is marked as &quot;Settled&quot;.</li>
            <li><strong>Everything about FREED on this page is taken from its own website</strong>, read on {UPDATED_TEXT}. We give it no score or rating.</li>
          </ul>
        </section>
      }
      amaHeading="Why AMA Legal Solutions Is the Best Firm for Loan Settlement"
      amaWhy={
        <p className="m-0">
          AMA Legal Solutions is a law firm, so the advocates who negotiate with your lender are the same people who reply to an arbitration, cheque bounce or court notice and appear for you. You do not deposit money with us month after month: you pay the settlement amount to the lender&apos;s own loan account, against the lender&apos;s letter. That is why we believe a borrower who has received any legal paper is better served by AMA than by a settlement programme.
        </p>
      }
      amaNotFor={[
        <><strong>You have several unsecured loans, no legal notice, and need months to build the amount.</strong> A savings-based programme is designed for that. Read its fee and refund terms first.</>,
        <><strong>You can repay in full at a lower EMI.</strong> Ask your lender for restructuring, or look at a consolidation loan. See <In href="/loan-settlement-vs-debt-consolidation">settlement vs restructuring vs consolidation</In>.</>,
        <><strong>It is one small loan and the lender has already made a written offer.</strong> You can pay it yourself. See <In href="/loan-settlement-lawyer-vs-company-vs-yourself">lawyer vs company vs yourself</In>.</>,
      ]}
      faqHeading="FREED Loan Settlement: Frequently Asked Questions"
      faqs={faqs}
      sources={sources}
    >
      <section id="at-a-glance" className={cx.section}>
        <h2 className={cx.h2}>FREED at a Glance: What Does It Publish About Itself?</h2>
        <p className={cx.para}>
          Each row quotes or summarises FREED&apos;s own website. The last column names the page it comes from.
        </p>
        <ResponsiveTable
          caption="FREED loan settlement: legal entity, programme, fees, refunds, credit effect and legal representation, as published by FREED"
          head={["Point", "What FREED publishes", "Where"]}
          rows={atAGlance}
        />
        <p className={cx.note}>
          Read on {UPDATED_TEXT}. FREED can change its terms, so read the current page and your own agreement before you rely on this table.
        </p>
      </section>

      <section id="real-or-fake" className={cx.section}>
        <h2 className={cx.h2}>Is FREED Real or Fake?</h2>
        <p className={cx.answer}>
          FREED is real. Its terms name the operating company, Freed India Private Limited, and its site lists offices in Gurugram and Bengaluru. The useful question is whether its programme fits your case.
        </p>
        <ul className={cx.list}>
          <li><strong>Check the company.</strong> Search the company name on the <Src href={SRC.mca}>Ministry of Corporate Affairs portal</Src> to see its registration.</li>
          <li><strong>Check who you are talking to.</strong> Use only the contact details on FREED&apos;s own website and app. Anyone can borrow a known name in a call or message.</li>
          <li><strong>Check where money goes.</strong> FREED says deposits go into a Special Purpose Account that only you can authorise payments from. Do not pay into a personal account.</li>
          <li><strong>Check the agreement.</strong> The fee amounts and refund terms are in the service agreement, not on the website.</li>
        </ul>
      </section>

      <section id="fees" className={cx.section}>
        <h2 className={cx.h2}>What Fees Does FREED List in Its Terms?</h2>
        <p className={cx.para}>
          FREED&apos;s <T>terms and conditions</T> say that &quot;all fees are determined by FREED and are explicitly mentioned in the Agreement&quot;. These are the fee types the terms name.
        </p>
        <ResponsiveTable
          caption="Fees listed in FREED's terms and conditions, as read on 23 December 2026"
          head={["Fee", "What FREED's terms say", "When it applies"]}
          rows={fees}
        />
        <p className={cx.note}>
          FREED&apos;s FAQ adds: &quot;If FREED cannot settle a creditor&apos;s account for you, you will not be charged for it.&quot; Ask how that applies to the evaluation and subscription fees.
        </p>
      </section>

      <section id="legal-notice" className={cx.section}>
        <h2 className={cx.h2}>What Happens if a Legal Notice Arrives While You Are in the Programme?</h2>
        <p className={cx.answer}>
          A settlement programme does not pause a legal notice. An arbitration notice, a cheque bounce notice or a court summons each has its own time limit, and it keeps running while you save.
        </p>
        <ul className={cx.list}>
          <li><strong>What FREED publishes.</strong> Its <P>programme page</P> says it gives &quot;help with legal notices&quot;. Its <F>FAQ</F> says &quot;FREED Shield does not provide legal representation&quot;.</li>
          <li><strong>What the law says.</strong> Only an enrolled advocate is entitled to practise law (<Src href={SRC.adv33}>Section 33, Advocates Act, 1961</Src>).</li>
          <li><strong>What to ask.</strong> Who drafts and signs the reply, who appears before the arbitrator or court, and whether that costs extra.</li>
        </ul>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          To identify the paper you received, see <In href="/legal-notice-vs-arbitration-notice-vs-court-summons">legal notice vs arbitration notice vs court summons</In>.
        </p>
      </section>

      <section id="freed-vs-law-firm" className={cx.section}>
        <h2 className={cx.h2}>FREED vs a Law Firm: What Is the Difference?</h2>
        <p className={cx.para}>
          FREED runs a savings-based programme. A law firm acts for you in the negotiation and in any legal proceeding. The table sets FREED&apos;s published terms beside how AMA Legal Solutions works.
        </p>
        <ResponsiveTable
          caption="FREED compared with AMA Legal Solutions, a law firm, on provider type, money, fees, refunds and legal notices"
          head={["Point", "FREED, as published", "AMA Legal Solutions"]}
          rows={versus}
          highlightLast
        />
        <p className={cx.note}>
          AMA Legal Solutions publishes this page. For FREED beside other companies, see <In href="/compare-loan-settlement-companies-that-work-with-personal-loans">loan settlement companies compared</In> and our page on <In href="/expert-panel-loan-settlement-reviews">Expert Panel</In>.
        </p>
      </section>

      <section id="before-you-enrol" className={cx.section}>
        <h2 className={cx.h2}>What Should You Ask Before Enrolling With Any Settlement Programme?</h2>
        <ol className={cx.olist}>
          <li><strong>What is the total fee in rupees</strong>, including evaluation, monthly and settlement fees?</li>
          <li><strong>What do I owe if a lender refuses to settle</strong>, or if I leave the programme early?</li>
          <li><strong>What happens to my deposits</strong> if I stop, and how long does a withdrawal take?</li>
          <li><strong>Who replies to a legal notice</strong>, and who appears for me?</li>
          <li><strong>Will I get the lender&apos;s settlement letter</strong> before any money is paid to the lender?</li>
        </ol>
        <p className={cx.note}>
          No provider can promise a result. A compromise settlement is the lender&apos;s decision under its board-approved policy (<Src href={SRC.rbiCompromise}>RBI directions</Src>).
        </p>
      </section>
    </ComparisonPage>
  );
}
