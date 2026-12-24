"use client";

import React, { useState, useEffect, useRef } from "react";
import { track } from "@vercel/analytics";
import { usePathname } from "next/navigation";
import InteractiveLeadFunnel, { FunnelPreset, getLenderFromPath } from "./InteractiveLeadFunnel";
import { canAutoPrompt, markAutoPromptDismissed, markAutoPromptShown, markLeadFormEngaged } from "@/lib/leadCapturePolicy";
import { trackClarityEvent } from "@/lib/clarity";

interface ModalEventDetail {
  preset?: FunnelPreset;
  calculatorData?: {
    loanAmount?: number;
    interest?: number;
    penalty?: number;
    estimatedMin?: number;
    estimatedMax?: number;
    waiverPercent?: string;
    lenderType?: string;
  };
}

export function openLeadModal(detail?: ModalEventDetail) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("openInteractiveLeadModal", { detail }));
  }
}

/**
 * Checks whether a path is a utility, operational, checkout, or administrative route.
 */
export function isUtilityPath(pathname: string | null): boolean {
  if (!pathname) return true;
  const path = pathname.toLowerCase();
  
  return (
    path.startsWith("/admin") ||
    path.startsWith("/login") ||
    path.startsWith("/careers") ||
    path.startsWith("/api") ||
    path === "/contact" ||
    path === "/support" ||
    path === "/privacy-policy" ||
    path === "/terms-and-conditions" ||
    path === "/failure" ||
    path === "/payment-success" ||
    path.startsWith("/payment-success/") ||
    path === "/payment" ||
    path.startsWith("/payment/") ||
    path === "/thank-you" ||
    path.startsWith("/thank-you/") ||
    path === "/settlement-thank-you" ||
    path.startsWith("/settlement-thank-you/") ||
    path === "/sales-job-vacancies-in-gurgaon" ||
    path === "/telecaller-vacancies-in-gurgaon" ||
    // Traffic-challan guide: informational only, challan enquiries are not taken
    path === "/special-lok-adalat-for-challan"
  );
}

/* Comparison pages built on src/components/comparison/kit.tsx. Each embeds its own inline form. */
const COMPARISON_ROUTES = new Set([
  "/loan-settlement-lawyer-vs-company-vs-yourself",
  "/settled-vs-closed-vs-written-off-loan",
  "/loan-settlement-vs-debt-consolidation",
  "/credit-card-minimum-due-vs-emi-vs-balance-transfer-vs-settlement",
  "/legal-notice-vs-arbitration-notice-vs-court-summons",
  "/arbitration-vs-lok-adalat-vs-drt-vs-civil-court",
  "/section-25-pssa-vs-section-138-ni-act-loan-recovery",
  "/sarfaesi-vs-drt",
  "/lien-vs-freeze-vs-hold-on-bank-account",
]);

/**
 * Maps all SEO, pSEO, blog, and service pages to their tailored legal funnel preset.
 * Utility and administrative routes strictly return null.
 */
export function getPresetForPath(pathname: string | null): FunnelPreset | null {
  if (!pathname || isUtilityPath(pathname)) return null;
  const path = pathname.toLowerCase();

  // 1. Exact & High-Priority Specific Matches
  if (path === "/" || path === "") return "homepage";

  // 1a. Comparison pages ("X vs Y"): all use the settlement lawyer form, except the credit card one
  if (path === "/credit-card-minimum-due-vs-emi-vs-balance-transfer-vs-settlement") return "bank-pl-cc";
  if (COMPARISON_ROUTES.has(path.endsWith("/") ? path.slice(0, -1) : path)) return "settlement-lawyer";
  if (path.startsWith("/freed-loan-settlement-review-and-legal-alternatives") || path.startsWith("/expert-panel-loan-settlement-reviews")) return "best-agencies";
  if (path.includes("calculator")) return "calculator";
  if (path.includes("axis-bank") || path.includes("axis")) return "axis-bank";

  if (path === "/credit-card-settlement") return "credit-card";

  // 1b. Big-bank credit card & personal loan settlement (structured bank OTS process)
  if (
    (getLenderFromPath(path) && !/arbitration|harass|recovery|agent|payment|billdesk|ifsc/.test(path)) ||
    /credit-card-settlement|personal-loan-settlement|credit-card-debt|settlement-waiver-percentage|loan-settlement-percentage|^\/loan-settlement-2027|start-of-2027/.test(path)
  ) {
    return "bank-pl-cc";
  }

  // 2. Payday & Instant Lending App Harassment
  if (
    path.includes("payday") || 
    path.includes("pay-day") || 
    path.includes("7-day") || 
    path.includes("7-days") ||
    path.includes("7days") ||
    path.includes("instant-loan") || 
    path.includes("instant-loans") || 
    path.includes("harassment-from-instant-loan") || 
    path.includes("bharat-loan") || 
    path.includes("mpokket") ||
    path.includes("app-loan") ||
    path.includes("lending-app") ||
    path.includes("chinese-loan") ||
    path.includes("ring-app")
  ) {
    return "payday-loans";
  }

  // 2b. Main loan settlement lawyer page
  if (path === "/loan-settlement-lawyers") return "settlement-lawyer";

  // 2c. Bank arbitration notice lawyer page
  if (path === "/bank-arbitration-notice-lawyer-india") return "arbitration-notice";

  // 3. Comparison & Unregulated Agency Warnings
  if (
    path.includes("best-loan-settlement") || 
    path.includes("loan-settlement-app") || 
    path.includes("best-apps-for-managing") ||
    path.includes("expert-panel") ||
    path.includes("compare-loan-settlement") ||
    path.includes("best-debt-settlement") ||
    path.includes("best-debt-relief") ||
    path.includes("top-loan-settlement")
  ) {
    return "best-agencies";
  }

  // 4. Lok Adalat & Traffic Challans
  if (path.includes("lok-adalat") || path.includes("challan")) {
    return "lok-adalat";
  }

  // 5. Employment Law, Unpaid Salary & FnF Recovery
  if (
    path.includes("salary") || 
    path.includes("employer") || 
    path.includes("fnf") || 
    path.includes("resignation") ||
    path.includes("unpaid") ||
    path.includes("workplace-harassment") ||
    path.includes("termination")
  ) {
    return "employment-salary";
  }

  // 6. Recovery Harassment, Agent Threats & Police Complaints
  if (
    path.includes("recovery") || 
    path.includes("visiting-home") || 
    path.includes("harass") || 
    path.includes("threat") || 
    path.includes("agent") || 
    path.includes("abusing") || 
    path.includes("calling") || 
    path.includes("rbi-guidelines") || 
    path.includes("repossession") || 
    path.includes("seizure") || 
    path.includes("police") || 
    path.includes("hacked") ||
    path.includes("morphed")
  ) {
    return "recovery-harassment";
  }

  // 7. Bank Settlement, NPA, OTS, Sec 138, Arbitration & Demand Notices
  if (
    path.includes("settle") || 
    path.includes("loan") || 
    path.includes("bank") || 
    path.includes("credit-card") || 
    path.includes("cibil") || 
    path.includes("npa") || 
    path.includes("ots") || 
    path.includes("drt") || 
    path.includes("debt") || 
    path.includes("arbitration") || 
    path.includes("notice") || 
    path.includes("cheque") || 
    path.includes("138") || 
    path.includes("defaulter") || 
    path.includes("emi") || 
    path.includes("bounce") || 
    path.includes("recall") || 
    path.includes("section-25") || 
    path.includes("moratorium") || 
    path.includes("foreclosure") || 
    path.includes("two-wheeler") || 
    path.includes("commercial-vehicle") || 
    path.includes("car-loan") || 
    path.includes("navi") || 
    path.includes("sbi") || 
    path.includes("pnb") || 
    path.includes("kotak") || 
    path.includes("icici") || 
    path.includes("hdfc") || 
    path.includes("paytm") || 
    path.includes("moneyview") || 
    path.includes("poonawalla") || 
    path.includes("cred") || 
    path.includes("bajaj") || 
    path.includes("indusind") || 
    path.includes("idfc") || 
    path.includes("rbl") || 
    path.includes("yes-bank") || 
    path.includes("billdesk") || 
    path.includes("si-creva") || 
    path.includes("northern-arc") || 
    path.includes("charities")
  ) {
    return "bank-settlement";
  }

  // 8. Universal Catch-All for all other SEO / pSEO / IPR / Litigation / Location / Guide pages
  return "homepage";
}

const MANUAL_INLINE_ROUTES = new Set([
  "/loan-settlement-lawyer-vs-company-vs-yourself",
  "/settled-vs-closed-vs-written-off-loan",
  "/loan-settlement-vs-debt-consolidation",
  "/credit-card-minimum-due-vs-emi-vs-balance-transfer-vs-settlement",
  "/legal-notice-vs-arbitration-notice-vs-court-summons",
  "/arbitration-vs-lok-adalat-vs-drt-vs-civil-court",
  "/sarfaesi-vs-drt",
  "/lien-vs-freeze-vs-hold-on-bank-account",
  "/section-25-pssa-vs-section-138-ni-act-loan-recovery",
  "/",
  "/bajaj-finance-agent-visiting-home",
  "/bank-arbitration-notice-lawyer-india",
  "/bank-complaint-in-rbi",
  "/best-apps-for-loan-settlement-in-india",
  "/best-apps-for-managing-loan-settlement-offers-in-india",
  "/best-loan-settlement-agencies-in-india",
  "/can-bank-file-case-for-personal-loan",
  "/can-company-hold-my-salary-after-resignation",
  "/charities-that-pay-off-debt",
  "/compare-loan-settlement-companies-that-work-with-personal-loans",
  "/credit-card-settlement",
  "/credit-card-settlement-process-india",
  "/employer-not-paying-salary-after-resignation",
  "/expert-panel-loan-settlement-reviews",
  "/freed-loan-settlement-review-and-legal-alternatives",
  "/hdfc-credit-card-payment-billdesk",
  "/hdfc-credit-card-settlement-department-contact-number",
  "/hdfc-credit-card-settlement-percentage",
  "/how-do-i-stop-recovery-agent-from-coming-home",
  "/how-to-report-harassment-from-instant-loan-apps-in-india",
  "/how-to-settle-7-days-loan-apps",
  "/how-to-stop-bajaj-recovery-agent-harassment-instantly",
  "/loan-recovery-agent-harassment-complaint-online",
  "/loan-settlement-amount-calculator",
  "/loan-settlement-app",
  "/loan-settlement-application-in-hindi",
  "/loan-settlement-for-axis-bank",
  "/loan-settlement-for-payday-loans",
  "/loan-settlement-lawyers",
  "/not-being-paid-fnf-want-to-send-legal-notice",
  "/pay-day-loan-settlement",
  "/rbi-guidelines-for-recovery-agents-pdf-2026",
  "/section-25-payment-and-settlement-act-bailable-or-not",
  "/services/loan-settlement/bank-of-baroda",
  "/services/loan-settlement/icici-bank",
  "/services/loan-settlement/karnataka",
  "/services/loan-settlement/kotak-mahindra",
  "/services/loan-settlement/lok-adalat",
  "/lok-adalat-notice-from-bank",
  "/services/loan-settlement/moneyview",
  "/services/loan-settlement/navi",
  "/services/loan-settlement/northern-arc",
  "/services/loan-settlement",
  "/services/loan-settlement/paytm",
  "/services/loan-settlement/pnb-bank",
  "/services/loan-settlement/poonawalla-fincorp",
  "/services/loan-settlement/sbi-bank",
  "/services/loan-settlement/si-creva",
  "/services/loan-settlement/surat",
  "/services/loan-settlement/west-bengal",
  "/settlement-waiver-percentage-of-axis-bank",
  "/what-happens-after-bank-issues-recall-notice",
  "/where-to-file-a-complaint-if-your-employer-doesnt-pay-you"
]);

/**
 * Returns true if the page already has a manually embedded <InteractiveLeadFunnel /> in its JSX.
 */
export function hasManualInlineFunnel(pathname: string | null): boolean {
  if (!pathname) return false;
  const path = pathname.toLowerCase();
  const cleanPath = path.endsWith("/") && path !== "/" ? path.slice(0, -1) : path;
  if (cleanPath.startsWith("/blog/") || cleanPath === "/blog") return true;
  return MANUAL_INLINE_ROUTES.has(cleanPath);
}

// Automatic prompt timing (edit here)
const ENGAGED_MIN_SECONDS = 25; // time on page before an engagement prompt
const ENGAGED_MIN_SCROLL = 0.5; // share of the page scrolled
const EXIT_INTENT_MIN_SECONDS = 10; // desktop: cursor leaves the window towards the tab bar

function inlineFunnelInView(): boolean {
  return Array.from(document.querySelectorAll('form[data-lead-funnel="inline"]')).some((el) => {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  });
}

export default function InteractiveLeadModal() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [autoOpened, setAutoOpened] = useState(false);
  const [preset, setPreset] = useState<FunnelPreset>("homepage");
  const [calculatorData, setCalculatorData] = useState<ModalEventDetail["calculatorData"]>();
  const isOpenRef = useRef(false);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  // Sync preset with route
  useEffect(() => {
    const routePreset = getPresetForPath(pathname);
    if (routePreset) {
      setPreset(routePreset);
    }
  }, [pathname]);

  // Explicit modal triggers from UI buttons
  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<ModalEventDetail>;
      if (customEvent.detail?.preset) {
        setPreset(customEvent.detail.preset);
      }
      if (customEvent.detail?.calculatorData) {
        setCalculatorData(customEvent.detail.calculatorData);
      }
      setAutoOpened(false);
      setIsOpen(true);
    };

    window.addEventListener("openInteractiveLeadModal", handleOpen);
    return () => {
      window.removeEventListener("openInteractiveLeadModal", handleOpen);
    };
  }, []);

  // One automatic prompt, only once the visitor is engaged, and never while an inline form is on screen.
  // - Blog/article pages and pages without an inline funnel: after 25s AND 50% scroll, or desktop exit intent.
  // - Commercial pages that already embed an inline funnel: desktop exit intent only.
  // Frequency caps (submitted, dismissed, per session, per 30 days) live in leadCapturePolicy.
  useEffect(() => {
    const routePreset = getPresetForPath(pathname);
    if (!pathname || !routePreset || isUtilityPath(pathname) || !canAutoPrompt()) return;

    const path = pathname.toLowerCase();
    const isContentPath = /^\/(blog|articles)(\/|$)/.test(path);
    const startedAt = Date.now();
    let maxScroll = 0;
    let engagementTrigger = isContentPath;
    let done = false;

    const decideTimer = window.setTimeout(() => {
      engagementTrigger = isContentPath || !document.querySelector('form[data-lead-funnel="inline"]');
    }, 1500);

    const cleanup = () => {
      done = true;
      window.clearTimeout(decideTimer);
      window.clearInterval(tick);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onMouseOut);
    };

    const fire = (trigger: "engaged" | "exit_intent") => {
      if (done || isOpenRef.current) return;
      if (!canAutoPrompt()) return cleanup();
      if (inlineFunnelInView()) return; // try again later
      cleanup();
      markAutoPromptShown();
      setPreset(routePreset);
      setAutoOpened(true);
      setIsOpen(true);
      track("lead_prompt_auto_open", { trigger, preset: routePreset });
      trackClarityEvent("lead_prompt_auto_open");
    };

    const check = () => {
      if (!engagementTrigger) return;
      if (maxScroll >= ENGAGED_MIN_SCROLL && Date.now() - startedAt >= ENGAGED_MIN_SECONDS * 1000) fire("engaged");
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const depth = (window.scrollY + window.innerHeight) / Math.max(doc.scrollHeight, 1);
      if (depth > maxScroll) maxScroll = depth;
      check();
    };

    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 0 && Date.now() - startedAt >= EXIT_INTENT_MIN_SECONDS * 1000) {
        fire("exit_intent");
      }
    };

    const tick = window.setInterval(check, 5000);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onMouseOut);
    return cleanup;
  }, [pathname]);

  const handleClose = () => {
    if (autoOpened) {
      markAutoPromptDismissed(); // quiet for 7 days
    } else {
      markLeadFormEngaged(); // no automatic prompt for the rest of this visit
    }
    setIsOpen(false);
  };

  if (!isOpen) return null;

  const isBlog = pathname?.toLowerCase().startsWith("/blog");

  return (
    <div className={`fixed inset-0 z-[9999] flex justify-center bg-black/65 backdrop-blur-sm animate-fadeIn ${
      isBlog 
        ? "items-center p-3 sm:p-4" 
        : "items-end sm:items-center p-0 sm:p-4"
    }`}>
      {/* Backdrop touch dismiss */}
      <div 
        className="absolute inset-0" 
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal Box (Vertically centered on mobile for blog pages) */}
      <div className={`relative z-10 w-full overflow-y-auto shadow-2xl bg-[#FAF9F5] transition-all ${
        isBlog
          ? "w-[94%] max-w-lg sm:max-w-2xl max-h-[88vh] rounded-[24px] sm:rounded-[32px] border border-[#30261C]/15 my-auto"
          : "sm:max-w-2xl max-h-[92vh] rounded-t-[24px] sm:rounded-[32px] border-t sm:border border-[#30261C]/15"
      }`}>
        {!isBlog && (
          <div className="w-10 h-1 bg-[#30261C]/25 mx-auto rounded-full mt-2.5 mb-1 sm:hidden" />
        )}

        <InteractiveLeadFunnel 
          preset={preset}
          theme="light"
          isModal={true}
          onClose={handleClose}
          calculatorData={calculatorData}
          className="border-none shadow-none rounded-none !p-4 sm:!p-7 md:!p-8"
        />
      </div>
    </div>
  );
}
