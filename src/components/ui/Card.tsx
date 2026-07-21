// Dark surface card, hairline border that brightens toward green on hover.
export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`group rounded-2xl border border-[color:var(--color-border)] bg-surface p-6 transition-colors duration-300 hover:border-[color:var(--color-border-hover)] ${className}`}
    >
      {children}
    </div>
  );
}
