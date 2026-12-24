"use client";

import React, { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { ArrowRight, AlertTriangle, CheckCircle2, ChevronDown, MessageCircle, Phone } from "lucide-react";
import PriorityCallbackOffer from "./PriorityCallbackOffer";
import { getRecentLead, markLeadFormEngaged, markLeadSubmitted } from "@/lib/leadCapturePolicy";
import { trackClarityEvent, trackLeadFormStarted, trackLeadSubmitted } from "@/lib/clarity";
import { WHATSAPP_NUMBER, pageTag } from "@/lib/whatsapp";

const SOURCE = "Calculator Result";
const OFFICE_PHONE_HREF = "tel:+918700343611";
const OFFICE_PHONE_TEXT = "+91 87003 43611";

// Lenders shown in the dropdown. Big banks first: they are the priority segment.
const LENDERS = [
  "HDFC Bank",
  "SBI",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "IDFC FIRST Bank",
  "IndusInd Bank",
  "RBL Bank",
  "Yes Bank",
  "Bajaj Finance",
  "Other bank",
  "Loan app / NBFC",
];

export interface CalculatorLeadCardProps {
  totalDues: number;
  estimatedMin: number;
  estimatedMax: number;
  waiverPercent: string;
  loanTypeLabel: string;
  defaultStageLabel: string;
  lenderTypeLabel: string;
}

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/**
 * Short lead step shown right under the calculator's estimate: the estimate on WhatsApp in one tap,
 * or a call back (mobile, name, optional lender). Saves straight to the `form` collection (no OTP).
 */
export default function CalculatorLeadCard({
  totalDues,
  estimatedMin,
  estimatedMax,
  waiverPercent,
  loanTypeLabel,
  defaultStageLabel,
  lenderTypeLabel,
}: CalculatorLeadCardProps) {
  const [lender, setLender] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [website, setWebsite] = useState(""); // Honeypot: people never see or fill this
  const [errors, setErrors] = useState<{ name?: string; phone?: string; form?: string }>({});
  const [recentLead, setRecentLead] = useState<{ phoneLast4: string | null } | null>(null);

  useEffect(() => {
    setRecentLead(getRecentLead());
  }, []);

  const summaryLines = [
    `• Lender -> ${lender || "Not specified"}`,
    `• Loan type -> ${loanTypeLabel}`,
    `• Account status -> ${defaultStageLabel}`,
    `• Lender category -> ${lenderTypeLabel}`,
    `• Total dues: ${inr(totalDues)}`,
    `• Calculator estimate: ${inr(estimatedMin)} – ${inr(estimatedMax)} (waiver ${waiverPercent})`,
  ];

  const whatsappText = [
    "Hi AMA Legal Solutions, I used the loan settlement calculator.",
    `Lender: ${lender || "not selected"}`,
    `Loan type: ${loanTypeLabel}`,
    `Total dues: ${inr(totalDues)}`,
    `Estimate shown: ${inr(estimatedMin)} – ${inr(estimatedMax)}`,
    "Please tell me the exact settlement figure for my case.",
    pageTag("/loan-settlement-amount-calculator"),
  ].join("\n");
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;

  const handlePhoneChange = (value: string) => {
    let digits = value.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
    else if (digits.length > 10) digits = digits.slice(-10);
    setPhone(digits);
    setErrors((prev) => ({ ...prev, phone: undefined, form: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const nextErrors: { name?: string; phone?: string } = {};
    if (!/^[6-9]\d{9}$/.test(phone)) nextErrors.phone = "Enter your 10-digit mobile number";
    if (name.trim().length < 2) nextErrors.name = "Please enter your name";
    if (nextErrors.phone || nextErrors.name) {
      setErrors(nextErrors);
      trackClarityEvent("calculator_form_invalid");
      form.querySelector<HTMLElement>(nextErrors.phone ? "#calc-lead-phone" : "#calc-lead-name")?.focus();
      return;
    }

    // A filled honeypot means a bot: show the normal result and save nothing.
    if (website) {
      setSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/contact-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          email: "",
          serviceRequired: "Loan Settlement",
          source: SOURCE,
          submissionUrl: window.location.href,
          message: ["[Calculator result: exact settlement figure requested]", ...summaryLines].join("\n"),
          verified: true,
        }),
      });
      if (!res.ok) throw new Error("save failed");
      markLeadSubmitted(phone);
      track("calculator_lead_submit", { lender: lender || "none" });
      trackLeadSubmitted("calculator", SOURCE);
      setSubmitted(true);
    } catch {
      setErrors({ form: "We could not send your request. Please try again, or use the WhatsApp button above." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return <PriorityCallbackOffer phone={phone} source={SOURCE} theme="dark" />;
  }

  const whatsappButton = (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        track("calculator_whatsapp_click", { lender: lender || "none" });
        trackClarityEvent("calculator_whatsapp_click");
      }}
      className="w-full min-h-12 rounded-full bg-[#25D366] hover:bg-[#1fbd5a] text-[#0B2A17] font-bold py-3 px-3 flex items-center justify-center gap-2 text-[15px] md:text-base"
    >
      <MessageCircle className="w-5 h-5 shrink-0" /> Send this on WhatsApp
    </a>
  );

  if (recentLead) {
    return (
      <div className="rounded-2xl border border-white/15 bg-white/5 p-5 text-center space-y-3" data-calc-lead="recent">
        <CheckCircle2 className="w-6 h-6 text-[#D2A02A] mx-auto" />
        <p className="text-base text-white font-semibold">We already have your request</p>
        <p className="text-sm text-gray-300">
          Our team will call you
          {recentLead.phoneLast4 ? (
            <>
              {" "}on the number ending <strong>{recentLead.phoneLast4}</strong>
            </>
          ) : null}
          . You can add this estimate to your chat with us:
        </p>
        {whatsappButton}
        <button
          type="button"
          onClick={() => setRecentLead(null)}
          className="text-sm text-[#D2A02A] underline cursor-pointer"
        >
          Send this estimate as a new request
        </button>
      </div>
    );
  }

  // 16px text on phones stops iOS from zooming the page when a field is tapped.
  const inputClass =
    "w-full h-12 rounded-xl bg-[#181512] border text-white placeholder-gray-400 px-4 text-base md:text-sm outline-none focus:border-[#D2A02A]";
  const borderClass = (hasError?: string) => (hasError ? "border-rose-400" : "border-white/20");
  const fieldError = (text?: string) =>
    text ? (
      <p role="alert" className="text-rose-300 text-xs pl-1 mt-1">
        {text}
      </p>
    ) : null;

  return (
    <div className="rounded-2xl border-2 border-[#D2A02A]/60 bg-[#231F1B] p-3.5 md:p-6 text-left" data-calc-lead="form">
      <h4 className="text-[17px] md:text-xl font-bold text-white mb-1">Check this for your lender</h4>
      <p className="text-sm text-gray-300 mb-3 md:mb-4">
        This range is a general estimate. An associate can check it against your lender and your case.
      </p>

      {whatsappButton}

      <div className="flex items-center gap-3 my-3 md:my-4 text-xs text-gray-400">
        <span className="flex-1 h-px bg-white/10" /> or get a free call back <span className="flex-1 h-px bg-white/10" />
      </div>

      <form
        onSubmit={handleSubmit}
        onFocusCapture={() => {
          markLeadFormEngaged();
          trackLeadFormStarted("calculator");
        }}
        noValidate
        className="space-y-3"
        data-lead-funnel="inline"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:items-start">
          <div>
            <div className="relative">
              <label htmlFor="calc-lead-phone" className="sr-only">10-digit mobile number</label>
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#D2A02A] pointer-events-none">+91</span>
              <input
                id="calc-lead-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="Mobile number"
                value={phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                className={`${inputClass} pl-14 ${borderClass(errors.phone)}`}
              />
            </div>
            {fieldError(errors.phone)}
          </div>
          <div>
            <label htmlFor="calc-lead-name" className="sr-only">Your name</label>
            <input
              id="calc-lead-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={80}
              placeholder="Your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => ({ ...prev, name: undefined, form: undefined }));
              }}
              className={`${inputClass} ${borderClass(errors.name)}`}
            />
            {fieldError(errors.name)}
          </div>
        </div>

        <div className="relative">
          <label htmlFor="calc-lead-lender" className="sr-only">Your lender (optional)</label>
          <select
            id="calc-lead-lender"
            name="lender"
            value={lender}
            onChange={(e) => setLender(e.target.value)}
            className={`${inputClass} appearance-none pr-10 ${borderClass()} ${lender ? "" : "text-gray-400"}`}
          >
            <option value="">Your lender (optional)</option>
            {LENDERS.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        {/* Honeypot: hidden from people and from screen readers */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="calc-lead-website">Website</label>
          <input
            id="calc-lead-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {errors.form && (
          <div role="alert" className="flex items-center gap-2 text-rose-300 text-xs bg-rose-500/10 p-2.5 rounded-xl border border-rose-400/30">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.form}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full min-h-12 rounded-full bg-[#D2A02A] hover:bg-[#e0b144] text-[#181512] font-bold py-3 px-5 flex items-center justify-center gap-2 text-[15px] md:text-base disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? "Sending..." : <>Request a call back <ArrowRight className="w-4 h-4" /></>}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-gray-300">
        We call back every day, 10 am to 7:30 pm. To talk now:{" "}
        <a
          href={OFFICE_PHONE_HREF}
          onClick={() => {
            track("calculator_call_click");
            trackClarityEvent("calculator_call_click");
          }}
          className="inline-flex items-center gap-1.5 font-semibold text-white underline whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#D2A02A]" /> {OFFICE_PHONE_TEXT}
        </a>
      </p>
    </div>
  );
}
