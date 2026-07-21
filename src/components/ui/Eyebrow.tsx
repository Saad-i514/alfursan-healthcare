// Signature numbered-mono section label: `01. HEALTHCARE AUTOMATION`.
export function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-2">
      <span className="text-accent">{n}.</span>
      <span>{children}</span>
    </p>
  );
}
