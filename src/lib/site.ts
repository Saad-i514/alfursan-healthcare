// Single source of truth for external links & brand constants.
export const site = {
  name: "AL-Fursan",
  tagline: "The Knight",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://alfursan-healthcare.vercel.app",
  mainSite: "https://alfursantechnologies.com",
  email: "info@alfursantechnologies.com",
  whatsappNumber: "+923338705805",
  whatsappDigits: "923338705805",
  socials: {
    linkedin: "https://www.linkedin.com/company/113098052/",
    instagram: "https://www.instagram.com/alfursantechnologies/",
  },
} as const;

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${site.whatsappDigits}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const nav = [
  { href: "#problem", label: "Problem" },
  { href: "#solution", label: "Solution" },
  { href: "#impact", label: "Impact" },
  { href: "#build", label: "What we build" },
  { href: "#process", label: "How we work" },
  { href: "#trust", label: "Trust" },
] as const;
