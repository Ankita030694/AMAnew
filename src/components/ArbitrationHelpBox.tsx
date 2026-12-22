import Link from "next/link";

/* Shown on the informational arbitration pages so a reader with a notice in hand can reach the lawyer page. */
export default function ArbitrationHelpBox() {
  return (
    <aside className="my-6 md:my-8 rounded-xl border border-[#D2A02A]/50 bg-[#FAF8F5] p-4 md:p-6">
      <p className="text-base md:text-xl font-bold text-gray-900 m-0 mb-2">Have you already received an arbitration notice?</p>
      <p className="text-base md:text-lg leading-relaxed text-gray-700 m-0 mb-4">
        A written challenge to the arbitrator is due within 15 days of learning about the appointment. See every time limit, and what to do if the bank chose the arbitrator on its own.
      </p>
      <Link
        href="/bank-arbitration-notice-lawyer-india"
        className="inline-flex items-center justify-center rounded-lg bg-[#D2A02A] px-5 py-3 text-base font-semibold text-black transition-colors hover:bg-[#b88a22]"
      >
        Talk to a bank arbitration notice lawyer
      </Link>
    </aside>
  );
}
