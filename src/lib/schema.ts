import { z } from "zod";

// Shared by client form and API route — single trust-boundary definition.
// NO PHI: only the organization's contact person + their operational bottleneck.
export const bottlenecks = [
  "appointments",
  "claims",
  "intake",
  "enquiries",
  "inventory",
  "followups",
  "other",
] as const;

export const bottleneckLabels: Record<(typeof bottlenecks)[number], string> = {
  appointments: "Appointment confirmations & no-shows",
  claims: "Insurance claims / prior authorizations",
  intake: "Patient intake into the EHR",
  enquiries: "WhatsApp / phone enquiries & after-hours leads",
  inventory: "Inventory & supplier purchase orders",
  followups: "Patient follow-ups & reporting",
  other: "Something else",
};

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid work email").max(120),
  organization: z.string().trim().min(2, "Enter your organization").max(120),
  role: z.string().trim().min(2, "Enter your role").max(80),
  bottleneck: z.enum(bottlenecks),
  message: z.string().trim().max(2000).optional().default(""),
  // Honeypot — real users never fill this. Must be empty.
  company_website: z.string().max(0).optional().default(""),
});

export type LeadInput = z.infer<typeof leadSchema>;
