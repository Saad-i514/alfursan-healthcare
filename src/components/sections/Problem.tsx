import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

const pains = [
  {
    title: "Chasing appointment confirmations",
    body: "Front-desk staff call and text every patient by hand to confirm — and no-shows still slip through.",
    cost: "~8 hrs/week per receptionist",
  },
  {
    title: "Insurance claims typed by hand",
    body: "Claims and prior authorizations are keyed manually, delaying reimbursement and inviting rejections.",
    cost: "Revenue delayed 2–4 weeks",
  },
  {
    title: "Re-keying intake into the EHR",
    body: "Patients fill paper or PDF forms that someone then copies into the EHR — twice the work, twice the errors.",
    cost: "~6 hrs/week re-typing",
  },
  {
    title: "Enquiries answered one by one",
    body: "WhatsApp and phone questions are handled individually. After hours, leads go cold and never book.",
    cost: "30–40% of leads lost",
  },
  {
    title: "Inventory tracked in spreadsheets",
    body: "Stock and supplier purchase orders live in fragile spreadsheets nobody fully trusts.",
    cost: "Stockouts + over-ordering",
  },
  {
    title: "Follow-ups nobody has time to send",
    body: "Post-visit follow-ups, recalls and reports depend on someone remembering — so they don't happen.",
    cost: "Missed recurring revenue",
  },
];

export function Problem() {
  return (
    <Section
      id="problem"
      n="02"
      eyebrow="The Problem"
      title="Where healthcare teams lose hours and money"
      intro="The work that keeps a practice running is mostly manual, repetitive and invisible — until you add up what it costs every week."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pains.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.08}>
            <Card className="h-full">
              <h3 className="font-display text-lg font-medium text-white">{p.title}</h3>
              <p className="mt-3 text-sm text-body">{p.body}</p>
              <p className="mt-5 font-mono text-xs text-[color:var(--color-danger)]">
                ↳ {p.cost}
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
