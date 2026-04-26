import { Inter } from "next/font/google";
import "./globals.css";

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
    "Full Stack Developer",
    "React",
    "Node.js",
    "Next.js",
    "TypeScript",
    "Portfolio",
    "Luca Jallinsky",
    "UTN",
    "Buenos Aires",
  ],
  authors: [{ name: "Luca Jallinsky" }],
  openGraph: {
    title: "Luca Jallinsky | Full Stack Developer",
    description:
      "Full Stack Developer especializado en React, Node.js, Next.js y TypeScript.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('portfolio-theme');
                  if (theme) {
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
      <body>{children}</body>
    </html>
  );
}
