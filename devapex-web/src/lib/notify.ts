import "server-only";
import { site } from "./site";

export type LeadAlert = {
  source: "QUOTE_FORM" | "CONTACT_FORM";
  name: string;
  email: string;
  phone: string;
  organisation?: string;
  service?: string;
  package?: string;
  budget?: string;
  timeline?: string;
  message: string;
};

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/**
 * Emails a new enquiry to the company inbox through Resend (https://resend.com).
 * Set RESEND_API_KEY to turn it on. Without a verified domain, Resend only delivers to the
 * address the account was created with, so the account must be on the inbox below.
 * Never throws: the lead is already saved, and a failed alert must not fail the form.
 */
export async function sendLeadAlert(lead: LeadAlert): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;

  const to = process.env.LEAD_ALERT_TO || site.email;
  const from = process.env.LEAD_ALERT_FROM || "DevApex Website <onboarding@resend.dev>";
  const formName = lead.source === "QUOTE_FORM" ? "Quote request" : "Contact message";

  const rows: [string, string | undefined][] = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Organisation", lead.organisation],
    ["Service", lead.service],
    ["Package", lead.package],
    ["Budget", lead.budget],
    ["Timeline", lead.timeline],
  ];
  const filled = rows.filter((r): r is [string, string] => Boolean(r[1]));

  const text = [
    `${formName} from the website`,
    "",
    ...filled.map(([k, v]) => `${k}: ${v}`),
    "",
    lead.message,
    "",
    "Reply to this email to answer them directly.",
  ].join("\n");

  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111;max-width:600px">
<h2 style="font-size:18px;margin:0 0 12px">${formName} from the website</h2>
<table style="border-collapse:collapse;margin-bottom:16px">${filled
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#555;vertical-align:top">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>
<div style="white-space:pre-wrap;border-left:3px solid #1d4ed8;padding:8px 12px;background:#f5f7fb">${escapeHtml(lead.message)}</div>
<p style="color:#555;font-size:13px;margin-top:16px">Reply to this email to answer ${escapeHtml(lead.name)} directly.</p>
</div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: lead.email,
        subject: `${formName}: ${lead.name}${lead.service ? ` (${lead.service})` : ""}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("Lead alert email failed", res.status, await res.text());
  } catch (err) {
    console.error("Lead alert email failed", err);
  }
}
