import { Resend } from "resend";
import type { LeadInput } from "./schema";
import { bottleneckLabels } from "./schema";

// Swappable notification adapter. Default: Resend email. Store of record = the inbox.
// If RESEND_API_KEY is absent (e.g. local dev), we log and succeed so the form still works.
export async function notifyLead(lead: Omit<LeadInput, "company_website">): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_TO;
  const from = process.env.LEAD_NOTIFY_FROM;

  const text = [
    `New workflow-audit request`,
    ``,
    `Name:         ${lead.name}`,
    `Email:        ${lead.email}`,
    `Organization: ${lead.organization}`,
    `Role:         ${lead.role}`,
    `Bottleneck:   ${bottleneckLabels[lead.bottleneck]}`,
    ``,
    `Message:`,
    lead.message || "(none)",
  ].join("\n"); // plain text only — no HTML, no template eval

  if (!key || !to || !from) {
    console.warn("[notify] Email env not configured — lead not emailed. Fields present:", {
      hasKey: !!key,
      hasTo: !!to,
      hasFrom: !!from,
    });
    return;
  }

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: lead.email,
    subject: `Audit request — ${lead.organization}`,
    text,
  });
  if (error) throw new Error(`Resend failed: ${error.message}`);
}
