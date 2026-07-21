import { Nav } from "@/components/layout/Nav";
import { SocialRail } from "@/components/layout/SocialRail";
import { WhatsAppBubble } from "@/components/layout/WhatsAppBubble";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { Impact } from "@/components/sections/Impact";
import { WhatWeBuild } from "@/components/sections/WhatWeBuild";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { Trust } from "@/components/sections/Trust";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AL-Fursan Technologies",
  url: site.siteUrl,
  email: site.email,
  sameAs: [site.socials.linkedin, site.socials.instagram],
  description:
    "AI automation studio building custom software, agents and integrations for healthcare teams.",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SmoothScroll />
      <Nav />
      <SocialRail />
      <WhatsAppBubble />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Impact />
        <WhatWeBuild />
        <HowWeWork />
        <Trust />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
