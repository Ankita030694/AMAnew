/**
 * Microsoft Clarity helpers. The tag itself is loaded by <ClarityScript /> in the root layout.
 * Calls made before the tag loads are queued; they do nothing on the server, when Clarity is
 * blocked, or on the pages <ClarityScript /> skips.
 *
 * Only event names and form labels are sent. Never pass a name, phone number, email or message.
 *
 * Events (filter by them in Clarity, or use them as funnel steps). <form> is one of
 * contact, home_hero, calculator, funnel (the in-page 3-step form) or popup (the same form in the popup):
 *   <form>_form_started        first touch of that form in a page view
 *   <form>_form_invalid        Send pressed with a field still to fix
 *   <form>_lead_submit         the lead was saved (for contact: the OTP was accepted)
 *   lead_submit                any of the above; the session is tagged lead_source = the lead's source
 *   funnel_step2 / funnel_step3, popup_step2 / popup_step3   the 3-step form moved on a step
 *   contact_otp_sent, contact_otp_resent, contact_otp_send_failed, contact_duplicate_lead,
 *   contact_otp_wrong, contact_change_number                 the contact form's OTP step
 *   calculator_calculated, calculator_whatsapp_click, calculator_call_click
 *   home_hero_whatsapp_click, home_hero_call_click
 *   lead_prompt_auto_open      the popup opened by itself
 *   priority_callback_shown, priority_callback_pay_click, priority_callback_skip   the ₹99 offer
 *   payment_success, payment_failure   back from PayU
 *   whatsapp_click, call_click  any WhatsApp or phone link on any page
 */

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };

export type LeadFormKey = "contact" | "home_hero" | "calculator" | "funnel" | "popup";

/**
 * Returns window.clarity, creating Clarity's own queue stub if the tag has not run yet
 * (it loads lazily), so the call is replayed once Clarity loads.
 */
function getClarity(): ClarityFn | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as { clarity?: ClarityFn };
  if (!w.clarity) {
    const stub: ClarityFn = function (...args: unknown[]) {
      (stub.q = stub.q || []).push(args);
    };
    w.clarity = stub;
  }
  return w.clarity;
}

/** Records a custom event on the current Clarity session. */
export function trackClarityEvent(name: string): void {
  try {
    getClarity()?.("event", name);
  } catch {
    // ignore
  }
}

/** Adds a filterable tag to the current Clarity session. */
export function setClarityTag(key: string, value: string): void {
  try {
    getClarity()?.("set", key, value);
  } catch {
    // ignore
  }
}

// Forms already reported as started, keyed by form and page, so typing in a form counts once per page.
const startedForms = new Set<string>();

/** Records the first touch of a lead form on the current page. Safe to call on every focus. */
export function trackLeadFormStarted(form: LeadFormKey): void {
  if (typeof window === "undefined") return;
  const key = `${form}|${window.location.pathname}`;
  if (startedForms.has(key)) return;
  startedForms.add(key);
  trackClarityEvent(`${form}_form_started`);
}

/** Records a saved lead. `source` is the label stored on the lead (e.g. "Contact Page"). */
export function trackLeadSubmitted(form: LeadFormKey, source: string): void {
  trackClarityEvent(`${form}_lead_submit`);
  trackClarityEvent("lead_submit");
  setClarityTag("lead_source", source);
}
