import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/app/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://pravinwijay.github.io/portfolio/";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Pravin Wijayasuntharam | Portfolio — Développeur & Data (EFREI Paris)",
  description:
    "Portfolio de Pravin Wijayasuntharam (Pravin Wijay), étudiant en Mastère à l'EFREI Paris et alternant Développeur Fullstack & Data chez MAF Assurances.",
  keywords: [
    "Pravin Wijayasuntharam",
    "Efrei",
    "Pravin Efrei",
    "Wijayasuntharam",
    "Portfolio pravin",
    "Pravin Wijay",
    "EFREI Paris",
    "Développeur Fullstack",
    "Data Engineer",
  ],
  authors: [{ name: "Pravin Wijayasuntharam", url: SITE_URL }],
  creator: "Pravin Wijayasuntharam",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Pravin Wijayasuntharam | Portfolio",
    description:
      "Développeur passionné par l'intersection entre l'ingénierie logicielle et la Data — EFREI Paris & MAF Assurances.",
    url: SITE_URL,
    siteName: "Portfolio de Pravin Wijayasuntharam",
    locale: "fr_FR",
    type: "website",
  },
  verification: {
    google: "8PE_Bvv1F5c9pa_v_ThK3Y8AmoLRr3wb9q2ILrtPoA4",
  },
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🧑🏽‍💻</text></svg>',
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pravin Wijayasuntharam",
  alternateName: ["Pravin Wijay", "Pravin"],
  url: SITE_URL,
  jobTitle: "Développeur Fullstack & Data",
  worksFor: {
    "@type": "Organization",
    name: "MAF Assurances",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "EFREI Paris",
  },
  sameAs: [
    "https://github.com/pravinwijay",
    "https://www.linkedin.com/in/pravinwijay/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
