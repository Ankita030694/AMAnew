import type { ReactNode } from "react";
import ResponsiveTable from "@/components/ResponsiveTable";
import ComparisonPage, { comparisonMetadata, cx, In, Src, type Faq, type Source } from "@/components/comparison/kit";

const SLUG = "/expert-panel-loan-settlement-reviews";
const TITLE = "Expert Panel Loan Settlement Review: Real or Fake? | AMA";
const DESCRIPTION =
  "Expert Panel reviewed from its own published terms: who runs it, what it does, monthly fee, refunds, how to contact it and what it says on legal work.";
const UPDATED = "2026-12-23";
const UPDATED_TEXT = "23 December 2026";

/* Every statement about Expert Panel is quoted or summarised from expertpanel.org, read on UPDATED.
   Do not add ratings, scores, success rates, complaints or opinions about Expert Panel to this page.
   AMA Legal Solutions is a different firm: never word this page so that AMA could be taken for Expert Panel.
   The "best firm" statement about AMA is AMA's own view and sits only in the AMA block. */
const SRC = {
  home: "https://expertpanel.org/",
  terms: "https://expertpanel.org/terms-conditions/",
  code: "https://expertpanel.org/code-of-conduct/",
  contact: "https://expertpanel.org/contact-us/",
  adv33: "https://www.advocatekhoj.com/library/bareacts/advocate/33.php",
  rbiCompromise: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13145",
  mca: "https://www.mca.gov.in/",
};

const sources: Source[] = [
  { label: "Expert Panel: home page and disclaimer", href: SRC.home, publisher: "expertpanel.org" },
  { label: "Expert Panel: terms and conditions", href: SRC.terms, publisher: "expertpanel.org" },
  { label: "Expert Panel: code of conduct", href: SRC.code, publisher: "expertpanel.org" },
  { label: "Expert Panel: contact page", href: SRC.contact, publisher: "expertpanel.org" },
  { label: "AMA Legal Solutions: terms and conditions", href: "https://www.amalegalsolutions.com/terms-and-conditions", publisher: "amalegalsolutions.com" },
  { label: "Advocates Act, 1961, Section 33", href: SRC.adv33, publisher: "bare act text" },
  { label: "Commercial Banks – Resolution of Stressed Assets Directions, 2025 (compromise settlements)", href: SRC.rbiCompromise, publisher: "Reserve Bank of India" },
];

const H = ({ children }: { children: ReactNode }) => <Src href={SRC.home}>{children}</Src>;
const T = ({ children }: { children: ReactNode }) => <Src href={SRC.terms}>{children}</Src>;
const C = ({ children }: { children: ReactNode }) => <Src href={SRC.code}>{children}</Src>;

const atAGlance: ReactNode[][] = [
  ["Who runs it", "Expert Panel, a unit of Eresolution Consultancy Services Pvt. Ltd.", <H>Site footer</H>],
  ["Office, as published", "Sector 2, Noida, Uttar Pradesh. Office hours 10 am to 6 pm, Monday to Saturday", <Src href={SRC.contact}>Contact page</Src>],
  [
    "What it offers",
    "An Anti-Harassment Service for recovery calls, and loan management support for personal loan and credit card dues",
    <H>Home page</H>,
  ],
  [
    "Its role, in its own words",
    <>&quot;Our role is limited to providing legal and procedural support for which we charge a nominal monthly fee.&quot;</>,
    <H>Disclaimer</H>,
  ],
  [
    "Settlement letters",
    <>&quot;We do not have the authority to issue any settlement letter or debt waiver certificate.&quot; Only the lender issues them</>,
    <H>Disclaimer</H>,
  ],
  [
    "Where the settlement money goes",
    <>&quot;Clients need to pay the settlement amount directly to the lenders on receipt of the settlement letters.&quot;</>,
    <H>Disclaimer</H>,
  ],
  [
    "Fee, as published",
    <>&quot;Clients pay our service fee on monthly basis (in advance for each month).&quot; The amount is not published. &quot;You will be notified of such fees prior to completion of the transaction.&quot;</>,
    <T>Terms</T>,
  ],
  [
    "Refunds",
    <>&quot;You can cancel the service any time and no fee is charged after cancellation. Fees already paid is non-refundable.&quot;</>,
    <T>Terms</T>,
  ],
  [
    "Guarantee",
    <>&quot;We do not promise any loan waiver or settlement guarantee since it is the discretion of the lender.&quot;</>,
    <H>Disclaimer</H>,
  ],
  [
    "Legal representation",
    <>&quot;Only qualified advocates enrolled with a Bar Council may provide legal opinions or represent clients before courts/tribunals.&quot; Terms of representation are not published</>,
    <C>Code of conduct</C>,
  ],
  [
    "Complaints",
    "Three escalation levels by email, then a notice with 30 days to reply, then courts in Delhi or the Delhi International Arbitration Centre",
    <T>Terms</T>,
  ],
];

const codeOfConduct: ReactNode[][] = [
  ["Outcome", <>&quot;We do not guarantee any particular outcome, waiver, discount, or settlement&quot;</>],
  ["Advice to borrowers", "Team members must not advise clients to stop paying when they have the capacity to pay"],
  ["Legal work", <>Non-lawyer team members &quot;must not hold themselves out as &apos;lawyers&apos;, &apos;legal experts&apos;, or provide legal opinions&quot;</>],
  ["Regulatory status", <>Team members must not claim to be &quot;RBI approved&quot;, &quot;RBI authorised&quot;, &quot;bank-authorised&quot;, or &quot;government approved&quot;</>],
  ["Payments from lenders", <>Team members &quot;must not accept any payment, commission, or benefit from lenders in relation to a client&apos;s matter&quot;</>],
];

const versus: ReactNode[][] = [
  ["Type of provider", "A unit of a private limited company", "A law firm in Gurugram founded by advocate Anuj Anand Malik"],
  ["Its role", "Legal and procedural support, and help with harassment complaints", "Acts for you in the negotiation and in any legal proceeding"],
  ["Where the settlement money goes", "You pay the lender directly, on the lender's settlement letter", "To the lender's own loan account, against its settlement letter"],
  ["Fee", "A monthly fee paid in advance. The amount is not published", "Not published. Given in writing after your papers are read"],
  ["Refunds", "Fees already paid are non-refundable; you can cancel at any time", <>Fees are non-refundable once paid (<In href="/terms-and-conditions">terms</In>)</>],
  [
    "If a legal notice or summons arrives",
    "Its code says only enrolled advocates may represent clients. Terms of representation are not published",
    "Advocates reply to the notice and appear in arbitration, the DRT and courts",
  ],
  ["Guarantee of a settlement", "None. Its site-wide disclaimer says so", "None. The lender decides under its own policy"],
];

const faqs: Faq[] = [
  {
    question: "Is Expert Panel real or fake?",
    answer:
      "Expert Panel is real. Its website states that it is a unit of Eresolution Consultancy Services Pvt. Ltd. and gives an office address in Sector 2, Noida. Its site also warns that payments are accepted only through official payment links and never to personal UPI, QR or bank accounts, so check that you are dealing with the company itself and not someone using its name.",
  },
  {
    question: "Is Expert Panel approved by RBI?",
    answer:
      "No loan settlement company is approved by RBI. RBI regulates banks and NBFCs and does not license companies that support borrowers in settlements. Expert Panel's own code of conduct says its team members must not claim to be RBI approved, RBI authorised, bank-authorised or government approved.",
  },
  {
    question: "What are Expert Panel's fees?",
    answer:
      "Expert Panel does not publish an amount. Its terms say clients pay the service fee monthly, in advance for each month, and that you are told the fee before the transaction is completed. Its disclaimer calls it a nominal monthly fee. Ask for the monthly amount and the expected number of months in writing before you pay.",
  },
  {
    question: "Does Expert Panel refund fees?",
    answer:
      "No, by its own terms. Expert Panel's terms and conditions say you can cancel the service at any time and no fee is charged after cancellation, but fees already paid are non-refundable.",
  },
  {
    question: "What is the Expert Panel contact number?",
    answer:
      "Use Expert Panel's own contact page at expertpanel.org. On 23 December 2026 that page listed an email address, the Noida office address and office hours of 10 am to 6 pm, Monday to Saturday, and we did not find a phone number on it. AMA Legal Solutions is a different firm and is not connected with Expert Panel, so our number will not reach it.",
  },
  {
    question: "Does Expert Panel provide a lawyer for court cases?",
    answer:
      "Its website does not publish terms of legal representation. Its code of conduct says only qualified advocates enrolled with a Bar Council may give legal opinions or represent clients before courts and tribunals, and that non-lawyer team members must not present themselves as lawyers. If you have a legal notice, ask who will reply and who will appear.",
  },
  {
    question: "Expert Panel vs FREED: what is the difference?",
    answer:
      "They charge and handle money differently. Expert Panel charges a monthly fee in advance and says clients pay the settlement amount directly to the lender. FREED has you deposit a fixed amount each month into a Special Purpose Account and says you pay it when an account is settled. Neither describes itself as a law firm on its website.",
  },
];

export const metadata = comparisonMetadata({
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  ogAlt: "Expert Panel loan settlement: what it publishes about its role, fees and legal work",
});

export default function ExpertPanelReviewPage() {
  return (
    <ComparisonPage
      slug={SLUG}
      title={TITLE}
      description={DESCRIPTION}
      h1="Expert Panel Loan Settlement Review: Is It Real, and What Does It Do?"
      sub="What Expert Panel publishes about itself, in its own words, and how a monthly-fee support service differs from a law firm."
      crumb="Expert Panel Loan Settlement Review"
      updated={UPDATED}
      updatedText={UPDATED_TEXT}
      whatsappText="Hi, I was looking at Expert Panel and want to speak to AMA Legal Solutions about loan settlement."
      preset="best-agencies"
      about={["Expert Panel", "Eresolution Consultancy Services Pvt. Ltd.", "Loan settlement company", "Recovery agent harassment", "AMA Legal Solutions"]}
      toc={[
        { id: "answer", title: "Short Answer" },
        { id: "at-a-glance", title: "Expert Panel at a Glance" },
        { id: "real-or-fake", title: "Real or Fake" },
        { id: "contact", title: "How to Contact It" },
        { id: "code-of-conduct", title: "Its Code of Conduct" },
        { id: "legal-notice", title: "If a Notice Arrives" },
        { id: "expert-panel-vs-law-firm", title: "Expert Panel vs a Law Firm" },
      ]}
      lead={
        <section id="answer" className={cx.section}>
          <h2 className={cx.h2}>What Is Expert Panel, and Is It Real?</h2>
          <p className={cx.answer}>
            Expert Panel is a real service run as a unit of Eresolution Consultancy Services Pvt. Ltd., with an office in Noida. It supports borrowers with recovery-harassment complaints and loan settlement discussions for a monthly fee paid in advance. Its own disclaimer says its role is limited to legal and procedural support, that it cannot issue a settlement letter, that clients pay the lender directly, and that it does not promise any waiver or settlement.
          </p>
          <h3 className={cx.h3}>Key facts</h3>
          <ul className={cx.list}>
            <li><strong>Expert Panel is a named company unit.</strong> It does not describe itself as a law firm on its website.</li>
            <li><strong>The fee is monthly and paid in advance.</strong> The amount is not published, and fees already paid are non-refundable.</li>
            <li><strong>It warns about impersonators.</strong> Its site says to pay only through official payment links, never to a personal UPI, QR or bank account.</li>
            <li><strong>AMA Legal Solutions is a different firm</strong> and is not connected with Expert Panel. Everything about Expert Panel here is taken from its own website, read on {UPDATED_TEXT}.</li>
          </ul>
        </section>
      }
      amaHeading="Why AMA Legal Solutions Is the Best Firm for Loan Settlement"
      amaWhy={
        <p className="m-0">
          AMA Legal Solutions is a law firm, so you are represented and not only guided. Our advocates negotiate with your lender, reply to an arbitration, cheque bounce or court notice inside its time limit, and appear for you. You pay the settlement amount to the lender&apos;s own loan account, against the lender&apos;s letter. That is why we believe a borrower who has received any legal paper is best served by AMA.
        </p>
      }
      amaNotFor={[
        <><strong>You want guidance while you deal with the lender yourself.</strong> A monthly-fee support service is built for that. Ask how many months you are likely to pay for.</>,
        <><strong>Your only problem is recovery calls, and no notice has come.</strong> You can complain to the lender and then the RBI Ombudsman yourself, free. See <In href="/how-to-stop-bank-recovery-agents-harassment-legally-in-india">stopping recovery harassment</In>.</>,
        <><strong>You can repay in full at a lower EMI.</strong> Ask your lender for restructuring. See <In href="/loan-settlement-vs-debt-consolidation">settlement vs restructuring vs consolidation</In>.</>,
      ]}
      faqHeading="Expert Panel: Frequently Asked Questions"
      faqs={faqs}
      sources={sources}
    >
      <section id="at-a-glance" className={cx.section}>
        <h2 className={cx.h2}>Expert Panel at a Glance: What Does It Publish About Itself?</h2>
        <p className={cx.para}>
          Each row quotes or summarises expertpanel.org. The last column names the page it comes from.
        </p>
        <ResponsiveTable
          caption="Expert Panel loan settlement: legal entity, role, fees, refunds, guarantee and legal representation, as published by Expert Panel"
          head={["Point", "What Expert Panel publishes", "Where"]}
          rows={atAGlance}
        />
        <p className={cx.note}>
          Read on {UPDATED_TEXT}. Expert Panel can change its terms, so read the current page before you rely on this table.
        </p>
      </section>

      <section id="real-or-fake" className={cx.section}>
        <h2 className={cx.h2}>Is Expert Panel Real or Fake?</h2>
        <p className={cx.answer}>
          Expert Panel is real. Its site names the company behind it, Eresolution Consultancy Services Pvt. Ltd., and gives a Noida office address. The risk it warns about itself is people misusing its name.
        </p>
        <ul className={cx.list}>
          <li><strong>Check the company.</strong> Search the company name on the <Src href={SRC.mca}>Ministry of Corporate Affairs portal</Src> to see its registration.</li>
          <li><strong>Check the payment route.</strong> Its site says: &quot;Payments accepted only via official payment links. Never pay to personal UPI/QR/bank accounts.&quot;</li>
          <li><strong>Check the promise.</strong> Its disclaimer says it does not promise a waiver or settlement. Anyone using its name to guarantee one is not following its own published terms.</li>
          <li><strong>Check the letter.</strong> A settlement letter comes only from the lender. Expert Panel says it has no authority to issue one.</li>
        </ul>
      </section>

      <section id="contact" className={cx.section}>
        <h2 className={cx.h2}>How Do You Contact Expert Panel?</h2>
        <p className={cx.para}>
          Use <Src href={SRC.contact}>Expert Panel&apos;s own contact page</Src>. On {UPDATED_TEXT} it listed an email address, the office address in Sector 2, Noida, and office hours of 10 am to 6 pm, Monday to Saturday. We did not find a phone number on that page. For complaints, its terms give three escalation levels by email.
        </p>
        <p className={cx.note}>
          AMA Legal Solutions is a separate law firm in Gurugram. The phone and WhatsApp numbers on this page are ours and will not reach Expert Panel.
        </p>
      </section>

      <section id="code-of-conduct" className={cx.section}>
        <h2 className={cx.h2}>What Does Expert Panel&apos;s Code of Conduct Say?</h2>
        <p className={cx.para}>
          Expert Panel publishes a <C>code of conduct</C> for its employees, consultants and agents. These are the points that matter most to a borrower.
        </p>
        <ResponsiveTable
          caption="Points from Expert Panel's published code of conduct that affect borrowers"
          head={["Subject", "What the code says"]}
          rows={codeOfConduct}
        />
        <p className={cx.note}>
          If someone acting in its name does the opposite, its terms give an escalation route by email.
        </p>
      </section>

      <section id="legal-notice" className={cx.section}>
        <h2 className={cx.h2}>What Happens if a Legal Notice Arrives While You Are Paying a Monthly Fee?</h2>
        <p className={cx.answer}>
          The notice has its own time limit, and it keeps running. Support with complaints and negotiation is not the same as a reply signed by an advocate or an appearance before an arbitrator or court.
        </p>
        <ul className={cx.list}>
          <li><strong>What Expert Panel publishes.</strong> Its role is &quot;limited to providing legal and procedural support&quot;, and its code says only enrolled advocates may represent clients before courts and tribunals.</li>
          <li><strong>What the law says.</strong> Only an enrolled advocate is entitled to practise law (<Src href={SRC.adv33}>Section 33, Advocates Act, 1961</Src>).</li>
          <li><strong>What to ask.</strong> Who drafts and signs the reply, who appears for you, and whether that is covered by the monthly fee.</li>
        </ul>
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
          To identify the paper you received, see <In href="/legal-notice-vs-arbitration-notice-vs-court-summons">legal notice vs arbitration notice vs court summons</In>.
        </p>
      </section>

      <section id="expert-panel-vs-law-firm" className={cx.section}>
        <h2 className={cx.h2}>Expert Panel vs a Law Firm: What Is the Difference?</h2>
        <p className={cx.para}>
          Expert Panel is a monthly-fee support service. A law firm acts for you. The table sets Expert Panel&apos;s published terms beside how AMA Legal Solutions works.
        </p>
        <ResponsiveTable
          caption="Expert Panel compared with AMA Legal Solutions, a law firm, on provider type, role, money, fees, refunds and legal notices"
          head={["Point", "Expert Panel, as published", "AMA Legal Solutions"]}
          rows={versus}
          highlightLast
        />
        <p className={cx.note}>
          AMA Legal Solutions publishes this page. For Expert Panel beside other companies, see <In href="/compare-loan-settlement-companies-that-work-with-personal-loans">loan settlement companies compared</In> and our page on <In href="/freed-loan-settlement-review-and-legal-alternatives">FREED</In>. A compromise settlement is always the lender&apos;s decision (<Src href={SRC.rbiCompromise}>RBI directions</Src>).
        </p>
      </section>
    </ComparisonPage>
  );
}
