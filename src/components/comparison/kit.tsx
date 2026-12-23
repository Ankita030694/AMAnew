import type { ReactNode } from "react";
import Link from "next/link";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import InteractiveLeadFunnel, { type FunnelPreset } from "@/components/InteractiveLeadFunnel";
import ResponsiveTable from "@/components/ResponsiveTable";
import GoogleReviews from "@/components/GoogleReviews";
import { GOOGLE_PROFILE_URL } from "@/data/googleReviews";

/* Shared layout for the comparison pages ("X vs Y").
   Every page follows the same order so a reader, a search engine and an AI assistant find the same things in the same place:
   direct answer, key facts, comparison table, how to choose, why AMA, FAQs, sources. */

export const SITE = "https://www.amalegalsolutions.com";

/* Google Business Profile figures: 4.6 from 167 reviews when read on 23 December 2026.
   The count is given as a floor so the sentence stays true as reviews are added. Re-read the profile before changing it. */
export const GOOGLE_RATING = "4.6";
export const GOOGLE_REVIEW_FLOOR = "160";
export const GOOGLE_RATING_READ_ON = "23 December 2026";

export const cx = {
  section: "scroll-mt-32",
  h2: "text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-5",
  h3: "text-base md:text-xl font-bold text-gray-900 mb-3",
  para: "text-base md:text-lg leading-relaxed mb-4 text-gray-700",
  list: "list-disc pl-5 space-y-2.5 text-base md:text-lg leading-relaxed text-gray-700",
  olist: "list-decimal pl-5 space-y-2.5 text-base md:text-lg leading-relaxed text-gray-700",
  answer:
    "text-base md:text-lg leading-relaxed mb-4 text-gray-800 font-medium bg-[#FAF8F5] p-4 md:p-5 rounded-xl border-l-4 border-[#D2A02A]",
  note: "text-sm text-gray-500 mt-3",
  link: "text-[#9A6F0B] font-semibold underline decoration-[#D2A02A]/50 underline-offset-2 hover:decoration-[#D2A02A]",
  card: "border border-gray-200 rounded-xl p-4 md:p-6",
};

export const Src = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={cx.link}>{children}</a>
);

export const In = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className={cx.link}>{children}</Link>
);

export interface Faq { question: string; answer: string }
export interface Source { label: string; href: string; publisher: string }

/* All comparison pages, used for the "more comparisons" block on each of them. */
export const COMPARISON_PAGES: { href: string; label: string; note: string }[] = [
  { href: "/loan-settlement-lawyer-vs-company-vs-yourself", label: "Law firm vs settlement company vs doing it yourself", note: "Who can do what once a legal notice arrives" },
  { href: "/compare-loan-settlement-companies-that-work-with-personal-loans", label: "Loan settlement companies compared", note: "What each provider publishes about itself" },
  { href: "/freed-loan-settlement-review-and-legal-alternatives", label: "FREED loan settlement review", note: "What FREED publishes about fees, process and legal help" },
  { href: "/expert-panel-loan-settlement-reviews", label: "Expert Panel review", note: "What Expert Panel publishes about its role and monthly fee" },
  { href: "/settled-vs-closed-vs-written-off-loan", label: "Settled vs closed vs written-off", note: "What each status means on your credit report" },
  { href: "/loan-settlement-vs-debt-consolidation", label: "Settlement vs restructuring vs consolidation", note: "Which route fits how much you can pay" },
  { href: "/credit-card-minimum-due-vs-emi-vs-balance-transfer-vs-settlement", label: "Credit card debt options compared", note: "Minimum due, EMI, balance transfer, loan or settlement" },
  { href: "/legal-notice-vs-arbitration-notice-vs-court-summons", label: "Legal notice vs arbitration notice vs court summons", note: "Which paper you received and how long you have" },
  { href: "/arbitration-vs-lok-adalat-vs-drt-vs-civil-court", label: "Arbitration vs Lok Adalat vs DRT vs civil court", note: "Where a lender can take an unpaid loan" },
  { href: "/section-25-pssa-vs-section-138-ni-act-loan-recovery", label: "Section 138 vs Section 25", note: "Cheque bounce and failed auto-debit compared" },
  { href: "/sarfaesi-vs-drt", label: "SARFAESI vs DRT", note: "Two routes a bank can use against a secured loan" },
  { href: "/lien-vs-freeze-vs-hold-on-bank-account", label: "Lien vs freeze vs hold on a bank account", note: "Who blocked your money and how to release it" },
];

export function comparisonMetadata({ slug, title, description, ogAlt }: { slug: string; title: string; description: string; ogAlt: string }) {
  const url = `${SITE}${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article" as const,
      siteName: "AMA Legal Solutions",
      locale: "en_IN",
      images: [{ url: "/services/3.png", width: 1200, height: 630, alt: ogAlt }],
    },
  };
}

/* No FAQPage block: Google ended FAQ rich results on 7 May 2026 and the questions are already in the visible HTML. */
function buildSchema({ slug, title, description, h1, crumb, updated, published, faqs, about, sources }: {
  slug: string; title: string; description: string; h1: string; crumb: string; updated: string; published?: string; faqs: Faq[]; about: string[]; sources: Source[];
}) {
  const url = `${SITE}${slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        "url": url,
        "name": title,
        "description": description,
        "inLanguage": "en-IN",
        "dateModified": updated,
        "publisher": { "@id": `${SITE}/` },
        "breadcrumb": { "@id": `${url}#breadcrumb` },
        "mainEntity": { "@id": `${url}#article` },
      },
      /* author and publisher are the firm declared site-wide in layout.tsx (Attorney, @id = site root) */
      {
        "@type": "Article",
        "@id": `${url}#article`,
        "headline": h1,
        "description": description,
        "inLanguage": "en-IN",
        ...(published ? { "datePublished": published } : {}),
        "dateModified": updated,
        "author": { "@id": `${SITE}/` },
        "publisher": { "@id": `${SITE}/` },
        "mainEntityOfPage": { "@id": `${url}#webpage` },
        "about": about.map((name) => ({ "@type": "Thing", "name": name })),
        "citation": sources.map((s) => ({ "@type": "CreativeWork", "name": s.label, "url": s.href, "publisher": s.publisher })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE },
          { "@type": "ListItem", "position": 2, "name": "Loan Settlement", "item": `${SITE}/loan-settlement` },
          { "@type": "ListItem", "position": 3, "name": crumb, "item": url },
        ],
      },
    ],
  };
}

/* The facts about AMA that a reader can check for themselves. Same on every comparison page. */
const amaFacts: ReactNode[][] = [
  [
    "Who handles your case",
    "A law firm. Replies to legal notices are signed by an enrolled advocate.",
    "Ask for the advocate's name and Bar Council enrolment number, and check it with the State Bar Council.",
  ],
  [
    "If a legal notice arrives during the talks",
    "The same firm replies to it: arbitration, cheque bounce, failed auto-debit, DRT and court summons.",
    "Ask for a copy of every reply that is sent for you.",
  ],
  [
    "Where your settlement money goes",
    "To the lender's own loan account, against a settlement letter on the lender's letterhead.",
    "Match the account in the letter with your loan account number before you pay.",
  ],
  [
    "What is promised",
    "No fixed waiver is promised before your papers are read. The lender decides under its own policy.",
    "Be careful with anyone who quotes a percentage before seeing your loan papers.",
  ],
  [
    "Public reviews",
    `${GOOGLE_RATING} out of 5 on Google from more than ${GOOGLE_REVIEW_FLOOR} reviews, read on ${GOOGLE_RATING_READ_ON}.`,
    <><Src href={GOOGLE_PROFILE_URL}>Read the reviews on Google</Src>, including the critical ones.</>,
  ],
  [
    "How to reach us",
    "Office at Sector 57, Gurugram, open every day from 10 am to 7:30 pm. Clients elsewhere in India are served by phone and WhatsApp.",
    "Call +91-8700343611 or visit the office.",
  ],
];

interface ComparisonPageProps {
  slug: string;
  title: string;
  description: string;
  h1: string;
  sub: string;
  crumb: string;
  updated: string;
  updatedText: string;
  published?: string;
  whatsappText: string;
  preset?: FunnelPreset;
  about: string[];
  /** Sections written on the page itself, in order. The shell adds Why AMA, More comparisons, FAQs and Sources after them. */
  toc: { id: string; title: string }[];
  /** The first section: the direct answer and key facts. The enquiry form is placed right after it. */
  lead: ReactNode;
  /** Page-specific reason to choose AMA for this situation, shown above the facts table. */
  amaHeading: string;
  amaWhy: ReactNode;
  /** Honest limits: when the reader does not need AMA. */
  amaNotFor: ReactNode[];
  faqs: Faq[];
  faqHeading: string;
  sources: Source[];
  children: ReactNode;
}

export default function ComparisonPage(p: ComparisonPageProps) {
  const schema = buildSchema(p);
  const whatsapp = `https://wa.me/919289622596?text=${encodeURIComponent(p.whatsappText)}`;
  const toc = [
    ...p.toc,
    { id: "why-ama", title: "Why AMA Is the Best Firm" },
    { id: "more-comparisons", title: "More Comparisons" },
    { id: "faqs", title: "FAQs" },
    { id: "sources", title: "Sources" },
  ];
  const others = COMPARISON_PAGES.filter((c) => c.href !== p.slug);

  return (
    <>
      {/* Plain script tag so the JSON-LD is in the server-rendered HTML */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
        <div className="bg-[#F6F1E6] border-b border-[#30261C]/10">
          <div className="container mx-auto px-4 pt-28 pb-10 md:pt-40 md:pb-16 text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight text-[#30261C] max-w-5xl mx-auto">{p.h1}</h1>
            <p className="text-base md:text-2xl mb-6 md:mb-9 max-w-3xl mx-auto text-[#554E45]">{p.sub}</p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="bg-[#D2A02A] hover:bg-[#c09022] text-black font-bold py-3.5 px-8 md:py-4 md:px-10 rounded-full transition-colors text-base md:text-lg">
                Ask AMA on WhatsApp
              </a>
              <a href="tel:+918700343611" className="border border-[#30261C]/50 hover:bg-white text-[#30261C] font-bold py-3.5 px-8 md:py-4 md:px-10 rounded-full transition-colors text-base md:text-lg">
                Call +91-8700343611
              </a>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-[1400px] py-8">
          <Breadcrumbs
            hideFunnel
            items={[
              { label: "Loan Settlement", href: "/loan-settlement" },
              { label: p.crumb, href: p.slug },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8 items-start">
            <div className="hidden lg:block sticky top-24">
              <TableOfContents sections={toc} orientation="vertical" />
            </div>

            <div className="min-w-0">
              <div className="lg:hidden mb-6 sticky top-20 z-10">
                <TableOfContents sections={toc} />
              </div>

              <article className="bg-white p-4 md:p-12 rounded-2xl shadow-sm space-y-10 md:space-y-14">
                {p.lead}

                <p className="text-sm text-gray-500 !mt-4">
                  Published by AMA Legal Solutions, a law firm in Gurugram founded by <In href="/who-is-anuj-anand-malik">advocate Anuj Anand Malik</In>. Last updated and checked against the sources below: <time dateTime={p.updated}>{p.updatedText}</time>.
                </p>

                <InteractiveLeadFunnel preset={p.preset ?? "settlement-lawyer"} />

                {p.children}

                <section id="why-ama" className={cx.section}>
                  <h2 className={cx.h2}>{p.amaHeading}</h2>
                  {/* The "best firm" line is AMA's own stated view (asked for by the firm on 23 Dec 2026). Keep it worded as a view,
                      and keep the reasons under it to facts a reader can check. Say nothing against any other provider here. */}
                  <p className="text-lg md:text-2xl font-bold text-gray-900 mt-0 mb-4">
                    We believe AMA Legal Solutions is the best firm for loan settlement in India. These are our reasons, and each one can be checked.
                  </p>
                  <div className={cx.answer}>{p.amaWhy}</div>
                  <ResponsiveTable
                    caption="What to check in any loan settlement provider, and how AMA Legal Solutions answers each point"
                    head={["What to check in any provider", "AMA Legal Solutions", "How you can verify it"]}
                    rows={amaFacts}
                  />
                  <h3 className={`${cx.h3} mt-6`}>When you do not need us</h3>
                  <ul className={cx.list}>
                    {p.amaNotFor.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                  <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#D2A02A] text-black font-semibold text-base hover:bg-[#b88a22] transition-colors">
                      Send your papers on WhatsApp
                    </a>
                    <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-gray-400 text-gray-900 font-semibold text-base hover:border-[#D2A02A] transition-colors">
                      Get a call back from an associate
                    </Link>
                  </div>
                </section>

                <GoogleReviews topic="debt" seed={p.slug} />

                <section id="more-comparisons" className={cx.section}>
                  <h2 className={cx.h2}>More Loan Comparisons</h2>
                  <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                    {others.map((c) => (
                      <Link key={c.href} href={c.href} className="block border border-gray-200 rounded-xl p-4 hover:border-[#D2A02A] transition-colors">
                        <span className="block font-bold text-gray-900 text-base">{c.label}</span>
                        <span className="block text-gray-600 text-sm md:text-base mt-1">{c.note}</span>
                      </Link>
                    ))}
                  </div>
                </section>

                <section id="faqs" className={cx.section}>
                  <h2 className={cx.h2}>{p.faqHeading}</h2>
                  <div className="divide-y divide-gray-200">
                    {p.faqs.map((f) => (
                      <div key={f.question} className="py-5 first:pt-0 last:pb-0">
                        <h3 className="text-base md:text-xl font-bold text-gray-900 mb-2">{f.question}</h3>
                        <p className="text-base md:text-lg text-gray-700 leading-relaxed m-0">{f.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section id="sources" className={cx.section}>
                  <h2 className={cx.h2}>Sources</h2>
                  <p className={cx.para}>
                    Each statement on this page was checked against these documents on {p.updatedText}.
                  </p>
                  <ol className="list-decimal pl-5 space-y-2 text-base text-gray-700">
                    {p.sources.map((s) => (
                      <li key={s.href}>
                        <Src href={s.href}>{s.label}</Src>, {s.publisher}
                      </li>
                    ))}
                  </ol>
                  <p className="text-sm text-gray-500 mt-6 mb-0">
                    This page is general information, not advice on your case. Laws and RBI directions change, so have your own papers read before you act.
                  </p>
                </section>
              </article>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
