import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

const solutions = [
  {
    title: "AI appointment agent",
    body: "Automated reminders, confirmations and rebooking across SMS and WhatsApp.",
    outcome: "No-shows drop, calendars stay full.",
  },
  {
    title: "Claims & document pipelines",
    body: "Structured extraction and submission for claims and prior authorizations.",
    outcome: "Faster reimbursement, fewer rejections.",
  },
  {
    title: "Intake-to-EHR automation",
    body: "Digital intake that validates and writes straight into your EHR.",
    outcome: "Zero re-keying, cleaner records.",
  },
  {
    title: "24/7 WhatsApp AI receptionist",
    body: "Answers, qualifies and books patients any hour, in your tone.",
    outcome: "Every enquiry captured and booked.",
  },
  {
    title: "Procurement & inventory automation",
    body: "Live stock tracking with auto-generated supplier purchase orders.",
    outcome: "No stockouts, no over-ordering.",
  },
  {
    title: "Automated follow-up & reporting",
    body: "Post-visit follow-ups, recalls and scheduled reports that send themselves.",
    outcome: "Recurring revenue on autopilot.",
  },
];

export function Solution() {
  return (
    <Section
      id="solution"
      n="03"
      eyebrow="The Solution"
      title="What we automate"
      intro="Every manual bottleneck above has a concrete automation. We build the ones that move your numbers first."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 0.08}>
            <Card className="h-full">
              <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-md border border-[color:var(--color-border)] font-mono text-xs text-accent">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display text-lg font-medium text-white">{s.title}</h3>
              <p className="mt-3 text-sm text-body">{s.body}</p>
              <p className="mt-5 flex items-start gap-2 text-sm text-accent">
                <span aria-hidden>→</span>
                <span>{s.outcome}</span>
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
