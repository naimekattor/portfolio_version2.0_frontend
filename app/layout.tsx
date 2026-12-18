import type { Metadata } from "next";
import { Suspense } from "react";
import { Bricolage_Grotesque, Manrope, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import { LanguageProvider } from "../context/language-context";
import { FloatingSideToolbar } from "../components/floating-side-toolbar";
import { AnalyticsTracker } from "../components/analytics-tracker";
import { Analytics } from "@vercel/analytics/next";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://naimdev-hazel.vercel.app/"),

  title: {
    default: "Naim Hossen | Full Stack & AI Engineer",
    template: "%s | Naim Hossen",
  },

  description:
    "Naim Hossen is a Full Stack & AI Engineer shipping production web applications with React, Next.js, Node.js, TypeScript, PostgreSQL, and AI/LLM integrations.",

  keywords: [
    "Naim Hossen",
    "Full Stack & AI Engineer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "PostgreSQL",
  ],

  authors: [
    {
      name: "Naim Hossen",
    },
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Naim Hossen | Full Stack & AI Engineer",
    description:
      "Full Stack & AI Engineer specializing in Next.js, React, Node.js, TypeScript, PostgreSQL, and AI-integrated platforms.",
    url: "https://naimdev-hazel.vercel.app/",
    siteName: "Naim Hossen",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <meta
        name="google-site-verification"
        content="DM4k-Q6VQBItqCk_r-fWuYEspIJTaFJ8Dg_BneuaJPI"
      />
      <body
        className={`${bricolage.variable} ${manrope.variable} ${instrumentSerif.variable} antialiased`}
      >
        <LanguageProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            storageKey="naim-theme"
            enableSystem={false}
            disableTransitionOnChange
          >
            {children}
            <FloatingSideToolbar />
          </ThemeProvider>
        </LanguageProvider>
        <Suspense fallback={null}>
          <AnalyticsTracker />
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
