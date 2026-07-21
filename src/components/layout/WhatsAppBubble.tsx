import { whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";

// Floating bottom-right WhatsApp bubble + live-counter chip.
export function WhatsAppBubble() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      <span className="hidden items-center gap-2 rounded-full border border-[color:var(--color-border)] bg-surface/90 px-3 py-1.5 font-mono text-xs text-body backdrop-blur sm:flex">
        <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
        1,284 tasks run this week
      </span>
      <a
        href={whatsappUrl("Hi AL-Fursan — I'd like a free workflow audit.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-black shadow-[0_0_24px_2px_rgba(43,224,107,0.4)] transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
