"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  ArrowRight, 
  ArrowLeft,
  Phone, 
  Mail, 
  User, 
  AlertTriangle, 
  Scale, 
  Check,
  Clock,
  CheckCircle2,
  X
} from "lucide-react";
import PriorityCallbackOffer from "./PriorityCallbackOffer";
import { getRecentLead, markLeadFormEngaged, markLeadSubmitted } from "@/lib/leadCapturePolicy";
import { trackClarityEvent, trackLeadFormStarted, trackLeadSubmitted } from "@/lib/clarity";

export type FunnelPreset = 
  | "homepage" 
  | "calculator" 
  | "axis-bank" 
  | "payday-loans" 
  | "best-agencies" 
  | "lok-adalat"
  | "bank-settlement"
  | "employment-salary"
  | "recovery-harassment"
  | "bank-pl-cc"
  | "settlement-lawyer"
  | "credit-card"
  | "arbitration-notice";

// Big banks / card issuers whose structured settlement process we want leads for
const BANK_LENDERS: [RegExp, string][] = [
  [/hdfc/, "HDFC Bank"],
  [/(^|[-/])sbi([-/]|$)|state-bank/, "SBI"],
  [/icici/, "ICICI Bank"],
  [/axis/, "Axis Bank"],
  [/idfc/, "IDFC FIRST Bank"],
  [/kotak/, "Kotak Mahindra Bank"],
  [/indusind/, "IndusInd Bank"],
  [/(^|[-/])rbl([-/]|$)/, "RBL Bank"],
  [/yes-bank/, "Yes Bank"],
  [/au-small|au-bank/, "AU Small Finance Bank"],
  [/bank-of-baroda|(^|[-/])bob([-/]|$)/, "Bank of Baroda"],
  [/(^|[-/])pnb([-/]|$)|punjab-national/, "PNB"],
  [/citi/, "Citibank"],
  [/hsbc/, "HSBC"],
  [/standard-chartered/, "Standard Chartered"],
  [/federal-bank/, "Federal Bank"],
  [/canara/, "Canara Bank"],
  [/union-bank/, "Union Bank"],
  [/american-express|amex/, "American Express"],
  [/onecard|one-card/, "OneCard"],
];

export function getLenderFromPath(pathname: string | null): string | null {
  if (!pathname) return null;
  const path = pathname.toLowerCase();
  for (const [pattern, name] of BANK_LENDERS) {
    if (pattern.test(path)) return name;
  }
  return null;
}

interface InteractiveLeadFunnelProps {
  preset: FunnelPreset;
  className?: string;
  theme?: "light" | "dark";
  isModal?: boolean;
  onClose?: () => void;
  calculatorData?: {
    loanAmount?: number;
    interest?: number;
    penalty?: number;
    estimatedMin?: number;
    estimatedMax?: number;
    waiverPercent?: string;
    lenderType?: string;
    defaultStageLabel?: string;
    loanTypeLabel?: string;
  };
}

interface FunnelConfig {
  badge: string;
  title: string;
  subtitle: string;
  source: string;
  serviceRequired: string;
  step1Label: string;
  step1Title: string;
  step1Options: string[];
  step2Label: string;
  step2Title: string;
  step2Options: string[];
  step3Label: string;
  ctaText: string;
}

// ₹99 priority ask: the free request is always submitted first (lead saved),
// then PriorityCallbackOffer shows the optional ₹99 "skip the queue" offer.
// The Nov 13 "upfront" variant (₹99 button before the lead was saved) produced
// zero leads in 4 days and was removed.

// What waiting costs the person, shown on the contact step
const LOAN_DELAY_URGENCY = {
  headline: "Overdue accounts escalate on the lender's timeline, not yours",
  body: "Penal charges keep adding to the outstanding, and once an account crosses 90 days it moves to recovery and legal teams. The earlier an advocate steps in, the more room there is to negotiate.",
};

const URGENCY: Record<FunnelPreset, { headline: string; body: string }> = {
  homepage: {
    headline: "Legal problems get costlier the longer they wait",
    body: "Penal interest, missed reply deadlines and recovery calls all keep running while a case sits unanswered.",
  },
  calculator: {
    headline: "This estimate assumes you act now",
    body: "Penal charges keep adding to the outstanding every month, and the lender can move to arbitration, a recall notice or a Section 138 case while you wait.",
  },
  "axis-bank": LOAN_DELAY_URGENCY,
  "bank-settlement": LOAN_DELAY_URGENCY,
  "bank-pl-cc": LOAN_DELAY_URGENCY,
  "best-agencies": LOAN_DELAY_URGENCY,
  "credit-card": {
    headline: "Unpaid card dues grow every month",
    body: "At 3.75% a month, ₹1 lakh of card dues adds about ₹3,750 in interest every month, before late fees and GST.",
  },
  "settlement-lawyer": {
    headline: "Legal notices run on fixed deadlines",
    body: "Some notices give you only 10 or 15 days to respond. The earlier we read yours, the more time there is to reply and negotiate.",
  },
  "arbitration-notice": {
    headline: "Arbitration runs on fixed time limits",
    body: "A written challenge to the arbitrator is due within 15 days of learning about the appointment. A challenge to an award is due within 3 months of receiving it.",
  },
  "payday-loans": {
    headline: "Calls to your contacts don't stop by themselves",
    body: "Loan apps usually keep calling you, your family and your contacts until someone formally responds on your behalf. An advocate's notice is what changes that.",
  },
  "recovery-harassment": {
    headline: "Harassment usually continues until it is formally challenged",
    body: "Recovery agents tend to escalate calls and visits until an advocate puts the lender on written notice under RBI's recovery rules.",
  },
  "lok-adalat": {
    headline: "Your Lok Adalat date is already fixed",
    body: "Your settlement position needs to be prepared before the hearing, not on the day you walk in.",
  },
  "employment-salary": {
    headline: "Salary claims are strongest when made early",
    body: "A legal notice for unpaid salary or full-and-final dues carries the most weight while emails, payslips and records are fresh.",
  },
};

const CONFIGS: Record<FunnelPreset, FunnelConfig> = {
  homepage: {
    badge: "AMA Legal Solutions • Advocate Intake",
    title: "Schedule a Formal Case Assessment",
    subtitle: "Consult directly with experienced High Court advocates for structured debt settlement, banking disputes, and defense against unauthorized recovery tactics under RBI directives.",
    source: "Homepage Assessment Widget",
    serviceRequired: "Loan Settlement",
    step1Label: "01. Legal Matter",
    step1Title: "Select nature of legal matter:",
    step1Options: [
      "Loan Settlement & Banking Dispute",
      "Cheque Bounce (Section 138 NI Act)",
      "Illegal Recovery Agent Harassment",
      "Credit Bureau & DPD Rectification"
    ],
    step2Label: "02. Financial Exposure",
    step2Title: "Estimated total financial liability:",
    step2Options: [
      "Under ₹2 Lakhs",
      "₹2 Lakhs to ₹5 Lakhs",
      "₹5 Lakhs to ₹15 Lakhs",
      "Above ₹15 Lakhs"
    ],
    step3Label: "03. Privileged Contact",
    ctaText: "Request Legal Consultation"
  },
  calculator: {
    badge: "Statutory OTS Evaluation • Compromise Advisory",
    title: "Formalize Your Loan Settlement Proposal",
    subtitle: "Calculators provide indicative mathematical ranges. An advocate must formally structure your hardship petition, past DPD status, and bank-specific compromise parameters.",
    source: "Calculator Interactive Gate",
    serviceRequired: "Loan Settlement",
    step1Label: "01. Account Status",
    step1Title: "Select default classification:",
    step1Options: [
      "Early Default (Missed 1-2 EMIs)",
      "NPA Classification (Over 90 Days DPD)",
      "Legal / Section 138 Notice Received",
      "Debt Sold to Asset Reconstruction (ARC)"
    ],
    step2Label: "02. Collection Status",
    step2Title: "Recovery agent harassment faced:",
    step2Options: [
      "Hostile: Unauthorized residence or workplace visits",
      "Severe: Intimidation of family and reference contacts",
      "Persistent: High-frequency automated calls & SMS",
      "None: Seeking proactive compromise closure"
    ],
    step3Label: "03. Privileged Contact",
    ctaText: "Request Compromise Settlement Review"
  },
  "axis-bank": {
    badge: "Axis Bank Legal Counsel • Debt Resolution",
    title: "Axis Bank Compromise Settlement Evaluation",
    subtitle: "Review realistic 40%–60% waiver brackets under Axis Bank's compromise policy and enforce RBI Fair Practices against collection agency intimidation.",
    source: "Axis Bank Dedicated Page",
    serviceRequired: "Loan Settlement - Axis Bank",
    step1Label: "01. Axis Facility",
    step1Title: "Select Axis Bank loan facility:",
    step1Options: [
      "Axis Bank Credit Card Outstandings",
      "Axis Bank Unsecured Personal Loan",
      "Axis 24x7 Digital Instant Loan",
      "Multiple Axis Bank Facilities"
    ],
    step2Label: "02. Outstanding Dues",
    step2Title: "Total outstanding liability:",
    step2Options: [
      "Under ₹2 Lakhs",
      "₹2 Lakhs to ₹5 Lakhs",
      "₹5 Lakhs to ₹15 Lakhs",
      "Above ₹15 Lakhs"
    ],
    step3Label: "03. Privileged Contact",
    ctaText: "Verify Axis Bank Settlement Eligibility"
  },
  "payday-loans": {
    badge: "Cyber Crime & Lending Harassment Defense",
    title: "Halt Predatory Loan App Harassment & Blackmail",
    subtitle: "Immediate Advocate Cease-and-Desist notices and Cyber Cell representation. Complete legal protection against contact hacking and morphed media threats.",
    source: "Payday Loan Emergency Shield",
    serviceRequired: "Loan Settlement / Cyber Harassment",
    step1Label: "01. Lending Application",
    step1Title: "Type of lending application:",
    step1Options: [
      "Unregistered 7-Day Chinese Lending App",
      "RBI-Registered Fintech NBFC Platform",
      "Multiple Instant Digital Loan Apps",
      "Unverified Aggregator / Fake App"
    ],
    step2Label: "02. Harassment Type",
    step2Title: "Immediate harassment being faced:",
    step2Options: [
      "Threats to broadcast morphed photos or contacts",
      "Defamatory calls to family & employers",
      "Unlawful penal charges exceeding principal",
      "Verbal abuse and intimidation by recovery callers"
    ],
    step3Label: "03. Privileged Contact",
    ctaText: "Initiate Immediate Legal Defense"
  },
  "best-agencies": {
    badge: "Licensed Advocate Counsel • High Court Practice",
    title: "Retain Licensed Advocates for Debt Settlement",
    subtitle: "Commercial settlement companies are unregulated intermediaries unable to represent you in court or halt police complaints. Secure licensed High Court counsel.",
    source: "Best Agencies Comparison Card",
    serviceRequired: "Loan Settlement - Advocate Shield",
    step1Label: "01. Primary Lender",
    step1Title: "Select your primary lender category:",
    step1Options: [
      "Private Commercial Bank (HDFC, Axis, ICICI)",
      "Nationalized Public Sector Bank (SBI, PNB, BOB)",
      "Non-Banking Financial Company (NBFC)",
      "Multiple Banking Institutions & Cards"
    ],
    step2Label: "02. Legal Stage",
    step2Title: "Current legal urgency level:",
    step2Options: [
      "Summons / Section 138 NI Act Notice Received",
      "Arbitration or Lok Adalat Notice Received",
      "Active physical harassment by third-party agents",
      "Pre-litigation compromise settlement sought"
    ],
    step3Label: "03. Privileged Contact",
    ctaText: "Request Advocate Representation"
  },
  "lok-adalat": {
    badge: "National Lok Adalat • Pre-Litigation Compromise",
    title: "Lok Adalat Settlement Representation",
    subtitle: "Settle bank disputes, recovery claims, and legal notices with zero court fees and a binding judicial decree under the Legal Services Authorities Act.",
    source: "Lok Adalat Case Intake",
    serviceRequired: "Loan Settlement - Lok Adalat",
    step1Label: "01. Dispute Category",
    step1Title: "Select matter category:",
    step1Options: [
      "Bank Loan & Credit Card OTS Settlement",
      "Special Lok Adalat Traffic Challan Disposal",
      "Section 138 Cheque Bounce Compound",
      "Pre-Litigation Bank Dispute Notice"
    ],
    step2Label: "02. Notice Status",
    step2Title: "Notice or hearing status:",
    step2Options: [
      "Lok Adalat Notice / Summons received",
      "Bank requested appearance before Adalat bench",
      "Looking to list loan for upcoming Lok Adalat",
      "Need counsel to negotiate compromise on hearing"
    ],
    step3Label: "03. Privileged Contact",
    ctaText: "Represent Case in Lok Adalat"
  },
  "bank-settlement": {
    badge: "Banking Ombudsman & OTS Advisory",
    title: "Bank Compromise Settlement & Debt Relief",
    subtitle: "Enforce RBI Prudential Framework guidelines, halt unauthorized collection harassment, and negotiate legal debt haircuts with nationalized banks and NBFCs.",
    source: "Bank Settlement Service Intake",
    serviceRequired: "Loan Settlement",
    step1Label: "01. Lender Type",
    step1Title: "Select banking institution:",
    step1Options: [
      "Nationalized Bank (SBI, PNB, Bank of Baroda)",
      "Private Bank (HDFC, ICICI, Kotak, Axis)",
      "Fintech NBFC (Navi, Bajaj, Ring, Tata)",
      "Multiple Banking Facilities / Cards"
    ],
    step2Label: "02. DPD Classification",
    step2Title: "Default duration & status:",
    step2Options: [
      "SMA-1 / SMA-2 (30 to 89 Days Overdue)",
      "NPA Classification (Over 90 Days DPD)",
      "Recall Notice / Demand Notice Received",
      "Account Written Off or Transferred to ARC"
    ],
    step3Label: "03. Privileged Contact",
    ctaText: "Negotiate Bank Loan Settlement"
  },
  "bank-pl-cc": {
    badge: "Advocate-Led Bank Settlement • Credit Cards & Personal Loans",
    title: "Credit Card & Personal Loan Settlement With Your Bank",
    subtitle: "The bank decides whether to settle. Our advocates negotiate the amount, check the settlement letter before you pay and reply to legal notices.",
    source: "Bank PL/CC Intake",
    // Must stay exactly "Loan Settlement": the CRM lead scorer penalises any other AMA service value
    serviceRequired: "Loan Settlement",
    step1Label: "01. Debt Type",
    step1Title: "What do you want to settle?",
    step1Options: [
      "Credit Card Dues",
      "Personal Loan",
      "Both Credit Card & Personal Loan",
      "Other Bank Loan"
    ],
    step2Label: "02. Outstanding Amount",
    step2Title: "Total outstanding with banks:",
    step2Options: [
      "Under ₹2 Lakhs",
      "₹2 Lakhs to ₹5 Lakhs",
      "₹5 Lakhs to ₹15 Lakhs",
      "Above ₹15 Lakhs"
    ],
    step3Label: "03. Privileged Contact",
    ctaText: "Get My Settlement Assessment"
  },
  "credit-card": {
    badge: "Law Firm in Gurugram • Clients Across India",
    title: "Get Help With Your Credit Card Dues",
    subtitle: "Tell us how late the payment is and how much is due. An associate from AMA Legal Solutions will call you back.",
    source: "Credit Card Settlement Page",
    // Must stay exactly "Loan Settlement": the CRM lead scorer penalises any other AMA service value
    serviceRequired: "Loan Settlement",
    step1Label: "01. Your Card",
    step1Title: "How late is your card payment?",
    step1Options: [
      "Not late yet, but I can't pay in full",
      "Up to 3 months late",
      "More than 3 months late",
      "I have received a legal or arbitration notice"
    ],
    step2Label: "02. Outstanding Amount",
    step2Title: "Total due on all your cards:",
    step2Options: [
      "Under ₹2 Lakhs",
      "₹2 Lakhs to ₹5 Lakhs",
      "₹5 Lakhs to ₹15 Lakhs",
      "Above ₹15 Lakhs"
    ],
    step3Label: "03. Contact Details",
    ctaText: "Get a Call Back"
  },
  "settlement-lawyer": {
    badge: "Law Firm in Gurugram • Clients Across India",
    title: "Ask a Loan Settlement Lawyer About Your Case",
    subtitle: "Tell us what you have received and how much is due. An associate from AMA Legal Solutions will call you back.",
    source: "Loan Settlement Lawyer Page",
    // Must stay exactly "Loan Settlement": the CRM lead scorer penalises any other AMA service value
    serviceRequired: "Loan Settlement",
    step1Label: "01. Your Situation",
    step1Title: "What have you received so far?",
    step1Options: [
      "Only calls, messages or visits",
      "Legal, cheque bounce or auto-debit notice",
      "Arbitration or Lok Adalat notice",
      "Court, DRT or SARFAESI notice"
    ],
    step2Label: "02. Outstanding Amount",
    step2Title: "Total amount due:",
    step2Options: [
      "Under ₹2 Lakhs",
      "₹2 Lakhs to ₹5 Lakhs",
      "₹5 Lakhs to ₹15 Lakhs",
      "Above ₹15 Lakhs"
    ],
    step3Label: "03. Contact Details",
    ctaText: "Get a Call Back"
  },
  "arbitration-notice": {
    badge: "Law Firm in Gurugram • Clients Across India",
    title: "Get Your Arbitration Notice Checked",
    subtitle: "Tell us what you have received and how much the lender claims. An associate from AMA Legal Solutions will call you back.",
    source: "Arbitration Notice Lawyer Page",
    // Must stay exactly "Loan Settlement": the CRM lead scorer penalises any other AMA service value
    serviceRequired: "Loan Settlement",
    step1Label: "01. Your Notice",
    step1Title: "What have you received?",
    step1Options: [
      "Notice that arbitration will start",
      "Arbitrator named or hearing date fixed",
      "Order freezing my bank account",
      "Award or court recovery notice"
    ],
    step2Label: "02. Amount Claimed",
    step2Title: "Total amount claimed:",
    step2Options: [
      "Under ₹2 Lakhs",
      "₹2 Lakhs to ₹5 Lakhs",
      "₹5 Lakhs to ₹15 Lakhs",
      "Above ₹15 Lakhs"
    ],
    step3Label: "03. Contact Details",
    ctaText: "Get a Call Back"
  },
  "employment-salary": {
    badge: "Employment & Labor Law Practice",
    title: "Recover Withheld Salary & FnF Dues",
    subtitle: "Send a formal Advocate Legal Notice under the Payment of Wages Act and Industrial Disputes Act to recover unpaid wages, gratuity, and severance.",
    source: "Employment Salary Recovery Intake",
    serviceRequired: "Employment Law / Salary Recovery",
    step1Label: "01. Dispute Nature",
    step1Title: "Select dispute category:",
    step1Options: [
      "Withheld Full & Final (FnF) Settlement",
      "Unpaid Monthly Salary (2+ Months)",
      "Delayed Gratuity, Bonus or PF Dues",
      "Wrongful Termination Without Notice Pay"
    ],
    step2Label: "02. Outstanding Dues",
    step2Title: "Total unpaid salary / severance:",
    step2Options: [
      "Under ₹1 Lakh",
      "₹1 Lakh to ₹3 Lakhs",
      "₹3 Lakhs to ₹8 Lakhs",
      "Above ₹8 Lakhs"
    ],
    step3Label: "03. Privileged Contact",
    ctaText: "Issue Legal Demand Notice"
  },
  "recovery-harassment": {
    badge: "Anti-Harassment Legal Shield • RBI Directives",
    title: "Halt Recovery Agent Harassment Legally",
    subtitle: "Enforce RBI's Master Circular on Recovery Agents. Serve an immediate Advocate Cease-and-Desist Notice to ban home/office visits and abusive collection calls.",
    source: "Anti-Harassment Dedicated Shield",
    serviceRequired: "Anti-Harassment Defense",
    step1Label: "01. Lending Entity",
    step1Title: "Select entity sending recovery agents:",
    step1Options: [
      "NBFC (Bajaj Finance, Tata Capital, Hero, etc.)",
      "Private Commercial Bank (HDFC, Axis, ICICI)",
      "Digital Instant Loan Application",
      "Third-Party Collection Agency"
    ],
    step2Label: "02. Harassment Type",
    step2Title: "Harassment being faced:",
    step2Options: [
      "Agents showing up at home / workplace",
      "Abusive calls, vulgarity & threats to family",
      "Continuous calling outside 8 AM – 7 PM window",
      "Threatening criminal prosecution or arrest"
    ],
    step3Label: "03. Privileged Contact",
    ctaText: "Issue Immediate Cease-and-Desist"
  }
};

export default function InteractiveLeadFunnel({
  preset,
  className = "",
  theme = "light",
  isModal = false,
  onClose,
  calculatorData
}: InteractiveLeadFunnelProps) {
  const pathname = usePathname();
  const lender = preset === "bank-pl-cc" ? getLenderFromPath(pathname) : null;
  const baseConfig = CONFIGS[preset] || CONFIGS.homepage;
  const config: FunnelConfig = lender
    ? {
        ...baseConfig,
        badge: `${lender} • Advocate-Led Settlement`,
        title: `${lender} Credit Card & Personal Loan Settlement`,
        source: `Bank PL/CC Intake - ${lender}`,
      }
    : baseConfig;
  const storageKey = `ama_lead_draft_${preset}`;
  // Name used in Clarity events: the popup and the in-page form are reported separately
  const clarityForm = isModal ? "popup" : "funnel";

  // Progressive Step State: 1 | 2 | 3 (Start directly on Step 3 when calculator result data is already provided)
  const hasCalculatorContext = Boolean(calculatorData?.loanAmount);
  const [currentStep, setCurrentStep] = useState<number>(hasCalculatorContext ? 3 : 1);
  const [step1Value, setStep1Value] = useState<string>(calculatorData?.defaultStageLabel || "");
  const [step2Value, setStep2Value] = useState<string>(calculatorData?.loanTypeLabel || "");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  // In-page form only: messages shown under the field they belong to
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; phone?: string }>({});
  // Visitor already sent a request recently: show a short confirmation instead of the full form
  const [recentLead, setRecentLead] = useState<{ phoneLast4: string | null } | null>(null);
  const urgency = URGENCY[preset] || URGENCY.homepage;

  const isDark = theme === "dark";

  useEffect(() => {
    setRecentLead(getRecentLead());
  }, []);

  // Sync calculator context into step1/step2 and jump to Step 3 whenever calculatorData updates
  useEffect(() => {
    if (calculatorData?.loanAmount) {
      if (calculatorData.defaultStageLabel) {
        setStep1Value(calculatorData.defaultStageLabel);
      }
      if (calculatorData.loanTypeLabel) {
        setStep2Value(calculatorData.loanTypeLabel);
      }
      setCurrentStep(3);
    }
  }, [calculatorData?.loanAmount, calculatorData?.defaultStageLabel, calculatorData?.loanTypeLabel]);

  // Load drafts from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.step1 && !calculatorData?.defaultStageLabel) setStep1Value(parsed.step1);
        if (parsed.step2 && !calculatorData?.loanTypeLabel) setStep2Value(parsed.step2);
        if (parsed.name) setName(parsed.name);
        if (parsed.phone) setPhone(parsed.phone);
        if (parsed.email) setEmail(parsed.email);
      }
    } catch {
      // Ignore
    }
  }, [storageKey, calculatorData?.defaultStageLabel, calculatorData?.loanTypeLabel]);

  // Persist selections to localStorage
  const saveDraft = (updates: Partial<{ step1: string; step2: string; name: string; phone: string; email: string }>) => {
    try {
      const current = {
        step1: updates.step1 !== undefined ? updates.step1 : step1Value,
        step2: updates.step2 !== undefined ? updates.step2 : step2Value,
        name: updates.name !== undefined ? updates.name : name,
        phone: updates.phone !== undefined ? updates.phone : phone,
        email: updates.email !== undefined ? updates.email : email
      };
      localStorage.setItem(storageKey, JSON.stringify(current));
    } catch {
      // Ignore
    }
  };

  const handleStep1Select = (val: string) => {
    setStep1Value(val);
    saveDraft({ step1: val });
    trackLeadFormStarted(clarityForm);
    trackClarityEvent(`${clarityForm}_step2`);
    // Auto-advance to Step 2 smoothly
    setTimeout(() => {
      setCurrentStep(2);
    }, 200);
  };

  const handleStep2Select = (val: string) => {
    setStep2Value(val);
    saveDraft({ step2: val });
    trackLeadFormStarted(clarityForm);
    trackClarityEvent(`${clarityForm}_step3`);
    // Auto-advance to Step 3 smoothly
    setTimeout(() => {
      setCurrentStep(3);
    }, 200);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let digits = e.target.value.replace(/\D/g, "");
    
    // Auto-detect and strip country code +91 or 91 (common in iOS/Android AutoFill)
    if (digits.length === 12 && digits.startsWith("91")) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.startsWith("0")) {
      // Auto-detect and strip leading trunk 0
      digits = digits.slice(1);
    } else if (digits.length > 10) {
      // If autofilled with international prefix like 0091 or longer, keep last 10 digits
      digits = digits.slice(-10);
    }

    setPhone(digits);
    setFieldErrors((prev) => ({ ...prev, phone: undefined }));
    saveDraft({ phone: digits });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isModal) {
      const nextErrors: { name?: string; phone?: string } = {};
      if (!/^[6-9]\d{9}$/.test(phone)) nextErrors.phone = "Enter your 10-digit mobile number";
      if (name.trim().length < 2) nextErrors.name = "Please enter your name";
      setFieldErrors(nextErrors);
      if (nextErrors.phone || nextErrors.name) {
        trackClarityEvent("funnel_form_invalid");
        e.currentTarget.querySelector<HTMLElement>(nextErrors.phone ? "#lead-funnel-phone" : "#lead-funnel-name")?.focus();
        return;
      }
    }
    submitLead();
  };

  const submitLead = async () => {
    setErrorMsg("");

    if (!name.trim()) {
      setErrorMsg("Please enter your legal name");
      trackClarityEvent(`${clarityForm}_form_invalid`);
      return;
    }

    if (!phone || phone.length !== 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number");
      trackClarityEvent(`${clarityForm}_form_invalid`);
      return;
    }

    setIsSubmitting(true);

    try {
      const dossierParts: string[] = [
        `[Case Intake Dossier: ${config.title}]`,
        `• ${config.step1Label} -> ${step1Value || "Not specified"}`,
        `• ${config.step2Label} -> ${step2Value || "Not specified"}`
      ];

      if (lender) {
        dossierParts.push(`• Lender -> ${lender}`);
      }

      if (calculatorData) {
        if (calculatorData.loanAmount) {
          dossierParts.push(`• Total Claimed Liability: ₹${calculatorData.loanAmount.toLocaleString("en-IN")}`);
        }
        if (calculatorData.estimatedMin && calculatorData.estimatedMax) {
          dossierParts.push(`• Estimated Target OTS: ₹${calculatorData.estimatedMin.toLocaleString("en-IN")} – ₹${calculatorData.estimatedMax.toLocaleString("en-IN")}`);
        }
        if (calculatorData.waiverPercent) {
          dossierParts.push(`• Haircut Bracket: ${calculatorData.waiverPercent}`);
        }
        if (calculatorData.lenderType) {
          dossierParts.push(`• Lender Category: ${calculatorData.lenderType}`);
        }
      }

      const submissionUrl = typeof window !== "undefined" ? window.location.href : "";

      const payload = {
        name: name.trim(),
        // The in-page form no longer asks for an email, so never send one left over from an old draft
        email: isModal ? email.trim() : "",
        phone: phone.trim(),
        serviceRequired: config.serviceRequired,
        source: config.source,
        submissionUrl,
        message: dossierParts.join("\n"),
        verified: true
      };

      const res = await fetch("/api/contact-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to submit assessment");
      }

      try {
        localStorage.removeItem(storageKey);
      } catch {}

      markLeadSubmitted(payload.phone);
      trackLeadSubmitted(clarityForm, config.source);
      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong. Please connect with our registry directly.";
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div 
      className={`relative rounded-[20px] sm:rounded-[28px] md:rounded-[32px] p-4 sm:p-7 md:p-10 transition-all duration-300 ${
        isDark 
          ? "bg-[#231F1B] border border-white/10 text-[#FAF9F5] shadow-2xl" 
          : "bg-[#FAF9F5] border border-[#30261C]/10 text-[#30261C] shadow-sm"
      } ${className}`}
      style={{ fontFamily: "var(--font-polysans), -apple-system, Roboto, Helvetica, sans-serif" }}
    >
      {/* Optional Close Button in Modal Mode */}
      {isModal && onClose && (
        <button 
          onClick={onClose}
          className={`absolute top-3.5 right-3.5 sm:top-5 sm:right-5 p-1.5 sm:p-2 rounded-full transition-colors z-20 ${
            isDark ? "hover:bg-white/10 text-gray-300" : "hover:bg-[#30261C]/5 text-[#30261C]"
          }`}
          aria-label="Close Case Intake"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      )}

      {/* Watermarked Chamber Emblem in Background */}
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 pointer-events-none opacity-[0.04] select-none">
        <Image
          src="/newAssets/logo/ama_box.svg"
          alt="AMA Emblem"
          fill
          className="object-contain"
        />
      </div>

      {submitted ? (
        <div className="relative z-10 max-w-lg mx-auto">
          <PriorityCallbackOffer
            phone={phone}
            source={config.source}
            theme={isDark ? "dark" : "light"}
          />
        </div>
      ) : recentLead ? (
        <div className="relative z-10 max-w-lg mx-auto text-center py-2 sm:py-4 space-y-3">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#D29E0D]/15 border border-[#D29E0D] text-[#D29E0D]">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="text-base sm:text-xl font-medium text-current">We already have your request</h3>
          <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? "text-gray-300" : "text-[#554E45]"}`}>
            Our team will call you{recentLead.phoneLast4 ? <> on the number ending <strong>{recentLead.phoneLast4}</strong></> : null}. There is no need to submit again.
          </p>
          <button
            type="button"
            onClick={() => setRecentLead(null)}
            className="text-xs text-[#D29E0D] hover:underline"
          >
            Have a different legal matter? Start a new request
          </button>
        </div>
      ) : (
        <div className="relative z-10 space-y-4 sm:space-y-6">
          {/* Header */}
          <div className="space-y-1 sm:space-y-2 max-w-2xl pr-8 sm:pr-0">
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border border-[#D29E0D]/40 bg-[#D29E0D]/10 text-[#D29E0D] text-[9px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase">
              <span>{config.badge}</span>
            </div>
            <h3 className="text-base sm:text-2xl md:text-3xl font-medium sm:font-normal leading-snug sm:leading-[1.2] text-current">
              {config.title}
            </h3>
            <p className={`text-xs sm:text-sm leading-relaxed hidden sm:block ${isDark ? "text-gray-300" : "text-[#554E45]"}`}>
              {config.subtitle}
            </p>
          </div>

          {/* Stepper Progress Bar (Ultra Concise on Mobile) */}
          <div className="space-y-1 sm:space-y-2 pt-0.5">
            <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-medium text-[#D29E0D] uppercase tracking-wider">
              <span>
                {currentStep === 1 && config.step1Label}
                {currentStep === 2 && config.step2Label}
                {currentStep === 3 && (isModal ? config.step3Label : "03. Contact Details")}
              </span>
              <span className="text-[11px] opacity-80">Step {currentStep} of 3</span>
            </div>
            <div className="w-full h-1 sm:h-1.5 bg-[#30261C]/10 rounded-full overflow-hidden flex">
              <div 
                className="h-full bg-[#D29E0D] transition-all duration-300 rounded-full"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              />
            </div>
          </div>

          <form id="lead-funnel-form" name="lead-funnel-form" data-lead-funnel={isModal ? "modal" : "inline"} noValidate={!isModal} onSubmit={handleSubmit} onFocusCapture={() => { markLeadFormEngaged(); trackLeadFormStarted(clarityForm); }} className="space-y-4 sm:space-y-6">
            {/* Step 1 View */}
            {currentStep === 1 && (
              <div className="space-y-2.5 sm:space-y-3 animate-fadeIn">
                <p className={`text-xs sm:text-sm font-medium ${isDark ? "text-gray-200" : "text-[#30261C]"}`}>
                  {config.step1Title}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                  {config.step1Options.map((opt) => {
                    const isSelected = step1Value === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleStep1Select(opt)}
                        className={`text-left py-2.5 sm:py-3.5 px-3 sm:px-4 rounded-[12px] sm:rounded-[16px] border text-xs sm:text-sm transition-all duration-200 flex items-center justify-between gap-2.5 cursor-pointer ${
                          isSelected 
                            ? isDark
                              ? "bg-white/15 border-[#D29E0D] text-white shadow-sm ring-1 ring-[#D29E0D]"
                              : "bg-[#30261C] border-[#30261C] text-[#FAF9F5] shadow-sm ring-1 ring-[#D29E0D]"
                            : isDark
                              ? "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20 active:scale-[0.99]"
                              : "bg-white border-[#30261C]/10 text-[#30261C] hover:border-[#D29E0D]/60 hover:bg-[#F5F2EB] active:scale-[0.99]"
                        }`}
                      >
                        <span className="font-normal leading-snug">{opt}</span>
                        <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected 
                            ? "border-[#D29E0D] bg-[#D29E0D] text-black" 
                            : isDark ? "border-gray-500" : "border-[#30261C]/30"
                        }`}>
                          {isSelected && <Check className="w-2.5 h-2.5 text-black stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2 View */}
            {currentStep === 2 && (
              <div className="space-y-2.5 sm:space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <p className={`text-xs sm:text-sm font-medium ${isDark ? "text-gray-200" : "text-[#30261C]"}`}>
                    {config.step2Title}
                  </p>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] text-[#D29E0D] hover:underline"
                  >
                    <ArrowLeft className="w-3 h-3" /> Back
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                  {config.step2Options.map((opt) => {
                    const isSelected = step2Value === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleStep2Select(opt)}
                        className={`text-left py-2.5 sm:py-3.5 px-3 sm:px-4 rounded-[12px] sm:rounded-[16px] border text-xs sm:text-sm transition-all duration-200 flex items-center justify-between gap-2.5 cursor-pointer ${
                          isSelected 
                            ? isDark
                              ? "bg-white/15 border-[#D29E0D] text-white shadow-sm ring-1 ring-[#D29E0D]"
                              : "bg-[#30261C] border-[#30261C] text-[#FAF9F5] shadow-sm ring-1 ring-[#D29E0D]"
                            : isDark
                              ? "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20 active:scale-[0.99]"
                              : "bg-white border-[#30261C]/10 text-[#30261C] hover:border-[#D29E0D]/60 hover:bg-[#F5F2EB] active:scale-[0.99]"
                        }`}
                      >
                        <span className="font-normal leading-snug">{opt}</span>
                        <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected 
                            ? "border-[#D29E0D] bg-[#D29E0D] text-black" 
                            : isDark ? "border-gray-500" : "border-[#30261C]/30"
                        }`}>
                          {isSelected && <Check className="w-2.5 h-2.5 text-black stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3 View, in-page form: number, name and one button. Kept short on purpose: in Clarity
                (24-26 Dec 2026) 27 sessions reached the longer version of this step and 8 sent it. */}
            {currentStep === 3 && !isModal && (
              <div className="space-y-3 sm:space-y-4 animate-fadeIn" data-funnel-contact="short">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className={`text-base sm:text-lg font-medium leading-snug ${isDark ? "text-white" : "text-[#30261C]"}`}>
                      Where should we call you?
                    </p>
                    <p className={`text-[13px] sm:text-sm mt-0.5 ${isDark ? "text-gray-300" : "text-[#554E45]"}`}>
                      An associate calls back every day, 10 am to 7:30 pm.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className={`inline-flex items-center gap-1 py-1 text-xs hover:underline shrink-0 cursor-pointer ${isDark ? "text-[#D29E0D]" : "text-[#8A6508]"}`}
                  >
                    <ArrowLeft className="w-3 h-3" /> Back
                  </button>
                </div>

                {/* 16px field text on phones stops iOS from zooming the page when a field is tapped */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:items-start">
                  <div>
                    <div className="relative">
                      <label htmlFor="lead-funnel-phone" className="sr-only">10-digit mobile number</label>
                      <span className={`absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold pointer-events-none ${isDark ? "text-[#D29E0D]" : "text-[#8A6508]"}`}>+91</span>
                      <input
                        type="tel"
                        id="lead-funnel-phone"
                        name="phone"
                        autoComplete="tel"
                        inputMode="numeric"
                        placeholder="Mobile number"
                        aria-invalid={Boolean(fieldErrors.phone)}
                        aria-describedby={fieldErrors.phone ? "lead-funnel-phone-error" : undefined}
                        value={phone}
                        onChange={handlePhoneChange}
                        className={`w-full h-12 rounded-[14px] pl-14 pr-4 text-base md:text-sm outline-none transition-colors border focus:border-[#D29E0D] ${
                          isDark ? "bg-[#181512] text-white placeholder-gray-400" : "bg-white text-[#30261C] placeholder-[#30261C]/55"
                        } ${fieldErrors.phone ? "border-rose-500" : isDark ? "border-white/20" : "border-[#30261C]/20"}`}
                      />
                    </div>
                    {fieldErrors.phone && (
                      <p id="lead-funnel-phone-error" role="alert" className={`text-xs pl-1 mt-1 ${isDark ? "text-rose-300" : "text-rose-600"}`}>
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lead-funnel-name" className="sr-only">Your name</label>
                    <input
                      type="text"
                      id="lead-funnel-name"
                      name="name"
                      autoComplete="name"
                      autoCapitalize="words"
                      spellCheck="false"
                      maxLength={80}
                      placeholder="Your name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "lead-funnel-name-error" : undefined}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        saveDraft({ name: e.target.value });
                      }}
                      className={`w-full h-12 rounded-[14px] px-4 text-base md:text-sm outline-none transition-colors border focus:border-[#D29E0D] ${
                        isDark ? "bg-[#181512] text-white placeholder-gray-400" : "bg-white text-[#30261C] placeholder-[#30261C]/55"
                      } ${fieldErrors.name ? "border-rose-500" : isDark ? "border-white/20" : "border-[#30261C]/20"}`}
                    />
                    {fieldErrors.name && (
                      <p id="lead-funnel-name-error" role="alert" className={`text-xs pl-1 mt-1 ${isDark ? "text-rose-300" : "text-rose-600"}`}>
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                </div>

                {errorMsg && (
                  <div role="alert" className="flex items-center gap-2 text-rose-600 text-xs bg-rose-50 p-2.5 rounded-[12px] border border-rose-200">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-rose-600" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-12 rounded-full border-2 border-[#D29E0D] bg-[#30261C] hover:bg-[#231F1B] text-white font-semibold py-3 px-5 transition-colors shadow-md flex items-center justify-center gap-2 text-[15px] cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Request a free call back</span>
                      <ArrowRight className="w-4 h-4 text-[#D29E0D]" />
                    </>
                  )}
                </button>

                <p className={`text-xs text-center ${isDark ? "text-gray-300" : "text-[#554E45]"}`}>
                  Confidential. We never share your case with your bank or employer.
                </p>
              </div>
            )}

            {/* Step 3 View, popup: Direct Contact Inputs */}
            {currentStep === 3 && isModal && (
              <div className="space-y-3 sm:space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <p className={`text-xs sm:text-sm font-medium ${isDark ? "text-gray-200" : "text-[#30261C]"}`}>
                    Where should counsel reach you confidentially?
                  </p>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] text-[#D29E0D] hover:underline"
                  >
                    <ArrowLeft className="w-3 h-3" /> Back
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3">
                  {/* Legal Name */}
                  <div className="relative">
                    <label htmlFor="lead-funnel-name" className="sr-only">Full Legal Name</label>
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                      <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D29E0D]" />
                    </div>
                    <input
                      type="text"
                      id="lead-funnel-name"
                      name="name"
                      autoComplete="name"
                      autoCapitalize="words"
                      spellCheck="false"
                      required
                      placeholder="Full Legal Name *"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        saveDraft({ name: e.target.value });
                      }}
                      className={`w-full rounded-[12px] sm:rounded-[14px] py-2.5 sm:py-3.5 pl-9 sm:pl-10 pr-3 text-xs sm:text-sm outline-none transition-colors border ${
                        isDark 
                          ? "bg-[#181512] border-white/15 text-white placeholder-gray-500 focus:border-[#D29E0D]" 
                          : "bg-white border-[#30261C]/15 text-[#30261C] placeholder-[#30261C]/40 focus:border-[#D29E0D]"
                      }`}
                    />
                  </div>

                  {/* Mobile Phone */}
                  <div className="relative">
                    <label htmlFor="lead-funnel-phone" className="sr-only">10-Digit Mobile Number</label>
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex items-center gap-1">
                      <span className="text-xs font-semibold text-[#D29E0D]">+91</span>
                    </div>
                    <input
                      type="tel"
                      id="lead-funnel-phone"
                      name="phone"
                      autoComplete="tel"
                      inputMode="tel"
                      required
                      placeholder="10-Digit Mobile Number *"
                      value={phone}
                      onChange={handlePhoneChange}
                      className={`w-full rounded-[12px] sm:rounded-[14px] py-2.5 sm:py-3.5 pl-11 sm:pl-12 pr-3 text-xs sm:text-sm outline-none transition-colors border ${
                        isDark 
                          ? "bg-[#181512] border-white/15 text-white placeholder-gray-500 focus:border-[#D29E0D]" 
                          : "bg-white border-[#30261C]/15 text-[#30261C] placeholder-[#30261C]/40 focus:border-[#D29E0D]"
                      }`}
                    />
                  </div>

                  {/* Email Address */}
                  <div className="relative">
                    <label htmlFor="lead-funnel-email" className="sr-only">Email Address</label>
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                      <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D29E0D]" />
                    </div>
                    <input
                      type="email"
                      id="lead-funnel-email"
                      name="email"
                      autoComplete="email"
                      inputMode="email"
                      autoCapitalize="none"
                      spellCheck="false"
                      placeholder="Email Address (Optional)"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        saveDraft({ email: e.target.value });
                      }}
                      className={`w-full rounded-[12px] sm:rounded-[14px] py-2.5 sm:py-3.5 pl-9 sm:pl-10 pr-3 text-xs sm:text-sm outline-none transition-colors border ${
                        isDark 
                          ? "bg-[#181512] border-white/15 text-white placeholder-gray-500 focus:border-[#D29E0D]" 
                          : "bg-white border-[#30261C]/15 text-[#30261C] placeholder-[#30261C]/40 focus:border-[#D29E0D]"
                      }`}
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="flex items-center gap-2 text-rose-600 text-[11px] sm:text-xs bg-rose-50 p-2 sm:p-2.5 rounded-[10px] sm:rounded-[12px] border border-rose-200">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-rose-600" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Cost of waiting */}
                <div className={`rounded-[14px] sm:rounded-[16px] border-l-4 border-[#D29E0D] p-3 sm:p-4 space-y-1 ${
                  isDark ? "bg-[#D29E0D]/10 text-gray-200" : "bg-[#FFF7E6] text-[#30261C]"
                }`}>
                  <p className="flex items-start gap-2 text-xs sm:text-sm font-semibold">
                    <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#D29E0D]" />
                    <span>{urgency.headline}</span>
                  </p>
                  <p className={`pl-6 text-[11px] sm:text-xs leading-relaxed ${isDark ? "text-gray-300" : "text-[#554E45]"}`}>
                    {urgency.body}
                  </p>
                </div>

                {/* Free request first; the optional ₹99 priority offer appears only after the lead is saved */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full border-2 border-[#D29E0D] bg-[#30261C] hover:bg-[#231F1B] text-[#EAE6DB] font-medium py-3 sm:py-4 px-5 transition-all shadow-md hover:scale-[1.01] flex items-center justify-center gap-2 text-xs sm:text-sm tracking-wide cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Submitting Case Intake...</span>
                  ) : (
                    <>
                      <span>{config.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D29E0D]" />
                    </>
                  )}
                </button>

                {/* Statutory Privilege Guarantee */}
                <div className={`p-2.5 sm:p-3 rounded-[12px] text-[10px] sm:text-[11px] leading-tight sm:leading-relaxed flex items-start gap-2 border ${
                  isDark 
                    ? "bg-white/5 border-white/10 text-gray-300" 
                    : "bg-[#F1ECE1] border-[#30261C]/10 text-[#554E45]"
                }`}>
                  <Scale className="w-3.5 h-3.5 text-[#D29E0D] shrink-0 mt-0.5" />
                  <span>
                    <strong>Statutory Privilege:</strong> Under Sec 126 Evidence Act, communications are strictly confidential. We never disclose cases to employers or banks.
                  </span>
                </div>
              </div>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
