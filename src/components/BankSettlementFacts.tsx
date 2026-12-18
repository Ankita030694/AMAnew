import type { ReactNode } from "react";

export interface BankSettlementFact {
  heading: string;
  body: ReactNode;
}

interface BankSettlementFactsProps {
  // Anchor id, also used by the page's table of contents
  id: string;
  heading: string;
  intro?: ReactNode;
  facts: BankSettlementFact[];
  // Month the bank-specific facts were last checked against the bank's own pages, e.g. "December 2026"
  checkedOn: string;
}

// Bank-specific facts block for the bank settlement hubs. The content is written per bank in the page
// itself; this component only keeps the layout consistent.
export default function BankSettlementFacts({ id, heading, intro, facts, checkedOn }: BankSettlementFactsProps) {
  return (
    <section id={id} className="container mx-auto px-4 py-12 max-w-4xl scroll-mt-32">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{heading}</h2>
      {intro && <div className="text-base md:text-lg leading-relaxed text-gray-700 mb-6">{intro}</div>}
      <div className="space-y-6">
        {facts.map((fact) => (
          <div key={fact.heading} className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
            <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3">{fact.heading}</h3>
            <div className="space-y-3 text-base md:text-lg leading-relaxed text-gray-700">{fact.body}</div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-gray-500">
        Bank details on this page were last checked in {checkedOn}. Banks change scheme terms and dates without
        notice, so confirm them with the bank before you act.
      </p>
    </section>
  );
}
