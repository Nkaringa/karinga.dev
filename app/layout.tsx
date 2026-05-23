import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { PageTransition } from "@/components/layout/PageTransition";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["italic"],
  axes: ["opsz"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://folio.karinga.dev";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Nagesh Karinga | Portfolio",
    template: "%s | Nagesh Karinga",
  },
  description:
    "Software & AI Engineer based in the US. I build full-stack apps, AI tools, and dev infra. Bias toward production details: CI/CD pipelines, clean architecture, and deployment-ready code.",
  keywords: [
    "Software Engineer",
    "AI Engineer",
    "Full-Stack",
    "Next.js",
    "TypeScript",
    "Multi-Agent",
    "MCP",
    "Karinga",
  ],
  authors: [{ name: "Nagesh Goud Karinga" }],
  creator: "Nagesh Goud Karinga",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: "Nagesh Karinga",
    title: "Nagesh Karinga | Portfolio",
    description: "Software, AI & Digital Twin.",
    images: [
      {
        url: "/images/Folio.png",
        width: 1200,
        height: 630,
        alt: "Nagesh Karinga Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nagesh Karinga | Portfolio",
    description: "Software, AI & Digital Twin.",
    images: ["/images/Folio.png"],
  },
  alternates: {
    canonical: baseUrl,
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-black text-white flex flex-col min-h-screen relative overflow-x-hidden">
        <SmoothScroll>
          <Nav />
          <PageTransition>
            <main className="flex-grow relative z-10">{children}</main>
          </PageTransition>
        </SmoothScroll>

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
