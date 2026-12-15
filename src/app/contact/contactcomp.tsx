"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import payu from "../../../public/payu.png";
import PriorityCallbackOffer from "@/components/PriorityCallbackOffer";
import { 
  Shield, 
  Users, 
  Target, 
  User, 
  Mail, 
  Phone, 
  Briefcase, 
  MessageSquare, 
  ShieldCheck, 
  Clock, 
  Send,
  Flame,
  MessageCircle,
  Star,
  MapPin
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { SiTrustpilot } from "react-icons/si";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { markLeadSubmitted } from "@/lib/leadCapturePolicy";

import Navbar from "@/newcomp/Navbar";
import Footer from "@/newcomp/Footer";

const SERVICE_OPTIONS = [
  { label: "Loan Settlement", description: "Negotiating and settling outstanding debts and controlling harassment." },
  { label: "IPR/Trademark/Copyright/Patent", description: "Protecting intellectual property rights." },
  { label: "Arbitration", description: "Private dispute resolution outside court." },
  { label: "Drafting", description: "Creating legal documents and contracts." },
  { label: "Real Estate", description: "Property disputes, buying/selling legalities." },
  { label: "Entertainment Law", description: "Media, film, and artist legal matters." },
  { label: "Corporate Law", description: "Business formation, compliance, and M&A." },
  { label: "Cyber and IT Law", description: "Online crimes, data privacy, and digital rights." },
  { label: "Litigation", description: "Court representation for civil/criminal cases." },
  { label: "Civil/Family/Divorce", description: "Divorce, custody, and family disputes." },
];

// What the visitor has typed is kept for this browser tab, so leaving the page and coming back does not wipe it
const DRAFT_KEY = "ama_contact_form_draft";
const RESEND_WAIT_SECONDS = 30;
// Letters of any script, combining marks, spaces, dots, apostrophes and hyphens are allowed in a name.
// Built with RegExp() because the project's compile target is older than Unicode property escapes.
const NOT_NAME_CHARACTERS = new RegExp("[^\\p{L}\\p{M}\\s.'-]", "gu");
const OFFICE_PHONE_HREF = "tel:+918700343611";
const OFFICE_PHONE_TEXT = "+91 87003 43611";

const ContactComp = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    serviceRequired: "",
    message: "",
  });
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [pendingId, setPendingId] = useState("");
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [renderTime, setRenderTime] = useState(0);

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    serviceRequired: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  // A problem sending the form (server or network), shown above the button
  const [formError, setFormError] = useState("");
  // A problem with the OTP step, shown under the OTP box
  const [otpError, setOtpError] = useState("");
  // Seconds until "Resend code" can be pressed again
  const [resendIn, setResendIn] = useState(0);
  const [draftReady, setDraftReady] = useState(false);

  // Validation functions
  // Any script is fine (Hindi, Tamil, ...), as are dots, apostrophes and hyphens: "Mohd. Arif", "D'Souza"
  const validateName = (name: string) => {
    if (!name.trim()) return "Please enter your name";
    if (name.trim().length < 2) return "Please enter your full name";
    return "";
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) return ""; // optional
    if (!emailRegex.test(email.trim())) return "This email does not look right. Fix it or leave it blank";
    return "";
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^\d{10}$/;
    if (!phone) return "Please enter your phone number";
    if (!phoneRegex.test(phone)) return "Phone number must be 10 digits, without +91 or 0";
    return "";
  };

  // The message is optional
  const validateMessage = (message: string) => {
    if (message.length > 3000) return "Please shorten your message";
    return "";
  };

  const validateService = (service: string) => {
    if (!service) return "Please choose the service you need";
    return "";
  };

  useEffect(() => {
    setRenderTime(Date.now());
    try {
      const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null");
      if (draft && typeof draft === "object") {
        const text = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max) : "");
        const service = text(draft.serviceRequired, 80);
        setFormState((prev) => ({
          ...prev,
          name: text(draft.name, 80),
          email: text(draft.email, 120),
          phone: text(draft.phone, 10).replace(/[^0-9]/g, ""),
          serviceRequired: SERVICE_OPTIONS.some((option) => option.label === service) ? service : "",
          message: text(draft.message, 3000),
        }));
      }
    } catch {
      // Ignore storage errors
    }
    setDraftReady(true);
    try {
      const savedUrl = sessionStorage.getItem("ama_seo_landing_url") || "";
      const refUrl =
        document.referrer &&
        document.referrer.includes(window.location.host) &&
        !document.referrer.endsWith("/contact")
          ? document.referrer
          : "";
      const originSeoUrl = (savedUrl || refUrl).toLowerCase();
      if (
        originSeoUrl &&
        /settle|loan|credit-card|bank|npa|ots|cibil|recovery|harass|lok-adalat|challan|defaulter|emi|bounce|138|section-25|repossession|freed|navi|moneyview|fibe|bajaj/.test(
          originSeoUrl
        )
      ) {
        setFormState((prev) =>
          prev.serviceRequired ? prev : { ...prev, serviceRequired: "Loan Settlement" }
        );
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!draftReady) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(formState));
    } catch {
      // Ignore storage errors
    }
  }, [formState, draftReady]);

  // Countdown for "Resend code"
  useEffect(() => {
    if (resendIn <= 0) return;
    const timer = setTimeout(() => setResendIn((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendIn]);

  const clearDraft = () => {
    setDraftReady(false);
    try {
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "name") {
      newValue = value.replace(NOT_NAME_CHARACTERS, "");
    } else if (name === "phone") {
      newValue = value.replace(/[^0-9]/g, "");
    }

    setFormState({
      ...formState,
      [name]: newValue,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
    setFormError("");
  };

  const validateForm = () => {
    const nameError = validateName(formState.name);
    const emailError = validateEmail(formState.email);
    const phoneError = validatePhone(formState.phone);
    const serviceError = validateService(formState.serviceRequired);
    const messageError = validateMessage(formState.message);

    setErrors({
      name: nameError,
      email: emailError,
      phone: phoneError,
      serviceRequired: serviceError,
      message: messageError,
    });

    // The first field that needs fixing, in the order they appear on the page
    if (nameError) return "name";
    if (emailError) return "email";
    if (phoneError) return "phone";
    if (serviceError) return "serviceRequired";
    if (messageError) return "message";
    return "";
  };

  const focusField = (form: HTMLFormElement | null, field: string) => {
    const element = form?.querySelector<HTMLElement>(`[name="${field}"]`);
    if (!element) return;
    element.scrollIntoView({ behavior: "smooth", block: "center" });
    element.focus({ preventScroll: true });
  };

  // Ask the server to send the OTP. The first send and "Resend code" both come here.
  const requestOtp = async () => {
    const isResend = otpSent;
    setIsSubmitting(true);
    setFormError("");
    setOtpError("");
    try {
      // The server treats a submit within 4 seconds of the page loading as a bot and quietly sends no OTP.
      // A returning visitor whose details were restored can be that fast, so wait those seconds out.
      const sinceRender = Date.now() - renderTime;
      if (renderTime && sinceRender < 4500) {
        await new Promise((resolve) => setTimeout(resolve, 4500 - sinceRender));
      }

      let recaptchaToken = "";
      if (executeRecaptcha) {
        recaptchaToken = await executeRecaptcha("contact_form");
      }

      let trackedSubmissionUrl = window.location.href;
      try {
        const savedSeoUrl = sessionStorage.getItem("ama_seo_landing_url");
        const validReferrer =
          document.referrer &&
          document.referrer.includes(window.location.host) &&
          !document.referrer.endsWith("/contact")
            ? document.referrer
            : "";
        if (savedSeoUrl) {
          trackedSubmissionUrl = savedSeoUrl;
        } else if (validReferrer) {
          trackedSubmissionUrl = validReferrer;
        }
      } catch {
        // Fallback to window.location.href
      }

      const response = await fetch("/api/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formState,
          name: formState.name.trim(),
          email: formState.email.trim(),
          source: "Contact Page",
          submissionUrl: trackedSubmissionUrl,
          recaptchaToken,
          renderTime
        }),
      });

      const data = await response.json();
      if (response.status === 409 && data.error === "DUPLICATE_LEAD") {
        setIsDuplicate(true);
        markLeadSubmitted(formState.phone);
        clearDraft();
        return;
      }
      if (!response.ok) throw new Error(data.message || data.error || "");

      setOtp("");
      setOtpSent(true);
      setPendingId(data.pendingId);
      setResendIn(RESEND_WAIT_SECONDS);
    } catch (error) {
      console.error("Error sending OTP:", error);
      const reason = error instanceof Error ? error.message : "";
      const text =
        !reason || reason === "Internal server error" || reason === "Failed to fetch"
          ? `We could not send the code. Please try again, or call us at ${OFFICE_PHONE_TEXT}.`
          : reason;
      if (isResend) setOtpError(text);
      else setFormError(text);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Back to the form to correct the phone number
  const changeNumber = () => {
    setOtpSent(false);
    setOtp("");
    setOtpError("");
    setPendingId("");
    setResendIn(0);
  };

  const handleSubmitClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const form = e.currentTarget.closest("form");
    if (!otpSent) {
      const firstInvalid = validateForm();
      if (firstInvalid) {
        focusField(form, firstInvalid);
        return;
      }
      await requestOtp();
      return;
    }

    if (otp.length !== 6) {
      setOtpError("Please enter the 6-digit code we sent you on WhatsApp");
      focusField(form, "otp");
      return;
    }
    setIsSubmitting(true);
    setOtpError("");
    try {
      const response = await fetch("/api/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pendingId, otp }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "");

      setSubmitted(true);
      markLeadSubmitted(formState.phone);
      clearDraft();
    } catch (error) {
      console.error("Error verifying OTP:", error);
      const reason = error instanceof Error ? error.message : "";
      setOtpError(
        reason === "Invalid OTP"
          ? "That code is not right. Please check it and try again."
          : reason === "OTP has expired" || reason === "Invalid or expired OTP session"
          ? "That code has expired. Tap Resend code to get a new one."
          : "We could not check the code. Please try again."
      );
      focusField(form, "otp");
    } finally {
      setIsSubmitting(false);
    }
  };

  // The reason a field was not accepted, shown right under it
  const fieldError = (text: string) =>
    text ? (
      <p role="alert" className="text-red-600 text-xs pl-1" style={{ marginTop: 4 }}>
        {text}
      </p>
    ) : null;

  // The actual Form UI component so we can reuse it between mobile and desktop without duplicating a lot of code
  const renderFormInputs = (isMobile?: boolean) => (
    <>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <User className="w-4 h-4 text-gray-400" />
        </div>
        <input
          type="text"
          name="name"
          value={formState.name}
          onChange={handleChange}
          onBlur={() => setErrors({ ...errors, name: validateName(formState.name) })}
          className={`w-full bg-[#FCFBF8] border ${errors.name ? 'border-red-400' : 'border-gray-200'} rounded-xl py-3.5 pl-11 pr-4 text-sm text-black focus:outline-none focus:border-[#E19100] transition-colors`}
          placeholder="Your Name"
          autoComplete="name"
        />
      </div>
      {fieldError(errors.name)}

      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <Mail className="w-4 h-4 text-gray-400" />
        </div>
        <input
          type="email"
          name="email"
          value={formState.email}
          onChange={handleChange}
          onBlur={() => setErrors({ ...errors, email: validateEmail(formState.email) })}
          className={`w-full bg-[#FCFBF8] border ${errors.email ? 'border-red-400' : 'border-gray-200'} rounded-xl py-3.5 pl-11 pr-4 text-sm text-black focus:outline-none focus:border-[#E19100] transition-colors`}
          placeholder="Your Email (optional)"
          autoComplete="email"
        />
      </div>
      {fieldError(errors.email)}

      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <Phone className="w-4 h-4 text-gray-400" />
        </div>
        <input
          type="tel"
          name="phone"
          value={formState.phone}
          onChange={handleChange}
          onBlur={() => setErrors({ ...errors, phone: validatePhone(formState.phone) })}
          disabled={otpSent}
          maxLength={10}
          className={`w-full bg-[#FCFBF8] border ${errors.phone ? 'border-red-400' : 'border-gray-200'} rounded-xl py-3.5 pl-11 pr-11 text-sm text-black focus:outline-none focus:border-[#E19100] transition-colors`}
          placeholder="Your Phone Number"
        />
        <FaWhatsapp className="absolute right-4 top-1/2 -translate-y-1/2 text-[#25D366] text-lg pointer-events-none" />
      </div>
      {fieldError(errors.phone)}

      {otpSent && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-[#E9C46A]/60 bg-[#FDF8E7] p-3 space-y-2"
          data-otp-step
        >
          <p className="text-xs text-[#30261C] text-center">
            We sent a 6-digit code on <span className="font-bold">WhatsApp</span> to +91 {formState.phone}.
          </p>
          <input
            type="text"
            name="otp"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
              setOtpError("");
            }}
            className={`w-full bg-white border ${otpError ? 'border-red-400' : 'border-gray-200'} rounded-xl py-3.5 px-4 text-center tracking-widest font-bold text-sm text-black focus:outline-none focus:border-[#E19100] transition-colors`}
            placeholder="ENTER 6-DIGIT OTP"
          />
          {otpError && (
            <p role="alert" className="text-red-600 text-xs text-center">
              {otpError}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs">
            <button
              type="button"
              onClick={requestOtp}
              disabled={resendIn > 0 || isSubmitting}
              className="font-bold text-[#B77400] underline cursor-pointer disabled:no-underline disabled:text-gray-400 disabled:cursor-default"
            >
              {resendIn > 0 ? `Resend code in ${resendIn}s` : "Resend code"}
            </button>
            <button
              type="button"
              onClick={changeNumber}
              disabled={isSubmitting}
              className="font-bold text-[#B77400] underline cursor-pointer"
            >
              Change number
            </button>
          </div>
          <p className="text-[11px] text-[#30261C] text-center">
            No WhatsApp on this number?{" "}
            <a href={OFFICE_PHONE_HREF} className="font-bold underline">
              Call us at {OFFICE_PHONE_TEXT}
            </a>
          </p>
        </motion.div>
      )}

      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
          <Briefcase className="w-4 h-4 text-gray-400" />
        </div>
        <select
          name="serviceRequired"
          value={formState.serviceRequired}
          onChange={handleChange}
          onBlur={() => setErrors({ ...errors, serviceRequired: validateService(formState.serviceRequired) })}
          disabled={otpSent}
          className={`w-full bg-[#FCFBF8] border ${errors.serviceRequired ? 'border-red-400' : 'border-gray-200'} rounded-xl py-3.5 pl-11 pr-10 text-sm text-black appearance-none focus:outline-none focus:border-[#E19100] transition-colors relative cursor-pointer`}
        >
          <option value="" disabled>Select Service Required</option>
          {SERVICE_OPTIONS.map((service) => (
            <option key={service.label} value={service.label}>{service.label}</option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {fieldError(errors.serviceRequired)}

      <div className="relative">
        <div className="absolute left-4 top-4 pointer-events-none">
          <MessageSquare className="w-4 h-4 text-gray-400" />
        </div>
        <textarea
          name="message"
          value={formState.message}
          onChange={handleChange}
          onBlur={() => setErrors({ ...errors, message: validateMessage(formState.message) })}
          rows={4}
          className={`w-full bg-[#FCFBF8] border ${errors.message ? 'border-red-400' : 'border-gray-200'} rounded-xl py-3.5 pl-11 pr-4 text-sm text-black focus:outline-none focus:border-[#E19100] transition-colors resize-none`}
          placeholder="Your Message (optional)"
        />
      </div>
      {fieldError(errors.message)}

      {formError && (
        <p role="alert" className="text-red-600 text-xs text-center">
          {formError}
        </p>
      )}

      {/* Trust badges below textarea */}
      <div className={`grid grid-cols-3 gap-2 mt-4 text-[#30261C] font-medium ${isMobile ? 'text-[10px]' : 'text-xs border-t border-gray-100 pt-6 mt-6'}`}>
         <div className={`flex items-center justify-center gap-1.5 ${isMobile ? 'bg-white border border-gray-100 py-2 rounded-lg shadow-sm' : ''}`}>
            <ShieldCheck className="w-4 h-4 text-[#D2A02A]" /> 100% Confidential
         </div>
         <div className={`flex items-center justify-center gap-1.5 ${isMobile ? 'bg-white border border-gray-100 py-2 rounded-lg shadow-sm' : ''}`}>
            <Clock className="w-4 h-4 text-[#D2A02A]" /> Quick Response
         </div>
         <div className={`flex items-center justify-center gap-1.5 ${isMobile ? 'bg-white border border-gray-100 py-2 rounded-lg shadow-sm' : 'hidden md:flex'}`}>
            <Users className="w-4 h-4 text-[#D2A02A]" /> Expert Support
         </div>
      </div>

      <button
        onClick={handleSubmitClick}
        disabled={isSubmitting}
        className="w-full bg-[#dda321] hover:bg-[#c9921b] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors mt-4 shadow-md"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            {otpSent ? "Verifying..." : "Sending..."}
          </span>
        ) : (
          <>
            {otpSent ? "Verify OTP" : "Send Message"} 
            {!otpSent && <Send className="w-4 h-4" />}
          </>
        )}
      </button>
      
      <p className="text-xs text-[#30261C] mt-3 text-center">
        By clicking submit, you agree to share these details with us for the purpose of contacting you regarding our services. Please read our <Link href="/privacy-policy" className="text-[#E19100] hover:underline">Privacy Policy</Link> for more details.
      </p>

      <div className="flex flex-col items-center gap-2 md:gap-4 pt-4 md:pt-6">
        <div className="opacity-80 hover:opacity-100 transition-opacity">
          <Image src={payu} alt="Secured by PayU" className="w-24 md:w-32 h-auto" />
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#FCFBF8] flex flex-col font-[family-name:var(--font-polysans)]">
      <Navbar />
      
      <main className="flex-grow pt-[90px] md:pt-[120px] px-4 md:px-8 max-w-[1440px] mx-auto w-full mb-[80px]">
        
        {/* ===================== MOBILE VIEW ===================== */}
        <div className="flex flex-col lg:hidden w-full max-w-md mx-auto gap-8 pt-6">
          
          {/* Form Card (Moved to top) */}
          <div className="bg-white rounded-[24px] p-5 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-[#E9C46A]/20 relative pt-10">
             {/* Badge */}
             <div className="absolute top-0 left-6 bg-[#D2A02A] text-white text-[10px] font-bold px-4 py-1.5 rounded-b-lg flex items-center gap-1.5 shadow-sm">
                <Shield className="w-3 h-3" /> WE'RE HERE TO HELP
             </div>

             <div className="mb-5 relative z-10">
                <p className="text-2xl font-bold text-[#30261C] mb-1">Send Us a Message</p>
                <p className="text-[13px] text-[#30261C]">Fill out the form below and our team will get back to you shortly.</p>
             </div>

             {submitted ? (
                <PriorityCallbackOffer phone={formState.phone} source="Contact Page" />
              ) : isDuplicate ? (
                <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-blue-500" />
                  </div>
                  <p className="text-xl font-bold text-[#30261C]">Already Submitted!</p>
                  <p className="text-[#30261C]">Check your WhatsApp for your assigned executive.</p>
                  <button onClick={() => setIsDuplicate(false)} className="px-6 py-2 bg-gray-100 rounded-lg text-sm font-semibold">Close</button>
                </div>
              ) : (
                <form className="space-y-3 relative z-10">
                  {renderFormInputs(true)}
                </form>
              )}
          </div>

          {/* Alerts (Kept under form) */}
          <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl py-3 px-4 flex items-center justify-center gap-3 text-sm text-[#166534]">
             <ShieldCheck className="w-5 h-5 text-[#22C55E] shrink-0" />
             <p className="text-[13px]">We usually respond within <span className="font-bold">30 minutes</span></p>
          </div>
          
          <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-4 flex gap-3 text-sm text-[#991B1B]">
             <Flame className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
             <p className="text-[12px] leading-relaxed"><span className="font-bold text-red-600">Don't wait!</span> Secure the right legal guidance today. Your early action can make all the difference.</p>
          </div>

          {/* Headlines */}
          <div>
             <p className="text-4xl font-bold text-[#30261C] leading-[1.15] mb-4 tracking-tight">
                Your Legal Matters,<br/>
                <span className="text-[#E19100]">Our Priority.</span>
             </p>
             <p className="text-[#30261C] text-sm leading-relaxed font-medium">
                Clear guidance. Strategic solutions.<br/>
                Results that matter.
             </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-3 gap-2">
             <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-[#FDF8E7] flex items-center justify-center border border-[#E9C46A]/40 shadow-sm">
                   <Shield className="w-5 h-5 text-[#D2A02A]" />
                </div>
                <p className="font-bold text-[#30261C] text-[10px] leading-tight">Confidential<br/>& Secure</p>
                <p className="text-[9px] text-[#30261C] leading-tight px-1">Your information is always safe with us.</p>
             </div>
             <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-[#FDF8E7] flex items-center justify-center border border-[#E9C46A]/40 shadow-sm">
                   <Users className="w-5 h-5 text-[#D2A02A]" />
                </div>
                <p className="font-bold text-[#30261C] text-[10px] leading-tight">Expert Legal<br/>Guidance</p>
                <p className="text-[9px] text-[#30261C] leading-tight px-1">Advice from experienced legal professionals.</p>
             </div>
             <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-[#FDF8E7] flex items-center justify-center border border-[#E9C46A]/40 shadow-sm">
                   <Target className="w-5 h-5 text-[#D2A02A]" />
                </div>
                <p className="font-bold text-[#30261C] text-[10px] leading-tight">Results<br/>Focused</p>
                <p className="text-[9px] text-[#30261C] leading-tight px-1">Practical solutions tailored to your needs.</p>
             </div>
          </div>

          {/* Trusted By avatars */}
          <div className="flex items-center gap-3 bg-[#FDF8E7] py-2.5 px-4 rounded-2xl border border-[#E9C46A]/30 shadow-sm">
             <div className="flex -space-x-3 shrink-0">
                <div className="w-8 h-8 rounded-full border-2 border-[#FDF8E7] bg-white flex items-center justify-center relative z-10 shadow-sm">
                   <FcGoogle className="w-5 h-5" />
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-[#FDF8E7] bg-gray-300 overflow-hidden relative"><Image src="/testi1.png" fill alt="Client" className="object-cover" /></div>
                <div className="w-8 h-8 rounded-full border-2 border-[#FDF8E7] bg-gray-400 overflow-hidden relative"><Image src="/testi2.png" fill alt="Client" className="object-cover" /></div>
                <div className="w-8 h-8 rounded-full border-2 border-[#FDF8E7] bg-gray-500 overflow-hidden relative"><Image src="/testi3.png" fill alt="Client" className="object-cover" /></div>
             </div>
             <p className="text-[11px] text-[#30261C] font-medium">Trusted by <span className="text-[#E19100] font-bold">5,000+</span> Clients Across India</p>
          </div>

          {/* Ratings Mobile */}
          <div className="flex items-center justify-between gap-2 bg-white py-3 px-4 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] mt-2">
            <div className="flex items-center gap-1.5">
               <FcGoogle className="w-5 h-5" />
               <div className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <span className="text-[12px] font-bold text-[#30261C]">4.9</span>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-2.5 h-2.5 text-[#E19100] fill-[#E19100]" />)}
                    </div>
                  </div>
                  <span className="text-[9px] text-[#30261C] font-medium">Google Reviews</span>
               </div>
            </div>
            <div className="w-px h-8 bg-gray-100"></div>
            <div className="flex items-center gap-1.5">
               <SiTrustpilot className="w-5 h-5 text-[#00B67A]" />
               <div className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <span className="text-[12px] font-bold text-[#30261C]">4.8</span>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-[14px] h-[14px] bg-[#00B67A] flex items-center justify-center rounded-[2px]">
                          <Star className="w-2.5 h-2.5 text-white fill-white" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <span className="text-[9px] text-[#30261C] font-medium">Trustpilot</span>
               </div>
            </div>
          </div>

          {/* App Card Mobile */}
          <div className="bg-[#FDF8E7] rounded-[24px] p-5 border border-[#E9C46A]/30 flex flex-row items-center gap-4 relative overflow-hidden mt-2">
            <div className="w-[45%] flex justify-center items-center shrink-0">
               <Image src="/app_creative.png" alt="AMA Legal App" width={160} height={320} className="w-full max-w-[130px] h-auto object-contain" />
            </div>
            <div className="w-[55%] flex flex-col justify-center">
              <p className="text-[15px] font-bold text-[#30261C] leading-tight mb-1">Legal Support Now in Your Pocket</p>
              <p className="text-[10px] text-[#E19100] font-semibold mb-3">Download the AMA Legal Solutions App</p>
              
              <div className="flex flex-col gap-1.5 mb-4">
                 <div className="flex items-center gap-1.5 text-[9px] text-[#30261C] font-semibold">
                    <Target className="w-3.5 h-3.5 text-[#D2A02A]"/> Track Your Case
                 </div>
                 <div className="flex items-center gap-1.5 text-[9px] text-[#30261C] font-semibold">
                    <MessageSquare className="w-3.5 h-3.5 text-[#D2A02A]"/> Chat with Experts
                 </div>
                 <div className="flex items-center gap-1.5 text-[9px] text-[#30261C] font-semibold">
                    <Clock className="w-3.5 h-3.5 text-[#D2A02A]"/> Get Legal Updates
                 </div>
                 <div className="flex items-center gap-1.5 text-[9px] text-[#30261C] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D2A02A]"/> Secure & Easy to Use
                 </div>
              </div>

              <div className="flex flex-col gap-2">
                <Link href="https://play.google.com/store/apps/details?id=com.ama.ama_legal_solutions" target="_blank" className="hover:opacity-80 transition-opacity">
                  <Image src="/newAssets/appstore.svg" alt="App Store" width={100} height={30} className="h-7 w-auto" />
                </Link>
                <Link href="https://apps.apple.com/in/app/ama-legal-solutions/id6755156186" target="_blank" className="hover:opacity-80 transition-opacity">
                  <Image src="/newAssets/playstore.svg" alt="Google Play" width={100} height={30} className="h-7 w-auto" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Contact Info Mobile */}
          <div className="w-full bg-[#FDF8E7] rounded-[24px] py-5 px-4 mt-4 border border-[#E9C46A]/20 grid grid-cols-2 gap-y-6 gap-x-2">
             <a href={OFFICE_PHONE_HREF} className="flex flex-col items-center justify-center text-center px-1 py-1 rounded-xl active:bg-white/60">
                <span className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-2">
                   <Phone className="w-4 h-4 text-[#E19100]" />
                </span>
                <span className="text-[10px] text-[#30261C] mb-0.5">Call Us</span>
                <span className="text-[11px] font-bold text-[#30261C] underline">{OFFICE_PHONE_TEXT}</span>
             </a>
             
             <div className="flex flex-col items-center justify-center text-center px-1">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-2">
                   <Mail className="w-4 h-4 text-[#E19100]" />
                </div>
                <p className="text-[10px] text-[#30261C] mb-0.5">Email Us</p>
                <a href="mailto:notify@amalegalsolutions.com" className="text-[10px] font-bold text-[#30261C] hover:text-[#E19100] break-all w-full px-1">notify@amalegalsolutions.com</a>
             </div>

             <div className="flex flex-col items-center justify-center text-center px-1">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-2">
                   <Clock className="w-4 h-4 text-[#E19100]" />
                </div>
                <p className="text-[10px] text-[#30261C] mb-0.5">Mon - Sun</p>
                <p className="text-[11px] font-bold text-[#30261C]">10AM - 7:30PM</p>
             </div>

             <div className="flex flex-col items-center justify-center text-center px-1">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-2">
                   <MapPin className="w-4 h-4 text-[#E19100]" />
                </div>
                <p className="text-[10px] text-[#30261C] mb-0.5">Location</p>
                <a href="https://maps.app.goo.gl/C11eKgqm46oUwdio9" target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold text-[#30261C] hover:text-[#E19100]">Sector 57, Gurugram</a>
             </div>
          </div>

        </div>

        {/* ===================== DESKTOP VIEW ===================== */}
        <div className="hidden lg:flex lg:flex-row gap-12 lg:gap-20">
          
          {/* Left Section */}
          <div className="flex-1 max-w-3xl pt-4">
            
            <div className="inline-flex items-center gap-2 border border-[#E19100]/30 bg-[#E19100]/5 rounded-full px-4 py-1.5 mb-6 text-[#E19100] text-sm font-semibold uppercase tracking-wider">
              <Shield className="w-4 h-4" /> WE'RE HERE TO HELP
            </div>

            <h1 className="text-[40px] md:text-[56px] font-bold text-[#30261C] leading-[1.1] mb-4">
              Your Legal Matters,<br/>
              <span className="text-[#E19100]">Our Priority.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-[#30261C] mb-12 max-w-2xl leading-relaxed">
              Connect with our legal experts to receive clear, strategic, and results-driven legal guidance tailored to your needs.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="flex flex-col gap-3">
                <div className="w-14 h-14 rounded-full bg-[#FDF8E7] flex items-center justify-center border border-[#E9C46A]/40">
                  <Shield className="w-6 h-6 text-[#D2A02A]" />
                </div>
                <div>
                  <p className="font-bold text-[#30261C] mb-1">Confidential<br/>& Secure</p>
                  <p className="text-sm text-[#30261C]">Your information is always safe with us.</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="w-14 h-14 rounded-full bg-[#FDF8E7] flex items-center justify-center border border-[#E9C46A]/40">
                  <Users className="w-6 h-6 text-[#D2A02A]" />
                </div>
                <div>
                  <p className="font-bold text-[#30261C] mb-1">Expert Legal<br/>Guidance</p>
                  <p className="text-sm text-[#30261C]">Get advice from experienced legal professionals.</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="w-14 h-14 rounded-full bg-[#FDF8E7] flex items-center justify-center border border-[#E9C46A]/40">
                  <Target className="w-6 h-6 text-[#D2A02A]" />
                </div>
                <div>
                  <p className="font-bold text-[#30261C] mb-1">Results<br/>Focused</p>
                  <p className="text-sm text-[#30261C]">Practical solutions tailored to your unique needs.</p>
                </div>
              </div>
            </div>

            {/* Trusted Clients */}
            <div className="mb-12">
              <p className="text-lg text-[#30261C] mb-6 font-medium">Trusted by Clients Across India</p>
              <div className="flex flex-wrap items-center gap-8 md:gap-12 opacity-80 mb-8">
                <Image src="/newAssets/clientLogos/1.png" width={80} height={40} alt="BCB" className="h-8 w-auto object-contain" />
                <Image src="/newAssets/clientLogos/3.png" width={80} height={40} alt="HDFC Bank" className="h-8 w-auto object-contain" />
                <Image src="/newAssets/clientLogos/4.png" width={80} height={40} alt="IPR Karo" className="h-8 w-auto object-contain" />
                <Image src="/newAssets/clientLogos/6.png" width={100} height={40} alt="CredSettle" className="h-8 w-auto object-contain" />
                <Image src="/newAssets/clientLogos/7.png" width={100} height={40} alt="Hero Fincorp" className="h-8 w-auto object-contain" />
                <Image src="/newAssets/clientLogos/8.png" width={80} height={40} alt="Jivo Energy" className="h-8 w-auto object-contain" />
                <Image src="/newAssets/clientLogos/11.png" width={80} height={40} alt="Billcut" className="h-8 w-auto object-contain" />
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <FcGoogle className="w-8 h-8" />
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#30261C] text-lg leading-none">4.9</span>
                      <div className="flex gap-0.5">
                         {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-[#E19100] fill-[#E19100]" />)}
                      </div>
                    </div>
                    <span className="text-[11px] text-[#30261C] font-medium mt-0.5">Google Reviews</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <SiTrustpilot className="w-8 h-8 text-[#00B67A]" />
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#30261C] text-lg leading-none">4.8</span>
                      <div className="flex gap-1">
                         {[...Array(5)].map((_, i) => (
                           <div key={i} className="w-5 h-5 bg-[#00B67A] flex items-center justify-center rounded-[3px]">
                             <Star className="w-3.5 h-3.5 text-white fill-white" />
                           </div>
                         ))}
                      </div>
                    </div>
                    <span className="text-[11px] text-[#30261C] font-medium mt-0.5">Trustpilot</span>
                  </div>
                </div>
              </div>
            </div>

            {/* App Card */}
            <div className="bg-[#FDF8E7] rounded-3xl p-6 md:p-8 border border-[#E9C46A]/30 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
              <div className="md:w-1/3 flex justify-center">
                 <Image src="/app_creative.png" alt="AMA Legal Solutions App" width={200} height={400} className="w-full max-w-[160px] h-auto object-contain" />
              </div>
              <div className="md:w-2/3">
                <p className="text-xl md:text-2xl font-bold text-[#30261C] mb-1">Legal Support Now in Your Pocket</p>
                <p className="text-sm text-[#E19100] font-semibold mb-6">Download the AMA Legal Solutions App</p>
                
                <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-6">
                   <div className="flex items-center gap-2 text-sm text-[#30261C] font-medium">
                      <div className="w-5 h-5 flex items-center justify-center text-[#D2A02A]"><Target className="w-4 h-4"/></div> Track Your Case
                   </div>
                   <div className="flex items-center gap-2 text-sm text-[#30261C] font-medium">
                      <div className="w-5 h-5 flex items-center justify-center text-[#D2A02A]"><MessageSquare className="w-4 h-4"/></div> Chat with Experts
                   </div>
                   <div className="flex items-center gap-2 text-sm text-[#30261C] font-medium">
                      <div className="w-5 h-5 flex items-center justify-center text-[#D2A02A]"><Clock className="w-4 h-4"/></div> Get Legal Updates
                   </div>
                   <div className="flex items-center gap-2 text-sm text-[#30261C] font-medium">
                      <div className="w-5 h-5 flex items-center justify-center text-[#D2A02A]"><ShieldCheck className="w-4 h-4"/></div> Secure & Easy to Use
                   </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link href="https://play.google.com/store/apps/details?id=com.ama.ama_legal_solutions" target="_blank" className="hover:opacity-80 transition-opacity">
                    <Image src="/newAssets/appstore.svg" alt="Download on App Store" width={120} height={35} className="h-9 w-auto" />
                  </Link>
                  <Link href="https://apps.apple.com/in/app/ama-legal-solutions/id6755156186" target="_blank" className="hover:opacity-80 transition-opacity">
                    <Image src="/newAssets/playstore.svg" alt="Get it on Google Play" width={120} height={35} className="h-9 w-auto" />
                  </Link>
                </div>
              </div>
            </div>

          </div>

          {/* Right Section - Form Card */}
          <div className="w-full lg:w-[480px] shrink-0">
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 relative h-fit">
              
              <div className="flex items-center justify-center mb-6">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-12 h-[1px] bg-[#E19100]/30 -left-16"></div>
                  <div className="w-12 h-12 bg-[#FDF8E7] rounded-xl flex items-center justify-center text-[#E19100]">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="absolute w-12 h-[1px] bg-[#E19100]/30 -right-16"></div>
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-center text-[#30261C] mb-2">Send Us a Message</h2>
              <p className="text-center text-sm text-[#30261C] mb-8 max-w-[280px] mx-auto">
                Fill out the form below and our team will get back to you shortly.
              </p>

              {submitted ? (
                <PriorityCallbackOffer phone={formState.phone} source="Contact Page" />
              ) : isDuplicate ? (
                <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-blue-500" />
                  </div>
                  <p className="text-xl font-bold text-[#30261C]">Already Submitted!</p>
                  <p className="text-[#30261C]">Check your WhatsApp for your assigned executive.</p>
                  <button onClick={() => setIsDuplicate(false)} className="px-6 py-2 bg-gray-100 rounded-lg text-sm font-semibold">Close</button>
                </div>
              ) : (
                <form className="space-y-4">
                  {renderFormInputs(false)}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Banner Section Desktop */}
        <div className="hidden lg:flex w-full bg-[#FDF8E7] rounded-3xl py-6 px-6 md:px-12 mt-16 flex-col md:flex-row items-center justify-between gap-6 border border-[#E9C46A]/20">
          
          <a href={OFFICE_PHONE_HREF} className="group flex items-center gap-4">
            <span className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
               <Phone className="w-5 h-5 text-[#E19100]" />
            </span>
            <span>
              <span className="text-sm text-[#30261C] block">Prefer to talk?</span>
              <span className="font-bold text-[#30261C] group-hover:text-[#E19100] transition-colors block">Call us at {OFFICE_PHONE_TEXT}</span>
            </span>
          </a>
          
          <div className="w-px h-12 bg-[#30261C]/10 hidden md:block"></div>
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
               <Mail className="w-5 h-5 text-[#E19100]" />
            </div>
            <div>
              <p className="text-sm text-[#30261C]">Email us</p>
              <a href="mailto:notify@amalegalsolutions.com" className="font-bold text-[#30261C] hover:text-[#E19100] transition-colors block">notify@amalegalsolutions.com</a>
            </div>
          </div>
          
          <div className="w-px h-12 bg-[#30261C]/10 hidden md:block"></div>
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
               <Clock className="w-5 h-5 text-[#E19100]" />
            </div>
            <div>
              <p className="text-sm text-[#30261C]">Our Office Hours</p>
              <p className="font-bold text-[#30261C]">Mon - Sun: 10:00 AM - 7:30 PM</p>
            </div>
          </div>

          <div className="w-px h-12 bg-[#30261C]/10 hidden md:block"></div>
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
               <MapPin className="w-5 h-5 text-[#E19100]" />
            </div>
            <div>
              <p className="text-sm text-[#30261C]">Location</p>
              <a href="https://maps.app.goo.gl/C11eKgqm46oUwdio9" target="_blank" rel="noopener noreferrer" className="font-bold text-[#30261C] hover:text-[#E19100] transition-colors block">Sector 57, Gurugram</a>
            </div>
          </div>

        </div>

        {/* Map Section */}
        <div className="mt-16 w-full grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          <div className="lg:col-span-1 bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-[#FDF8E7] rounded-xl flex items-center justify-center text-[#E19100] mb-6">
                <MapPin className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-[#30261C] mb-4">Visit Our Office</h2>
              <p className="text-sm text-[#30261C]/80 leading-relaxed mb-6">
                AMA Legal Solutions is located in Gurgaon, Haryana. Drop by for a consultation or reach out to schedule an appointment.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-[#30261C] text-sm">Office Address</h3>
                  <p className="text-sm text-[#30261C]/70 mt-1">
                    Sector 57, Sushant Lok 2, Gurugram, Haryana 122011
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-[#30261C] text-sm">Office Hours</h3>
                  <p className="text-sm text-[#30261C]/70 mt-1">
                    Monday – Sunday: 10:00 AM – 7:30 PM
                  </p>
                </div>
              </div>
            </div>
            <div className="pt-8">
              <a 
                href="https://maps.app.goo.gl/C11eKgqm46oUwdio9" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#dda321] hover:bg-[#c9921b] text-white font-bold rounded-xl transition-colors shadow-sm text-sm"
              >
                Get Directions on Google Maps
              </a>
            </div>
          </div>
          <div className="lg:col-span-2 relative min-h-[350px] rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-gray-100">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.786864055198!2d77.0878512!3d28.425687399999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8b74fa3c4bce8f29%3A0x9c0cf35a3104b12e!2sAMA%20LEGAL%20SOLUTIONS!5e0!3m2!1sen!2sin!4v1782799376041!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: "400px" }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="strict-origin-when-cross-origin"
              title="AMA Legal Solutions Location Map"
            ></iframe>
          </div>
        </div>

      </main>

      <Footer/> 
    </div>
  );
};

export default ContactComp;
