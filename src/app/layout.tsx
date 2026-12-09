import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/design-system/animations";
import { SkipLink } from "@/components/layout/skip-link";
import "@/styles/globals.css";

/* FD-04 (approved): Sora for display, Inter for body and UI. Both are variable fonts. */
const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/* Public, non-secret base URL (absolute Open Graph and canonical URLs). Defaults to local dev. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ayava Creatives",
    template: "%s · Ayava Creatives",
  },
  description:
    "Ayava Creatives combines strategy, creativity, technology and AI-powered execution to help ambitious businesses build stronger digital experiences and accelerate growth.",
  applicationName: "Ayava Creatives",
  openGraph: {
    type: "website",
    siteName: "Ayava Creatives",
    locale: "en_IN",
  },
  /* The site is not launched; nothing is indexed until a later phase says so. */
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#06131d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${sora.variable} ${inter.variable}`}>
      <body>
        <SkipLink />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
