import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const SITE_URL = "https://alfursan-healthcare.vercel.app";

const DESCRIPTION =
  "AI automation studio building custom software, agents and integrations that take repetitive admin work off healthcare teams — so staff treat patients, not paperwork.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "AL-Fursan — Automations that run your healthcare practice",
  description: DESCRIPTION,
  keywords: [
    "healthcare automation",
    "AI receptionist",
    "medical billing automation",
    "EHR integration",
    "clinic software",
    "WhatsApp automation healthcare",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "AL-Fursan — Automations that run your healthcare practice",
    description: DESCRIPTION,
    siteName: "AL-Fursan",
  },
  twitter: {
    card: "summary_large_image",
    title: "AL-Fursan — Automations that run your healthcare practice",
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
