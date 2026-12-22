import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import InteractiveLeadFunnel from "@/components/InteractiveLeadFunnel";
import ResponsiveTable from "@/components/ResponsiveTable";
import { RBI } from "@/data/rbiSources";

const SITE = "https://www.amalegalsolutions.com";
const PAGE_URL = `${SITE}/credit-card-settlement-process-india`;
const PAGE_TITLE = "RBI Guidelines for Credit Card Settlement (2026 Rules)";
const PAGE_DESCRIPTION =
  "RBI's current rules on credit card settlement: who decides, the 12-month wait for new credit, credit report updates and recovery calls, with sources.";
const LAST_UPDATED = "2026-12-22";
const LAST_UPDATED_TEXT = "22 December 2026";

const linkClass = "text-[#9A6F0B] font-semibold underline decoration-[#D2A02A]/50 underline-offset-2 hover:decoration-[#D2A02A]";
const Src = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}</a>
);

const settlementRules: ReactNode[][] = [
  ["Who decides", "The bank. Settlement is not available to borrowers as a matter of right.", <Src key="s" href={RBI.settlement}>Stressed Assets Directions, para 88</Src>],
  ["The bank's policy", "Every bank must have a board-approved settlement policy, with conditions such as how old the default must be.", <Src key="s" href={RBI.settlement}>Para 12</Src>],
  ["Paying in instalments", "If the settlement is paid over more than three months, the bank must treat it as a restructured loan.", <Src key="s" href={RBI.settlement}>Para 90</Src>],
  ["New credit from the same bank", "The bank must wait at least 12 months. It can set a longer period.", <Src key="s" href={RBI.settlement}>Para 96</Src>],
  ["“Settled” on your credit report", "Used only when principal or interest was waived because you could not repay. A disputed charge must be shown as “disputed”, not “settled”.", <Src key="s" href={RBI.creditReport}>Credit Reporting Directions, para 12</Src>],
  ["Updating the credit bureau", "Within 30 days of settlement, if you had been reported as a defaulter.", <Src key="s" href={RBI.cards}>Credit Card Directions, para 36</Src>],
];

const billRules: ReactNode[][] = [
  ["Late fee and “past due” report", "Only after the payment is more than three days late.", <Src key="s" href={RBI.cards}>Credit Card Directions, para 23</Src>],
  ["Interest on fees and taxes", "Not allowed. Unpaid charges, levies and taxes cannot be added to the amount that earns interest.", <Src key="s" href={RBI.cards}>Para 23</Src>],
  ["Bad loan (NPA)", "When the minimum due is not fully paid within 90 days of the due date.", <Src key="s" href={RBI.npa}>Income Recognition Directions, para 42</Src>],
];

const recoveryRules: ReactNode[][] = [
  ["Calling hours", "No recovery calls before 8 am or after 7 pm. No threats, public shaming, or intrusion on family and friends.", <Src key="s" href={RBI.recovery}>Business Conduct Directions, para 445</Src>],
  ["Who the agent is", "The bank must give you the recovery agent's name and contact details as soon as the case is assigned.", <Src key="s" href={RBI.cards}>Credit Card Directions, para 38</Src>],
  ["Before a home visit (from 1 January 2027)", "The bank must send the agency's details at least one day before the first visit.", <Src key="s" href={RBI.recovery2027}>2026 Amendment, para 454L</Src>],
  ["Call recording (from 1 January 2027)", "Recovery calls must be recorded and kept for six months.", <Src key="s" href={RBI.recovery2027}>2026 Amendment, para 454P</Src>],
];

const faqs = [
  {
    question: "What are the RBI guidelines for credit card settlement?",
    answer:
      "RBI lets banks settle card dues under their own board-approved policy. The bank decides, not the borrower. After a settlement the bank must wait at least 12 months before giving that person new credit, and must update the credit bureau within 30 days.",
  },
  {
    question: "Does RBI fix a percentage for credit card settlement?",
    answer:
      "No. RBI's directions do not set any settlement percentage or minimum waiver. Each bank decides the amount case by case.",
  },
  {
    question: "Can I force my bank to settle by quoting RBI rules?",
    answer:
      "No. RBI says settlement is at the bank's discretion. You can insist on fair recovery conduct, a correct bill and correct credit reporting, and complain if the bank breaks those rules.",
  },
  {
    question: "Where can I complain if the bank breaks RBI's rules?",
    answer:
      "Complain to the bank in writing first. If it does not reply within 30 days, or the reply does not satisfy you, you can complain to the RBI Ombudsman within the next 90 days.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${PAGE_URL}#article`,
      "headline": "RBI Guidelines for Credit Card Settlement",
      "description": PAGE_DESCRIPTION,
      "mainEntityOfPage": PAGE_URL,
      "image": `${SITE}/services/3.png`,
      "inLanguage": "en-IN",
      "dateModified": LAST_UPDATED,
      "author": { "@id": `${SITE}/` },
      "publisher": { "@id": `${SITE}/` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE },
        { "@type": "ListItem", "position": 2, "name": "Credit Card Settlement", "item": `${SITE}/credit-card-settlement` },
        { "@type": "ListItem", "position": 3, "name": "RBI Guidelines", "item": PAGE_URL },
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
    type: "article",
    images: [{ url: "/services/3.png", width: 1200, height: 630, alt: "RBI guidelines for credit card settlement" }],
  },
};

const h2 = "text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-5";
const para = "text-base md:text-lg leading-relaxed mb-4 text-gray-700";
const list = "list-disc pl-5 space-y-2.5 text-base md:text-lg leading-relaxed text-gray-700";

export default function RbiCreditCardSettlementGuidelinesPage() {
  return (
    <>
      {/* Plain script tag so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        <div className="bg-[#F6F1E6] border-b border-[#30261C]/10">
          <div className="container mx-auto px-4 pt-28 pb-10 md:pt-40 md:pb-14 text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight text-[#30261C]">
              RBI Guidelines for Credit Card Settlement
            </h1>
            <p className="text-base md:text-xl max-w-3xl mx-auto text-[#554E45] mb-0">
              The rules banks must follow on settlement, credit reports and recovery, in plain words with RBI&apos;s paragraph numbers.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-[1000px] py-8">
          <Breadcrumbs
            items={[
              { label: "Credit Card Settlement", href: "/credit-card-settlement" },
              { label: "RBI Guidelines", href: "/credit-card-settlement-process-india" },
            ]}
          />

          <div className="bg-white p-4 md:p-12 rounded-2xl shadow-sm space-y-10 md:space-y-14">
            <section id="summary">
              <h2 className={h2}>What Does RBI Say About Credit Card Settlement?</h2>
              <p className="text-base md:text-lg leading-relaxed mb-4 text-gray-800 font-medium bg-[#FAF8F5] p-4 md:p-5 rounded-xl border-l-4 border-[#D2A02A]">
                RBI allows banks to settle credit card dues for less than the full amount, but <Src href={RBI.settlement}>it is the bank&apos;s decision, not a borrower&apos;s right</Src>. RBI sets no settlement percentage. After a settlement, the bank must wait at least 12 months before lending to that person again.
              </p>
              <p className="text-sm text-gray-500 mb-0">
                Last updated: {LAST_UPDATED_TEXT}. These are the directions for commercial banks, issued in November 2025 and amended since. Finance companies (NBFCs) such as SBI Card have their own set.
              </p>
            </section>

            <section id="settlement-rules">
              <h2 className={h2}>RBI Rules on Settling a Card</h2>
              <ResponsiveTable caption="RBI rules on credit card settlement" head={["Topic", "What RBI says", "Source"]} rows={settlementRules} />
              <p className="text-base md:text-lg text-gray-700 mt-5 mb-0">
                For the steps, bank contacts and when to avoid settling, read our guide to <Link href="/credit-card-settlement" className={linkClass}>credit card settlement in India</Link>.
              </p>
            </section>

            <InteractiveLeadFunnel preset="credit-card" />

            <section id="bill-rules">
              <h2 className={h2}>RBI Rules on Your Unpaid Bill</h2>
              <ResponsiveTable caption="RBI rules on unpaid credit card bills" head={["Topic", "What RBI says", "Source"]} rows={billRules} />
            </section>

            <section id="recovery-rules">
              <h2 className={h2}>RBI Rules on Recovery Calls and Visits</h2>
              <ResponsiveTable caption="RBI rules on credit card recovery" head={["Topic", "What RBI says", "Source"]} rows={recoveryRules} />
            </section>

            <section id="not-covered">
              <h2 className={h2}>What RBI Does Not Promise</h2>
              <p className={para}>These claims are common online, but RBI&apos;s directions do not say them:</p>
              <ul className={list}>
                <li>That a bank must accept your settlement offer.</li>
                <li>That a fixed share of the dues, such as half, will be waived.</li>
                <li>That legal action stops while you negotiate. Deadlines on <Link href="/loan-settlement-lawyers#notice-deadlines" className={linkClass}>legal notices</Link> keep running.</li>
                <li>That any settlement company is approved by RBI.</li>
              </ul>
            </section>

            <section id="faqs">
              <h2 className={h2}>Frequently Asked Questions</h2>
              <div className="divide-y divide-gray-200">
                {faqs.map((f) => (
                  <div key={f.question} className="py-5 first:pt-0 last:pb-0">
                    <h3 className="text-base md:text-xl font-bold text-gray-900 mb-2">{f.question}</h3>
                    <p className="text-base md:text-lg text-gray-700 leading-relaxed m-0">{f.answer}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-6 mb-0">
                Complaint time limits are from <Src href={RBI.ombudsman}>RBI&apos;s Ombudsman FAQ</Src>. This page is general information, not advice on your case.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
