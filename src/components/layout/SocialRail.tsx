import { site, whatsappUrl } from "@/lib/site";
import { LinkedInIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";

const items = [
  { label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedInIcon },
  { label: "Instagram", href: site.socials.instagram, Icon: InstagramIcon },
  { label: "WhatsApp", href: whatsappUrl("Hi AL-Fursan — I'd like to talk automation."), Icon: WhatsAppIcon },
];

// Left-edge fixed vertical rail with a thin divider line. Hidden on small screens.
export function SocialRail() {
  return (
    <div className="fixed left-6 bottom-0 z-40 hidden flex-col items-center gap-5 xl:flex">
      {items.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="text-muted transition-colors hover:text-accent"
        >
          <Icon className="h-5 w-5" />
        </a>
      ))}
      <span className="h-24 w-px bg-[color:var(--color-border)]" />
    </div>
  );
}
