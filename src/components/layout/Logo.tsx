// Wordmark with the signature green period.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display text-lg font-bold tracking-tight text-white ${className}`}
    >
      AL-Fursan<span className="text-accent">.</span>
    </span>
  );
}
