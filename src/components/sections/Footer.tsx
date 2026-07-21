import { Logo } from "@/components/layout/Logo";
import { site, whatsappUrl, nav } from "@/lib/site";
import { LinkedInIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";

const socials = [
  { label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedInIcon },
  { label: "Instagram", href: site.socials.instagram, Icon: InstagramIcon },
  { label: "WhatsApp", href: whatsappUrl(), Icon: WhatsAppIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--color-border)]">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-body">
              Custom software and AI automations, built in Pakistan for the world.
            </p>
            <div className="mt-6 flex gap-4">
              {socials.map(({ label, href, Icon }) => (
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
            </div>
          </div>

          <div>
            <p className="eyebrow">Explore</p>
            <ul className="mt-4 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-body hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Contact</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="text-body hover:text-white">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="text-body hover:text-white">
                  {site.whatsappNumber}
                </a>
              </li>
              <li>
                <a href={site.mainSite} target="_blank" rel="noopener noreferrer" className="text-body hover:text-white">
                  alfursantechnologies.com ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[color:var(--color-border)] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} AL-Fursan Technologies. All rights reserved.
          </p>
          <p className="font-mono text-xs tracking-[0.2em] text-muted">
            AL-FURSAN — &ldquo;THE KNIGHT&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
