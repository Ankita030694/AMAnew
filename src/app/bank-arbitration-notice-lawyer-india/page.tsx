import type { ReactNode } from "react";
import Link from "next/link";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import InteractiveLeadFunnel from "@/components/InteractiveLeadFunnel";
import ResponsiveTable from "@/components/ResponsiveTable";

const SITE = "https://www.amalegalsolutions.com";
const PAGE_URL = `${SITE}/bank-arbitration-notice-lawyer-india`;
const PAGE_TITLE = "Bank Arbitration Notice Lawyer in India | AMA Legal";
const PAGE_DESCRIPTION =
  "Got an arbitration notice from your bank or NBFC? See your time limits, why a bank cannot pick the arbitrator alone, and how a lawyer replies.";
const LAST_UPDATED = "2026-12-22";
const LAST_UPDATED_TEXT = "22 December 2026";

const WHATSAPP_HREF = `https://wa.me/919289622596?text=${encodeURIComponent("Hi, I have received an arbitration notice for my loan.")}`;

/* Sources: each document was opened and checked against the statement it supports on LAST_UPDATED. */
const SRC = {
  act: "https://indiankanoon.org/doc/1306164/",
  bhadra: "https://api.sci.gov.in/supremecourt/2025/25327/25327_2025_7_1502_67143_Judgement_05-Jan-2026.pdf",
  icici: "https://courtkutchehry.com/judgments/ajazul-haque-khan-vs-icici-bank-limited",
  gowra: "https://delhihighcourt.nic.in/app/showFileJudgment/68014052026OMPENFCOMM2152019_153513.pdf",
  axis: "https://delhihighcourt.nic.in/app/showFileJudgment/PMS30092026FAOC912025_163538.pdf",
  rajasthan:
    "https://www.barandbench.com/columns/institutional-arbitration-is-sundaram-finance-v-hanuman-prasad-a-turning-point-for-nbfcs-and-banks-in-resolution-of-npas",
  cpc51: "https://www.advocatekhoj.com/library/bareacts/codeofcivilprocedure/51.php",
  cpc60: "https://lawrato.com/indian-kanoon/cpc/section-60",
};
const RBI_LETTER = "/blog/rbi-notifications-on-arbitrator-appointments-unilateral-appointment-";

const linkClass = "text-[#9A6F0B] font-semibold underline decoration-[#D2A02A]/50 underline-offset-2 hover:decoration-[#D2A02A]";
const Src = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}</a>
);

const deadlines: { got: string; limit: ReactNode; does: string }[] = [
  {
    got: "A notice saying the lender is starting arbitration",
    limit: <><strong>30 days</strong> from receiving it to agree on an arbitrator (<Src href={SRC.act}>Section 11</Src>). The case legally begins on the day you receive it (Section 21)</>,
    does: "Replies in writing, disputes a wrong amount, and refuses or suggests an arbitrator.",
  },
  {
    got: "A letter or email naming the arbitrator",
    limit: <><strong>15 days</strong> from learning about the appointment to send a written challenge (<Src href={SRC.act}>Section 13</Src>)</>,
    does: "Checks who chose the arbitrator and sends the objection to both the lender and the arbitrator.",
  },
  {
    got: "The lender's claim papers",
    limit: <><strong>The date the arbitrator sets.</strong> An objection to the arbitrator&apos;s power to decide must come no later than your defence (<Src href={SRC.act}>Section 16</Src>)</>,
    does: "Checks the bank's calculation and files your defence with proof of what you paid.",
  },
  {
    got: "An order freezing your bank account",
    limit: <><strong>No waiting period.</strong> The order can be enforced like a court order (<Src href={SRC.act}>Section 17</Src>)</>,
    does: "Asks the arbitrator to lift it, or appeals to the court under Section 37.",
  },
  {
    got: "An award (the arbitrator's final decision)",
    limit: <><strong>3 months</strong> from receiving it to ask a court to set it aside. The court can add <strong>30 days</strong> for a good reason, and no more (<Src href={SRC.act}>Section 34</Src>)</>,
    does: "Files the challenge and a separate request to stop recovery until it is decided.",
  },
  {
    got: "A court notice to recover the award amount",
    limit: <><strong>The hearing date on the notice</strong></>,
    does: "Appears in court, raises any objection to the award, and protects income the law exempts.",
  },
];

const rulings: { when: string; what: ReactNode; means: string }[] = [
  {
    when: "5 January 2026, Supreme Court",
    what: <><Src href={SRC.bhadra}>Bhadra International v Airports Authority of India</Src>: a sole arbitrator appointed by one side alone is invalid from the start. Only a clear written agreement, made after the dispute began, can cure it.</>,
    means: "Signing the loan agreement, or taking part in the hearings, does not count as accepting the bank's arbitrator.",
  },
  {
    when: "7 May 2026, Bombay High Court",
    what: <><Src href={SRC.icici}>Ajazul Haque Khan v ICICI Bank</Src>: an arbitrator from an online platform picked by the bank had frozen a personal loan borrower&apos;s accounts. The order was cancelled with both sides&apos; agreement, after ICICI Bank said it would withdraw that arbitration.</>,
    means: "Using an online platform does not fix the problem if the bank alone chose the platform.",
  },
  {
    when: "30 September 2026, Delhi High Court",
    what: <><Src href={SRC.axis}>Shikha Ghosh v Axis Bank</Src>: the same arbitrator had been appointed in 4,155 of the bank&apos;s cases. The award against the borrower was declared unenforceable.</>,
    means: "Even an award already passed against you may be open to challenge. The bank was left free to start again lawfully.",
  },
  {
    when: "12 November 2026, RBI",
    what: <><Link href={RBI_LETTER} className={linkClass}>RBI&apos;s letter to all banks and NBFCs</Link>: arbitrators must be appointed according to the Arbitration Act and court rulings, and lenders must report what they have done.</>,
    means: "You can refer to this letter when you object to the lender.",
  },
];

const steps = [
  { stage: "1. Read the notice", we: "Note the date you received it, the clause it relies on and every time limit", you: "A clear list of what is due and when" },
  { stage: "2. Check the arbitrator", we: "Find out who chose the arbitrator or platform and what they have disclosed", you: "A straight answer on whether you can object" },
  { stage: "3. Reply in writing", we: "Send the objection or reply to the lender and the arbitrator", you: "A copy of the reply and proof it was sent" },
  { stage: "4. Defend the claim", we: "Check interest, charges and missing payments, then file your defence", you: "A copy of everything filed" },
  { stage: "5. Negotiate", we: "Discuss a settlement with the lender while the case continues", you: "Any offer in writing" },
  { stage: "6. Close the case", we: "See that the arbitration is formally ended after you settle or win", you: "The closing order and, if you settle, the No Due Certificate" },
];

const banks = [
  { name: "HDFC Bank", href: "/arbitration-for-hdfc-bank" },
  { name: "ICICI Bank", href: "/arbitration-for-icici-bank" },
  { name: "SBI", href: "/arbitration-for-sbi-bank" },
  { name: "Axis Bank", href: "/arbitration-for-axis-bank" },
  { name: "Kotak Mahindra Bank", href: "/arbitration-for-kotak-mahindra-bank" },
  { name: "IDFC FIRST Bank", href: "/arbitration-for-idfc-bank" },
  { name: "IndusInd Bank", href: "/arbitration-for-indusind-bank" },
  { name: "Yes Bank", href: "/arbitration-for-yes-bank" },
  { name: "RBL Bank", href: "/arbitration-for-rbl-bank" },
];

const faqs = [
  {
    question: "What happens if I ignore an arbitration notice from a bank?",
    answer:
      "The arbitrator can continue without you and decide on the bank's papers alone. The award can then be enforced like a court decree, which can reach your bank accounts, part of your salary and your property. Reply in writing even if you think the notice is wrong.",
  },
  {
    question: "Can a bank appoint its own arbitrator for a loan?",
    answer:
      "Not on its own. In January 2026 the Supreme Court held that a sole arbitrator appointed by one side alone is invalid from the start, unless both sides agree in writing after the dispute has begun. A clause in your loan agreement is not enough.",
  },
  {
    question: "Is an arbitration notice the same as a court case?",
    answer:
      "No. Arbitration is a private process in which an arbitrator, not a judge, decides the claim. The result still matters, because an award can be enforced through a court in the same way as a court decree.",
  },
  {
    question: "Can an arbitrator freeze my bank account?",
    answer:
      "Yes. An arbitrator can pass a temporary order to protect the disputed amount, and it can be enforced like a court order. You can ask the arbitrator to lift it or appeal to the court. In May 2026 the Bombay High Court cancelled such an order against a personal loan borrower and told the banks to lift the freeze.",
  },
  {
    question: "Can I go to jail because of a bank arbitration?",
    answer:
      "An arbitrator cannot send you to jail. Arbitration is a civil process. A court enforcing a money award can order detention only in limited situations, such as hiding property or refusing to pay when you have the means.",
  },
  {
    question: "How much of my salary can be taken after an award?",
    answer:
      "The law protects the first ₹1,000 of your salary and two-thirds of the rest, so at most about one-third can be attached. It needs a court order. The bank cannot simply instruct your employer.",
  },
  {
    question: "Can I settle the loan after getting an arbitration notice?",
    answer:
      "Yes, at any stage. If you settle, the arbitrator must end the proceedings and can record the settlement as an award on agreed terms. Keep replying to notices until the settlement is in writing, because talks do not pause the time limits.",
  },
  {
    question: "I never received a notice but there is already an award. What can I do?",
    answer:
      "Lack of proper notice is one of the grounds for asking a court to set an award aside. You have three months from the day you receive the award, and the court can add 30 days for a good reason. Keep the envelope or email that shows when the award reached you.",
  },
  {
    question: "How much does a bank arbitration lawyer charge?",
    answer:
      "It depends on the stage and the amount claimed. A reply to a notice is less work than a full defence or a court challenge. Ask for the total fee, what each stage covers and the taxes in writing before you pay.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      "url": PAGE_URL,
      "name": PAGE_TITLE,
      "description": PAGE_DESCRIPTION,
      "inLanguage": "en-IN",
      "dateModified": LAST_UPDATED,
      "publisher": { "@id": `${SITE}/` },
      "mainEntity": { "@id": `${PAGE_URL}#service` },
      "breadcrumb": { "@id": `${PAGE_URL}#breadcrumb` },
    },
    /* provider is the firm declared site-wide in layout.tsx (Attorney, @id = site root) */
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      "name": "Bank Arbitration Notice Lawyer",
      "alternateName": "Bank Arbitration Advocate",
      "serviceType": "Legal defence for borrowers in loan and credit card arbitration",
      "description":
        "Advocates who reply to arbitration notices from banks and NBFCs, object to arbitrators appointed by the lender alone, defend the claim and negotiate a settlement.",
      "url": PAGE_URL,
      "provider": { "@id": `${SITE}/` },
      "areaServed": { "@type": "Country", "name": "India" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE },
        { "@type": "ListItem", "position": 2, "name": "Loan Settlement Lawyer", "item": `${SITE}/loan-settlement-lawyers` },
        { "@type": "ListItem", "position": 3, "name": "Bank Arbitration Notice Lawyer", "item": PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faqs`,
      "mainEntity": faqs.map((f) => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": { "@type": "Answer", "text": f.answer },
      })),
    },
  ],
};

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    images: [{ url: "/services/3.png", width: 1200, height: 630, alt: "Bank arbitration notice lawyer in India" }],
  },
};

const tocSections = [
  { id: "what-is", title: "What the Lawyer Does" },
  { id: "deadlines", title: "Your Time Limits" },
  { id: "bank-arbitrator", title: "Bank's Arbitrator" },
  { id: "if-ignored", title: "If You Ignore It" },
  { id: "stop-arbitration", title: "Ways to Stop It" },
  { id: "process", title: "How We Work" },
  { id: "settle", title: "Settling the Loan" },
  { id: "real-or-fake", title: "Is It Real?" },
  { id: "by-bank", title: "By Bank" },
  { id: "near-me", title: "Advocate Near Me" },
  { id: "faqs", title: "FAQs" },
];

const section = "scroll-mt-32";
const h2 = "text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-5";
const h3 = "text-base md:text-xl font-bold text-gray-900 mb-3";
const para = "text-base md:text-lg leading-relaxed mb-4 text-gray-700";
const list = "list-disc pl-5 space-y-2.5 text-base md:text-lg leading-relaxed text-gray-700";
const answer = "text-base md:text-lg leading-relaxed mb-4 text-gray-800 font-medium bg-[#FAF8F5] p-4 md:p-5 rounded-xl border-l-4 border-[#D2A02A]";

export default function BankArbitrationNoticeLawyerPage() {
  return (
    <>
      {/* Plain script tag so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        <div className="bg-[#F6F1E6] border-b border-[#30261C]/10">
          <div className="container mx-auto px-4 pt-28 pb-10 md:pt-40 md:pb-16 text-center">
            <h1 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight text-[#30261C]">
              Bank Arbitration Notice Lawyer in India
            </h1>
            <p className="text-base md:text-2xl mb-6 md:mb-9 max-w-3xl mx-auto text-[#554E45]">
              We read your notice, reply before the time limit, and object if the bank chose the arbitrator on its own.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#D2A02A] hover:bg-[#c09022] text-black font-bold py-3.5 px-8 md:py-4 md:px-10 rounded-full transition-colors text-base md:text-lg"
              >
                Send your notice on WhatsApp
              </a>
              <a
                href="tel:+918700343611"
                className="border border-[#30261C]/50 hover:bg-white text-[#30261C] font-bold py-3.5 px-8 md:py-4 md:px-10 rounded-full transition-colors text-base md:text-lg"
              >
                Call +91-8700343611
              </a>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-[1400px] py-8">
          <Breadcrumbs
            items={[
              { label: "Loan Settlement Lawyer", href: "/loan-settlement-lawyers" },
              { label: "Bank Arbitration Notice Lawyer", href: "/bank-arbitration-notice-lawyer-india" },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8 items-start">
            <div className="hidden lg:block sticky top-24">
              <TableOfContents sections={tocSections} orientation="vertical" />
            </div>

            <div className="min-w-0">
              <div className="lg:hidden mb-6 sticky top-20 z-10">
                <TableOfContents sections={tocSections} />
              </div>

              <div className="bg-white p-4 md:p-12 rounded-2xl shadow-sm space-y-10 md:space-y-14">
                <section id="what-is" className={section}>
                  <h2 className={h2}>What Does a Bank Arbitration Notice Lawyer Do?</h2>
                  <p className={answer}>
                    A bank arbitration notice lawyer replies to the notice within the time limit, checks whether the arbitrator was validly appointed, files your defence, and negotiates a settlement if you want one. An arbitration notice means your bank or NBFC wants a private arbitrator, not a court, to decide what you owe. The decision can be enforced like a court decree.
                  </p>
                  <p className={para}>
                    You can reply and take part yourself. A lawyer helps most when the bank chose the arbitrator, the amount looks wrong, your account has been frozen, or an award has already been passed.
                  </p>
                  <p className="text-sm text-gray-500">
                    Last updated: {LAST_UPDATED_TEXT}. Want the basics first? Read <Link href="/received-arbitration-notice-from-bank-india" className={linkClass}>what an arbitration notice from a bank means</Link>.
                  </p>
                </section>

                <InteractiveLeadFunnel preset="arbitration-notice" />

                <section id="deadlines" className={section}>
                  <h2 className={h2}>What Did You Receive, and How Long Do You Have?</h2>
                  <p className={para}>
                    Find the paper in your hand. Write down the date it reached you, because most of these time limits run from that day.
                  </p>
                  <ResponsiveTable
                    caption="Time limits at each stage of a bank loan arbitration in India"
                    head={["What you received", "Your time limit", "What the lawyer does"]}
                    rows={deadlines.map((d) => [d.got, d.limit, d.does])}
                  />
                  <p className="text-sm text-gray-500 mt-3">
                    Based on the <Src href={SRC.act}>Arbitration and Conciliation Act, 1996</Src>, as amended, checked on {LAST_UPDATED_TEXT}. Your loan agreement can set its own procedure, so have the notice and the agreement read together.
                  </p>
                </section>

                <section id="bank-arbitrator" className={section}>
                  <h2 className={h2}>Can the Bank Choose the Arbitrator on Its Own?</h2>
                  <p className={answer}>
                    No. A sole arbitrator appointed by the bank alone is not valid unless you agree to it in writing after the dispute has begun. The Supreme Court confirmed this in January 2026, and in November 2026 RBI told all banks and NBFCs to follow the law on appointing arbitrators.
                  </p>
                  <ResponsiveTable
                    caption="2026 rulings and RBI action on arbitrators appointed by banks"
                    head={["Date and authority", "What was decided", "What it means for you"]}
                    rows={rulings.map((r) => [r.when, r.what, r.means])}
                  />
                  <h3 className={`${h3} mt-6`}>Do not sign an acceptance without advice</h3>
                  <p className={para}>
                    You may be asked to sign a form or reply to an email saying you accept the arbitrator. A written acceptance made after the dispute began is the one thing that can make a bank-chosen arbitrator valid, and the Supreme Court has told arbitrators to ask for it at the first hearing (<Src href={SRC.bhadra}>paragraph 121</Src>).
                  </p>
                  <h3 className={h3}>What these rulings do not do</h3>
                  <ul className={list}>
                    <li><strong>They do not cancel your loan.</strong> The bank can start again with a properly appointed arbitrator, or go to court.</li>
                    <li><strong>They do not cover every case.</strong> If your agreement names an independent institution that appoints the arbitrator, the answer can be different. The <Src href={SRC.rajasthan}>Rajasthan High Court</Src> took that view in April 2026.</li>
                    <li><strong>They are not a reason to wait.</strong> Courts have <Src href={SRC.gowra}>refused to enforce</Src> such awards even at the recovery stage, but not every court accepts a late objection. In the Axis Bank case the award came in May 2023 and relief only in September 2026.</li>
                  </ul>
                  <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
                    Read more: <Link href="/blog/bank-appointed-its-own-arbitrator-for-my-loan-what-to-do" className={linkClass}>what to do when the bank appoints its own arbitrator</Link>.
                  </p>
                </section>

                <section id="if-ignored" className={section}>
                  <h2 className={h2}>What Happens If You Ignore the Notice?</h2>
                  <p className={para}>
                    The case goes on without you. Missing it is not treated as admitting the debt, but the arbitrator hears only the bank&apos;s side.
                  </p>
                  <ol className="list-decimal pl-5 space-y-2.5 text-base md:text-lg leading-relaxed text-gray-700">
                    <li><strong>You can lose the right to file a defence</strong>, and the arbitrator can decide on the bank&apos;s papers (<Src href={SRC.act}>Section 25</Src>).</li>
                    <li><strong>An award is passed</strong> for the amount, interest and costs.</li>
                    <li><strong>The time to challenge it runs out.</strong> The bank can then enforce it like a court decree (<Src href={SRC.act}>Section 36</Src>).</li>
                    <li><strong>A court can attach</strong> your bank accounts, property and part of your salary. The first ₹1,000 and two-thirds of the rest of your salary are <Src href={SRC.cpc60}>protected</Src>.</li>
                  </ol>
                  <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
                    An arbitrator cannot order your arrest. A court can order detention over an unpaid award only in <Src href={SRC.cpc51}>limited situations</Src>, such as hiding property or refusing to pay when you can. See also <Link href="/can-a-bank-freeze-my-salary-account-for-personal-loan-default" className={linkClass}>when a bank can freeze a salary account</Link>.
                  </p>
                </section>

                <section id="stop-arbitration" className={section}>
                  <h2 className={h2}>How to Stop Bank Arbitration Proceedings</h2>
                  <p className={para}>
                    There is no single form that stops an arbitration. These are the lawful ways it ends or is put on hold.
                  </p>
                  <ul className={list}>
                    <li><strong>The arbitrator steps down.</strong> After a valid objection the arbitrator can withdraw. If not, a court can be asked to end the appointment and name someone neutral.</li>
                    <li><strong>The lender withdraws.</strong> ICICI Bank did this in the May 2026 case above once the borrower challenged the order in court.</li>
                    <li><strong>You settle.</strong> The arbitrator must then end the case (<Src href={SRC.act}>Section 30</Src>).</li>
                    <li><strong>A court stops the award.</strong> Filing a challenge does not stop recovery by itself. You must also ask for a stay, and the court may set conditions, such as a deposit (<Src href={SRC.act}>Section 36</Src>).</li>
                  </ul>
                </section>

                <section id="process" className={section}>
                  <h2 className={h2}>How AMA&apos;s Lawyers Handle an Arbitration Notice</h2>
                  <ResponsiveTable
                    caption="Stages of a bank arbitration defence handled by AMA Legal Solutions"
                    head={["Stage", "What we do", "What you get"]}
                    rows={steps.map((x) => [x.stage, x.we, x.you])}
                  />
                  <h3 className={`${h3} mt-6`}>Send us these first</h3>
                  <ul className={list}>
                    <li>Every page of the notice, with the envelope, email or message it came in.</li>
                    <li>The loan or card agreement. The arbitration clause is usually near the end.</li>
                    <li>Your latest statement and proof of recent payments.</li>
                    <li>Any order, award or court paper you have already received.</li>
                  </ul>
                  <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
                    We cannot promise that a case will be dropped or that a fixed part of the loan will be waived. No lawyer can.
                  </p>
                </section>

                <section id="settle" className={section}>
                  <h2 className={h2}>Can You Still Settle the Loan?</h2>
                  <p className={para}>
                    Yes, at any stage, if the lender agrees. The settlement has to close the arbitration as well as the loan account. Before you pay, check that the lender&apos;s letter:
                  </p>
                  <ul className={list}>
                    <li>names your loan or card account, the exact amount and the last date to pay;</li>
                    <li>says the lender will withdraw the arbitration, and any court recovery case, once you pay;</li>
                    <li>asks for payment only into the lender&apos;s own loan account; and</li>
                    <li>promises a No Due Certificate and an update to the credit bureaus.</li>
                  </ul>
                  <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
                    A settled loan shows as &quot;Settled&quot; on your credit report, not &quot;Closed&quot;. Compare the process for a <Link href="/personal-loan-settlement" className={linkClass}>personal loan</Link> and a <Link href="/credit-card-settlement" className={linkClass}>credit card</Link>, and check <Link href="/how-to-know-if-the-settlement-letter-is-valid" className={linkClass}>whether a settlement letter is valid</Link>.
                  </p>
                </section>

                <section id="real-or-fake" className={section}>
                  <h2 className={h2}>Is the Arbitration Notice Real or Fake?</h2>
                  <p className={para}>
                    Do not judge it only by how it arrived. Some lenders use online arbitration platforms, so a genuine notice can come by email. Check the contents instead.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                    <div className="border border-gray-200 rounded-xl p-4 md:p-6">
                      <h3 className={h3}>Signs it is genuine</h3>
                      <ul className={list}>
                        <li>It names the lender, your account number and the arbitration clause in your agreement.</li>
                        <li>It names an arbitrator or institution you can contact.</li>
                        <li>The bank confirms it when you call the number on its own website or your card.</li>
                      </ul>
                    </div>
                    <div className="border border-gray-200 rounded-xl p-4 md:p-6">
                      <h3 className={h3}>Warning signs</h3>
                      <ul className={list}>
                        <li>It threatens immediate arrest or a police visit.</li>
                        <li>It asks for money into a person&apos;s account or UPI ID.</li>
                        <li>It gives no account number, clause or arbitrator&apos;s name.</li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-base md:text-lg text-gray-700 mt-4 mb-0">
                    If you are unsure, treat it as real until it is checked. The time limits run either way.
                  </p>
                </section>

                <section id="by-bank" className={section}>
                  <h2 className={h2}>Arbitration Notices by Bank</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
                    {banks.map((b) => (
                      <Link key={b.href} href={b.href} className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm md:text-base text-gray-800 hover:border-[#D2A02A] transition-colors">
                        {b.name} arbitration
                      </Link>
                    ))}
                  </div>
                  <p className="text-base text-gray-700 mt-4 mb-0">
                    For card dues, read <Link href="/credit-card-arbitration-notice-from-bank" className={linkClass}>credit card arbitration notices</Link>.
                  </p>
                </section>

                <section id="near-me" className={section}>
                  <h2 className={h2}>Bank Arbitration Advocate Near Me</h2>
                  <p className={para}>
                    Your advocate does not have to be in your city for the reply, which goes in writing. If the hearing is fixed far away, you can ask in writing for a video hearing. A court challenge may need an advocate in that city, so ask who will attend.
                  </p>
                  <div className="bg-[#FAF8F5] border border-[#D2A02A]/40 rounded-xl p-4 md:p-6 mb-5">
                    <p className="text-base text-gray-800 m-0">
                      <strong>AMA Legal Solutions, Gurugram.</strong> 2493AP, Block G, Sushant Lok 2, Sector 57, Gurugram 122011. Open every day, 10 am to 7:30 pm. Clients elsewhere in India are served by phone and WhatsApp.
                    </p>
                  </div>
                  <p className={para}>
                    AMA Legal Solutions is a law firm founded by <Link href="/who-is-anuj-anand-malik" className={linkClass}>advocate Anuj Anand Malik</Link>. It acts for borrowers in arbitration, bank notices and <Link href="/loan-settlement-lawyers" className={linkClass}>loan settlement</Link>. You can read <Link href="/ama-legal-solutions-reviews" className={linkClass}>client reviews</Link> before you call.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#D2A02A] text-black font-semibold text-base hover:bg-[#b88a22] transition-colors">
                      Send your notice on WhatsApp
                    </a>
                    <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-gray-400 text-gray-900 font-semibold text-base hover:border-[#D2A02A] transition-colors">
                      Get a call back from an associate
                    </Link>
                  </div>
                </section>

                <section id="faqs" className={section}>
                  <h2 className={h2}>Bank Arbitration Notice: Frequently Asked Questions</h2>
                  <div className="divide-y divide-gray-200">
                    {faqs.map((f) => (
                      <div key={f.question} className="py-5 first:pt-0 last:pb-0">
                        <h3 className="text-base md:text-xl font-bold text-gray-900 mb-2">{f.question}</h3>
                        <p className="text-base md:text-lg text-gray-700 leading-relaxed m-0">{f.answer}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-6 mb-0">
                    This page is general information, not advice on your case.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
