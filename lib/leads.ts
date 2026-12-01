/**
 * Lead delivery for the enquiry form. Server-only: reads secrets from env.
 *
 * Env vars (set in Vercel, never committed):
 *   TELECRM_ENTERPRISE_ID   TeleCRM workspace id (Hebbevu Corporate)
 *   TELECRM_API_KEY         TeleCRM **Async** API token (a Sync token is rejected with 403)
 *   TELECRM_ENQUIRY_ACTION  Optional. Custom action code for the timeline entry, e.g. "ACTION_1001".
 *                           The action needs a text field with API name "note".
 *   TELECRM_ASSIGNEE        Optional. Email of the TeleCRM user every website lead is assigned to,
 *                           e.g. "hebbevugenetics@gmail.com". Must be a user in the workspace.
 *   RESEND_API_KEY          Resend API key for the team alert email
 *   ENQUIRY_EMAIL_TO        Team inbox(es), comma separated
 *   ENQUIRY_EMAIL_FROM      Verified sender, e.g. "Hebbevu Genetics <leads@hebbevugenetics.com>"
 */

import { enquiryEmailHtml, enquiryEmailSubject, enquiryEmailText } from "./email/enquiry";

export interface Lead {
  name: string;
  phone: string;
  city: string;
  service: string;
  serviceLabel: string;
  submittedAt: string;
}

export type DeliveryResult = "sent" | "skipped" | "failed";

/** Normalises any accepted Indian mobile format to 91XXXXXXXXXX. */
export function normalisePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  return `91${digits.slice(-10)}`;
}

const TELECRM_URL = (enterpriseId: string) => `https://next-api.telecrm.in/enterprise/${enterpriseId}/autoupdatelead`;

interface AsyncResult {
  status?: "Created" | "Updated" | "Error";
  errorMessage?: string;
  modifiedLeadIds?: string[];
}

async function telecrmUpsert(enterpriseId: string, apiKey: string, body: object): Promise<AsyncResult> {
  const res = await fetch(TELECRM_URL(enterpriseId), {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  const text = await res.text().catch(() => "");
  console.info("[enquiry] TeleCRM raw response", res.status, text.slice(0, 500));
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${text}`);
  // The Async API documents "no immediate response data", so an empty or non-JSON body is a success.
  let json: AsyncResult | AsyncResult[] | undefined;
  try {
    json = text ? (JSON.parse(text) as AsyncResult | AsyncResult[]) : undefined;
  } catch {
    json = undefined;
  }
  const result = Array.isArray(json) ? json[0] : json;
  if (result?.status === "Error") throw new Error(`TeleCRM error: ${result.errorMessage}`);
  return result ?? {};
}

/**
 * One upsert per enquiry. TeleCRM matches on phone, so:
 *   - a new number creates a lead with every detail filled in;
 *   - an existing number has its details refreshed with this enquiry and is moved back to the
 *     NEW stage, so it surfaces again for a same-day call.
 * Either way the lead gets a note saying they filled the enquiry form on the website: in the
 * `message` field always, and as a timeline entry too when TELECRM_ENQUIRY_ACTION is set.
 */
export async function sendToTeleCRM(lead: Lead): Promise<DeliveryResult> {
  // trim(): a stray space or newline pasted into Vercel otherwise causes a 403.
  const enterpriseId = process.env.TELECRM_ENTERPRISE_ID?.trim();
  const apiKey = process.env.TELECRM_API_KEY?.trim().replace(/^Bearer\s+/i, "");
  const actionCode = process.env.TELECRM_ENQUIRY_ACTION?.trim();
  const assignee = process.env.TELECRM_ASSIGNEE?.trim();
  if (!enterpriseId || !apiKey) {
    console.warn("[enquiry] TeleCRM not configured; skipping");
    return "skipped";
  }

  const phone = normalisePhone(lead.phone);
  const when = new Date(lead.submittedAt).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const note = [
    `Filled the enquiry form on the Hebbevu Genetics website (hebbevugenetics.com/book) on ${when} IST.`,
    `Name: ${lead.name}`,
    `Phone: +${phone}`,
    `City: ${lead.city}`,
    `Interested in: ${lead.serviceLabel}`,
    "Please call them today.",
  ].join("\n");

  try {
    const result = await telecrmUpsert(enterpriseId, apiKey, {
      fields: {
        phone,
        name: lead.name,
        location: lead.city,
        lead_source: "Hebbevu Genetics Website",
        message: note,
        // Lead Stage "NEW" (TeleCRM's initial stage): a returning customer goes back into the
        // calling queue, whatever stage they were in before.
        status: "NEW",
        ...(assignee ? { assignee } : {}),
      },
      // `actions` is a required key in the Async API schema, so send an empty list when unused.
      actions: actionCode ? [{ type: actionCode, fields: { note } }] : [],
    });
    console.info("[enquiry] TeleCRM", result.status ?? "accepted", result.modifiedLeadIds ?? "");
    return "sent";
  } catch (err) {
    console.error("[enquiry] TeleCRM request failed", err);
    return "failed";
  }
}

export async function sendTeamEmail(lead: Lead): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_EMAIL_TO?.split(",").map((s) => s.trim()).filter(Boolean);
  const from = process.env.ENQUIRY_EMAIL_FROM ?? "Hebbevu Genetics <onboarding@resend.dev>";
  if (!apiKey || !to?.length) {
    console.warn("[enquiry] Team email not configured; skipping");
    return "skipped";
  }

  const data = { ...lead, phone: normalisePhone(lead.phone) };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        from,
        to,
        subject: enquiryEmailSubject(data),
        text: enquiryEmailText(data),
        html: enquiryEmailHtml(data),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[enquiry] Resend rejected email", res.status, await res.text().catch(() => ""));
      return "failed";
    }
    return "sent";
  } catch (err) {
    console.error("[enquiry] Resend request failed", err);
    return "failed";
  }
}
