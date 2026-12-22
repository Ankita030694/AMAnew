import type { ReactNode } from "react";
import Link from "next/link";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import StateGrid from "@/components/StateGrid";
import ResponsiveTable from "@/components/ResponsiveTable";
import type { CreditCardBank } from "@/data/creditCardBanks";
import { RBI } from "@/data/rbiSources";
import { resolveConsolidatedPath } from "@/lib/consolidation";

const SITE = "https://www.amalegalsolutions.com";
const LAST_UPDATED = "2026-12-22";
const LAST_UPDATED_TEXT = "22 December 2026";

const linkClass = "text-[#9A6F0B] font-semibold underline decoration-[#D2A02A]/50 underline-offset-2 hover:decoration-[#D2A02A]";
const Src = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}</a>
);

const section = "scroll-mt-32";
const h2 = "text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-5";
const para = "text-base md:text-lg leading-relaxed mb-4 text-gray-700";
const list = "list-disc pl-5 space-y-2.5 text-base md:text-lg leading-relaxed text-gray-700";
const note = "text-sm md:text-base text-gray-600 mt-4 mb-0";

const rbiRules: ReactNode[][] = [
  ["Settlement", "The bank decides. It is not a borrower's right.", <Src key="s" href={RBI.settlement}>Para 88</Src>],
  ["Bad loan (NPA)", "When the minimum due is not fully paid within 90 days of the due date.", <Src key="s" href={RBI.npa}>Para 42</Src>],
  ["Paying in instalments", "A settlement paid over more than three months is treated as a restructured loan.", <Src key="s" href={RBI.settlement}>Para 90</Src>],
  ["New credit after settling", "The same bank must wait at least 12 months.", <Src key="s" href={RBI.settlement}>Para 96</Src>],
  ["Recovery calls", "Only between 8 am and 7 pm, without threats or public shaming.", <Src key="s" href={RBI.recovery}>Para 445</Src>],
];

const getFaqs = (bank: string) => [
  {
    question: `Should I stop paying my ${bank} credit card to get a settlement?`,
    answer:
      "No. Missing payments on purpose adds interest and late fees, damages your credit report and can bring legal notices, and the bank can still refuse to settle. If you can pay, even through EMIs, that is the better route.",
  },
  {
    question: `Can ${bank} refuse to settle my credit card?`,
    answer:
      "Yes. RBI's directions say a settlement is not available to borrowers as a matter of right. The bank decides, based on its own policy.",
  },
  {
    question: `What settlement percentage does ${bank} accept?`,
    answer:
      "There is no official percentage. The offer depends on how old the default is, your proof of hardship, how much of the bill is interest and fees, and how soon you can pay.",
  },
  {
    question: `How long after default can I ask ${bank} for a settlement?`,
    answer:
      "You can ask at any time, but it becomes realistic once the account is a bad loan (NPA). That happens when the minimum due is not fully paid within 90 days of the due date. Each bank sets its own conditions after that.",
  },
  {
    question: `Can ${bank} recovery agents contact my family or office?`,
    answer:
      "They must not threaten you, shame you in public or intrude on the privacy of your family, referees and friends. If that happens, keep proof and complain to the bank in writing. If it does not reply within 30 days, you can go to the RBI Ombudsman.",
  },
  {
    question: `Can ${bank} file a criminal case for unpaid credit card dues?`,
    answer:
      "Not for being unable to pay, because unpaid card dues are a civil matter. A bounced cheque or failed auto-debit can lead to a criminal complaint if you ignore the notice, and so can fraud.",
  },
  {
    question: `Do I need a lawyer to settle a ${bank} credit card?`,
    answer:
      "No. You can settle it yourself. A lawyer helps when you have received a legal or arbitration notice, the amount is large, or you dispute the bill.",
  },
];

/* One page for every bank, and for each bank in each state. Bank-specific facts come only from creditCardBanks. */
export default function BankSettlementTemplate({ bank, state }: { bank: CreditCardBank; state?: { name: string; slug: string } }) {
  const { name, slug, cardTerms, uniqueBankStrategy } = bank;
  const issuer = cardTerms?.issuer ?? name;
  const heading = `${name} Credit Card Settlement${state ? ` in ${state.name}` : ""}`;
  const bankPath = `/credit-card-settlement/${slug}`;
  const pageUrl = `${SITE}${bankPath}${state ? `/${state.slug}` : ""}`;
  const whatsappHref = `https://wa.me/919289622596?text=${encodeURIComponent(`Hi, I need help with my ${name} credit card dues.`)}`;
  const faqs = getFaqs(name);

  const crumbs = [
    { label: "Credit Card Settlement", href: "/credit-card-settlement" },
    { label: name, href: resolveConsolidatedPath(bankPath) },
    ...(state ? [{ label: state.name, href: `${bankPath}/${state.slug}` }] : []),
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        "headline": heading,
        "description": `When ${name} may settle credit card dues, the RBI rules that apply, and what to check before you pay.`,
        "mainEntityOfPage": pageUrl,
        "image": `${SITE}/services/3.png`,
        "inLanguage": "en-IN",
        "dateModified": LAST_UPDATED,
        "author": { "@id": `${SITE}/` },
        "publisher": { "@id": `${SITE}/` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        "itemListElement": [{ label: "Home", href: "" }, ...crumbs].map((c, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": c.label,
          "item": `${SITE}${c.href}`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faqs`,
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.question,
          "acceptedAnswer": { "@type": "Answer", "text": f.answer },
        })),
      },
    ],
  };

  const termsRows: ReactNode[][] = cardTerms
    ? [
        ["Interest on unpaid dues", <Src key="rate" href={cardTerms.url}>{cardTerms.interest} a month</Src>],
        ["Where to complain in writing", <span key="contact" className="break-words [overflow-wrap:anywhere]">{cardTerms.contact}</span>],
        ...(cardTerms.setOff
          ? [[`Money in your ${issuer} account`, "The terms let the bank take unpaid card dues from other accounts you hold with it."]]
          : []),
      ]
    : [];

  const tocSections = [
    { id: "understanding-debt", title: `Can ${name} Settle?` },
    ...(cardTerms ? [{ id: "card-terms", title: "Interest and Contact" }] : []),
    { id: "legal-framework", title: "RBI Rules" },
    { id: "step-by-step-process", title: "Settlement Steps" },
    { id: "dealing-with-recovery-agents", title: "Calls and Notices" },
    { id: "post-settlement", title: "After You Settle" },
    { id: "faqs", title: "FAQs" },
  ];

  return (
    <>
      {/* Plain script tag so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        <div className="bg-[#F6F1E6] border-b border-[#30261C]/10">
          <div className="container mx-auto px-4 pt-28 pb-10 md:pt-40 md:pb-16 text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight text-[#30261C]">{heading}</h1>
            <p className="text-base md:text-xl mb-6 md:mb-9 max-w-3xl mx-auto text-[#554E45]">
              When the bank may accept less, what to check before you pay, and how to answer a legal notice.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#D2A02A] hover:bg-[#c09022] text-black font-bold py-3.5 px-8 md:py-4 md:px-10 rounded-full transition-colors text-base md:text-lg"
              >
                Ask about your card on WhatsApp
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
          {/* Breadcrumbs also adds the lead form below itself on these routes */}
          <Breadcrumbs items={crumbs} />

          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8 items-start">
            <div className="hidden lg:block sticky top-24">
              <TableOfContents sections={tocSections} orientation="vertical" />
            </div>

            <div className="min-w-0">
              <div className="lg:hidden mb-6 sticky top-20 z-10">
                <TableOfContents sections={tocSections} />
              </div>

              <div className="bg-white p-4 md:p-12 rounded-2xl shadow-sm space-y-10 md:space-y-14">
                <section id="understanding-debt" className={section}>
                  <h2 className={h2}>Can You Settle {name} Credit Card Debt?</h2>
                  <p className="text-base md:text-lg leading-relaxed mb-4 text-gray-800 font-medium bg-[#FAF8F5] p-4 md:p-5 rounded-xl border-l-4 border-[#D2A02A]">
                    You can ask {name} to accept less than the full credit card dues, but it can say no. RBI&apos;s directions say settlement is <Src href={RBI.settlement}>not available to borrowers as a matter of right</Src>. It suits people who cannot repay even through EMIs, because the account is then reported as &quot;Settled&quot; and new credit becomes harder to get.
                  </p>
                  <p className={para}>
                    <strong>Do not stop paying just to get a settlement.</strong> Interest and late fees keep adding up, and there is no promise of a waiver at the end. If you can manage EMIs, ask {name} for those first.
                  </p>
                  <p className="text-sm text-gray-500 mb-0">Last updated: {LAST_UPDATED_TEXT}.</p>
                </section>

                {cardTerms && (
                  <section id="card-terms" className={section}>
                    <h2 className={h2}>What {issuer}&apos;s Card Terms Say</h2>
                    <ResponsiveTable caption={`Key points from ${issuer}'s credit card terms`} head={["Topic", "What the terms say"]} rows={termsRows} />
                    {uniqueBankStrategy && <p className="text-base md:text-lg leading-relaxed text-gray-700 mt-5 mb-0">{uniqueBankStrategy}</p>}
                    <p className={note}>
                      From <Src href={cardTerms.url}>{issuer}&apos;s published card terms</Src>, checked on {LAST_UPDATED_TEXT}. Rates differ by card and can change, so check your latest statement.
                    </p>
                  </section>
                )}

                <section id="legal-framework" className={section}>
                  <h2 className={h2}>RBI Rules on Credit Card Settlement</h2>
                  <ResponsiveTable caption="RBI rules that apply when a credit card is settled" head={["Topic", "What RBI says", "Source"]} rows={rbiRules} />
                  <p className={note}>
                    These rules are for commercial banks. Small finance banks, and card companies such as SBI Card, follow RBI&apos;s separate directions, so details can differ. See all the <Link href="/credit-card-settlement-process-india" className={linkClass}>RBI guidelines for credit card settlement</Link>.
                  </p>
                </section>

                <section id="step-by-step-process" className={section}>
                  <h2 className={h2}>How to Settle {name} Credit Card Dues, Step by Step</h2>
                  <ol className="list-decimal pl-5 space-y-3 text-base md:text-lg leading-relaxed text-gray-700 marker:font-bold marker:text-gray-900">
                    <li><strong>Check who issued the card.</strong> Some cards carry a bank&apos;s name but are issued by another company. The issuer named on your statement decides on the settlement.</li>
                    <li><strong>Ask for a break-up of the bill.</strong> Get spending, interest, late fees and GST separately.</li>
                    <li><strong>Explain what went wrong, with proof.</strong> A job loss letter, medical bills or business accounts help.</li>
                    <li><strong>Offer an amount you can really pay,</strong> in one go or within three months.</li>
                    <li><strong>Get the settlement letter before you pay.</strong> It should show your card, the amount, the last date and that the payment is full and final. See <Link href="/how-to-know-if-the-settlement-letter-is-valid" className={linkClass}>how to check the letter</Link>.</li>
                    <li><strong>Pay the card account directly,</strong> never an agent&apos;s personal account or UPI ID.</li>
                  </ol>
                </section>

                <section id="dealing-with-recovery-agents" className={section}>
                  <h2 className={h2}>{name} Recovery Calls and Legal Notices</h2>
                  <ul className={list}>
                    <li><strong>Calls:</strong> ask for the caller&apos;s name and agency, and keep messages and call records. If you are threatened, complain to the bank in writing and go to your local police station if you feel unsafe.</li>
                    <li><strong>Arbitration notice:</strong> reply within the time given, even while you negotiate. See <Link href="/credit-card-arbitration-notice-from-bank" className={linkClass}>what to do about an arbitration notice</Link>.</li>
                    <li><strong>Failed auto-debit notice:</strong> you have 15 days from receiving it to pay. See <Link href="/section-25-payment-and-settlement-act-legal-defense" className={linkClass}>Section 25 notices</Link>.</li>
                    <li><strong>Lok Adalat notice:</strong> this is a chance to settle on record, not a punishment. See <Link href="/special-lok-adalat-for-loan-settlement" className={linkClass}>how Lok Adalat works</Link>.</li>
                  </ul>
                </section>

                <section id="post-settlement" className={section}>
                  <h2 className={h2}>After You Settle</h2>
                  <ul className={list}>
                    <li>Collect the No Dues letter and keep it with the settlement letter and payment proof.</li>
                    <li>Check your credit report. RBI says the bank must update the credit bureau <Src href={RBI.cards}>within 30 days of settlement</Src>.</li>
                    <li>Expect new credit to be harder for some time, because other lenders can see the &quot;Settled&quot; remark.</li>
                  </ul>
                  <p className={note}>
                    Related: <Link href="/credit-card-settlement" className={linkClass}>credit card settlement in India</Link>, <Link href="/multiple-credit-card-loan-settlement" className={linkClass}>settling several cards</Link>, <Link href="/minimum-amount-due-in-credit-card-meaning" className={linkClass}>what the minimum amount due means</Link> and <Link href="/top-credit-card-banks-offering-settlement-india" className={linkClass}>other banks and settlement</Link>.
                  </p>
                </section>

                <section id="faqs" className={section}>
                  <h2 className={h2}>{name} Credit Card Settlement: Frequently Asked Questions</h2>
                  <div className="divide-y divide-gray-200">
                    {faqs.map((f) => (
                      <div key={f.question} className="py-5 first:pt-0 last:pb-0">
                        <h3 className="text-base md:text-xl font-bold text-gray-900 mb-2">{f.question}</h3>
                        <p className="text-base md:text-lg text-gray-700 leading-relaxed m-0">{f.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section id="about-ama" className={section}>
                  <h2 className={h2}>Get Help With Your {name} Card</h2>
                  <p className={para}>
                    AMA Legal Solutions is a law firm in Gurugram, open every day from 10 am to 7:30 pm. We help cardholders {state ? `in ${state.name}` : "across India"} by phone and WhatsApp. If you have a legal notice, see <Link href="/loan-settlement-lawyers" className={linkClass}>what a loan settlement lawyer does</Link>.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#D2A02A] text-black font-semibold text-base hover:bg-[#c09022] transition-colors">
                      Ask about your card on WhatsApp
                    </a>
                    <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-gray-400 text-gray-900 font-semibold text-base hover:border-[#D2A02A] transition-colors">
                      Get a call back from an associate
                    </Link>
                  </div>
                  <p className="text-sm text-gray-500 mt-6 mb-0">
                    AMA Legal Solutions is not part of {issuer} and does not speak for it. This page is general information, not advice on your case.
                  </p>
                </section>

                {!state && <StateGrid bankName={name} bankSlug={slug} />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
