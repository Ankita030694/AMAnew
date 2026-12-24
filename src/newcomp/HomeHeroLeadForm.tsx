"use client";

import React, { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import PriorityCallbackOffer from "@/components/PriorityCallbackOffer";
import { getRecentLead, markLeadFormEngaged, markLeadSubmitted } from "@/lib/leadCapturePolicy";
import { WHATSAPP_NUMBER, pageTag } from "@/lib/whatsapp";
import { trackClarityEvent, trackLeadFormStarted, trackLeadSubmitted } from "@/lib/clarity";

const SOURCE = "Homepage Hero Form";
const OFFICE_PHONE_HREF = "tel:+918700343611";
const OFFICE_PHONE_TEXT = "+91 87003 43611";

// What the visitor needs help with. `service` uses the contact page's service names, so the
// team sees the same values from every form; the label chosen is also written into the message.
const HELP_OPTIONS = [
  { label: "Loan settlement", service: "Loan Settlement" },
  { label: "Credit card settlement", service: "Loan Settlement" },
  { label: "Recovery agent harassment", service: "Loan Settlement" },
  { label: "Cheque bounce case", service: "Litigation" },
  { label: "Another legal matter", service: "" },
];

// Letters of any script, combining marks, spaces, dots, apostrophes and hyphens.
// Built with RegExp() because the project's compile target is older than Unicode property escapes.
const NOT_NAME_CHARACTERS = new RegExp("[^\\p{L}\\p{M}\\s.'-]", "gu");

/**
 * Short call back form on the homepage's first screen: name, mobile and what the visitor needs.
 * Saves straight to the `form` collection (no OTP), like the other in-page forms.
 */
export default function HomeHeroLeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [help, setHelp] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot: people never see or fill this
  const [errors, setErrors] = useState<{ name?: string; phone?: string; form?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [recentLead, setRecentLead] = useState<{ phoneLast4: string | null } | null>(null);

  useEffect(() => {
    setRecentLead(getRecentLead());
  }, []);

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi AMA Legal Solutions, I need legal help. ${pageTag("/")}`
  )}`;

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
    if (name.trim().length < 2) nextErrors.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(phone)) nextErrors.phone = "Enter your 10-digit mobile number";
    if (nextErrors.name || nextErrors.phone) {
      setErrors(nextErrors);
      trackClarityEvent("home_hero_form_invalid");
      form.querySelector<HTMLElement>(nextErrors.name ? "#home-lead-name" : "#home-lead-phone")?.focus();
      return;
    }

    // A filled honeypot means a bot: show the normal result and save nothing.
    if (website) {
      setSubmitted(true);
      return;
    }

    const chosen = HELP_OPTIONS.find((option) => option.label === help);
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
          serviceRequired: chosen ? chosen.service : "",
          source: SOURCE,
          submissionUrl: window.location.href,
          message: `[Homepage call back request] Needs help with: ${chosen ? chosen.label : "not selected"}`,
          verified: true,
        }),
      });
      if (!res.ok) throw new Error("save failed");
      markLeadSubmitted(phone);
      track("home_hero_lead_submit", { help: chosen ? chosen.label : "none" });
      trackLeadSubmitted("home_hero", SOURCE);
      setSubmitted(true);
    } catch {
      setErrors({ form: `We could not send your request. Please try again, or call us at ${OFFICE_PHONE_TEXT}.` });
    } finally {
      setIsSubmitting(false);
    }
  };

  const cardClass =
    "w-full max-w-4xl mx-auto rounded-2xl border border-[#30261C]/10 bg-white/80 backdrop-blur-sm shadow-[0_10px_40px_rgba(48,38,28,0.10)] text-left";

  if (submitted) {
    return (
      <div className={`${cardClass} p-4 sm:p-6`} data-home-lead="done">
        <PriorityCallbackOffer phone={phone} source={SOURCE} theme="light" />
      </div>
    );
  }

  if (recentLead) {
    return (
      <div className={`${cardClass} p-5 text-center space-y-2`} data-home-lead="recent">
        <CheckCircle2 className="w-6 h-6 text-[#D29E0D] mx-auto" />
        <p className="text-base text-[#30261C] font-semibold">We already have your request</p>
        <p className="text-sm text-[#30261C]/75">
          Our team will call you
          {recentLead.phoneLast4 ? (
            <>
              {" "}on the number ending <strong>{recentLead.phoneLast4}</strong>
            </>
          ) : null}
          . To talk now, call{" "}
          <a href={OFFICE_PHONE_HREF} className="font-semibold underline">
            {OFFICE_PHONE_TEXT}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setRecentLead(null)}
          className="text-sm text-[#9A7309] font-semibold underline cursor-pointer"
        >
          Send a new request
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full h-12 rounded-xl bg-white border text-[#30261C] placeholder-[#30261C]/45 px-4 text-[15px] outline-none transition-colors focus:border-[#D29E0D]";
  const fieldError = (text?: string) =>
    text ? (
      <p role="alert" className="text-red-600 text-xs pl-1 mt-1">
        {text}
      </p>
    ) : null;

  return (
    <div className={`${cardClass} p-4 sm:p-5 md:p-6`} data-home-lead="form">
      <p className="text-[#30261C] text-lg md:text-xl font-semibold leading-snug mb-1">
        Get a free call back from an associate
      </p>
      <p className="text-[#30261C]/70 text-sm mb-3 md:mb-4">
        We call back every day, 10 am to 7:30 pm.
      </p>

      <form
        onSubmit={handleSubmit}
        onFocusCapture={() => {
          markLeadFormEngaged();
          trackLeadFormStarted("home_hero");
        }}
        noValidate
        data-lead-funnel="inline"
        className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1.15fr_auto] gap-2.5 md:gap-3 md:items-start"
      >
        <div>
          <label htmlFor="home-lead-name" className="sr-only">Your name</label>
          <input
            id="home-lead-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value.replace(NOT_NAME_CHARACTERS, "").slice(0, 80));
              setErrors((prev) => ({ ...prev, name: undefined, form: undefined }));
            }}
            className={`${inputClass} ${errors.name ? "border-red-400" : "border-[#30261C]/15"}`}
          />
          {fieldError(errors.name)}
        </div>

        <div>
          <div className="relative">
            <label htmlFor="home-lead-phone" className="sr-only">10-digit mobile number</label>
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#9A7309] pointer-events-none">
              +91
            </span>
            <input
              id="home-lead-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="Mobile number"
              value={phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              className={`${inputClass} pl-12 ${errors.phone ? "border-red-400" : "border-[#30261C]/15"}`}
            />
          </div>
          {fieldError(errors.phone)}
        </div>

        <div className="relative">
          <label htmlFor="home-lead-help" className="sr-only">What do you need help with?</label>
          <select
            id="home-lead-help"
            name="help"
            value={help}
            onChange={(e) => setHelp(e.target.value)}
            className={`${inputClass} appearance-none pr-9 border-[#30261C]/15 ${help ? "" : "text-[#30261C]/45"}`}
          >
            <option value="">What do you need help with?</option>
            {HELP_OPTIONS.map((option) => (
              <option key={option.label} value={option.label}>
                {option.label}
              </option>
            ))}
          </select>
          <svg
            className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#30261C]/50 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {/* Honeypot: hidden from people and from screen readers */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="home-lead-website">Website</label>
          <input
            id="home-lead-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 rounded-xl bg-[#30261C] hover:opacity-90 text-white font-semibold px-6 flex items-center justify-center gap-2 text-[15px] whitespace-nowrap disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? (
            "Sending..."
          ) : (
            <>
              Request a call back <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {errors.form && (
        <p role="alert" className="text-red-600 text-xs mt-2">
          {errors.form}
        </p>
      )}

      <div className="mt-3 md:mt-4 grid grid-cols-2 gap-2.5 md:flex md:items-center md:gap-6">
        <a
          href={OFFICE_PHONE_HREF}
          onClick={() => {
            track("home_hero_call_click");
            trackClarityEvent("home_hero_call_click");
          }}
          className="h-11 md:h-auto rounded-xl md:rounded-none border md:border-0 border-[#30261C]/20 text-[#30261C] font-semibold text-sm flex items-center justify-center gap-2 md:hover:underline"
        >
          <Phone className="w-4 h-4 text-[#D29E0D]" />
          <span className="md:hidden">Call now</span>
          <span className="hidden md:inline">Call {OFFICE_PHONE_TEXT}</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            track("home_hero_whatsapp_click");
            trackClarityEvent("home_hero_whatsapp_click");
          }}
          className="h-11 md:h-auto rounded-xl md:rounded-none border md:border-0 border-[#25D366]/60 text-[#128C4B] font-semibold text-sm flex items-center justify-center gap-2 md:hover:underline"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="md:hidden">WhatsApp</span>
          <span className="hidden md:inline">Chat on WhatsApp</span>
        </a>
        <p className="col-span-2 md:ml-auto text-[#30261C]/60 text-xs text-center md:text-right">
          Your details stay confidential.
        </p>
      </div>
    </div>
  );
}
