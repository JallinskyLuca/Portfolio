import { Inter } from "next/font/google";
import { Providers } from "./providers";
import BackToTop from "@/components/BackToTop";
import { personalInfo } from "@/data/data";
import { canIndexSite, resolveSiteUrl } from "@/lib/site";
import "./globals.css";

const siteUrl = resolveSiteUrl();
const indexable = canIndexSite();

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Luca Jallinsky | Full Stack Developer — React, Node.js, Next.js",
  description:
    "Full Stack Developer & estudiante de Ingeniería en Sistemas en UTN Buenos Aires. Especializado en React, Node.js, Next.js y TypeScript. Desarrollo de productos digitales completos con criterio técnico.",
  keywords: [
    "Full Stack Developer", "React", "Node.js", "Next.js", "TypeScript",
    "Portfolio", "Luca Jallinsky", "UTN", "Buenos Aires",
  ],
  authors: [{ name: "Luca Jallinsky" }],
  creator: "Luca Jallinsky",
  metadataBase: new URL(siteUrl || "http://localhost:3000"),
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    title: "Luca Jallinsky | Full Stack Developer",
    description:
      "Full Stack Developer especializado en React, Node.js, Next.js y TypeScript.",
    url: siteUrl || undefined,
    siteName: "Luca Jallinsky Portfolio",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luca Jallinsky | Full Stack Developer",
    description:
      "Full Stack Developer especializado en React, Node.js, Next.js y TypeScript.",
  },
  robots: {
    index: indexable,
    follow: indexable,
  },
};

// JSON-LD structured data (Person schema)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Luca Jallinsky",
  url: siteUrl || undefined,
  jobTitle: "Full Stack Developer",
  knowsAbout: ["React", "Node.js", "Next.js", "TypeScript", "JavaScript", "PostgreSQL", "MongoDB"],
  email: personalInfo.email,
  sameAs: [personalInfo.github, personalInfo.linkedin, personalInfo.instagram],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Buenos Aires",
    addressCountry: "AR",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('portfolio-theme');
                  if (theme === 'light' || theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', theme);
                  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
                    document.documentElement.setAttribute('data-theme', 'light');
                  } else {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch (e) {
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body><Providers>{children}</Providers><BackToTop /></body>
    </html>
  );
}
