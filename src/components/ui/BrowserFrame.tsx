// Recurring dark browser-window mock: three dots + mono title bar.
export function BrowserFrame({
  title = "al-fursan",
  children,
  className = "",
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[color:var(--color-border)] bg-surface ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-[color:var(--color-border)] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">{title}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}
