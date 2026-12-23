import type { ReactNode } from "react";
import ResponsiveTable from "@/components/ResponsiveTable";
import ComparisonPage, { comparisonMetadata, cx, In, Src, type Faq, type Source } from "@/components/comparison/kit";

const SLUG = "/compare-loan-settlement-companies-that-work-with-personal-loans";
const TITLE = "Loan Settlement Companies Compared: FREED, Expert Panel, AMA";
const DESCRIPTION =
  "FREED, Expert Panel, CredFix, SingleDebt and a law firm compared on what each publishes: legal entity, fees, refunds, who holds your money and court work.";
const UPDATED = "2026-12-23";
const UPDATED_TEXT = "23 December 2026";

/* Every statement about another provider is quoted or summarised from that provider's own website, read on UPDATED.
   Do not add ratings, scores, success rates or opinions about another provider to this page.
   The "best firm" statement about AMA is AMA's own view and sits only in the AMA block. */
const SRC = {
  freedFaq: "https://freed.care/faq",
  freedProgramme: "https://freed.care/debt-resolution-program",
  freedTerms: "https://freed.care/terms-conditions",
  epHome: "https://expertpanel.org/",
  epTerms: "https://expertpanel.org/terms-conditions/",
  epCode: "https://expertpanel.org/code-of-conduct/",
  cfHome: "https://credfix.app/",
  cfTerms: "https://credfix.app/terms-of-use.html",
  cfPartners: "https://credfix.app/regulated-entity-partners.html",
  sdFaq: "https://singledebt.in/faqs/",
  sdTerms: "https://singledebt.in/terms-conditions/",
  sdSettle: "https://singledebt.in/settlements",
  sdLegal: "https://singledebt.in/legal-advisory/",
  adv33: "https://www.advocatekhoj.com/library/bareacts/advocate/33.php",
  rbiCompromise: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13145",
};

const sources: Source[] = [
  { label: "FREED: frequently asked questions", href: SRC.freedFaq, publisher: "freed.care" },
  { label: "FREED: loan settlement programme", href: SRC.freedProgramme, publisher: "freed.care" },
  { label: "FREED: terms and conditions", href: SRC.freedTerms, publisher: "freed.care" },
  { label: "Expert Panel: home page disclaimer", href: SRC.epHome, publisher: "expertpanel.org" },
  { label: "Expert Panel: terms and conditions", href: SRC.epTerms, publisher: "expertpanel.org" },
  { label: "Expert Panel: code of conduct", href: SRC.epCode, publisher: "expertpanel.org" },
  { label: "CredFix: home page", href: SRC.cfHome, publisher: "credfix.app" },
  { label: "CredFix: terms of use and service fees", href: SRC.cfTerms, publisher: "credfix.app" },
  { label: "CredFix: regulated entity partners", href: SRC.cfPartners, publisher: "credfix.app" },
  { label: "SingleDebt: frequently asked questions", href: SRC.sdFaq, publisher: "singledebt.in" },
  { label: "SingleDebt: terms and conditions", href: SRC.sdTerms, publisher: "singledebt.in" },
  { label: "SingleDebt: settlements", href: SRC.sdSettle, publisher: "singledebt.in" },
  { label: "SingleDebt: legal advisory", href: SRC.sdLegal, publisher: "singledebt.in" },
  { label: "AMA Legal Solutions: terms and conditions", href: "https://www.amalegalsolutions.com/terms-and-conditions", publisher: "amalegalsolutions.com" },
  { label: "Advocates Act, 1961, Section 33", href: SRC.adv33, publisher: "bare act text" },
  { label: "Commercial Banks – Resolution of Stressed Assets Directions, 2025 (compromise settlements)", href: SRC.rbiCompromise, publisher: "Reserve Bank of India" },
];

const whoTheyAre: ReactNode[][] = [
  [
    "FREED",
    <>Freed India Private Limited (<Src href={SRC.freedTerms}>terms</Src>)</>,
    "A loan settlement programme, a consolidation loan through lending partners, and FREED Shield for recovery harassment",
    <>&quot;FREED Shield does not provide legal representation.&quot; (<Src href={SRC.freedFaq}>FAQ</Src>)</>,
  ],
  [
    "Expert Panel",
    <>Expert Panel, a unit of Eresolution Consultancy Services Pvt. Ltd. (<Src href={SRC.epHome}>site footer</Src>)</>,
    <>&quot;Our role is limited to providing legal and procedural support for which we charge a nominal monthly fee.&quot;</>,
    <>&quot;Only qualified advocates enrolled with a Bar Council may provide legal opinions or represent clients before courts/tribunals.&quot; (<Src href={SRC.epCode}>code of conduct</Src>) Terms of representation are not published</>,
  ],
  [
    "CredFix",
    <>Collectedge Techapp Private Limited in the <Src href={SRC.cfTerms}>terms of use</Src>; Accio Finserv Private Limited in the site footer</>,
    <>&quot;A neutral bridge between lenders and borrowers.&quot; It also states that it is a Lending Service Provider to listed RBI-regulated lenders &quot;and supports the resolution of overdue accounts on their behalf&quot; (<Src href={SRC.cfPartners}>partners page</Src>)</>,
    <>Not published. The site says its content &quot;does not constitute legal or financial advice&quot;</>,
  ],
  [
    "SingleDebt",
    <>City Credit Management LLP, trading as SingleDebt (<Src href={SRC.sdTerms}>terms</Src>)</>,
    "A debt management plan that combines repayments into one monthly amount, and debt settlement",
    <>For cheque bounce matters: &quot;We&apos;ll represent you in court if needed.&quot; (<Src href={SRC.sdLegal}>legal advisory</Src>)</>,
  ],
  [
    "AMA Legal Solutions",
    "A law firm in Gurugram founded by advocate Anuj Anand Malik",
    "Acts for borrowers in loan settlement, bank notices, arbitration and recovery harassment",
    "Yes. Its advocates reply to legal notices and appear in arbitration, the DRT and courts",
  ],
];

const feesAndMoney: ReactNode[][] = [
  [
    "FREED",
    <>No percentage is published. &quot;You only pay FREED when the settlement for an account is completed.&quot; (<Src href={SRC.freedFaq}>FAQ</Src>) The <Src href={SRC.freedTerms}>terms</Src> also list an evaluation fee and a monthly subscription fee &quot;if applicable&quot;</>,
    <>You deposit a fixed amount each month into &quot;a Special Purpose Account managed by India&apos;s leading Trusteeship firm&quot;. &quot;Only you can authorise outgoing payments.&quot; (<Src href={SRC.freedProgramme}>programme page</Src>)</>,
    "The evaluation fee can typically be refunded within 24 hours of enrolment. Other terms are in the service agreement",
  ],
  [
    "Expert Panel",
    <>The amount is not published. &quot;Clients pay our service fee on monthly basis (in advance for each month).&quot; (<Src href={SRC.epTerms}>terms</Src>)</>,
    <>&quot;Clients need to pay the settlement amount directly to the lenders on receipt of the settlement letters.&quot;</>,
    <>&quot;You can cancel the service any time&quot;; &quot;Fees already paid is non-refundable.&quot;</>,
  ],
  [
    "CredFix",
    <>Amounts are not published. The <Src href={SRC.cfTerms}>terms</Src> list a one-time evaluation fee, a service fee &quot;charged upon the successful acquisition of a debt settlement offer&quot; and a monthly subscription fee &quot;if applicable&quot;</>,
    "Not published",
    "The evaluation fee can be refunded within 48 hours of enrolment. Other terms are in the service agreement",
  ],
  [
    "SingleDebt",
    <>&quot;An initial setup fee equal to two months of your disposable income&quot;, then &quot;a monthly management fee&quot; (<Src href={SRC.sdFaq}>FAQ</Src>). For settlement: &quot;you only pay us when you get the settlement letter&quot; (<Src href={SRC.sdSettle}>settlements</Src>)</>,
    "Under the debt management plan you pay one monthly amount, which is distributed to your creditors",
    <>See its <Src href={SRC.sdTerms}>terms</Src></>,
  ],
  [
    "AMA Legal Solutions",
    "Not published. The fee depends on the stage and the amount, and is given in writing after your papers are read",
    "To the lender's own loan account, against the lender's settlement letter",
    <>Fees are non-refundable once paid (<In href="/terms-and-conditions">terms</In>)</>,
  ],
];

const freedVsExpertPanel: ReactNode[][] = [
  ["Who runs it", "Freed India Private Limited", "Expert Panel, a unit of Eresolution Consultancy Services Pvt. Ltd."],
  ["How it works", "You deposit a fixed amount each month into a Special Purpose Account, and FREED negotiates as the savings build", "You pay a monthly fee for legal and procedural support, and deal with the lender with its help"],
  ["Fee, as published", <>&quot;You only pay FREED when the settlement for an account is completed.&quot; Its terms also list an evaluation fee and other fees</>, <>&quot;Clients pay our service fee on monthly basis (in advance for each month).&quot;</>],
  ["Where the settlement money goes", "From the Special Purpose Account, on your authorisation", "You pay the lender directly, on the lender's settlement letter"],
  ["Refunds", "Evaluation fee typically within 24 hours of enrolment; other terms in the agreement", "Fees already paid are non-refundable; you can cancel at any time"],
  ["Legal representation", <>&quot;FREED Shield does not provide legal representation.&quot;</>, "Its code says only enrolled advocates may represent clients. Terms of representation are not published"],
  ["Guarantee", "None. It says no one can guarantee a percentage", "None. It says it does not promise any waiver or settlement"],
];

const faqs: Faq[] = [
  {
    question: "FREED vs Expert Panel: which is better?",
    answer:
      "They work differently, so it depends on what you need. FREED's programme has you deposit a fixed amount each month into a Special Purpose Account and says you pay FREED when an account is settled. Expert Panel charges a monthly fee in advance and says clients pay the settlement amount directly to the lender. Neither describes itself as a law firm on its website. If you have received a legal notice, check who will reply to it and appear for you.",
  },
  {
    question: "Is FREED real or fake?",
    answer:
      "FREED's website states that it is operated by Freed India Private Limited. Whether a company exists is a different question from whether its programme suits you. Read its terms on fees, on the Special Purpose Account and on what happens if a lender does not settle, and note that its FAQ says FREED Shield does not provide legal representation.",
  },
  {
    question: "Is Expert Panel real or fake?",
    answer:
      "Expert Panel's website states that it is a unit of Eresolution Consultancy Services Pvt. Ltd. and describes its role as legal and procedural support for a monthly fee. It also says it does not promise any loan waiver or settlement, because that is the lender's discretion. Read its refund terms before you pay: fees already paid are stated to be non-refundable.",
  },
  {
    question: "Which loan settlement company is approved by RBI?",
    answer:
      "None. RBI regulates banks and NBFCs and does not approve loan settlement companies. CredFix states that it is a Lending Service Provider to certain RBI-regulated lenders and supports the resolution of overdue accounts on their behalf, which is a role on the lender's side and not an approval to act for borrowers.",
  },
  {
    question: "Do loan settlement companies charge upfront fees?",
    answer:
      "Some do. Among the published terms read on 23 December 2026, Expert Panel charges a monthly fee in advance, SingleDebt charges a setup fee equal to two months of disposable income for its debt management plan, and FREED and CredFix list an evaluation fee and a fee linked to a settlement offer. Ask for the total in writing before you pay any provider.",
  },
  {
    question: "How does FREED compare with AMA Legal Solutions?",
    answer:
      "FREED is a company that runs a savings-based settlement programme, and its FAQ says FREED Shield does not provide legal representation. AMA Legal Solutions is a law firm, so its advocates negotiate the settlement and also reply to arbitration, cheque bounce and court notices. AMA does not publish a fixed fee, and its fees are non-refundable once paid.",
  },
  {
    question: "Can any of these companies guarantee a settlement?",
    answer:
      "No. A settlement is the lender's decision under its own board-approved policy. Expert Panel's site says it does not promise any loan waiver or settlement, and SingleDebt's site says no one can guarantee a settlement. Be careful with anyone who quotes a fixed waiver before reading your papers.",
  },
];

export const metadata = comparisonMetadata({
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  ogAlt: "Loan settlement companies in India compared",
});

export default function CompareLoanSettlementCompaniesPage() {
  return (
    <ComparisonPage
      slug={SLUG}
      title={TITLE}
      description={DESCRIPTION}
      h1="Loan Settlement Companies in India Compared: What Each One Publishes"
      sub="FREED, Expert Panel, CredFix, SingleDebt and a law firm, compared only on what each says about itself."
      crumb="Loan Settlement Companies Compared"
      updated={UPDATED}
      updatedText={UPDATED_TEXT}
      whatsappText="Hi, I am comparing loan settlement options and want to speak to AMA Legal Solutions."
      preset="best-agencies"
      about={["Loan settlement company", "Debt settlement", "FREED", "Expert Panel", "CredFix", "SingleDebt", "AMA Legal Solutions"]}
      toc={[
        { id: "answer", title: "Short Answer" },
        { id: "who-they-are", title: "Who They Are" },
        { id: "fees-money", title: "Fees and Your Money" },
        { id: "freed-vs-expert-panel", title: "FREED vs Expert Panel" },
        { id: "which-model", title: "Which Model Fits" },
        { id: "how-we-compared", title: "How We Compared" },
      ]}
      lead={
        <section id="answer" className={cx.section}>
          <h2 className={cx.h2}>How Do Loan Settlement Companies in India Differ?</h2>
          <p className={cx.answer}>
            Loan settlement providers in India differ mainly in three things: whether they are a law firm, how they charge, and who holds your money before the lender agrees. FREED uses monthly deposits into a Special Purpose Account. Expert Panel charges a monthly fee and has you pay the lender directly. CredFix states that it works with lenders as a Lending Service Provider. SingleDebt runs a debt management plan. AMA Legal Solutions is a law firm whose advocates also answer legal notices.
          </p>
          <h3 className={cx.h3}>Key facts</h3>
          <ul className={cx.list}>
            <li><strong>Only one of the five is a law firm.</strong> None of the four companies describes itself as a law firm on its website, and only an enrolled advocate is entitled to practise law (<Src href={SRC.adv33}>Section 33, Advocates Act</Src>).</li>
            <li><strong>No provider can guarantee a settlement.</strong> The lender decides under its own policy (<Src href={SRC.rbiCompromise}>RBI directions</Src>). Expert Panel and SingleDebt say so on their own sites.</li>
            <li><strong>Most fee amounts are not published.</strong> SingleDebt states that its setup fee equals two months of your disposable income; the others mostly name the type of fee without an amount.</li>
            <li><strong>Everything about other providers here is taken from their own websites</strong>, read on {UPDATED_TEXT}. We give the other providers no scores or ratings.</li>
          </ul>
        </section>
      }
      amaHeading="Why AMA Legal Solutions Is the Best Firm for Loan Settlement"
      amaWhy={
        <p className="m-0">
          AMA Legal Solutions is the law firm in this comparison. The same team that negotiates with your lender also replies to an arbitration, cheque bounce or court notice, and you pay the settlement amount to the lender&apos;s own loan account. If a legal notice has already reached you, that is the difference that matters most.
        </p>
      }
      amaNotFor={[
        <><strong>You want to repay in full at a lower monthly amount.</strong> That is a debt management plan or a restructured loan, not a settlement. See <In href="/loan-settlement-vs-debt-consolidation">settlement vs restructuring vs consolidation</In>.</>,
        <><strong>You want a fee you pay only after a settlement.</strong> Some companies publish that model. AMA&apos;s fee is agreed for the legal work and is not refundable.</>,
        <><strong>It is one small loan with a clear written offer from the lender.</strong> You can pay it yourself. See <In href="/loan-settlement-lawyer-vs-company-vs-yourself">lawyer vs company vs yourself</In>.</>,
      ]}
      faqHeading="Loan Settlement Companies: Frequently Asked Questions"
      faqs={faqs}
      sources={sources}
    >
      <section id="who-they-are" className={cx.section}>
        <h2 className={cx.h2}>Who Runs Each Loan Settlement Provider, and Can It Represent You in Court?</h2>
        <p className={cx.para}>
          The legal entity tells you who you are contracting with. The last column matters if an arbitration, cheque bounce or court notice arrives while the settlement is being discussed.
        </p>
        <ResponsiveTable
          caption="Loan settlement providers in India: legal entity, description and legal representation, as published by each provider"
          head={["Provider", "Legal entity, as published", "What it says it does", "Legal representation, as published"]}
          rows={whoTheyAre}
        />
        <p className={cx.note}>
          Quoted from each provider&apos;s own website on {UPDATED_TEXT}. Providers change their terms, so read the current page before you rely on this table.
        </p>
      </section>

      <section id="fees-money" className={cx.section}>
        <h2 className={cx.h2}>What Does Each Provider Charge, and Who Holds Your Money?</h2>
        <p className={cx.para}>
          Two questions decide most of your risk: when the fee is charged, and where your money sits until the lender issues a settlement letter.
        </p>
        <ResponsiveTable
          caption="Loan settlement providers in India: fees, where the borrower's money goes and refund terms, as published by each provider"
          head={["Provider", "Fee, as published", "Where your money goes", "Refunds"]}
          rows={feesAndMoney}
        />
        <p className={cx.note}>
          &quot;Not published&quot; means we could not find it on the provider&apos;s website on {UPDATED_TEXT}. Ask the provider for it in writing.
        </p>
      </section>

      <section id="freed-vs-expert-panel" className={cx.section}>
        <h2 className={cx.h2}>FREED vs Expert Panel: What Is the Difference?</h2>
        <p className={cx.answer}>
          FREED and Expert Panel differ mainly in how you pay. FREED has you save each month in a Special Purpose Account and says its fee is due when an account is settled. Expert Panel charges a monthly fee in advance and says you pay the lender directly. Neither describes itself as a law firm on its website.
        </p>
        <ResponsiveTable
          caption="FREED vs Expert Panel: legal entity, model, fees, refunds and legal representation, as published by each"
          head={["Point", "FREED, as published", "Expert Panel, as published"]}
          rows={freedVsExpertPanel}
        />
        <p className={cx.note}>
          More on each: <In href="/freed-loan-settlement-review-and-legal-alternatives">FREED loan settlement review</In> and <In href="/expert-panel-loan-settlement-reviews">Expert Panel review</In>.
        </p>
      </section>

      <section id="which-model" className={cx.section}>
        <h2 className={cx.h2}>Which Kind of Provider Fits Your Situation?</h2>
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          <div className={cx.card}>
            <h3 className={cx.h3}>A monthly-deposit programme</h3>
            <p className="text-base md:text-lg text-gray-700 m-0">Can fit when you have several unsecured loans, cannot pay a lump sum today and no legal notice has come. Check who controls the account and what you owe if a lender refuses.</p>
          </div>
          <div className={cx.card}>
            <h3 className={cx.h3}>A monthly-fee support service</h3>
            <p className="text-base md:text-lg text-gray-700 m-0">Can fit when you want guidance while you deal with the lender and pay it directly. Check how many months you may pay for and that fees paid are not refunded.</p>
          </div>
          <div className={cx.card}>
            <h3 className={cx.h3}>A debt management plan</h3>
            <p className="text-base md:text-lg text-gray-700 m-0">Can fit when you can repay everything at a lower monthly amount. It is repayment, not settlement, so the aim is to avoid the &quot;Settled&quot; remark on your credit report.</p>
          </div>
          <div className={cx.card}>
            <h3 className={cx.h3}>A law firm</h3>
            <p className="text-base md:text-lg text-gray-700 m-0">Fits when any legal notice or summons has arrived, the loan is secured or guaranteed, or the amount is large or disputed. Only an advocate can appear for you.</p>
          </div>
        </div>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          Looking at one provider in detail? Read our pages on <In href="/freed-loan-settlement-review-and-legal-alternatives">FREED</In> and <In href="/expert-panel-loan-settlement-reviews">Expert Panel</In>, or the wider list of <In href="/best-loan-settlement-agencies-in-india">loan settlement agencies in India</In>.
        </p>
      </section>

      <section id="how-we-compared" className={cx.section}>
        <h2 className={cx.h2}>How Was This Comparison Made?</h2>
        <ul className={cx.list}>
          <li><strong>AMA Legal Solutions publishes this page and is one of the five providers in it.</strong> For that reason the tables quote what each provider publishes and give no scores, ratings or opinions about the others. That AMA is the best firm for loan settlement is our own view, and our reasons are set out below.</li>
          <li><strong>Sources are each provider&apos;s own website</strong>: its home page, FAQ, terms and fee pages, read on {UPDATED_TEXT}. Review sites, forums and news reports were not used.</li>
          <li><strong>Success rates and average waivers are left out</strong> because no provider publishes a figure that can be checked.</li>
          <li><strong>Found an error?</strong> Providers can write to us and we will correct the entry against their published page.</li>
        </ul>
      </section>
    </ComparisonPage>
  );
}
