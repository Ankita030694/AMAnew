import Link from "next/link";
import ResponsiveTable from "@/components/ResponsiveTable";

/* Time limits under the Arbitration and Conciliation Act, 1996 (as amended), checked on 22 December 2026.
   Keep in step with the fuller table on /bank-arbitration-notice-lawyer-india. */
const ACT = "https://indiankanoon.org/doc/1306164/";
const linkClass = "text-[#9A6F0B] font-semibold underline decoration-[#D2A02A]/50 underline-offset-2 hover:decoration-[#D2A02A]";

const rows = [
  [
    "A notice saying arbitration is starting",
    <><strong>30 days</strong> from receiving it to agree on an arbitrator (Section 11)</>,
    "Reply in writing. Say whether you accept the arbitrator and dispute any wrong amount.",
  ],
  [
    "A letter or email naming the arbitrator",
    <><strong>15 days</strong> from learning about the appointment to challenge it (Section 13)</>,
    "Send the objection to both the lender and the arbitrator.",
  ],
  [
    "The lender's claim papers",
    <><strong>The date the arbitrator sets</strong></>,
    "File your defence with proof of what you have paid.",
  ],
  [
    "An order freezing your account",
    <><strong>No waiting period.</strong> It works like a court order (Section 17)</>,
    "Ask the arbitrator to lift it, or appeal to the court (Section 37).",
  ],
  [
    "An award (the final decision)",
    <><strong>3 months</strong> from receiving it. The court can add <strong>30 days</strong> for a good reason (Section 34)</>,
    "File the challenge and ask separately for a stay (Section 36).",
  ],
];

export default function ArbitrationTimeLimits({ lender }: { lender: string }) {
  return (
    <>
      <ResponsiveTable
        caption={`Time limits when you receive an arbitration notice from ${lender}`}
        head={["What you received", "Your time limit", "What to do first"]}
        rows={rows}
      />
      <p className="text-sm md:text-base leading-relaxed text-gray-600 mt-4 mb-0">
        Based on the <a href={ACT} target="_blank" rel="noopener noreferrer" className={linkClass}>Arbitration and Conciliation Act, 1996</a>, as amended, checked on 22 December 2026. Your agreement can set its own procedure, so read the notice and the agreement together. For the 2026 court rulings, see our <Link href="/bank-arbitration-notice-lawyer-india" className={linkClass}>bank arbitration notice lawyer</Link> page.
      </p>
    </>
  );
}
